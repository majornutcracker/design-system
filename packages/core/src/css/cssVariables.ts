import { defaultTheme, type Theme } from "../theme/createTheme";
import type { CubicBezier, ShadowValue } from "../tokens";

export const DEFAULT_CSS_PREFIX = "mn";

/** `accentFillHover` → `accent-fill-hover`. */
export function kebabCase(value: string): string {
  return value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

/** Lengths in `px`; zero stays `0px` so it is valid inside `calc()`. */
function px(value: number): string {
  return `${value}px`;
}

export function shadowToCss({
  offsetX,
  offsetY,
  blur,
  color,
}: ShadowValue): string {
  return `${px(offsetX)} ${px(offsetY)} ${px(blur)} ${color}`;
}

export function easingToCss(curve: CubicBezier): string {
  return `cubic-bezier(${curve.join(", ")})`;
}

/** Variables that change with the mode: colors and shadows. */
export function modeVariables(
  theme: Theme,
  prefix: string,
): Record<string, string> {
  const vars: Record<string, string> = {};

  for (const [key, value] of Object.entries(theme.color)) {
    vars[`--${prefix}-${kebabCase(key)}`] = value;
  }
  for (const [key, value] of Object.entries(theme.shadow)) {
    vars[`--${prefix}-shadow-${key}`] = shadowToCss(value);
  }

  return vars;
}

/** Variables shared by both modes, except the text styles. */
export function staticVariables(
  theme: Theme,
  prefix: string,
): Record<string, string> {
  const vars: Record<string, string> = {};
  const set = (name: string, value: string | number) => {
    vars[`--${prefix}-${name}`] = String(value);
  };

  for (const [key, value] of Object.entries(theme.typography.fontFamily)) {
    set(`font-${key}`, value);
  }
  for (const [key, value] of Object.entries(theme.spacing)) {
    set(`space-${key}`, px(value));
  }
  for (const [key, value] of Object.entries(theme.radius)) {
    set(`radius-${key}`, px(value));
  }
  for (const [key, value] of Object.entries(theme.size.control)) {
    set(`control-${key}`, px(value));
  }
  for (const [key, value] of Object.entries(theme.size.icon)) {
    set(`icon-${key}`, px(value));
  }
  set("target-min", px(theme.size.targetMin));
  set("border-width", px(theme.size.borderWidth));
  set("focus-width", px(theme.size.focusWidth));
  set("focus-offset", px(theme.size.focusOffset));
  for (const [key, value] of Object.entries(theme.size.container)) {
    set(`container-${key}`, px(value));
  }
  for (const [key, value] of Object.entries(theme.motion.duration)) {
    set(`duration-${key}`, `${value}ms`);
  }
  for (const [key, value] of Object.entries(theme.motion.easing)) {
    set(`ease-${key}`, easingToCss(value));
  }
  for (const [key, value] of Object.entries(theme.layer)) {
    set(`z-${key}`, value);
  }

  return vars;
}

/**
 * Text styles as `font` shorthands plus their tracking. They point to the font
 * variables, so changing `--mn-font-display` changes every heading.
 */
export function textVariables(
  theme: Theme,
  prefix: string,
  { compact = false }: { compact?: boolean } = {},
): Record<string, string> {
  const vars: Record<string, string> = {};

  for (const [key, style] of Object.entries(theme.typography.text)) {
    if (compact && !style.compact) {
      continue;
    }
    const { fontSize, lineHeight } =
      compact && style.compact ? style.compact : style;
    const name = `--${prefix}-type-${kebabCase(key)}`;

    vars[name] =
      `${style.fontWeight} ${px(fontSize)}/${px(lineHeight)} var(--${prefix}-font-${style.fontFamily})`;
    if (!compact) {
      vars[`${name}-tracking`] =
        style.letterSpacing === 0 ? "normal" : `${style.letterSpacing}em`;
    }
  }

  return vars;
}

/** Every variable of a theme, as a map ready for a `style` attribute. */
export function cssVariables(
  theme: Theme = defaultTheme,
  prefix: string = DEFAULT_CSS_PREFIX,
): Record<string, string> {
  return {
    ...modeVariables(theme, prefix),
    ...staticVariables(theme, prefix),
    ...textVariables(theme, prefix),
  };
}

/** Same variables as `cssVariables`, as a CSS declaration string. */
export function cssVariablesString(
  theme: Theme = defaultTheme,
  prefix: string = DEFAULT_CSS_PREFIX,
): string {
  return Object.entries(cssVariables(theme, prefix))
    .map(([key, value]) => `${key}: ${value};`)
    .join(" ");
}
