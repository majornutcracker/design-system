import { useEffect, type RefObject } from "react";

/** Calls `onPress` when a press starts outside the element. */
export function useOutsidePress(
  active: boolean,
  ref: RefObject<HTMLElement | null>,
  onPress: () => void,
) {
  useEffect(() => {
    if (!active) {
      return;
    }
    const handlePress = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        onPress();
      }
    };
    document.addEventListener("pointerdown", handlePress);

    return () => document.removeEventListener("pointerdown", handlePress);
  }, [active, ref, onPress]);
}
