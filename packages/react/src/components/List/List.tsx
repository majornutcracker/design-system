import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { IconSlot } from "../Icon/Icon";

export type ListProps = ComponentPropsWithoutRef<"ul">;

export function List({ className, ...rest }: ListProps) {
  // Safari drops the list semantics when there are no bullets.
  return <ul role="list" className={cx("mn-list", className)} {...rest} />;
}

export type ListItemProps = ComponentPropsWithoutRef<"li"> & {
  icon?: ReactNode;
  /** Secondary data at the end of the row. */
  meta?: ReactNode;
};

export function ListItem({
  icon,
  meta,
  className,
  children,
  ...rest
}: ListItemProps) {
  return (
    <li className={cx("mn-list__item", className)} {...rest}>
      {icon && <IconSlot>{icon}</IconSlot>}
      <div className="mn-list__content">{children}</div>
      {meta && <div className="mn-list__meta">{meta}</div>}
    </li>
  );
}
