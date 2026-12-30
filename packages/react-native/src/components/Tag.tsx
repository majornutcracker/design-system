import { Pressable, View, type ViewProps } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import { hitSlopFor } from "../utils/hitSlop";
import { Icon } from "./Icon";
import { Text } from "./Text";

const REMOVE_SIZE = 24;

export type TagProps = Omit<ViewProps, "children"> & {
  children: string;
  onRemove?: () => void;
  /** Accessible name of the remove button. */
  removeLabel?: string;
};

/** An active filter that can be removed. */
export function Tag({
  children,
  onRemove,
  removeLabel = `Remove ${children}`,
  style,
  ...rest
}: TagProps) {
  const theme = useTheme();
  const { color, radius, size, spacing } = theme;

  return (
    <View
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          alignSelf: "flex-start",
          gap: spacing[1],
          minHeight: 32,
          paddingLeft: spacing[3],
          paddingRight: onRemove ? spacing[1] : spacing[3],
          borderWidth: size.borderWidth,
          borderColor: color.border,
          borderRadius: radius.full,
        },
        style,
      ]}
      {...rest}
    >
      <Text variant="bodySm">{children}</Text>
      {onRemove && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={removeLabel}
          hitSlop={hitSlopFor(theme, REMOVE_SIZE)}
          onPress={onRemove}
          style={({ pressed }) => ({
            width: REMOVE_SIZE,
            height: REMOVE_SIZE,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: radius.full,
            backgroundColor: pressed ? color.surfaceHover : "transparent",
          })}
        >
          <Icon name="x" size={size.icon.sm} color={color.textTertiary} />
        </Pressable>
      )}
    </View>
  );
}
