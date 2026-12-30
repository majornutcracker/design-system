import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { useControllableState } from "../../utils/useControllableState";
import { FieldMessage, type FieldProps } from "../Field/FieldShell";

type ChoiceLabelProps = {
  label: ReactNode;
  help?: ReactNode;
};

type ChoiceShellProps = ChoiceLabelProps & {
  id?: string;
  disabled?: boolean;
  className?: string;
  children: (control: {
    id: string;
    "aria-labelledby": string;
    "aria-describedby": string | undefined;
  }) => ReactNode;
};

/** The whole row is the touch target, not only the box. */
function ChoiceShell({
  id,
  label,
  help,
  disabled = false,
  className,
  children,
}: ChoiceShellProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;

  return (
    <label
      htmlFor={controlId}
      className={cx("mn-choice", disabled && "mn-choice--disabled", className)}
    >
      {children({
        id: controlId,
        "aria-labelledby": `${controlId}-label`,
        "aria-describedby": help ? `${controlId}-help` : undefined,
      })}
      <span className="mn-choice__content">
        <span id={`${controlId}-label`}>{label}</span>
        {help && (
          <span id={`${controlId}-help`} className="mn-choice__help">
            {help}
          </span>
        )}
      </span>
    </label>
  );
}

type NativeInputProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "size" | "children"
>;

export type CheckboxProps = NativeInputProps &
  ChoiceLabelProps & {
    /** Some, but not all, of the items it groups are checked. */
    indeterminate?: boolean;
  };

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    { id, label, help, indeterminate = false, className, disabled, ...rest },
    forwardedRef,
  ) {
    const inputRef = useRef<HTMLInputElement | null>(null);

    // There is no HTML attribute for this state.
    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    return (
      <ChoiceShell {...{ id, label, help, disabled, className }}>
        {(control) => (
          <input
            ref={(node) => {
              inputRef.current = node;
              if (typeof forwardedRef === "function") {
                forwardedRef(node);
              } else if (forwardedRef) {
                forwardedRef.current = node;
              }
            }}
            type="checkbox"
            className="mn-check"
            disabled={disabled}
            {...rest}
            {...control}
          />
        )}
      </ChoiceShell>
    );
  },
);

export type SwitchProps = NativeInputProps & ChoiceLabelProps;

/** Turns something on or off right away, with no save button. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { id, label, help, className, disabled, ...rest },
  ref,
) {
  return (
    <ChoiceShell {...{ id, label, help, disabled, className }}>
      {(control) => (
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          className="mn-switch"
          disabled={disabled}
          {...rest}
          {...control}
        />
      )}
    </ChoiceShell>
  );
});

type RadioGroupContextValue = {
  name: string;
  value: string | null;
  disabled: boolean;
  select: (value: string) => void;
};

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export type RadioGroupProps = Omit<
  ComponentPropsWithoutRef<"fieldset">,
  "onChange" | "defaultValue"
> &
  FieldProps & {
    name?: string;
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string) => void;
  };

/** One option among a few, all in view. */
export function RadioGroup({
  label,
  help,
  error,
  optional = false,
  optionalLabel = "(optional)",
  name,
  value,
  defaultValue = null,
  onValueChange,
  disabled = false,
  className,
  children,
  ...rest
}: RadioGroupProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const [selected, setSelected] = useControllableState<string | null>({
    value,
    defaultValue,
    onChange: (next) => {
      if (next !== null) {
        onValueChange?.(next);
      }
    },
  });
  const context = useMemo(
    () => ({
      name: name ?? id,
      value: selected,
      disabled,
      select: setSelected,
    }),
    [name, id, selected, disabled, setSelected],
  );

  return (
    <fieldset
      role="radiogroup"
      className={cx("mn-field", className)}
      disabled={disabled}
      aria-describedby={error || help ? messageId : undefined}
      aria-invalid={error ? true : undefined}
      {...rest}
    >
      <legend className="mn-field__label">
        {label}
        {optional && (
          <span className="mn-field__optional"> {optionalLabel}</span>
        )}
      </legend>
      <RadioGroupContext.Provider value={context}>
        <div className="mn-choice-list">{children}</div>
      </RadioGroupContext.Provider>
      <FieldMessage id={messageId} help={help} error={error} />
    </fieldset>
  );
}

export type RadioProps = Omit<
  NativeInputProps,
  "name" | "value" | "checked" | "defaultChecked"
> &
  ChoiceLabelProps & {
    value: string;
  };

/** Goes inside a `RadioGroup`. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { id, label, help, value, className, disabled, onChange, ...rest },
  ref,
) {
  const group = useContext(RadioGroupContext);

  if (!group) {
    throw new Error("Radio must be used inside a RadioGroup.");
  }

  const isDisabled = disabled ?? group.disabled;

  return (
    <ChoiceShell {...{ id, label, help, className }} disabled={isDisabled}>
      {(control) => (
        <input
          ref={ref}
          type="radio"
          className="mn-check mn-check--radio"
          name={group.name}
          value={value}
          checked={group.value === value}
          disabled={isDisabled}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            onChange?.(event);
            group.select(value);
          }}
          {...rest}
          {...control}
        />
      )}
    </ChoiceShell>
  );
});
