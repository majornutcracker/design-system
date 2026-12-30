import { useState, type ReactNode } from "react";
import { Pressable, View, type ViewProps } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import { Icon } from "./Icon";
import { Text } from "./Text";

export type AccordionProps = ViewProps;

export function Accordion({ style, ...rest }: AccordionProps) {
  const { color, size } = useTheme();

  return (
    <View
      style={[
        { borderTopWidth: size.borderWidth, borderTopColor: color.border },
        style,
      ]}
      {...rest}
    />
  );
}

export type AccordionItemProps = {
  title: string;
  defaultOpen?: boolean;
  /** Text, or any other content. */
  children: ReactNode;
};

export function AccordionItem({
  title,
  defaultOpen = false,
  children,
}: AccordionItemProps) {
  const { color, size, spacing } = useTheme();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <View
      style={{
        borderBottomWidth: size.borderWidth,
        borderBottomColor: color.border,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: spacing[4],
          paddingVertical: spacing[4],
        }}
      >
        <Text variant="label" style={{ flex: 1, fontSize: 16, lineHeight: 24 }}>
          {title}
        </Text>
        <View style={{ transform: [{ rotate: open ? "180deg" : "0deg" }] }}>
          <Icon
            name="chevronDown"
            size={size.icon.md}
            color={color.textTertiary}
          />
        </View>
      </Pressable>
      {open && (
        <View style={{ paddingRight: spacing[8], paddingBottom: spacing[4] }}>
          {typeof children === "string" ? (
            <Text tone="secondary">{children}</Text>
          ) : (
            children
          )}
        </View>
      )}
    </View>
  );
}
