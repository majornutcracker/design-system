import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useLabels } from "../../theme/labels";
import { cx } from "../../utils/cx";
import { IconButton } from "../Button/Button";
import { Icon } from "../Icon/Icon";

export type SidePanelProps = Omit<
  ComponentPropsWithoutRef<"aside">,
  "aria-label"
> & {
  /** Title of the panel. */
  label: string;
  /** Keeps the label for screen readers only. */
  hideLabel?: boolean;
  /** Adds the close button. */
  onClose?: () => void;
  closeLabel?: string;
  /** Stays in view while the content scrolls. */
  footer?: ReactNode;
  /** In pixels, from 1024 px of screen on. */
  width?: number;
  /** Most the sheet takes below 1024 px, as a CSS length. */
  sheetHeight?: string;
};

/**
 * Filters, details or settings next to the content, without blocking it. Put
 * it in a flex container with that content: a row from 1024 px on and a column
 * below, where the panel becomes a sheet at the bottom that pushes the
 * content instead of covering it.
 */
export const SidePanel = forwardRef<HTMLElement, SidePanelProps>(
  function SidePanel(
    {
      label,
      hideLabel = false,
      onClose,
      closeLabel,
      footer,
      width,
      sheetHeight,
      className,
      style,
      children,
      ...rest
    },
    ref,
  ) {
    const labels = useLabels();
    const variables = {
      ...(width !== undefined && { "--mn-side-panel-width": `${width}px` }),
      ...(sheetHeight !== undefined && {
        "--mn-side-panel-height": sheetHeight,
      }),
    } as CSSProperties;

    return (
      <aside
        ref={ref}
        aria-label={label}
        className={cx("mn-side-panel", className)}
        style={{ ...variables, ...style }}
        {...rest}
      >
        {(!hideLabel || onClose) && (
          <div className="mn-side-panel__header">
            {!hideLabel && <h2 className="mn-side-panel__title">{label}</h2>}
            {onClose && (
              <IconButton
                size="sm"
                className="mn-side-panel__close"
                label={closeLabel ?? labels.close}
                onClick={onClose}
              >
                <Icon name="x" />
              </IconButton>
            )}
          </div>
        )}
        <div className="mn-side-panel__body">{children}</div>
        {footer && <div className="mn-side-panel__footer">{footer}</div>}
      </aside>
    );
  },
);
