import type { Theme } from "@majornutcracker/design-system-core";

/** Extra touch area for controls that look smaller than the minimum target. */
export function hitSlopFor(theme: Theme, visibleSize: number): number {
  return Math.max(0, (theme.size.targetMin - visibleSize) / 2);
}
