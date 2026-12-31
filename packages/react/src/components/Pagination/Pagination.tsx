import type {
  ComponentPropsWithoutRef,
  ElementType,
  MouseEvent,
  ReactNode,
} from "react";
import { useLabels } from "../../theme/labels";
import { cx } from "../../utils/cx";
import { Icon } from "../Icon/Icon";
import { pageRange } from "./pageRange";

export type PaginationProps = Omit<
  ComponentPropsWithoutRef<"nav">,
  "children"
> & {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  /** Address of each page. With it, the pages are links. */
  getHref?: (page: number) => string;
  onPageChange?: (page: number) => void;
  /** Router link, such as the one of Next.js. Used with `getHref`. */
  as?: ElementType;
  /** Accessible name of the navigation. */
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
};

export function Pagination({
  page,
  pageCount,
  getHref,
  onPageChange,
  as: LinkComponent = "a",
  label,
  previousLabel,
  nextLabel,
  className,
  ...rest
}: PaginationProps) {
  const labels = useLabels();
  const renderPage = (
    target: number,
    content: ReactNode,
    accessibleName?: string,
  ) => {
    const shared = {
      className: "mn-page",
      "aria-label": accessibleName,
      "aria-current": target === page ? ("page" as const) : undefined,
      onClick: (event: MouseEvent) => {
        // Cmd or Ctrl + click opens a link in another tab: this page stays.
        if (!event.metaKey && !event.ctrlKey) {
          onPageChange?.(target);
        }
      },
    };

    if (target < 1 || target > pageCount) {
      return (
        <button type="button" {...shared} disabled>
          {content}
        </button>
      );
    }

    return getHref ? (
      <LinkComponent href={getHref(target)} {...shared}>
        {content}
      </LinkComponent>
    ) : (
      <button type="button" {...shared}>
        {content}
      </button>
    );
  };

  return (
    <nav
      aria-label={label ?? labels.pagination}
      className={className}
      {...rest}
    >
      <ul className="mn-pages" role="list">
        <li>
          {renderPage(
            page - 1,
            <Icon name="chevronLeft" />,
            previousLabel ?? labels.previousPage,
          )}
        </li>
        {pageRange(page, pageCount).map((item, index) => (
          <li
            key={item === "gap" ? `gap-${index}` : item}
            className={cx(item !== page && "mn-pages__optional")}
          >
            {item === "gap" ? (
              <span className="mn-page mn-page--gap">…</span>
            ) : (
              renderPage(item, item)
            )}
          </li>
        ))}
        <li>
          {renderPage(
            page + 1,
            <Icon name="chevronRight" />,
            nextLabel ?? labels.nextPage,
          )}
        </li>
      </ul>
    </nav>
  );
}
