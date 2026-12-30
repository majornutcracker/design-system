import type { ReactNode } from "react";
import { Pressable, View, type ViewProps, type ViewStyle } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import { Icon, type IconComponent } from "./Icon";
import { Text } from "./Text";

export type ListProps = ViewProps;

/** For short lists. Long ones go in a `FlatList` with `ListItem` rows. */
export function List({ style, ...rest }: ListProps) {
  const { color, size } = useTheme();

  return (
    <View
      accessibilityRole="list"
      style={[
        { borderTopWidth: size.borderWidth, borderTopColor: color.border },
        style,
      ]}
      {...rest}
    />
  );
}

export type ListItemProps = {
  icon?: IconComponent;
  /** Secondary data at the end of the row. */
  meta?: string;
  /** Makes the row a button, with an arrow at the end. */
  onPress?: () => void;
  /** Text, or any other content. */
  children: ReactNode;
};

export function ListItem({
  icon: IconElement,
  meta,
  onPress,
  children,
}: ListItemProps) {
  const { color, size, spacing } = useTheme();
  const rowStyle: ViewStyle = {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[4],
    minHeight: size.control.lg,
    paddingVertical: spacing[3],
    borderBottomWidth: size.borderWidth,
    borderBottomColor: color.border,
  };
  const content = (
    <>
      {IconElement && <IconElement size={size.icon.md} color={color.text} />}
      <View style={{ flex: 1 }}>
        {typeof children === "string" ? <Text>{children}</Text> : children}
      </View>
      {meta && (
        <Text variant="bodySm" tone="tertiary">
          {meta}
        </Text>
      )}
      {onPress && (
        <Icon
          name="chevronRight"
          size={size.icon.md}
          color={color.textTertiary}
        />
      )}
    </>
  );

  return onPress ? (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        rowStyle,
        pressed && { backgroundColor: color.surface },
      ]}
    >
      {content}
    </Pressable>
  ) : (
    <View style={rowStyle}>{content}</View>
  );
}
