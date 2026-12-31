import {
  cloneElement,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ElementType,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { useFloating } from "../../utils/floating/useFloating";
import { useOutsidePress } from "../../utils/useOutsidePress";
import { moveFocus } from "../../utils/rovingFocus";
import { IconSlot } from "../Icon/Icon";

const MenuContext = createContext<(() => void) | null>(null);

type TriggerProps = {
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
};

export type MenuProps = {
  /** A `Button` or `IconButton` that opens the menu. */
  trigger: ReactElement<TriggerProps>;
  /** Accessible name of the menu. */
  label: string;
  /** Side of the trigger the menu lines up with. */
  align?: "start" | "end";
  className?: string;
  /** `MenuItem` and `MenuSeparator` elements. */
  children: ReactNode;
};

type FocusTarget = "first" | "last";

/** Keeps minor actions out of the way. */
export function Menu({
  trigger,
  label,
  align = "start",
  className,
  children,
}: MenuProps) {
  // Which end takes the focus, or `null` while it is closed.
  const [openAt, setOpenAt] = useState<FocusTarget | null>(null);
  const open = openAt !== null;
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const items = () => [
    ...(menuRef.current?.querySelectorAll<HTMLElement>(
      '[role="menuitem"]:not(:disabled)',
    ) ?? []),
  ];

  const closeAndRestoreFocus = useCallback(() => {
    setOpenAt(null);
    rootRef.current
      ?.querySelector<HTMLElement>('[aria-haspopup="menu"]')
      ?.focus();
  }, []);

  useFloating({ open, anchorRef: rootRef, floatingRef: menuRef, align });

  useEffect(() => {
    if (openAt) {
      items()
        .at(openAt === "last" ? -1 : 0)
        ?.focus();
    }
  }, [openAt]);

  useOutsidePress(
    open,
    rootRef,
    useCallback(() => setOpenAt(null), []),
  );

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      // Only the menu: a dialog around it stays open.
      event.preventDefault();
      event.stopPropagation();
      closeAndRestoreFocus();
      return;
    }
    if (event.key === "Tab") {
      setOpenAt(null);
      return;
    }
    if (event.key === " " && event.target instanceof HTMLAnchorElement) {
      // Space does nothing on a link, but it does on an item of a menu.
      event.preventDefault();
      event.target.click();
      return;
    }

    const moved = moveFocus(event.key, items(), {
      next: "ArrowDown",
      previous: "ArrowUp",
    });

    if (moved) {
      event.preventDefault();
    } else if (event.key.length === 1 && event.key !== " ") {
      focusByLetter(event.key, items());
    }
  };

  return (
    <div ref={rootRef} className={cx("mn-menu-root", className)}>
      {cloneElement(trigger, {
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": open ? menuId : undefined,
        onClick: (event: MouseEvent<HTMLElement>) => {
          trigger.props.onClick?.(event);
          setOpenAt(open ? null : "first");
        },
        onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
          trigger.props.onKeyDown?.(event);
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpenAt(event.key === "ArrowUp" ? "last" : "first");
          }
        },
      } as TriggerProps)}
      {open && (
        <MenuContext.Provider value={closeAndRestoreFocus}>
          <div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-label={label}
            className="mn-floating mn-menu"
            onKeyDown={handleMenuKeyDown}
          >
            {children}
          </div>
        </MenuContext.Provider>
      )}
    </div>
  );
}

/** Jumps to the next item that starts with the letter, wrapping around. */
function focusByLetter(letter: string, items: HTMLElement[]) {
  const current = items.indexOf(document.activeElement as HTMLElement);
  const ordered = [...items.slice(current + 1), ...items.slice(0, current + 1)];

  ordered
    .find((item) =>
      item.textContent?.trim().toLowerCase().startsWith(letter.toLowerCase()),
    )
    ?.focus();
}

export type MenuItemProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "onSelect" | "onClick"
> & {
  onSelect?: () => void;
  icon?: ReactNode;
  /** For example, the one of a link that opens another tab. */
  endIcon?: ReactNode;
  /** With an address, the item is a link. */
  href?: string;
  target?: string;
  rel?: string;
  /** Router link, such as the one of Next.js. Used with `href`. */
  as?: ElementType;
  /** `danger` for what deletes something. Ask for confirmation afterwards. */
  tone?: "default" | "danger";
};

export function MenuItem({
  onSelect,
  icon,
  endIcon,
  href,
  as: LinkComponent = "a",
  tone = "default",
  className,
  children,
  ...rest
}: MenuItemProps) {
  const close = useContext(MenuContext);

  const Component: ElementType = href === undefined ? "button" : LinkComponent;

  return (
    <Component
      {...(href === undefined ? { type: "button" } : { href })}
      role="menuitem"
      tabIndex={-1}
      className={cx(
        "mn-menu__item",
        tone === "danger" && "mn-menu__item--danger",
        className,
      )}
      onClick={() => {
        // Close first: `onSelect` may open a dialog that takes the focus.
        close?.();
        onSelect?.();
      }}
      {...rest}
    >
      {icon && <IconSlot>{icon}</IconSlot>}
      <span className="mn-menu__label">{children}</span>
      {endIcon && <IconSlot size="sm">{endIcon}</IconSlot>}
    </Component>
  );
}

export function MenuSeparator() {
  return <div role="separator" className="mn-menu__separator" />;
}
