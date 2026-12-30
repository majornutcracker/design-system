export type PageRangeItem = number | "gap";

/**
 * Pages to show: the first, the last and the neighbors of the current one.
 * A gap never hides a single page, because the number takes the same room.
 */
export function pageRange(page: number, pageCount: number): PageRangeItem[] {
  const visible = new Set([1, page - 1, page, page + 1, pageCount]);

  if (page <= 4) {
    [2, 3].forEach((value) => visible.add(value));
  }
  if (page >= pageCount - 3) {
    [pageCount - 2, pageCount - 1].forEach((value) => visible.add(value));
  }

  const pages = [...visible]
    .filter((value) => value >= 1 && value <= pageCount)
    .sort((a, b) => a - b);

  return pages.flatMap((value, index): PageRangeItem[] => {
    const previous = pages[index - 1];

    return previous !== undefined && value - previous > 1
      ? ["gap", value]
      : [value];
  });
}
