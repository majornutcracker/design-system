import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { useLabels, withName } from "../../theme/labels";
import { cx } from "../../utils/cx";
import { useFloating } from "../../utils/floating/useFloating";
import { useOutsidePress } from "../../utils/useOutsidePress";
import { Icon } from "../Icon/Icon";

export type InfoTipProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children"
> & {
  /** What the help is about. Screen readers hear "Help: …". */
  about: string;
  side?: "top" | "bottom";
  /** The explanation. Text only: nothing in it can be pressed. */
  children: ReactNode;
};

/**
 * Explains something next to it. Unlike a `Tooltip`, its text is information:
 * it opens on touch too and screen readers always have it.
 */
export function InfoTip({
  about,
  side = "bottom",
  className,
  children,
  ...rest
}: InfoTipProps) {
  const labels = useLabels();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const bubbleRef = useRef<HTMLSpanElement>(null);
  const id = useId();
  const close = useCallback(() => setOpen(false), []);

  useFloating({
    open,
    anchorRef: rootRef,
    floatingRef: bubbleRef,
    side,
    align: "center",
    gap: 6,
  });
  useOutsidePress(open, rootRef, close);

  // On hover the focus is somewhere else, so the key is heard in the document.
  useEffect(() => {
    if (!open) {
      return;
    }
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };
    document.addEventListener("keydown", closeOnEscape);

    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open, close]);

  return (
    <span
      ref={rootRef}
      className={cx("mn-info-tip", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={close}
      {...rest}
    >
      <button
        type="button"
        className="mn-info-tip__button"
        aria-label={withName(labels.help, about)}
        aria-describedby={id}
        onFocus={() => setOpen(true)}
        onBlur={close}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            // Only the help: a dialog around it stays open.
            event.preventDefault();
            event.stopPropagation();
            close();
          }
        }}
      >
        <Icon name="infoCircle" size="sm" />
      </button>
      {/* Always in the page, because it describes the button. */}
      <span
        ref={bubbleRef}
        id={id}
        role="tooltip"
        hidden={!open}
        className="mn-floating mn-tooltip"
      >
        {children}
      </span>
    </span>
  );
}
