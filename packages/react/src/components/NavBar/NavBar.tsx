import {
  forwardRef,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { IconButton } from "../Button/Button";
import { Icon } from "../Icon/Icon";

export type NavBarProps = ComponentPropsWithoutRef<"header"> & {
  /** Logo, usually inside a link to the home page. */
  brand: ReactNode;
  /** `NavLink` elements. */
  children: ReactNode;
  /** The main action. One is enough. */
  action?: ReactNode;
  /** Accessible name of the navigation. */
  label?: string;
  openMenuLabel?: string;
  closeMenuLabel?: string;
};

/** Site header. Below 768 px the links fold into a menu. */
export function NavBar({
  brand,
  action,
  label = "Main",
  openMenuLabel = "Open menu",
  closeMenuLabel = "Close menu",
  className,
  children,
  ...rest
}: NavBarProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const linksId = useId();

  return (
    <header
      className={cx("mn-nav", open && "mn-nav--open", className)}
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
        aria-label={label}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) {
            setOpen(false);
          }
        }}
      >
        {children}
      </nav>
      {action && <div className="mn-nav__action">{action}</div>}
      <IconButton
        ref={toggleRef}
        className="mn-nav__toggle"
        size="lg"
        label={open ? closeMenuLabel : openMenuLabel}
        aria-expanded={open}
        aria-controls={linksId}
        onClick={() => setOpen(!open)}
      >
        <Icon name={open ? "x" : "menu"} />
      </IconButton>
    </header>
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
