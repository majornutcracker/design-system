import type { ReactNode } from "react";
import { View, type ViewProps } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import type { IconComponent } from "./Icon";
import { Text } from "./Text";

export type EmptyStateProps = Omit<ViewProps, "children"> & {
  title: string;
  icon?: IconComponent;
  children?: string;
  /** The next step. */
  action?: ReactNode;
};

/** Says why there is nothing here and what to do next. */
export function EmptyState({
  title,
  icon: IconElement,
  action,
  style,
  children,
  ...rest
}: EmptyStateProps) {
  const { color, radius, size, spacing } = useTheme();

  return (
    <View
      style={[
        {
          alignItems: "center",
          gap: spacing[3],
          paddingHorizontal: spacing[6],
          paddingVertical: spacing[12],
          borderWidth: size.borderWidth,
          borderStyle: "dashed",
          borderColor: color.borderControl,
          borderRadius: radius.xl,
        },
        style,
      ]}
      {...rest}
    >
      {IconElement && (
        <IconElement size={size.icon.lg} color={color.textTertiary} />
      )}
      <Text variant="headingSm" style={{ textAlign: "center" }}>
        {title}
      </Text>
      {children && (
        <Text
          variant="bodySm"
          tone="secondary"
          style={{ maxWidth: 320, textAlign: "center" }}
        >
          {children}
        </Text>
      )}
      {action && <View style={{ paddingTop: spacing[2] }}>{action}</View>}
    </View>
  );
}
