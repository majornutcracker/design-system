import type { ReactNode } from "react";
import { View, type ViewProps } from "react-native";
import { useTextStyle, useTheme } from "../theme/ThemeProvider";
import { useAnnounce } from "../utils/useAnnounce";
import { Icon, type IconComponent, type IconName } from "./Icon";
import { Text } from "./Text";

export type AlertTone = "info" | "success" | "warning" | "danger";

export type AlertProps = Omit<ViewProps, "children"> & {
  tone?: AlertTone;
  title?: string;
  icon?: IconComponent;
  /** Something the person can do about it. */
  action?: ReactNode;
  children?: string;
};

const toneIcon: Record<AlertTone, IconName> = {
  info: "infoCircle",
  success: "circleCheck",
  warning: "alertTriangle",
  danger: "alertCircle",
};

/** Stays next to what it is about until it is solved. */
export function Alert({
  tone = "info",
  title,
  icon: CustomIcon,
  action,
  style,
  children,
  ...rest
}: AlertProps) {
  const { color, radius, size, spacing } = useTheme();
  const text = useTextStyle();
  // The status color goes only in the icon.
  const icon = {
    size: size.icon.md,
    color: tone === "info" ? color.text : color[tone],
  };
  // Errors interrupt; the rest wait for their turn.
  useAnnounce([title, children].filter(Boolean).join(". "), {
    queue: tone !== "danger",
  });

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion={tone === "danger" ? "assertive" : "polite"}
      style={[
        {
          flexDirection: "row",
          alignItems: "flex-start",
          gap: spacing[3],
          padding: spacing[4],
          borderRadius: radius.lg,
          backgroundColor: color.surface,
        },
        style,
      ]}
      {...rest}
    >
      {CustomIcon ? (
        <CustomIcon {...icon} />
      ) : (
        <Icon name={toneIcon[tone]} {...icon} />
      )}
      <View style={{ flex: 1 }}>
        {title && <Text style={text("label")}>{title}</Text>}
        {children && <Text variant="bodySm">{children}</Text>}
      </View>
      {action}
    </View>
  );
}
