import type { ReactNode } from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import { useAnnounce } from "../utils/useAnnounce";
import { Icon } from "./Icon";
import { Text } from "./Text";

export type FieldProps = {
  /** Always visible: a placeholder does not replace it. */
  label: string;
  help?: string;
  /** Says what is missing and how to fix it. Replaces `help`. */
  error?: string | null;
  /** Marks the field as optional. Required fields carry no mark. */
  optional?: boolean;
  optionalLabel?: string;
};

type FieldShellProps = FieldProps & {
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** Label and message shared by every form field. */
export function FieldShell({
  label,
  help,
  error,
  optional = false,
  optionalLabel = "(optional)",
  style,
  children,
}: FieldShellProps) {
  const theme = useTheme();
  useAnnounce(error);

  return (
    <View style={[{ gap: theme.spacing[2] }, style]}>
      <Text variant="label">
        {label}
        {optional && (
          <Text variant="bodySm" tone="tertiary">
            {` ${optionalLabel}`}
          </Text>
        )}
      </Text>
      {children}
      {error ? (
        <View
          accessibilityLiveRegion="polite"
          style={{ flexDirection: "row", gap: theme.spacing[1] }}
        >
          <View style={{ paddingTop: 2 }}>
            <Icon
              name="alertCircle"
              size={theme.size.icon.sm}
              color={theme.color.danger}
            />
          </View>
          <Text variant="bodySm" style={{ flex: 1, color: theme.color.danger }}>
            {error}
          </Text>
        </View>
      ) : (
        help && (
          <Text variant="bodySm" tone="tertiary">
            {help}
          </Text>
        )
      )}
    </View>
  );
}
