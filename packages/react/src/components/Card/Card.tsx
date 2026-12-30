import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementType,
} from "react";
import { cx } from "../../utils/cx";

export type CardVariant = "outline" | "quiet" | "inverse";

export type CardProps = ComponentPropsWithoutRef<"div"> & {
  variant?: CardVariant;
  as?: ElementType;
};

export function Card({
  variant = "outline",
  as: Component = "div",
  className,
  ...rest
}: CardProps) {
  return (
    <Component
      className={cx(
        "mn-card",
        variant !== "outline" && `mn-card--${variant}`,
        className,
      )}
      {...rest}
    />
  );
}

export type CardLinkProps = ComponentPropsWithoutRef<"a"> & {
  /** Router link, such as the one of Next.js. */
  as?: ElementType;
};

/** The whole card is one link: keep other links and buttons out of it. */
export const CardLink = forwardRef<HTMLAnchorElement, CardLinkProps>(
  function CardLink({ as: Component = "a", className, ...rest }, ref) {
    return (
      <Component
        ref={ref}
        className={cx("mn-card mn-card--link", className)}
        {...rest}
      />
    );
  },
);
