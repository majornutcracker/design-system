import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import { cx } from "../../utils/cx";

export type SkeletonProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
};

/**
 * Holds the place of the content that is coming. Screen readers skip it: put
 * `aria-busy` on the region that is loading.
 */
export function Skeleton({
  width,
  height,
  className,
  style,
  ...rest
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cx("mn-skeleton", className)}
      style={{ width, height, ...style }}
      {...rest}
    />
  );
}
