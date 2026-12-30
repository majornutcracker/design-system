import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementType,
  type MouseEvent,
  type ReactNode,
} from "react";
import type { ControlSize } from "@majornutcracker/design-system-core";
import { cx } from "../../utils/cx";
import { IconSlot } from "../Icon/Icon";
import { Spinner } from "../Spinner/Spinner";

export type ButtonVariant =
  "primary" | "accent" | "secondary" | "ghost" | "danger";
export type ButtonSize = ControlSize;

type ButtonStyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Takes the full width of the container. */
  block?: boolean;
};

type ButtonContentProps = {
  startIcon?: ReactNode;
  endIcon?: ReactNode;
};

function buttonClass(
  { variant = "primary", size = "md", block = false }: ButtonStyleProps,
  ...extra: Array<string | false | undefined>
): string {
  return cx(
    "mn-btn",
    `mn-btn--${variant}`,
    size !== "md" && `mn-btn--${size}`,
    block && "mn-btn--block",
    ...extra,
  );
}

type LoadingProps = {
  /** Shows a spinner and ignores clicks without losing focus. */
  loading?: boolean;
};

/**
 * `aria-disabled` instead of `disabled`: a disabled button drops the focus,
 * which would throw keyboard users back to the top of the page.
 */
function loadingAttributes(
  loading: boolean,
  onClick: ((event: MouseEvent<HTMLButtonElement>) => void) | undefined,
) {
  if (!loading) {
    return { onClick };
  }

  return {
    "aria-busy": true,
    "aria-disabled": true,
    onClick: (event: MouseEvent<HTMLButtonElement>) => event.preventDefault(),
  } as const;
}

export type ButtonProps = ComponentPropsWithoutRef<"button"> &
  ButtonStyleProps &
  ButtonContentProps &
  LoadingProps;

/** Does something. If it goes to another page, use `ButtonLink`. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant,
      size,
      block,
      startIcon,
      endIcon,
      loading = false,
      type = "button",
      className,
      onClick,
      children,
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={buttonClass({ variant, size, block }, className)}
        {...rest}
        {...loadingAttributes(loading, onClick)}
      >
        {loading ? (
          <Spinner decorative />
        ) : (
          startIcon && <IconSlot>{startIcon}</IconSlot>
        )}
        {children}
        {endIcon && !loading && <IconSlot>{endIcon}</IconSlot>}
      </button>
    );
  },
);

export type ButtonLinkProps = ComponentPropsWithoutRef<"a"> &
  ButtonStyleProps &
  ButtonContentProps & {
    /** Router link, such as the one of Next.js. */
    as?: ElementType;
  };

/** A link that looks like a button. */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  function ButtonLink(
    {
      as: Component = "a",
      variant,
      size,
      block,
      startIcon,
      endIcon,
      className,
      children,
      ...rest
    },
    ref,
  ) {
    return (
      <Component
        ref={ref}
        className={buttonClass({ variant, size, block }, className)}
        {...rest}
      >
        {startIcon && <IconSlot>{startIcon}</IconSlot>}
        {children}
        {endIcon && <IconSlot>{endIcon}</IconSlot>}
      </Component>
    );
  },
);

export type IconButtonProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "aria-label"
> &
  Omit<ButtonStyleProps, "block"> &
  LoadingProps & {
    /** Accessible name: the icon alone says nothing to a screen reader. */
    label: string;
    /** The icon. */
    children: ReactNode;
  };

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    {
      label,
      variant = "ghost",
      size,
      loading = false,
      type = "button",
      className,
      onClick,
      children,
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        aria-label={label}
        className={buttonClass({ variant, size }, "mn-btn--icon", className)}
        {...rest}
        {...loadingAttributes(loading, onClick)}
      >
        {loading ? <Spinner decorative /> : <IconSlot>{children}</IconSlot>}
      </button>
    );
  },
);
