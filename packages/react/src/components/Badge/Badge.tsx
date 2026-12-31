import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Icon, IconSlot, type IconName } from "../Icon/Icon";

export type BadgeTone =
  "neutral" | "accent" | "solid" | "success" | "warning" | "danger";

export type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  tone?: BadgeTone;
  /** Status tones bring their own icon; `null` removes it. */
  icon?: ReactNode;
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
  icon,
  className,
  children,
  ...rest
}: BadgeProps) {
  const defaultIcon = statusIcon[tone];

  return (
    <span
      className={cx(
        "mn-badge",
        tone !== "neutral" && `mn-badge--${tone}`,
        className,
      )}
      {...rest}
    >
      {icon === undefined
        ? defaultIcon && <Icon name={defaultIcon} size="sm" />
        : icon && <IconSlot size="sm">{icon}</IconSlot>}
      <span className="mn-badge__label">{children}</span>
    </span>
  );
}
