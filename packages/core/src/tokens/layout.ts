/** Minimum widths. Below `md`, large text uses its `compact` size. */
export const breakpoint = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

export type BreakpointKey = keyof typeof breakpoint;
export type BreakpointTokens = Record<BreakpointKey, number>;

/** Stacking order (`z-index`). */
export const layer = {
  sticky: 100,
  menu: 200,
  dialog: 300,
  toast: 400,
} as const;

export type LayerKey = keyof typeof layer;
export type LayerTokens = Record<LayerKey, number>;
