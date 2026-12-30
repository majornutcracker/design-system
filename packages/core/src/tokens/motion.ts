/** Control points of a cubic Bézier curve: `[x1, y1, x2, y2]`. */
export type CubicBezier = readonly [number, number, number, number];

export type MotionTokens = {
  /** Milliseconds. */
  duration: Record<"fast" | "base" | "slow", number>;
  easing: Record<"standard" | "exit", CubicBezier>;
};

export const motion: MotionTokens = {
  duration: { fast: 120, base: 200, slow: 320 },
  easing: { standard: [0.2, 0, 0, 1], exit: [0.4, 0, 1, 1] },
};
