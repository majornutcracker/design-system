import { View, type StyleProp, type ViewStyle } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import { Text } from "./Text";

export type ProgressProps = {
  /** What is moving forward. */
  label: string;
  value: number;
  max?: number;
  /** Text at the end of the row. By default, the percentage. */
  valueText?: string;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** For when it is known how much is left. Otherwise, a `Spinner`. */
export function Progress({
  label,
  value,
  max = 100,
  valueText,
  hideLabel = false,
  style,
}: ProgressProps) {
  const { color, radius, spacing } = useTheme();
  const current = Math.min(Math.max(value, 0), max);
  const percent = max > 0 ? Math.round((current / max) * 100) : 0;
  const text = valueText ?? `${percent}%`;

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max, now: current, text }}
      style={[{ gap: 10 }, style]}
    >
      {!hideLabel && (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            gap: spacing[4],
          }}
        >
          <Text variant="label" style={{ flexShrink: 1 }}>
            {label}
          </Text>
          <Text variant="bodySm" tone="tertiary">
            {text}
          </Text>
        </View>
      )}
      <View
        style={{
          height: 4,
          borderRadius: radius.full,
          backgroundColor: color.border,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${percent}%`,
            height: "100%",
            borderRadius: radius.full,
            backgroundColor: color.accent,
          }}
        />
      </View>
    </View>
  );
}
