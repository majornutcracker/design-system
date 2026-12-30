import type { ComponentPropsWithoutRef } from "react";
import { cx } from "../../utils/cx";
import { Icon } from "../Icon/Icon";

export type TagProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  children: string;
  onRemove?: () => void;
  /** Accessible name of the remove button. */
  removeLabel?: string;
};

/** An active filter that can be removed. */
export function Tag({
  children,
  onRemove,
  removeLabel = `Remove ${children}`,
  className,
  ...rest
}: TagProps) {
  return (
    <span
      className={cx("mn-tag", onRemove && "mn-tag--removable", className)}
      {...rest}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          className="mn-tag__remove"
          aria-label={removeLabel}
          onClick={onRemove}
        >
          <Icon name="x" size="sm" />
        </button>
      )}
    </span>
  );
}
