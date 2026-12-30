export type FontFamilyKey = "display" | "sans" | "mono";

export type TextStyleTokens = {
  fontFamily: FontFamilyKey;
  fontSize: number;
  lineHeight: number;
  fontWeight: number;
  /** In `em`, so it scales with the size. */
  letterSpacing: number;
  /** Size below the `md` breakpoint, for the styles that shrink there. */
  compact?: { fontSize: number; lineHeight: number };
};

export type TextVariant =
  | "display"
  | "headingXl"
  | "headingLg"
  | "headingMd"
  | "headingSm"
  | "bodyLg"
  | "body"
  | "bodySm"
  | "label"
  | "caption"
  | "code";

export type TypographyTokens = {
  fontFamily: Record<FontFamilyKey, string>;
  text: Record<TextVariant, TextStyleTokens>;
};

export const typography: TypographyTokens = {
  fontFamily: {
    display: '"Sora", system-ui, sans-serif',
    sans: '"DM Sans", system-ui, sans-serif',
    mono: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  },
  text: {
    display: {
      fontFamily: "display",
      fontSize: 64,
      lineHeight: 68,
      fontWeight: 600,
      letterSpacing: -0.02,
      compact: { fontSize: 40, lineHeight: 44 },
    },
    headingXl: {
      fontFamily: "display",
      fontSize: 48,
      lineHeight: 56,
      fontWeight: 600,
      letterSpacing: -0.02,
      compact: { fontSize: 32, lineHeight: 40 },
    },
    headingLg: {
      fontFamily: "display",
      fontSize: 32,
      lineHeight: 40,
      fontWeight: 600,
      letterSpacing: -0.01,
      compact: { fontSize: 26, lineHeight: 34 },
    },
    headingMd: {
      fontFamily: "display",
      fontSize: 24,
      lineHeight: 32,
      fontWeight: 600,
      letterSpacing: -0.01,
      compact: { fontSize: 22, lineHeight: 30 },
    },
    headingSm: {
      fontFamily: "display",
      fontSize: 18,
      lineHeight: 26,
      fontWeight: 600,
      letterSpacing: 0,
    },
    bodyLg: {
      fontFamily: "sans",
      fontSize: 18,
      lineHeight: 28,
      fontWeight: 400,
      letterSpacing: 0,
    },
    body: {
      fontFamily: "sans",
      fontSize: 16,
      lineHeight: 24,
      fontWeight: 400,
      letterSpacing: 0,
    },
    bodySm: {
      fontFamily: "sans",
      fontSize: 14,
      lineHeight: 20,
      fontWeight: 400,
      letterSpacing: 0,
    },
    label: {
      fontFamily: "sans",
      fontSize: 14,
      lineHeight: 20,
      fontWeight: 500,
      letterSpacing: 0,
    },
    caption: {
      fontFamily: "sans",
      fontSize: 12,
      lineHeight: 16,
      fontWeight: 400,
      letterSpacing: 0,
    },
    code: {
      fontFamily: "mono",
      fontSize: 14,
      lineHeight: 20,
      fontWeight: 400,
      letterSpacing: 0,
    },
  },
};
