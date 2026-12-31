import {
  useEffect,
  useId,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { useLabels } from "../../theme/labels";
import { cx } from "../../utils/cx";
import { IconButton } from "../Button/Button";
import { Icon } from "../Icon/Icon";

type DismissProps =
  | {
      /** `false` when the person has to choose one of the `actions`. */
      dismissible?: true;
      /** Asks to close: Escape, the close button or a click outside. */
      onClose: () => void;
    }
  | { dismissible: false; onClose?: undefined };

export type DialogProps = Omit<
  ComponentPropsWithoutRef<"dialog">,
  "open" | "onClose" | "onCancel" | "title"
> &
  DismissProps & {
    /** Keep the component mounted and change this: closing gives focus back. */
    open: boolean;
    /** Says what is going to happen. */
    title: ReactNode;
    /** Buttons. The main one goes last. They stay in view while the rest scrolls. */
    actions?: ReactNode;
    /** 360, 440 or 560 px wide. */
    size?: "sm" | "md" | "lg";
    /** Fills the screen on a phone, for long content. */
    fullScreenOnMobile?: boolean;
    /** `primary` when the content is what matters, not an explanation. */
    bodyTone?: "primary" | "secondary";
    /** `false` when a click outside must not lose what the person wrote. */
    closeOnOutsideClick?: boolean;
    closeLabel?: string;
  };

/**
 * Interrupts to decide something. Built on the native `<dialog>`, which traps
 * the focus, returns it on close and stays above everything without a portal.
 */
export function Dialog({
  open,
  dismissible = true,
  onClose,
  title,
  actions,
  size = "md",
  fullScreenOnMobile = false,
  bodyTone = "secondary",
  closeOnOutsideClick = true,
  closeLabel,
  className,
  children,
  ...rest
}: DialogProps) {
  const labels = useLabels();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const pressedOutside = useRef(false);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && !dialog?.open) {
      dialog?.showModal();
    } else if (!open && dialog?.open) {
      dialog.close();
    }
  }, [open]);

  // A body that scrolls takes the focus, so the keyboard can move it. Without
  // dependencies: its content changes too.
  useEffect(() => {
    const body = bodyRef.current;

    if (body && body.scrollHeight > body.clientHeight) {
      body.tabIndex = 0;
    } else {
      body?.removeAttribute("tabindex");
    }
  });

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={cx(
        "mn-dialog",
        size !== "md" && `mn-dialog--${size}`,
        fullScreenOnMobile && "mn-dialog--full-screen",
        className,
      )}
      onCancel={(event) => {
        // File inputs inside also send `cancel`, and theirs bubbles.
        if (event.target === event.currentTarget) {
          event.preventDefault();
          onClose?.();
        }
      }}
      onClose={(event) => {
        // The browser can close it on its own; tell the owner of `open`.
        if (open && event.target === event.currentTarget) {
          if (dismissible) {
            onClose?.();
          } else {
            event.currentTarget.showModal();
          }
        }
      }}
      onPointerDown={(event) => {
        pressedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        // The content fills the box, so only the backdrop hits the element
        // itself. Selecting text and releasing outside does not count.
        if (
          closeOnOutsideClick &&
          pressedOutside.current &&
          event.target === event.currentTarget
        ) {
          onClose?.();
        }
      }}
      {...rest}
    >
      {open && (
        <div className="mn-dialog__box">
          <div className="mn-dialog__header">
            <h2 id={titleId} className="mn-dialog__title">
              {title}
            </h2>
            {dismissible && (
              <IconButton
                size="sm"
                label={closeLabel ?? labels.close}
                onClick={onClose}
              >
                <Icon name="x" />
              </IconButton>
            )}
          </div>
          <div
            ref={bodyRef}
            className={cx(
              "mn-dialog__body",
              bodyTone === "primary" && "mn-dialog__body--primary",
            )}
          >
            {children}
          </div>
          {actions && <div className="mn-dialog__actions">{actions}</div>}
        </div>
      )}
    </dialog>
  );
}
