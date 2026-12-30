import { forwardRef, useState } from "react";
import {
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import type { ControlSize } from "@majornutcracker/design-system-core";
import { useTextStyle, useTheme } from "../theme/ThemeProvider";
import type { RefComponent, TextInputRef } from "../utils/refs";
import { FieldShell, type FieldProps } from "./Field";
import type { IconComponent } from "./Icon";

/** `style` goes to the wrapper; every other prop, to the native input. */
export type TextFieldProps = Omit<
  TextInputProps,
  "style" | "editable" | "ref"
> &
  FieldProps & {
    size?: ControlSize;
    disabled?: boolean;
    startIcon?: IconComponent;
    style?: StyleProp<ViewStyle>;
  };

export const TextField: RefComponent<TextFieldProps, TextInputRef> = forwardRef<
  TextInputRef,
  TextFieldProps
>(function TextField(
  {
    label,
    help,
    error,
    optional,
    optionalLabel,
    size = "md",
    disabled = false,
    startIcon: StartIcon,
    multiline = false,
    style,
    onFocus,
    onBlur,
    ...rest
  },
  ref,
) {
  const theme = useTheme();
  const text = useTextStyle();
  const [focused, setFocused] = useState(false);
  const { color, spacing } = theme;

  const borderColor = disabled
    ? color.border
    : error
      ? color.danger
      : focused
        ? color.focus
        : color.borderControl;
  // `lineHeight` pushes the text of a native input off center.
  const { lineHeight: _lineHeight, ...inputText } = text("body");

  return (
    <FieldShell {...{ label, help, error, optional, optionalLabel, style }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: multiline ? "flex-start" : "center",
          gap: spacing[2],
          minHeight: multiline ? 96 : theme.size.control[size],
          paddingHorizontal: spacing[3],
          borderWidth: theme.size.borderWidth,
          borderColor,
          borderRadius: theme.radius.md,
          backgroundColor: disabled ? color.surface : color.bg,
          // A ring instead of a thicker border, so the text does not move.
          boxShadow:
            focused && !disabled ? `0px 0px 0px 1px ${borderColor}` : undefined,
        }}
      >
        {StartIcon && (
          <StartIcon size={theme.size.icon.md} color={color.textTertiary} />
        )}
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          accessibilityHint={error || help}
          accessibilityState={{ disabled }}
          editable={!disabled}
          multiline={multiline}
          placeholderTextColor={
            disabled ? color.textDisabled : color.textTertiary
          }
          selectionColor={color.accent}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[
            inputText,
            {
              flex: 1,
              alignSelf: "stretch",
              paddingHorizontal: 0,
              paddingVertical: multiline ? spacing[2] : 0,
              color: disabled ? color.textDisabled : color.text,
              textAlignVertical: multiline ? "top" : "center",
            },
          ]}
          {...rest}
        />
      </View>
    </FieldShell>
  );
});
