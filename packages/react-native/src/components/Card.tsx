import type { ReactNode } from "react";
import {
  Pressable,
  View,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from "react-native";
import { useTheme } from "../theme/ThemeProvider";

export type CardVariant = "outline" | "quiet" | "inverse";

export type CardProps = Omit<ViewProps, "style"> & {
  /** Inside `inverse`, use `tone="inverse"` in the texts. */
  variant?: CardVariant;
  /** Makes the whole card one button: keep other buttons out of it. */
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

export function Card({
  variant = "outline",
  onPress,
  style,
  ...rest
}: CardProps) {
  const { color, radius, size, spacing } = useTheme();
  const background: Record<CardVariant, string> = {
    outline: color.bg,
    quiet: color.surface,
    inverse: color.surfaceInverse,
  };
  const cardStyle: ViewStyle = {
    gap: spacing[3],
    padding: spacing[6],
    borderWidth: size.borderWidth,
    borderColor: variant === "outline" ? color.border : "transparent",
    borderRadius: radius.xl,
    backgroundColor: background[variant],
  };

  if (!onPress) {
    return <View style={[cardStyle, style]} {...rest} />;
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        cardStyle,
        pressed && { borderColor: color.text },
        style,
      ]}
      {...rest}
    />
  );
}
