import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { useLabels } from "../../theme/labels";
import { cx } from "../../utils/cx";
import { Icon } from "../Icon/Icon";

export type BreadcrumbsProps = ComponentPropsWithoutRef<"nav"> & {
  /** Accessible name of the navigation. */
  label?: string;
  /** `Breadcrumb` elements, from the top level to the current page. */
  children: ReactNode;
};

/** Worth it from three levels on. */
export function Breadcrumbs({
  label,
  className,
  children,
  ...rest
}: BreadcrumbsProps) {
  const labels = useLabels();

  return (
    <nav
      aria-label={label ?? labels.breadcrumbs}
      className={className}
      {...rest}
    >
      <ol className="mn-breadcrumbs" role="list">
        {children}
      </ol>
    </nav>
  );
}

export type BreadcrumbProps = ComponentPropsWithoutRef<"a"> & {
  /** Router link, such as the one of Next.js. */
  as?: ElementType;
};

/** Without `href` it is the current page. */
export function Breadcrumb({
  as: Component = "a",
  href,
  className,
  children,
  ...rest
}: BreadcrumbProps) {
  return (
    <li className="mn-breadcrumbs__item">
      {href === undefined ? (
        <span aria-current="page" className={className}>
          {children}
        </span>
      ) : (
        <>
          <Component
            href={href}
            className={cx("mn-breadcrumbs__link", className)}
            {...rest}
          >
            {children}
          </Component>
          <Icon name="chevronRight" size="sm" />
        </>
      )}
    </li>
  );
}
