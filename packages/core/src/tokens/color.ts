/**
 * Raw palette. Components never read it: they use the semantic colors of the
 * theme (`theme/semanticColors.ts`), which give each value a role per mode.
 */
export const color = {
  violet: {
    100: "#F0EFFF",
    200: "#D9D5FF",
    300: "#BDB7FF",
    400: "#958CFF",
    500: "#6C63FF",
    600: "#5A51E6",
    700: "#493FC9",
    800: "#382EA8",
    900: "#281F82",
  },
  neutral: {
    0: "#FFFFFF",
    50: "#F7F7F9",
    100: "#EFEFF3",
    200: "#E3E3E8",
    300: "#C9C9D3",
    400: "#9D9DAE",
    500: "#75758A",
    600: "#5E5E71",
    700: "#4E4E5F",
    800: "#2E2E3A",
    900: "#1C1C24",
    950: "#101014",
  },
  success: {
    300: "#4ADE80",
    600: "#157A41",
  },
  warning: {
    300: "#FBBF24",
    600: "#9A5B00",
  },
  danger: {
    300: "#FF7A7F",
    600: "#C42B33",
    700: "#A3212A",
  },
} as const;

export type ColorTokens = typeof color;
export type ColorScaleName = keyof ColorTokens;
