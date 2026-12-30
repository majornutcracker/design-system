import { useId, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Icon } from "../Icon/Icon";

export type FieldProps = {
  /** Always visible: a placeholder does not replace it. */
  label: ReactNode;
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
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
};

/** Label, message and the ARIA wiring shared by every form field. */
export function FieldShell({
  id,
  label,
  help,
  error,
  optional = false,
  optionalLabel = "(optional)",
  describedBy,
  className,
  children,
}: FieldShellProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = `${controlId}-message`;
  const hasMessage = Boolean(error || help);

  return (
    <div className={cx("mn-field", className)}>
      <label className="mn-field__label" htmlFor={controlId}>
        {label}
        {optional && (
          <span className="mn-field__optional"> {optionalLabel}</span>
        )}
      </label>
      {children({
        id: controlId,
        "aria-describedby":
          cx(describedBy, hasMessage && messageId) || undefined,
        "aria-invalid": error ? true : undefined,
      })}
      <FieldMessage id={messageId} help={help} error={error} />
    </div>
  );
}

/** Stays in the page while empty, so a new error is announced. */
export function FieldMessage({
  id,
  help,
  error,
}: {
  id: string;
  help?: ReactNode;
  error?: ReactNode;
}) {
  return (
    <div id={id} aria-live="polite">
      {error ? (
        <span className="mn-field__error">
          <Icon name="alertCircle" size="sm" />
          {error}
        </span>
      ) : (
        help && <span className="mn-field__help">{help}</span>
      )}
    </div>
  );
}
