import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { useControllableState } from "../../utils/useControllableState";
import { Icon } from "../Icon/Icon";

export type CollapsibleListProps = ComponentPropsWithoutRef<"ul">;

/** Things the person adds, sorts and removes. */
export function CollapsibleList({ className, ...rest }: CollapsibleListProps) {
  // Safari drops the list semantics when there are no bullets.
  return (
    <ul
      role="list"
      className={cx("mn-collapsible-list", className)}
      {...rest}
    />
  );
}

export type CollapsibleItemProps = Omit<
  ComponentPropsWithoutRef<"li">,
  "title"
> & {
  title: ReactNode;
  /** What it does, in one line. */
  summary?: ReactNode;
  /** Icon or thumbnail, 32 px high. */
  media?: ReactNode;
  /** Usually a `Badge`, next to the title. */
  badge?: ReactNode;
  /** `IconButton` elements to move or remove it, outside the main button. */
  actions?: ReactNode;
  /** Something inside needs fixing. Replaces `summary`. */
  error?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/**
 * Closed, it is a row; open, it shows its fields. For text to read use
 * `Accordion`.
 */
export const CollapsibleItem = forwardRef<HTMLLIElement, CollapsibleItemProps>(
  function CollapsibleItem(
    {
      title,
      summary,
      media,
      badge,
      actions,
      error,
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      className,
      children,
      ...rest
    },
    ref,
  ) {
    const [open, setOpen] = useControllableState({
      value: controlledOpen,
      defaultValue: defaultOpen,
      onChange: onOpenChange,
    });
    const contentId = useId();

    return (
      <li
        ref={ref}
        className={cx(
          "mn-collapsible",
          open && "mn-collapsible--open",
          Boolean(error) && "mn-collapsible--error",
          className,
        )}
        {...rest}
      >
        <div className="mn-collapsible__row">
          <button
            type="button"
            className="mn-collapsible__toggle"
            aria-expanded={open}
            aria-controls={open ? contentId : undefined}
            onClick={() => setOpen(!open)}
          >
            <Icon name="chevronRight" size="sm" />
            {media && (
              <span aria-hidden="true" className="mn-collapsible__media">
                {media}
              </span>
            )}
            <span className="mn-collapsible__text">
              <span className="mn-collapsible__heading">
                <span className="mn-collapsible__title">{title}</span>
                {badge}
              </span>
              {(error || summary) && (
                <span className="mn-collapsible__summary">
                  {error || summary}
                </span>
              )}
            </span>
          </button>
          {actions && <div className="mn-collapsible__actions">{actions}</div>}
        </div>
        {open && (
          <div id={contentId} className="mn-collapsible__content">
            {children}
          </div>
        )}
      </li>
    );
  },
);
