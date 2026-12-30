import {
  useEffect,
  useId,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { IconButton } from "../Button/Button";
import { Icon } from "../Icon/Icon";

export type DialogProps = Omit<
  ComponentPropsWithoutRef<"dialog">,
  "open" | "onClose" | "onCancel" | "title"
> & {
  /** Keep the component mounted and change this: closing gives focus back. */
  open: boolean;
  /** Asks to close: Escape, the close button or a click outside. */
  onClose: () => void;
  /** Says what is going to happen. */
  title: ReactNode;
  /** Buttons. The main one goes last. */
  actions?: ReactNode;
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
  onClose,
  title,
  actions,
  closeOnOutsideClick = true,
  closeLabel = "Close",
  className,
  children,
  ...rest
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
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

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={cx("mn-dialog", className)}
      onCancel={(event) => {
        // File inputs inside also send `cancel`, and theirs bubbles.
        if (event.target === event.currentTarget) {
          event.preventDefault();
          onClose();
        }
      }}
      onClose={(event) => {
        // The browser can close it on its own; tell the owner of `open`.
        if (open && event.target === event.currentTarget) {
          onClose();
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
          onClose();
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
            <IconButton size="sm" label={closeLabel} onClick={onClose}>
              <Icon name="x" />
            </IconButton>
          </div>
          <div className="mn-dialog__body">{children}</div>
          {actions && <div className="mn-dialog__actions">{actions}</div>}
        </div>
      )}
    </dialog>
  );
}
