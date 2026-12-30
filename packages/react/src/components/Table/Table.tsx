import type { ComponentPropsWithoutRef } from "react";
import { cx } from "../../utils/cx";

export type TableProps = ComponentPropsWithoutRef<"table"> & {
  /** Accessible name of the table. */
  label: string;
};

/**
 * Takes native `<thead>`, `<tbody>` and `<tr>`. When it does not fit it
 * scrolls inside its own box, which the keyboard can reach.
 */
export function Table({ label, className, ...rest }: TableProps) {
  return (
    <div
      className="mn-table-scroll"
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <table
        aria-label={label}
        className={cx("mn-table", className)}
        {...rest}
      />
    </div>
  );
}

type NumericProps = {
  /** Right-aligned, with digits of the same width. */
  numeric?: boolean;
};

export type TableHeaderCellProps = ComponentPropsWithoutRef<"th"> &
  NumericProps;

export function TableHeaderCell({
  numeric = false,
  scope = "col",
  className,
  ...rest
}: TableHeaderCellProps) {
  return (
    <th
      scope={scope}
      className={cx(
        "mn-table__header",
        numeric && "mn-table__cell--numeric",
        className,
      )}
      {...rest}
    />
  );
}

export type TableCellProps = ComponentPropsWithoutRef<"td"> & NumericProps;

export function TableCell({
  numeric = false,
  className,
  ...rest
}: TableCellProps) {
  return (
    <td
      className={cx(
        "mn-table__cell",
        numeric && "mn-table__cell--numeric",
        className,
      )}
      {...rest}
    />
  );
}
