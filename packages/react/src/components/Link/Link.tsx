import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementType,
} from "react";
import { cx } from "../../utils/cx";

export type LinkProps = ComponentPropsWithoutRef<"a"> & {
  /** Keeps the color of the text around it, for footers and dense lists. */
  quiet?: boolean;
  /** Router link, such as the one of Next.js. */
  as?: ElementType;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { as: Component = "a", quiet = false, className, ...rest },
  ref,
) {
  return (
    <Component
      ref={ref}
      className={cx("mn-link", quiet && "mn-link--quiet", className)}
      {...rest}
    />
  );
});
