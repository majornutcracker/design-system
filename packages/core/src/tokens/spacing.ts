/** Multiples of 4 px: `spacing[4]` is 16. */
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  6: 24,
  8: 32,
  12: 48,
  16: 64,
  24: 96,
  32: 128,
} as const;

export type SpacingKey = keyof typeof spacing;
export type SpacingTokens = Record<SpacingKey, number>;
