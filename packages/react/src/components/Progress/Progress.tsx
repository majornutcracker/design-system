import { useId, type ComponentPropsWithoutRef } from "react";
import { cx } from "../../utils/cx";

export type ProgressProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  /** What is moving forward. */
  label: string;
  /** Without it the bar moves on its own: nobody knows how much is left. */
  value?: number;
  max?: number;
  /** Text at the end of the row. By default, the percentage. */
  valueText?: string;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
  /** Only the bar, hidden from screen readers: nearby text already says it. */
  decorative?: boolean;
};

/** For work that takes a while. For a short wait, a `Spinner`. */
export function Progress({
  label,
  value,
  max = 100,
  valueText,
  hideLabel = false,
  decorative = false,
  className,
  ...rest
}: ProgressProps) {
  const labelId = useId();
  const known = value !== undefined;
  const current = Math.min(Math.max(value ?? 0, 0), max);
  const percent = max > 0 ? Math.round((current / max) * 100) : 0;
  const text = valueText ?? (known ? `${percent}%` : undefined);
  const showLabel = !hideLabel && !decorative;

  return (
    <div
      className={cx("mn-progress", className)}
      aria-hidden={decorative || undefined}
      {...rest}
    >
      {showLabel && (
        <div className="mn-progress__header">
          <span id={labelId} className="mn-progress__label">
            {label}
          </span>
          {text && (
            <span aria-hidden="true" className="mn-progress__value">
              {text}
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        className="mn-progress__track"
        {...(showLabel
          ? { "aria-labelledby": labelId }
          : { "aria-label": label })}
        {...(known && {
          "aria-valuemin": 0,
          "aria-valuemax": max,
          "aria-valuenow": current,
        })}
        aria-valuetext={text}
      >
        <div
          className={cx(
            "mn-progress__bar",
            !known && "mn-progress__bar--unknown",
          )}
          style={known ? { width: `${percent}%` } : undefined}
        />
      </div>
    </div>
  );
}
