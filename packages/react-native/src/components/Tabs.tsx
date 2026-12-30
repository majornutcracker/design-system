import { createContext, useContext, useMemo, type ReactNode } from "react";
import {
  Pressable,
  ScrollView,
  Text as NativeText,
  View,
  type ViewProps,
} from "react-native";
import { useTextStyle, useTheme } from "../theme/ThemeProvider";
import { useControllableState } from "../utils/useControllableState";

type TabsContextValue = { value: string; select: (value: string) => void };

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(component: string): TabsContextValue {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error(`${component} must be used inside Tabs.`);
  }

  return context;
}

export type TabsProps = {
  value?: string;
  /** Tab open at the start when `value` is not given. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
};

/** Switches views without leaving the screen. */
export function Tabs({
  value,
  defaultValue = "",
  onValueChange,
  children,
}: TabsProps) {
  const [selected, select] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const context = useMemo(
    () => ({ value: selected, select }),
    [selected, select],
  );

  return (
    <TabsContext.Provider value={context}>{children}</TabsContext.Provider>
  );
}

export type TabListProps = {
  /** Accessible name of the group. */
  label: string;
  children: ReactNode;
};

/** Scrolls sideways when the tabs do not fit. */
export function TabList({ label, children }: TabListProps) {
  const { color, size, spacing } = useTheme();

  return (
    <View
      style={{
        borderBottomWidth: size.borderWidth,
        borderBottomColor: color.border,
      }}
    >
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View
          accessibilityRole="tablist"
          accessibilityLabel={label}
          style={{ flexDirection: "row", gap: spacing[6] }}
        >
          {children}
        </View>
      </ScrollView>
    </View>
  );
}

export type TabProps = {
  value: string;
  disabled?: boolean;
  children: string;
};

export function Tab({ value, disabled = false, children }: TabProps) {
  const { color, size } = useTheme();
  const text = useTextStyle();
  const tabs = useTabs("Tab");
  const selected = tabs.value === value;

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={() => tabs.select(value)}
      style={{
        minHeight: size.targetMin,
        justifyContent: "center",
        borderBottomWidth: 2,
        borderBottomColor: selected ? color.accent : "transparent",
      }}
    >
      {({ pressed }) => (
        <NativeText
          style={[
            text("label"),
            {
              color: disabled
                ? color.textDisabled
                : selected || pressed
                  ? color.text
                  : color.textSecondary,
            },
          ]}
        >
          {children}
        </NativeText>
      )}
    </Pressable>
  );
}

export type TabPanelProps = ViewProps & {
  value: string;
};

/** Its content exists only while the tab is open. */
export function TabPanel({ value, style, ...rest }: TabPanelProps) {
  const { spacing } = useTheme();
  const tabs = useTabs("TabPanel");

  return tabs.value === value ? (
    <View style={[{ paddingTop: spacing[4] }, style]} {...rest} />
  ) : null;
}
