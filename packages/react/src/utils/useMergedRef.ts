import { useCallback, type ForwardedRef, type RefObject } from "react";

/** Lets a component keep its own ref while it forwards the one it receives. */
export function useMergedRef<T>(
  ownRef: RefObject<T | null>,
  forwardedRef: ForwardedRef<T>,
): (node: T | null) => void {
  return useCallback(
    (node) => {
      ownRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    },
    [ownRef, forwardedRef],
  );
}
