import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import type { ControlSize } from "@majornutcracker/design-system-core";
import { cx } from "../../utils/cx";
import { Icon, IconSlot } from "../Icon/Icon";
import { FieldShell, type FieldProps } from "./FieldShell";

type OwnFieldProps = FieldProps & {
  size?: ControlSize;
};

function inputClass(size: ControlSize): string {
  return cx("mn-input", size !== "md" && `mn-input--${size}`);
}

/** `className` goes to the wrapper; every other attribute, to the control. */
export type TextFieldProps = Omit<ComponentPropsWithoutRef<"input">, "size"> &
  OwnFieldProps & {
    startIcon?: ReactNode;
  };

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      id,
      label,
      help,
      error,
      optional,
      optionalLabel,
      size = "md",
      startIcon,
      type = "text",
      className,
      "aria-describedby": describedBy,
      ...rest
    },
    ref,
  ) {
    return (
      <FieldShell
        {...{ id, label, help, error, optional, optionalLabel, className }}
        describedBy={describedBy}
      >
        {(control) => (
          <span
            className={cx(
              "mn-input-wrap",
              Boolean(startIcon) && "mn-input-wrap--start",
            )}
          >
            {startIcon && <IconSlot>{startIcon}</IconSlot>}
            <input
              ref={ref}
              type={type}
              className={inputClass(size)}
              {...rest}
              {...control}
            />
          </span>
        )}
      </FieldShell>
    );
  },
);

export type TextAreaProps = ComponentPropsWithoutRef<"textarea"> & FieldProps;

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea(
    {
      id,
      label,
      help,
      error,
      optional,
      optionalLabel,
      className,
      "aria-describedby": describedBy,
      ...rest
    },
    ref,
  ) {
    return (
      <FieldShell
        {...{ id, label, help, error, optional, optionalLabel, className }}
        describedBy={describedBy}
      >
        {(control) => (
          <textarea
            ref={ref}
            className="mn-input mn-input--multiline"
            {...rest}
            {...control}
          />
        )}
      </FieldShell>
    );
  },
);

export type SelectProps = Omit<ComponentPropsWithoutRef<"select">, "size"> &
  OwnFieldProps;

/** Native select: `<option>` elements go as children. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      id,
      label,
      help,
      error,
      optional,
      optionalLabel,
      size = "md",
      className,
      "aria-describedby": describedBy,
      ...rest
    },
    ref,
  ) {
    return (
      <FieldShell
        {...{ id, label, help, error, optional, optionalLabel, className }}
        describedBy={describedBy}
      >
        {(control) => (
          <span className="mn-input-wrap mn-input-wrap--end">
            <select
              ref={ref}
              className={inputClass(size)}
              {...rest}
              {...control}
            />
            <Icon name="chevronDown" />
          </span>
        )}
      </FieldShell>
    );
  },
);
