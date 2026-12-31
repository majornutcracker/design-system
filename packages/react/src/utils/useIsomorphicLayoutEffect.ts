import { useEffect, useLayoutEffect } from "react";

/** React 18 warns about `useLayoutEffect` on the server, where it never runs. */
export const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;
