import { ActivityIndicator } from "react-native";
import { useTheme } from "../theme/ThemeProvider";

export type SpinnerProps = {
  size?: "sm" | "lg";
  /** What is loading, for screen readers. */
  label?: string;
};

/** The indicator of the platform, which already follows its motion settings. */
export function Spinner({ size = "sm", label = "Loading" }: SpinnerProps) {
  const { color } = useTheme();

  return (
    <ActivityIndicator
      accessibilityLabel={label}
      size={size === "lg" ? "large" : "small"}
      color={size === "lg" ? color.accent : color.text}
    />
  );
}
