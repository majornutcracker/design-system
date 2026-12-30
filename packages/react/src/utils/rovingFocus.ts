export type RovingKeys = {
  next: string;
  previous: string;
};

/**
 * Moves focus inside a composite widget (tabs, menu) following the ARIA
 * pattern: arrows wrap around, Home and End jump to the ends. Returns the
 * focused element, or `null` when the key does not move focus.
 */
export function moveFocus(
  key: string,
  items: HTMLElement[],
  { next, previous }: RovingKeys,
): HTMLElement | null {
  if (items.length === 0) {
    return null;
  }

  const current = items.indexOf(document.activeElement as HTMLElement);
  let index: number;

  switch (key) {
    case next:
      index = (current + 1) % items.length;
      break;
    case previous:
      index = current <= 0 ? items.length - 1 : current - 1;
      break;
    case "Home":
      index = 0;
      break;
    case "End":
      index = items.length - 1;
      break;
    default:
      return null;
  }

  const target = items[index] ?? null;
  target?.focus();

  return target;
}
