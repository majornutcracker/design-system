import {
  cloneElement,
  useCallback,
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { useFloating } from "../../utils/floating/useFloating";
import { useControllableState } from "../../utils/useControllableState";
import { useOutsidePress } from "../../utils/useOutsidePress";

type TriggerProps = {
  onClick?: (event: MouseEvent<HTMLElement>) => void;
};

export type PopoverProps = {
  /** A `Button` or `IconButton` that opens it. */
  trigger: ReactElement<TriggerProps>;
  /** Accessible name of the box. */
  label: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: "top" | "bottom";
  /** Side of the trigger the box lines up with. */
  align?: "start" | "center" | "end";
  /** In pixels, or the one of the trigger. On a phone it takes the screen. */
  width?: number | "trigger";
  className?: string;
  /** Any content. As a function, it receives how to close the box. */
  children: ReactNode | ((popover: { close: () => void }) => ReactNode);
};

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled, [type="hidden"]), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

/** The first control. Among radios, the chosen one, as the Tab key does. */
function firstFocusable(panel: HTMLElement): HTMLElement {
  const first = panel.querySelector<HTMLElement>(FOCUSABLE);

  if (first instanceof HTMLInputElement && first.type === "radio") {
    return panel.querySelector<HTMLElement>("input:checked") ?? first;
  }

  return first ?? panel;
}

/**
 * A box with free content next to a button, without blocking the page. For a
 * list of actions use `Menu`; to interrupt, `Dialog`.
 */
export function Popover({
  trigger,
  label,
  open: controlledOpen,
  onOpenChange,
  side = "bottom",
  align = "start",
  width = 320,
  className,
  children,
}: PopoverProps) {
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: false,
    onChange: onOpenChange,
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const dismiss = useCallback(() => setOpen(false), [setOpen]);
  const closeAndRestoreFocus = useCallback(() => {
    setOpen(false);
    rootRef.current
      ?.querySelector<HTMLElement>('[aria-haspopup="dialog"]')
      ?.focus();
  }, [setOpen]);

  useFloating({
    open,
    anchorRef: rootRef,
    floatingRef: panelRef,
    side,
    align,
    width,
  });
  useOutsidePress(open, rootRef, dismiss);

  useEffect(() => {
    if (open && panelRef.current) {
      firstFocusable(panelRef.current).focus({ preventScroll: true });
    }
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={cx("mn-popover-root", className)}
      onKeyDown={(event: KeyboardEvent) => {
        if (event.key === "Escape" && open) {
          // Only this box: a dialog around it stays open.
          event.preventDefault();
          event.stopPropagation();
          closeAndRestoreFocus();
        }
      }}
      onBlur={(event) => {
        // Tab went on to the rest of the page.
        const next = event.relatedTarget;
        if (open && next && !event.currentTarget.contains(next)) {
          dismiss();
        }
      }}
    >
      {cloneElement(trigger, {
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-controls": open ? panelId : undefined,
        onClick: (event: MouseEvent<HTMLElement>) => {
          trigger.props.onClick?.(event);
          if (open) {
            closeAndRestoreFocus();
          } else {
            setOpen(true);
          }
        },
      } as TriggerProps)}
      {open && (
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-label={label}
          tabIndex={-1}
          className="mn-floating mn-popover"
        >
          {typeof children === "function"
            ? children({ close: closeAndRestoreFocus })
            : children}
        </div>
      )}
    </div>
  );
}
