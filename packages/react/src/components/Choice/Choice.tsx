import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { useMergedRef } from "../../utils/useMergedRef";
import { RadioField, useRadioInput, type RadioFieldProps } from "./radio";

export type ChoiceSize = "sm" | "md";
export type ChoiceVariant = "plain" | "card" | "row";

const RadioStyleContext = createContext<{
  size: ChoiceSize;
  variant: ChoiceVariant;
}>({ size: "md", variant: "plain" });

type ChoiceLabelProps = {
  label: ReactNode;
  help?: ReactNode;
};

type ChoiceSizeProps = {
  /** `sm` for tight spaces: 14 px text. */
  size?: ChoiceSize;
};

type ChoiceShellProps = ChoiceLabelProps &
  ChoiceSizeProps & {
    variant?: ChoiceVariant;
    checked?: boolean;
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
  size = "md",
  variant = "plain",
  checked = false,
  disabled = false,
  className,
  children,
}: ChoiceShellProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;

  return (
    <label
      htmlFor={controlId}
      className={cx(
        "mn-choice",
        size === "sm" && "mn-choice--sm",
        variant !== "plain" && `mn-choice--${variant}`,
        checked && "mn-choice--checked",
        disabled && "mn-choice--disabled",
        className,
      )}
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
  ChoiceLabelProps &
  ChoiceSizeProps & {
    /** Some, but not all, of the items it groups are checked. */
    indeterminate?: boolean;
  };

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      id,
      label,
      help,
      size = "md",
      indeterminate = false,
      className,
      disabled,
      ...rest
    },
    forwardedRef,
  ) {
    const inputRef = useRef<HTMLInputElement>(null);
    const ref = useMergedRef(inputRef, forwardedRef);

    // There is no HTML attribute for this state.
    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    return (
      <ChoiceShell {...{ id, label, help, size, disabled, className }}>
        {(control) => (
          <input
            ref={ref}
            type="checkbox"
            className={cx("mn-check", size === "sm" && "mn-check--sm")}
            disabled={disabled}
            {...rest}
            {...control}
          />
        )}
      </ChoiceShell>
    );
  },
);

export type SwitchProps = NativeInputProps & ChoiceLabelProps & ChoiceSizeProps;

/** Turns something on or off right away, with no save button. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { id, label, help, size = "md", className, disabled, ...rest },
  ref,
) {
  return (
    <ChoiceShell {...{ id, label, help, size, disabled, className }}>
      {(control) => (
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          className={cx("mn-switch", size === "sm" && "mn-switch--sm")}
          disabled={disabled}
          {...rest}
          {...control}
        />
      )}
    </ChoiceShell>
  );
});

export type RadioGroupProps = RadioFieldProps & {
  size?: ChoiceSize;
  /** `card` and `row` take the full width and can be pressed anywhere. */
  variant?: ChoiceVariant;
};

/** One option among a few, all in view. */
export function RadioGroup({
  size = "md",
  variant = "plain",
  children,
  ...rest
}: RadioGroupProps) {
  const style = useMemo(() => ({ size, variant }), [size, variant]);

  return (
    <RadioStyleContext.Provider value={style}>
      <RadioField
        listClassName={cx(
          "mn-choice-list",
          variant !== "plain" && `mn-choice-list--${variant}`,
        )}
        {...rest}
      >
        {children}
      </RadioField>
    </RadioStyleContext.Provider>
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
  const input = useRadioInput("Radio", { value, disabled, onChange });
  const { size, variant } = useContext(RadioStyleContext);

  return (
    <ChoiceShell
      {...{ id, label, help, className, size, variant }}
      disabled={input.disabled}
      checked={input.checked}
    >
      {(control) => (
        <input
          ref={ref}
          className={cx(
            "mn-check mn-check--radio",
            size === "sm" && "mn-check--sm",
          )}
          {...input}
          {...rest}
          {...control}
        />
      )}
    </ChoiceShell>
  );
});
