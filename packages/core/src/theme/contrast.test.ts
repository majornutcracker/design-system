import { describe, expect, it } from "vitest";
import { darkColors, lightColors, type SemanticColorTokens } from "..";

type ColorRole = keyof SemanticColorTokens;

function channel(hex: string, start: number): number {
  const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;

  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  return (
    0.2126 * channel(hex, 1) +
    0.7152 * channel(hex, 3) +
    0.0722 * channel(hex, 5)
  );
}

/** WCAG contrast ratio between two `#RRGGBB` colors, from 1 to 21. */
function contrastRatio(first: string, second: string): number {
  const a = luminance(first);
  const b = luminance(second);

  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/** The `rgba()` color on top of an opaque one, as `#RRGGBB`. */
function blend(rgba: string, background: string): string {
  const [red, green, blue, alpha] = rgba.match(/[\d.]+/g)!.map(Number);

  return [red, green, blue].reduce((hex, value, index) => {
    const behind = Number.parseInt(
      background.slice(1 + index * 2, 3 + index * 2),
      16,
    );
    const mixed = Math.round(value * alpha + behind * (1 - alpha));

    return hex + mixed.toString(16).padStart(2, "0");
  }, "#");
}

const AA_TEXT = 4.5;
const AA_NON_TEXT = 3;

const textRoles: ColorRole[] = [
  "text",
  "textSecondary",
  "textTertiary",
  "accentText",
  "success",
  "warning",
  "danger",
];
const pageRoles: ColorRole[] = ["bg", "surface", "surfaceRaised"];

const pairs: Array<[ColorRole, ColorRole, number]> = [
  ...textRoles.flatMap((text) =>
    pageRoles.map((bg): [ColorRole, ColorRole, number] => [text, bg, AA_TEXT]),
  ),
  ["text", "surfaceHover", AA_TEXT],
  ["textSecondary", "surfaceHover", AA_TEXT],
  ["textInverse", "surfaceInverse", AA_TEXT],
  ["onPrimary", "primary", AA_TEXT],
  ["onPrimary", "primaryHover", AA_TEXT],
  ["onAccent", "accentFill", AA_TEXT],
  ["onAccent", "accentFillHover", AA_TEXT],
  ["accentText", "accentSubtle", AA_TEXT],
  ["onDanger", "dangerFill", AA_TEXT],
  ["onDanger", "dangerFillHover", AA_TEXT],
  ["success", "surfaceHover", AA_NON_TEXT],
  ["warning", "surfaceHover", AA_NON_TEXT],
  ["danger", "surfaceHover", AA_NON_TEXT],
  ["borderControl", "bg", AA_NON_TEXT],
  ["borderControl", "surface", AA_NON_TEXT],
  ["focus", "bg", AA_NON_TEXT],
  ["focus", "surface", AA_NON_TEXT],
  ["accent", "bg", AA_NON_TEXT],
  ["accent", "surface", AA_NON_TEXT],
  ["accentFill", "bg", AA_NON_TEXT],
  ["dangerFill", "bg", AA_NON_TEXT],
];

describe.each([
  ["light", lightColors],
  ["dark", darkColors],
] as const)("%s colors meet WCAG AA", (_mode, colors) => {
  it.each(pairs)("%s on %s reaches %s:1", (foreground, background, minimum) => {
    expect(
      contrastRatio(colors[foreground], colors[background]),
    ).toBeGreaterThanOrEqual(minimum);
  });

  it.each(["#FFFFFF", "#000000"])(
    "text reads on the scrim over a %s picture",
    (picture) => {
      const background = blend(colors.scrim, picture);

      for (const role of ["text", "textSecondary"] as const) {
        expect(contrastRatio(colors[role], background)).toBeGreaterThanOrEqual(
          AA_TEXT,
        );
      }
    },
  );
});
