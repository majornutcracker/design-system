import type { ComponentPropsWithoutRef } from "react";
import { useLabels, withName } from "../../theme/labels";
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
  removeLabel,
  className,
  ...rest
}: TagProps) {
  const labels = useLabels();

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
          aria-label={removeLabel ?? withName(labels.remove, children)}
          onClick={onRemove}
        >
          <Icon name="x" size="sm" />
        </button>
      )}
    </span>
  );
}
