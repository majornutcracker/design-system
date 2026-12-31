import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { Icon } from "../Icon/Icon";

export type SelectableListProps = ComponentPropsWithoutRef<"ul">;

/** Rows to press, such as projects or messages. */
export function SelectableList({ className, ...rest }: SelectableListProps) {
  // Safari drops the list semantics when there are no bullets.
  return (
    <ul role="list" className={cx("mn-selectable-list", className)} {...rest} />
  );
}

export type SelectableItemProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "title"
> & {
  title: ReactNode;
  /** Second line. */
  description?: ReactNode;
  /** What needs fixing, in a line of its own. */
  error?: ReactNode;
  /** At the end of the row, usually a `Badge`. */
  end?: ReactNode;
  /** The one on screen now. */
  current?: boolean;
  /** Shows an arrow: pressing it goes to another view. */
  arrow?: boolean;
  /** With `true` or `false` the row opens in place and shows `children`. */
  expanded?: boolean;
  /** Content below the row while it is `expanded`. */
  children?: ReactNode;
};

/** `className` goes to the row; every other attribute, to its button. */
export const SelectableItem = forwardRef<
  HTMLButtonElement,
  SelectableItemProps
>(function SelectableItem(
  {
    title,
    description,
    error,
    end,
    current = false,
    arrow = false,
    expanded,
    type = "button",
    className,
    children,
    ...rest
  },
  ref,
) {
  const contentId = useId();
  const canExpand = expanded !== undefined;

  return (
    <li
      className={cx(
        "mn-selectable",
        current && "mn-selectable--current",
        expanded && "mn-selectable--expanded",
        className,
      )}
    >
      <button
        ref={ref}
        type={type}
        className="mn-selectable__button"
        aria-current={current || undefined}
        aria-expanded={expanded}
        aria-controls={expanded ? contentId : undefined}
        {...rest}
      >
        <span className="mn-selectable__text">
          <span className="mn-selectable__title">{title}</span>
          {description && (
            <span className="mn-selectable__description">{description}</span>
          )}
          {error && (
            <span className="mn-selectable__error">
              <Icon name="alertCircle" size="sm" />
              {error}
            </span>
          )}
        </span>
        {end}
        {(arrow || canExpand) && (
          <Icon
            name={canExpand ? "chevronDown" : "chevronRight"}
            size="sm"
            className="mn-selectable__arrow"
          />
        )}
      </button>
      {expanded && (
        <div id={contentId} className="mn-selectable__content">
          {children}
        </div>
      )}
    </li>
  );
});
