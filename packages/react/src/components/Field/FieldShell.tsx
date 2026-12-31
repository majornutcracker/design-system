import { useId, type ReactNode } from "react";
import { useLabels } from "../../theme/labels";
import { cx } from "../../utils/cx";
import { Icon } from "../Icon/Icon";

export type FieldProps = {
  /** A placeholder does not replace it. */
  label: ReactNode;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
  help?: ReactNode;
  /** Says what is missing and how to fix it. Replaces `help`. */
  error?: ReactNode;
  /** Marks the field as optional. Required fields carry no mark. */
  optional?: boolean;
  optionalLabel?: string;
};

export type FieldControlProps = {
  id: string;
  "aria-describedby": string | undefined;
  "aria-invalid": true | undefined;
};

type FieldShellProps = FieldProps & {
  id?: string;
  describedBy?: string;
  /** Characters written and the most there should be. */
  count?: { length: number; max: number };
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
};

/** Label, message and the ARIA wiring shared by every form field. */
export function FieldShell({
  id,
  label,
  hideLabel = false,
  help,
  error,
  optional,
  optionalLabel,
  describedBy,
  count,
  className,
  children,
}: FieldShellProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = `${controlId}-message`;
  const countId = `${controlId}-count`;
  const hasMessage = Boolean(error || help);

  return (
    <div className={cx("mn-field", className)}>
      <div className="mn-field__header">
        <label
          className={hideLabel ? "mn-sr-only" : "mn-field__label"}
          htmlFor={controlId}
        >
          <FieldLabel {...{ label, optional, optionalLabel }} />
        </label>
        {count && (
          <span
            id={countId}
            className={cx(
              "mn-field__count",
              count.length > count.max && "mn-field__count--over",
            )}
          >
            {count.length} / {count.max}
          </span>
        )}
      </div>
      {children({
        id: controlId,
        "aria-describedby":
          cx(describedBy, count && countId, hasMessage && messageId) ||
          undefined,
        "aria-invalid": error ? true : undefined,
      })}
      <FieldMessage id={messageId} help={help} error={error} />
    </div>
  );
}

export function FieldLabel({
  label,
  optional = false,
  optionalLabel,
}: Pick<FieldProps, "label" | "optional" | "optionalLabel">) {
  const labels = useLabels();

  return (
    <>
      {label}
      {optional && (
        <span className="mn-field__optional">
          {" "}
          {optionalLabel ?? labels.optional}
        </span>
      )}
    </>
  );
}

/** Stays in the page while empty, so a new error is announced. */
export function FieldMessage({
  id,
  help,
  error,
}: {
  id?: string;
  help?: ReactNode;
  error?: ReactNode;
}) {
  return (
    <div id={id} aria-live="polite">
      {error ? (
        <span className="mn-field__error">
          <Icon name="alertCircle" size="sm" />
          <span>{error}</span>
        </span>
      ) : (
        help && <span className="mn-field__help">{help}</span>
      )}
    </div>
  );
}

export type FieldErrorProps = {
  /** For the `aria-describedby` of the control. */
  id?: string;
  /** Without it nothing shows. Keep the component mounted all the same. */
  children?: ReactNode;
};

/** The error of a field, for a control that is not one of the package. */
export function FieldError({ id, children }: FieldErrorProps) {
  return <FieldMessage id={id} error={children} />;
}
