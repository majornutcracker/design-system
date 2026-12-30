import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Icon, IconSlot, type IconName } from "../Icon/Icon";

export type AlertTone = "info" | "success" | "warning" | "danger";

export type AlertProps = Omit<ComponentPropsWithoutRef<"div">, "title"> & {
  tone?: AlertTone;
  title?: ReactNode;
  icon?: ReactNode;
  /** Something the person can do about it. */
  action?: ReactNode;
};

const toneIcon: Record<AlertTone, IconName> = {
  info: "infoCircle",
  success: "circleCheck",
  warning: "alertTriangle",
  danger: "alertCircle",
};

/**
 * Stays next to what it is about until it is solved. Errors interrupt the
 * screen reader; the rest wait for their turn.
 */
export function Alert({
  tone = "info",
  title,
  icon,
  action,
  className,
  children,
  ...rest
}: AlertProps) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cx("mn-alert", `mn-alert--${tone}`, className)}
      {...rest}
    >
      {icon ? <IconSlot>{icon}</IconSlot> : <Icon name={toneIcon[tone]} />}
      <div className="mn-alert__content">
        {title && <strong className="mn-alert__title">{title}</strong>}
        {children}
      </div>
      {action && <div className="mn-alert__action">{action}</div>}
    </div>
  );
}
