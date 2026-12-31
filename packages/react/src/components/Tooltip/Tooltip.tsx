import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
} from "react";
import { cx } from "../../utils/cx";
import { useFloating } from "../../utils/floating/useFloating";

type DescribedProps = {
  label?: unknown;
  "aria-describedby"?: string;
};

export type TooltipProps = {
  /** Short text. Never something the person cannot do without. */
  content: string;
  side?: "top" | "bottom";
  /** Milliseconds before it shows on hover. On focus there is no wait. */
  delay?: number;
  /** For the box around the element. */
  className?: string;
  /** One focusable element, usually an `IconButton`. */
  children: ReactElement<DescribedProps>;
};

/** Names a button that has no text. */
export function Tooltip({
  content,
  side = "top",
  delay = 400,
  className,
  children,
}: TooltipProps) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const rootRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const id = useId();

  useFloating({
    open,
    anchorRef: rootRef,
    floatingRef: tooltipRef,
    side,
    align: "center",
    gap: 8,
  });

  const show = (wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), wait);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) {
      return;
    }
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);

    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  // When it repeats the name of the button, reading it twice adds nothing.
  const repeatsLabel = children.props.label === content;

  return (
    <span
      ref={rootRef}
      className={cx("mn-tooltip-root", className)}
      onMouseEnter={() => show(delay)}
      onMouseLeave={hide}
      onFocus={(event) => {
        // Not after a click: the person already knows what it does.
        if (event.target.matches(":focus-visible")) {
          show(0);
        }
      }}
      onBlur={hide}
    >
      {cloneElement(children, {
        "aria-describedby":
          open && !repeatsLabel ? id : children.props["aria-describedby"],
      })}
      {open && (
        <span
          id={id}
          role="tooltip"
          ref={tooltipRef}
          className="mn-floating mn-tooltip"
        >
          {content}
        </span>
      )}
    </span>
  );
}
