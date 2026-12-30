import type { ComponentPropsWithoutRef, ElementType } from "react";
import type { TextVariant } from "@majornutcracker/design-system-core";
import { cx } from "../../utils/cx";

export type TextTone = "inherit" | "primary" | "secondary" | "tertiary";

export type TextProps = Omit<ComponentPropsWithoutRef<"p">, "color"> & {
  variant?: TextVariant;
  /** `inherit` keeps the color of the container. */
  tone?: TextTone;
  /** Element to render. Pick the heading level by structure, not by size. */
  as?: ElementType;
};

const variantClass: Record<TextVariant, string> = {
  display: "mn-text--display",
  headingXl: "mn-text--heading-xl",
  headingLg: "mn-text--heading-lg",
  headingMd: "mn-text--heading-md",
  headingSm: "mn-text--heading-sm",
  bodyLg: "mn-text--body-lg",
  body: "mn-text--body",
  bodySm: "mn-text--body-sm",
  label: "mn-text--label",
  caption: "mn-text--caption",
  code: "mn-text--code",
};

const defaultElement: Record<TextVariant, ElementType> = {
  display: "h1",
  headingXl: "h1",
  headingLg: "h2",
  headingMd: "h3",
  headingSm: "h4",
  bodyLg: "p",
  body: "p",
  bodySm: "p",
  label: "span",
  caption: "span",
  code: "code",
};

export function Text({
  variant = "body",
  tone = "inherit",
  as,
  className,
  ...rest
}: TextProps) {
  const Component = as ?? defaultElement[variant];

  return (
    <Component
      className={cx(
        "mn-text",
        variantClass[variant],
        tone !== "inherit" && `mn-text--tone-${tone}`,
        className,
      )}
      {...rest}
    />
  );
}
