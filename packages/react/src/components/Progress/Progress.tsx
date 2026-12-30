import { useId, type ComponentPropsWithoutRef } from "react";
import { cx } from "../../utils/cx";

export type ProgressProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children"
> & {
  /** What is moving forward. */
  label: string;
  value: number;
  max?: number;
  /** Text at the end of the row. By default, the percentage. */
  valueText?: string;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
};

/** For when it is known how much is left. Otherwise, a `Spinner`. */
export function Progress({
  label,
  value,
  max = 100,
  valueText,
  hideLabel = false,
  className,
  ...rest
}: ProgressProps) {
  const labelId = useId();
  const current = Math.min(Math.max(value, 0), max);
  const percent = max > 0 ? Math.round((current / max) * 100) : 0;
  const text = valueText ?? `${percent}%`;

  return (
    <div className={cx("mn-progress", className)} {...rest}>
      {!hideLabel && (
        <div className="mn-progress__header">
          <span id={labelId} className="mn-progress__label">
            {label}
          </span>
          <span aria-hidden="true" className="mn-progress__value">
            {text}
          </span>
        </div>
      )}
      <div
        role="progressbar"
        className="mn-progress__track"
        {...(hideLabel
          ? { "aria-label": label }
          : { "aria-labelledby": labelId })}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={current}
        aria-valuetext={text}
      >
        <div className="mn-progress__bar" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
