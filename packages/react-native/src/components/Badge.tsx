import { Text as NativeText, View, type ViewProps } from "react-native";
import { useTextStyle, useTheme } from "../theme/ThemeProvider";
import { Icon, type IconComponent, type IconName } from "./Icon";

export type BadgeTone =
  "neutral" | "accent" | "solid" | "success" | "warning" | "danger";

export type BadgeProps = Omit<ViewProps, "children"> & {
  tone?: BadgeTone;
  /** Status tones bring their own icon; `null` removes it. */
  icon?: IconComponent | null;
  children: string | number;
};

/** A status never depends on color alone: it also has an icon and a word. */
const statusIcon: Partial<Record<BadgeTone, IconName>> = {
  success: "check",
  warning: "alertTriangle",
  danger: "x",
};

/** Short, read-only information. It is not a button. */
export function Badge({
  tone = "neutral",
  icon: CustomIcon,
  style,
  children,
  ...rest
}: BadgeProps) {
  const { color, radius, size, spacing } = useTheme();
  const text = useTextStyle();
  const defaultIcon = statusIcon[tone];
  const background =
    tone === "accent"
      ? color.accentSubtle
      : tone === "solid"
        ? color.primary
        : color.surfaceHover;
  const content =
    tone === "accent"
      ? color.accentText
      : tone === "solid"
        ? color.onPrimary
        : color.textSecondary;
  // The status color goes only in the icon.
  const iconColor =
    tone === "success" || tone === "warning" || tone === "danger"
      ? color[tone]
      : content;

  return (
    <View
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          alignSelf: "flex-start",
          gap: 6,
          minHeight: 24,
          paddingHorizontal: 10,
          paddingVertical: spacing[1],
          borderRadius: radius.full,
          backgroundColor: background,
        },
        style,
      ]}
      {...rest}
    >
      {CustomIcon ? (
        <CustomIcon size={size.icon.sm} color={iconColor} />
      ) : (
        CustomIcon === undefined &&
        defaultIcon && (
          <Icon name={defaultIcon} size={size.icon.sm} color={iconColor} />
        )
      )}
      <NativeText
        style={[
          text("label"),
          { color: content, fontSize: 12, lineHeight: 16 },
        ]}
      >
        {children}
      </NativeText>
    </View>
  );
}
