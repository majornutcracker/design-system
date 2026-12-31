import type { ComponentPropsWithoutRef } from "react";
import { useLabels } from "../../theme/labels";
import { cx } from "../../utils/cx";

export type SpinnerProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  size?: "sm" | "lg";
  /** What is loading, for screen readers. */
  label?: string;
  /** Hides it from screen readers when nearby text already says it. */
  decorative?: boolean;
};

export function Spinner({
  size = "sm",
  label,
  decorative = false,
  className,
  ...rest
}: SpinnerProps) {
  const labels = useLabels();

  return (
    <span
      className={cx("mn-spinner", size === "lg" && "mn-spinner--lg", className)}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": label ?? labels.loading })}
      {...rest}
    />
  );
}
