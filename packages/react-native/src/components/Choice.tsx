import { createContext, useContext, useMemo, type ReactNode } from "react";
import {
  Pressable,
  Switch as NativeSwitch,
  View,
  type AccessibilityRole,
  type AccessibilityState,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import { useControllableState } from "../utils/useControllableState";
import { FieldShell, type FieldProps } from "./Field";
import { Icon } from "./Icon";
import { Text } from "./Text";

type ChoiceProps = {
  label: string;
  help?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

type ChoiceRowProps = ChoiceProps & {
  role: AccessibilityRole;
  state: AccessibilityState;
  onPress: () => void;
  /** Switches sit at the end of the row, as in the system settings. */
  controlAtEnd?: boolean;
  children: ReactNode;
};

/** The whole row is the touch target, not only the box. */
function ChoiceRow({
  label,
  help,
  disabled = false,
  role,
  state,
  onPress,
  controlAtEnd = false,
  style,
  children,
}: ChoiceRowProps) {
  const theme = useTheme();
  const disabledText = disabled && { color: theme.color.textDisabled };

  return (
    <Pressable
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityHint={help}
      accessibilityState={{ ...state, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        {
          flexDirection: controlAtEnd ? "row-reverse" : "row",
          alignItems: help ? "flex-start" : "center",
          gap: theme.spacing[3],
          minHeight: theme.size.targetMin,
          paddingVertical: theme.spacing[2],
        },
        style,
      ]}
    >
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        pointerEvents="none"
        style={!controlAtEnd && { paddingVertical: 2 }}
      >
        {children}
      </View>
      <View style={{ flex: 1 }}>
        <Text style={disabledText}>{label}</Text>
        {help && (
          <Text variant="bodySm" tone="tertiary" style={disabledText}>
            {help}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

type ToggleProps = ChoiceProps & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

export type CheckboxProps = ToggleProps & {
  /** Some, but not all, of the items it groups are checked. */
  indeterminate?: boolean;
};

export function Checkbox({
  checked,
  defaultChecked = false,
  onCheckedChange,
  indeterminate = false,
  ...row
}: CheckboxProps) {
  const { color, radius, size } = useTheme();
  const [isChecked, setChecked] = useControllableState({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });
  const filled = isChecked || indeterminate;

  return (
    <ChoiceRow
      {...row}
      role="checkbox"
      state={{ checked: indeterminate ? "mixed" : isChecked }}
      onPress={() => setChecked(!isChecked)}
    >
      <View
        style={{
          width: 20,
          height: 20,
          alignItems: "center",
          justifyContent: "center",
          borderWidth: size.borderWidth,
          borderRadius: radius.sm,
          borderColor: row.disabled
            ? color.border
            : filled
              ? color.accentFill
              : color.borderControl,
          backgroundColor: row.disabled
            ? color.surfaceHover
            : filled
              ? color.accentFill
              : color.bg,
        }}
      >
        {filled && (
          <Icon
            name={indeterminate ? "minus" : "check"}
            size={16}
            strokeWidth={3}
            color={row.disabled ? color.textDisabled : color.onAccent}
          />
        )}
      </View>
    </ChoiceRow>
  );
}

export type SwitchProps = ToggleProps;

/** Turns something on or off right away. Uses the switch of the platform. */
export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  ...row
}: SwitchProps) {
  const { color } = useTheme();
  const [isChecked, setChecked] = useControllableState({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });

  return (
    <ChoiceRow
      {...row}
      role="switch"
      state={{ checked: isChecked }}
      onPress={() => setChecked(!isChecked)}
      controlAtEnd
    >
      <NativeSwitch
        value={isChecked}
        disabled={row.disabled}
        trackColor={{ true: color.accentFill, false: color.borderControl }}
        ios_backgroundColor={color.borderControl}
        thumbColor="#FFFFFF"
      />
    </ChoiceRow>
  );
}

type RadioGroupContextValue = {
  value: string | null;
  disabled: boolean;
  select: (value: string) => void;
};

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export type RadioGroupProps = FieldProps & {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  /** `Radio` elements. */
  children: ReactNode;
};

/** One option among a few, all in view. */
export function RadioGroup({
  value,
  defaultValue = null,
  onValueChange,
  disabled = false,
  children,
  ...field
}: RadioGroupProps) {
  const [selected, select] = useControllableState<string | null>({
    value,
    defaultValue,
    onChange: (next) => {
      if (next !== null) {
        onValueChange?.(next);
      }
    },
  });
  const context = useMemo(
    () => ({ value: selected, disabled, select }),
    [selected, disabled, select],
  );

  return (
    <FieldShell {...field}>
      <RadioGroupContext.Provider value={context}>
        <View accessibilityRole="radiogroup" accessibilityLabel={field.label}>
          {children}
        </View>
      </RadioGroupContext.Provider>
    </FieldShell>
  );
}

export type RadioProps = ChoiceProps & {
  value: string;
};

/** Goes inside a `RadioGroup`. */
export function Radio({ value, disabled, ...row }: RadioProps) {
  const { color, radius, size } = useTheme();
  const group = useContext(RadioGroupContext);

  if (!group) {
    throw new Error("Radio must be used inside a RadioGroup.");
  }

  const isDisabled = disabled ?? group.disabled;
  const isSelected = group.value === value;

  return (
    <ChoiceRow
      {...row}
      disabled={isDisabled}
      role="radio"
      state={{ checked: isSelected }}
      onPress={() => group.select(value)}
    >
      <View
        style={{
          width: 20,
          height: 20,
          alignItems: "center",
          justifyContent: "center",
          borderWidth: size.borderWidth,
          borderRadius: radius.full,
          borderColor: isDisabled
            ? color.border
            : isSelected
              ? color.accent
              : color.borderControl,
          backgroundColor: isDisabled ? color.surfaceHover : color.bg,
        }}
      >
        {isSelected && (
          <View
            style={{
              width: 10,
              height: 10,
              borderRadius: radius.full,
              backgroundColor: isDisabled ? color.textDisabled : color.accent,
            }}
          />
        )}
      </View>
    </ChoiceRow>
  );
}
