import {
  Children,
  Fragment,
  forwardRef,
  isValidElement,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
} from "react";
import { useLabels } from "../../theme/labels";
import { cx } from "../../utils/cx";
import { IconButton } from "../Button/Button";
import { Icon } from "../Icon/Icon";

export type NavBarProps = ComponentPropsWithoutRef<"header"> & {
  /** Usually a `Logo`. */
  brand: ReactNode;
  /** `NavLink` elements. */
  children: ReactNode;
  /** The main action. One is enough. */
  action?: ReactNode;
  /** Accessible name of the navigation. */
  label?: string;
  openMenuLabel?: string;
  closeMenuLabel?: string;
  /** `overlay` goes on top of a full-screen picture or scene. */
  variant?: "solid" | "overlay";
};

/**
 * Site header. Below 768 px the links fold into a menu, unless there is only
 * one and no `action`: that one fits.
 */
export function NavBar({
  brand,
  action,
  label,
  openMenuLabel,
  closeMenuLabel,
  variant = "solid",
  className,
  children,
  ...rest
}: NavBarProps) {
  const labels = useLabels();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const linksId = useId();
  const folds = Boolean(action) || !isSingle(children);

  return (
    <header
      className={cx(
        "mn-nav",
        variant === "overlay" && "mn-nav--overlay",
        folds ? open && "mn-nav--open" : "mn-nav--flat",
        className,
      )}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
      {...rest}
    >
      <div className="mn-nav__brand">{brand}</div>
      <nav
        id={linksId}
        className="mn-nav__links"
        aria-label={label ?? labels.navigation}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) {
            setOpen(false);
          }
        }}
      >
        {children}
      </nav>
      {action && <div className="mn-nav__action">{action}</div>}
      {folds && (
        <IconButton
          ref={toggleRef}
          className="mn-nav__toggle"
          size="lg"
          label={
            open
              ? (closeMenuLabel ?? labels.closeMenu)
              : (openMenuLabel ?? labels.openMenu)
          }
          aria-expanded={open}
          aria-controls={linksId}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "x" : "menu"} />
        </IconButton>
      )}
    </header>
  );
}

/** A fragment may hold several links, so it does not count as one. */
function isSingle(children: ReactNode): boolean {
  const [first, ...others] = Children.toArray(children);

  return (
    others.length === 0 && !(isValidElement(first) && first.type === Fragment)
  );
}

export type NavLinkProps = ComponentPropsWithoutRef<"a"> & {
  /** The page that is open now. */
  current?: boolean;
  /** Router link, such as the one of Next.js. */
  as?: ElementType;
};

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  function NavLink(
    { as: Component = "a", current = false, className, ...rest },
    ref,
  ) {
    return (
      <Component
        ref={ref}
        className={cx("mn-nav__link", className)}
        aria-current={current ? "page" : undefined}
        {...rest}
      />
    );
  },
);
