import { Platform, type TextStyle } from "react-native";
import type {
  TextStyleTokens,
  TextVariant,
  Theme,
} from "@majornutcracker/design-system-core";

/**
 * Names of the font files loaded by the app. On native each weight is its own
 * family, so they go one by one. Without them the system font is used.
 */
export type ThemeFonts = {
  /** Titles, such as `Sora_600SemiBold`. */
  display?: string;
  /** Text, such as `DMSans_400Regular`. */
  regular?: string;
  /** Labels and buttons, such as `DMSans_500Medium`. */
  medium?: string;
  mono?: string;
};

function fontFor(
  { fontFamily, fontWeight }: TextStyleTokens,
  fonts: ThemeFonts,
): string | undefined {
  switch (fontFamily) {
    case "display":
      return fonts.display;
    case "mono":
      return (
        fonts.mono ?? Platform.select({ ios: "Menlo", default: "monospace" })
      );
    case "sans":
      return fontWeight >= 500 ? fonts.medium : fonts.regular;
  }
}

export function textStyle(
  theme: Theme,
  fonts: ThemeFonts,
  variant: TextVariant,
  windowWidth: number,
): TextStyle {
  const tokens = theme.typography.text[variant];
  const { fontSize, lineHeight } =
    windowWidth < theme.breakpoint.md && tokens.compact
      ? tokens.compact
      : tokens;
  const fontFamily = fontFor(tokens, fonts);

  return {
    fontSize,
    lineHeight,
    letterSpacing: tokens.letterSpacing * fontSize,
    includeFontPadding: false,
    // A loaded file already has its weight: asking for it again makes Android
    // fall back to the system font.
    ...(fontFamily
      ? { fontFamily }
      : { fontWeight: String(tokens.fontWeight) as TextStyle["fontWeight"] }),
  };
}
