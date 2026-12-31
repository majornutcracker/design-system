import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useLabels } from "../../theme/labels";
import { cx } from "../../utils/cx";
import { IconButton } from "../Button/Button";
import { Icon, IconSlot, type IconName } from "../Icon/Icon";

export type AlertTone = "info" | "success" | "warning" | "danger";

export type AlertProps = Omit<ComponentPropsWithoutRef<"div">, "title"> & {
  tone?: AlertTone;
  title?: ReactNode;
  icon?: ReactNode;
  /** Something the person can do about it. */
  action?: ReactNode;
  /** `banner` goes from side to side, under the bar of an app. */
  variant?: "box" | "banner";
  /** Adds a close button. The alert goes when you stop rendering it. */
  onClose?: () => void;
  closeLabel?: string;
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
  variant = "box",
  onClose,
  closeLabel,
  className,
  children,
  ...rest
}: AlertProps) {
  const labels = useLabels();

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cx(
        "mn-alert",
        `mn-alert--${tone}`,
        variant === "banner" && "mn-alert--banner",
        className,
      )}
      {...rest}
    >
      {icon ? <IconSlot>{icon}</IconSlot> : <Icon name={toneIcon[tone]} />}
      <div className="mn-alert__content">
        {title && <strong className="mn-alert__title">{title}</strong>}
        {children}
      </div>
      {action && <div className="mn-alert__action">{action}</div>}
      {onClose && (
        <IconButton
          size="sm"
          className="mn-alert__close"
          label={closeLabel ?? labels.close}
          onClick={onClose}
        >
          <Icon name="x" />
        </IconButton>
      )}
    </div>
  );
}
