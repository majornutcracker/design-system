import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import { RadioProvider, useRadioInput, useRadioState } from "../Choice/radio";
import { IconSlot } from "../Icon/Icon";
import { InfoTip } from "../InfoTip/InfoTip";
import { Tooltip } from "../Tooltip/Tooltip";

export type SegmentedControlProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "onChange" | "defaultValue"
> & {
  label: string;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
  /** Explanation, in an `InfoTip` next to the label. */
  info?: ReactNode;
  name?: string;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  size?: "sm" | "md";
  /** Takes the full width, shared out among the segments. */
  block?: boolean;
  /** `Segment` elements, from two to five. */
  children: ReactNode;
};

/**
 * One option among a few, for a view or a setting that changes right away.
 * With radios inside: the arrows move and choose. With longer options use a
 * `RadioGroup`; to switch parts of a page, `Tabs`.
 */
export function SegmentedControl({
  label,
  hideLabel = false,
  info,
  name,
  value,
  defaultValue,
  onValueChange,
  disabled,
  size = "md",
  block = false,
  className,
  children,
  ...rest
}: SegmentedControlProps) {
  const labelId = useId();
  const state = useRadioState({
    name,
    value,
    defaultValue,
    onValueChange,
    disabled,
  });

  return (
    <div
      className={cx(
        "mn-segmented",
        size === "sm" && "mn-segmented--sm",
        block && "mn-segmented--block",
        className,
      )}
      {...rest}
    >
      <div className={hideLabel ? "mn-sr-only" : "mn-segmented__header"}>
        <span id={labelId} className="mn-segmented__label">
          {label}
        </span>
        {info && !hideLabel && <InfoTip about={label}>{info}</InfoTip>}
      </div>
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        aria-disabled={disabled || undefined}
        className="mn-segmented__track"
      >
        <RadioProvider value={state}>{children}</RadioProvider>
      </div>
    </div>
  );
}

export type SegmentProps = {
  value: string;
  label: string;
  /** Shows only the icon, with the label in a tooltip. */
  hideLabel?: boolean;
  icon?: ReactNode;
  /** Shows a dot and says this to screen readers: "With changes". */
  mark?: string;
  disabled?: boolean;
  className?: string;
};

/** Goes inside a `SegmentedControl`. */
export function Segment(props: SegmentProps) {
  return props.hideLabel ? (
    <Tooltip content={props.label} className="mn-segment-tip">
      <SegmentOption {...props} />
    </Tooltip>
  ) : (
    <SegmentOption {...props} />
  );
}

function SegmentOption({
  value,
  label,
  hideLabel = false,
  icon,
  mark,
  disabled,
  className,
}: SegmentProps) {
  const input = useRadioInput("Segment", { value, disabled });

  return (
    <label className={cx("mn-segment", className)}>
      <input className="mn-cover-input" {...input} />
      <span className="mn-segment__face">
        {icon && <IconSlot size="sm">{icon}</IconSlot>}
        <span className={hideLabel ? "mn-sr-only" : "mn-segment__label"}>
          {label}
        </span>
        {mark && (
          <span className="mn-segment__mark">
            <span className="mn-sr-only">{mark}</span>
          </span>
        )}
      </span>
    </label>
  );
}
