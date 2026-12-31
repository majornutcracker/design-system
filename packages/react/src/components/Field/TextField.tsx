import {
  forwardRef,
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import type { ControlSize } from "@majornutcracker/design-system-core";
import { useLabels } from "../../theme/labels";
import { cx } from "../../utils/cx";
import { useIsomorphicLayoutEffect } from "../../utils/useIsomorphicLayoutEffect";
import { useMergedRef } from "../../utils/useMergedRef";
import { Icon, IconSlot } from "../Icon/Icon";
import { FieldShell, type FieldProps } from "./FieldShell";
import { useTextLength } from "./useTextLength";

type OwnFieldProps = FieldProps & {
  size?: ControlSize;
};

type CountProps = {
  /** Counts the characters up to this number. It warns, but cuts nothing. */
  maxCount?: number;
};

function inputClass(size: ControlSize, ...extra: Array<string | false>) {
  return cx("mn-input", size !== "md" && `mn-input--${size}`, ...extra);
}

/** `className` goes to the wrapper; every other attribute, to the control. */
export type TextFieldProps = Omit<ComponentPropsWithoutRef<"input">, "size"> &
  OwnFieldProps &
  CountProps & {
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    /** Adds a button that empties the field, while it has something. */
    onClear?: () => void;
    clearLabel?: string;
  };

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      id,
      label,
      hideLabel,
      help,
      error,
      optional,
      optionalLabel,
      size = "md",
      maxCount,
      startIcon,
      endIcon,
      onClear,
      clearLabel,
      type = "text",
      className,
      value,
      defaultValue,
      disabled,
      onChange,
      "aria-describedby": describedBy,
      ...rest
    },
    forwardedRef,
  ) {
    const labels = useLabels();
    const inputRef = useRef<HTMLInputElement>(null);
    const ref = useMergedRef(inputRef, forwardedRef);
    const [length, updateLength] = useTextLength(value, defaultValue);
    const showClear = onClear !== undefined && length > 0 && !disabled;

    return (
      <FieldShell
        {...{ id, label, hideLabel, help, error, optional, optionalLabel }}
        className={className}
        describedBy={describedBy}
        count={maxCount === undefined ? undefined : { length, max: maxCount }}
      >
        {(control) => (
          <span
            className={cx(
              "mn-input-wrap",
              Boolean(startIcon) && "mn-input-wrap--start",
              Boolean(endIcon || onClear) && "mn-input-wrap--end",
            )}
          >
            {startIcon && <IconSlot>{startIcon}</IconSlot>}
            <input
              ref={ref}
              type={type}
              className={inputClass(size)}
              value={value}
              defaultValue={defaultValue}
              disabled={disabled}
              onChange={(event) => {
                updateLength(event.target.value);
                onChange?.(event);
              }}
              {...rest}
              {...control}
            />
            {showClear ? (
              <button
                type="button"
                className="mn-input__clear"
                aria-label={clearLabel ?? labels.clear}
                onClick={() => {
                  if (value === undefined && inputRef.current) {
                    inputRef.current.value = "";
                    updateLength("");
                  }
                  onClear();
                  inputRef.current?.focus();
                }}
              >
                <Icon name="x" size="sm" />
              </button>
            ) : (
              endIcon && (
                <IconSlot className="mn-input__end-icon">{endIcon}</IconSlot>
              )
            )}
          </span>
        )}
      </FieldShell>
    );
  },
);

export type TextAreaProps = ComponentPropsWithoutRef<"textarea"> &
  OwnFieldProps &
  CountProps & {
    /** Starts at `rows` and grows with the text. */
    autoGrow?: boolean;
  };

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea(
    {
      id,
      label,
      hideLabel,
      help,
      error,
      optional,
      optionalLabel,
      size = "md",
      maxCount,
      autoGrow = false,
      rows = autoGrow ? 1 : undefined,
      className,
      value,
      defaultValue,
      onChange,
      "aria-describedby": describedBy,
      ...rest
    },
    forwardedRef,
  ) {
    const textAreaRef = useRef<HTMLTextAreaElement>(null);
    const ref = useMergedRef(textAreaRef, forwardedRef);
    const [length, updateLength] = useTextLength(value, defaultValue);

    // Without dependencies: the text also changes from outside.
    useIsomorphicLayoutEffect(() => {
      if (autoGrow && textAreaRef.current) {
        fitToText(textAreaRef.current);
      }
    });

    // The same text takes other lines in another width or font.
    useEffect(() => {
      const textArea = textAreaRef.current;

      if (!autoGrow || !textArea || typeof ResizeObserver === "undefined") {
        return;
      }
      let width = textArea.offsetWidth;
      const observer = new ResizeObserver(() => {
        if (textArea.offsetWidth !== width) {
          width = textArea.offsetWidth;
          fitToText(textArea);
        }
      });
      observer.observe(textArea);
      void document.fonts?.ready.then(() => fitToText(textArea));

      return () => observer.disconnect();
    }, [autoGrow]);

    return (
      <FieldShell
        {...{ id, label, hideLabel, help, error, optional, optionalLabel }}
        className={className}
        describedBy={describedBy}
        count={maxCount === undefined ? undefined : { length, max: maxCount }}
      >
        {(control) => (
          <textarea
            ref={ref}
            rows={rows}
            className={inputClass(
              size,
              "mn-input--multiline",
              autoGrow && "mn-input--auto-grow",
            )}
            value={value}
            defaultValue={defaultValue}
            onChange={(event) => {
              updateLength(event.target.value);
              if (autoGrow) {
                fitToText(event.target);
              }
              onChange?.(event);
            }}
            {...rest}
            {...control}
          />
        )}
      </FieldShell>
    );
  },
);

function fitToText(textArea: HTMLTextAreaElement) {
  textArea.style.height = "auto";
  const borders = textArea.offsetHeight - textArea.clientHeight;
  textArea.style.height = `${textArea.scrollHeight + borders}px`;
}

export type SelectProps = Omit<ComponentPropsWithoutRef<"select">, "size"> &
  OwnFieldProps & {
    /** `ghost` has no border, for a toolbar. */
    variant?: "outline" | "ghost";
  };

/** Native select: `<option>` elements go as children. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      id,
      label,
      hideLabel,
      help,
      error,
      optional,
      optionalLabel,
      size = "md",
      variant = "outline",
      className,
      "aria-describedby": describedBy,
      ...rest
    },
    ref,
  ) {
    return (
      <FieldShell
        {...{ id, label, hideLabel, help, error, optional, optionalLabel }}
        className={className}
        describedBy={describedBy}
      >
        {(control) => (
          <span className="mn-input-wrap mn-input-wrap--end">
            <select
              ref={ref}
              className={inputClass(
                size,
                "mn-input--select",
                variant === "ghost" && "mn-input--ghost",
              )}
              {...rest}
              {...control}
            />
            <Icon name="chevronDown" className="mn-input__end-icon" />
          </span>
        )}
      </FieldShell>
    );
  },
);
