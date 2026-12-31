import type { RefObject } from "react";
import { useIsomorphicLayoutEffect } from "../useIsomorphicLayoutEffect";
import { placeFloating, type FloatingOptions } from "./placeFloating";

type UseFloatingOptions = Partial<FloatingOptions> & {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  /** Needs the class `mn-floating`. */
  floatingRef: RefObject<HTMLElement | null>;
  /** Sets `--mn-floating-width`, for the CSS of the element. */
  width?: number | "trigger";
};

/**
 * Keeps an element next to its anchor while it is open. As a native
 * popover it goes in the top layer: no scroll container cuts it and it shows
 * above dialogs, without a portal. Without support, it is still `fixed`.
 */
export function useFloating({
  open,
  anchorRef,
  floatingRef,
  side = "bottom",
  align = "start",
  gap = 4,
  width,
}: UseFloatingOptions) {
  useIsomorphicLayoutEffect(() => {
    const anchor = anchorRef.current;
    const floating = floatingRef.current;

    if (!open || !anchor || !floating) {
      return;
    }

    const place = () => {
      // The real height is measured without the limit of the last position.
      const { scrollTop } = floating;
      floating.style.removeProperty("--mn-floating-room");
      if (width !== undefined) {
        floating.style.setProperty(
          "--mn-floating-width",
          `${width === "trigger" ? anchor.offsetWidth : width}px`,
        );
      }
      const { clientWidth, clientHeight } = document.documentElement;
      const position = placeFloating(
        anchor.getBoundingClientRect(),
        { width: floating.offsetWidth, height: floating.offsetHeight },
        { width: clientWidth, height: clientHeight },
        { side, align, gap },
      );
      floating.style.setProperty("--mn-floating-room", `${position.room}px`);
      floating.style.top = `${position.top}px`;
      floating.style.left = `${position.left}px`;
      floating.scrollTop = scrollTop;
    };
    const placeOnScroll = (event: Event) => {
      if (!floating.contains(event.target as Node)) {
        place();
      }
    };

    // Set here and not in the markup: jsdom and old browsers would hide the
    // element, or ignore it, with no way to show it.
    const isPopover = typeof floating.showPopover === "function";
    if (isPopover) {
      floating.popover = "manual";
      floating.showPopover();
    }
    place();
    const observer =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(place);
    observer?.observe(floating);
    observer?.observe(anchor);
    window.addEventListener("scroll", placeOnScroll, true);
    window.addEventListener("resize", place);

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", placeOnScroll, true);
      window.removeEventListener("resize", place);
      if (isPopover && floating.isConnected) {
        floating.hidePopover();
      }
    };
  }, [open, anchorRef, floatingRef, side, align, gap, width]);
}
