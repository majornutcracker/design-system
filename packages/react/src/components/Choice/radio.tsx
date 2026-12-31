import {
  createContext,
  useContext,
  useId,
  useMemo,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";
import { cx } from "../../utils/cx";
import { useControllableState } from "../../utils/useControllableState";
import { FieldLabel, FieldMessage, type FieldProps } from "../Field/FieldShell";

type RadioContextValue = {
  name: string;
  value: string | null;
  disabled: boolean;
  select: (value: string) => void;
};

const RadioContext = createContext<RadioContextValue | null>(null);

export const RadioProvider = RadioContext.Provider;

export type RadioStateProps = {
  name?: string;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
};

/** State shared by everything that chooses one option among a few. */
export function useRadioState({
  name,
  value,
  defaultValue = null,
  onValueChange,
  disabled = false,
}: RadioStateProps): RadioContextValue {
  const id = useId();
  const [selected, select] = useControllableState<string | null>({
    value,
    defaultValue,
    onChange: (next) => {
      if (next !== null) {
        onValueChange?.(next);
      }
    },
  });

  return useMemo(
    () => ({ name: name ?? id, value: selected, disabled, select }),
    [name, id, selected, disabled, select],
  );
}

type RadioInputProps = {
  value: string;
  disabled?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
};

/** Props of the native radio of an option. */
export function useRadioInput(
  component: string,
  { value, disabled, onChange }: RadioInputProps,
) {
  const group = useContext(RadioContext);

  if (!group) {
    throw new Error(`${component} must be used inside its group.`);
  }

  return {
    type: "radio" as const,
    name: group.name,
    value,
    checked: group.value === value,
    disabled: disabled ?? group.disabled,
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      onChange?.(event);
      group.select(value);
    },
  };
}

export type RadioFieldProps = Omit<
  ComponentPropsWithoutRef<"fieldset">,
  "onChange" | "defaultValue"
> &
  FieldProps &
  RadioStateProps;

/** The `fieldset` around the options: name, message and state. */
export function RadioField({
  label,
  hideLabel = false,
  help,
  error,
  optional,
  optionalLabel,
  name,
  value,
  defaultValue,
  onValueChange,
  disabled,
  className,
  listClassName,
  listStyle,
  children,
  ...rest
}: RadioFieldProps & { listClassName: string; listStyle?: CSSProperties }) {
  const messageId = `${useId()}-message`;
  const state = useRadioState({
    name,
    value,
    defaultValue,
    onValueChange,
    disabled,
  });

  return (
    <fieldset
      role="radiogroup"
      className={cx("mn-field", className)}
      disabled={disabled}
      aria-describedby={error || help ? messageId : undefined}
      aria-invalid={error ? true : undefined}
      {...rest}
    >
      <legend className={hideLabel ? "mn-sr-only" : "mn-field__label"}>
        <FieldLabel {...{ label, optional, optionalLabel }} />
      </legend>
      <RadioProvider value={state}>
        <div className={listClassName} style={listStyle}>
          {children}
        </div>
      </RadioProvider>
      <FieldMessage id={messageId} help={help} error={error} />
    </fieldset>
  );
}
