import {
  Children,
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
  | "primary"
  | "accent"
  | "secondary"
  | "ghost"
  | "danger"
  /** Deletes something, but it is not the main action. */
  | "dangerOutline"
  /** Adds one more to a list. */
  | "dashed";
export type ButtonSize = ControlSize;

type ButtonStyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Takes the full width of the container. */
  block?: boolean;
};

type ButtonLayoutProps = {
  /** Lets a long text take several lines. By default it is cut with "…". */
  wrap?: boolean;
  /** Lines up the text of a `ghost` button with what is above or below. */
  flush?: "start" | "end";
};

type ButtonContentProps = {
  startIcon?: ReactNode;
  endIcon?: ReactNode;
};

function buttonClass(
  {
    variant = "primary",
    size = "md",
    block = false,
    wrap = false,
    flush,
  }: ButtonStyleProps & ButtonLayoutProps,
  ...extra: Array<string | false | undefined>
): string {
  return cx(
    "mn-btn",
    variant === "dangerOutline"
      ? "mn-btn--danger-outline"
      : `mn-btn--${variant}`,
    size !== "md" && `mn-btn--${size}`,
    block && "mn-btn--block",
    wrap && "mn-btn--wrap",
    flush && `mn-btn--flush-${flush}`,
    ...extra,
  );
}

/** Only an element of its own can cut the text with "…". */
function ButtonLabel({ children }: { children: ReactNode }) {
  const isText = Children.toArray(children).every(
    (child) => typeof child === "string" || typeof child === "number",
  );

  return isText ? <span className="mn-btn__label">{children}</span> : children;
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
  ButtonLayoutProps &
  ButtonContentProps &
  LoadingProps;

/** Does something. If it goes to another page, use `ButtonLink`. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant,
      size,
      block,
      wrap,
      flush,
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
        className={buttonClass(
          { variant, size, block, wrap, flush },
          className,
        )}
        {...rest}
        {...loadingAttributes(loading, onClick)}
      >
        {loading ? (
          <Spinner decorative />
        ) : (
          startIcon && <IconSlot>{startIcon}</IconSlot>
        )}
        <ButtonLabel>{children}</ButtonLabel>
        {endIcon && !loading && <IconSlot>{endIcon}</IconSlot>}
      </button>
    );
  },
);

export type ButtonLinkProps = ComponentPropsWithoutRef<"a"> &
  ButtonStyleProps &
  ButtonLayoutProps &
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
      wrap,
      flush,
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
        className={buttonClass(
          { variant, size, block, wrap, flush },
          className,
        )}
        {...rest}
      >
        {startIcon && <IconSlot>{startIcon}</IconSlot>}
        <ButtonLabel>{children}</ButtonLabel>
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
    /** For a button that turns something on and off. */
    pressed?: boolean;
  };

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    {
      label,
      variant = "ghost",
      size,
      loading = false,
      pressed,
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
        aria-pressed={pressed}
        aria-label={label}
        className={buttonClass(
          { variant, size },
          "mn-btn--icon",
          pressed && "mn-btn--pressed",
          className,
        )}
        {...rest}
        {...loadingAttributes(loading, onClick)}
      >
        {loading ? <Spinner decorative /> : <IconSlot>{children}</IconSlot>}
      </button>
    );
  },
);
