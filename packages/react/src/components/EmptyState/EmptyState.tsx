import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { IconSlot } from "../Icon/Icon";

export type EmptyStateProps = Omit<ComponentPropsWithoutRef<"div">, "title"> & {
  title: ReactNode;
  /** Heading level that fits the page. */
  titleAs?: ElementType;
  /** `sm` for a narrow column. */
  size?: "sm" | "md";
  icon?: ReactNode;
  /** The next step. */
  action?: ReactNode;
};

/** Says why there is nothing here and what to do next. */
export function EmptyState({
  title,
  titleAs: Title = "h2",
  size = "md",
  icon,
  action,
  className,
  children,
  ...rest
}: EmptyStateProps) {
  return (
    <div
      className={cx("mn-empty", size === "sm" && "mn-empty--sm", className)}
      {...rest}
    >
      {icon && (
        <IconSlot size="lg" className="mn-empty__icon">
          {icon}
        </IconSlot>
      )}
      <Title className="mn-empty__title">{title}</Title>
      {children && <div className="mn-empty__description">{children}</div>}
      {action && <div className="mn-empty__action">{action}</div>}
    </div>
  );
}
