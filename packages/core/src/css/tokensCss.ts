import { darkTheme, lightTheme } from "../theme/createTheme";
import { breakpoint, color } from "../tokens";
import {
  DEFAULT_CSS_PREFIX,
  modeVariables,
  staticVariables,
  textVariables,
} from "./cssVariables";

function rule(
  selector: string,
  declarations: Record<string, string>,
  indent = "  ",
): string {
  const lines = Object.entries(declarations).map(
    ([name, value]) => `${indent}  ${name}: ${value};`,
  );

  return [`${indent}${selector} {`, ...lines, `${indent}}`].join("\n");
}

function paletteVariables(prefix: string): Record<string, string> {
  const vars: Record<string, string> = {};

  for (const [scale, steps] of Object.entries(color)) {
    for (const [step, value] of Object.entries(steps)) {
      vars[`--${prefix}-${scale}-${step}`] = value;
    }
  }

  return vars;
}

/**
 * The stylesheet shipped as `tokens.css`, generated at build time from the
 * TypeScript tokens so both always match.
 *
 * Text styles are declared again on every `[data-theme]` element: a custom
 * property resolves its `var()` where it is declared, so a nested theme with
 * its own fonts would otherwise keep the fonts of the root.
 */
export function tokensCss(): string {
  const prefix = DEFAULT_CSS_PREFIX;

  return [
    "/* Majornutcracker design tokens. Generated from the TypeScript source: do not edit. */",
    `@layer ${prefix}.tokens {`,
    rule(":root", {
      ...paletteVariables(prefix),
      ...staticVariables(lightTheme, prefix),
    }),
    rule(":root, [data-theme]", textVariables(lightTheme, prefix)),
    rule(':root, [data-theme="light"]', {
      "color-scheme": "light",
      ...modeVariables(lightTheme, prefix),
    }),
    rule('[data-theme="dark"]', {
      "color-scheme": "dark",
      ...modeVariables(darkTheme, prefix),
    }),
    `  @media (max-width: ${breakpoint.md - 1}px) {`,
    rule(
      ":root, [data-theme]",
      textVariables(lightTheme, prefix, { compact: true }),
      "    ",
    ),
    "  }",
    "}",
    "",
  ].join("\n");
}
