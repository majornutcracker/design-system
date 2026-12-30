import {
  breakpoint,
  darkShadows,
  layer,
  lightShadows,
  motion,
  radius,
  size,
  spacing,
  typography,
} from "../tokens";
import type {
  BreakpointTokens,
  LayerTokens,
  MotionTokens,
  RadiusTokens,
  ShadowTokens,
  SizeTokens,
  SpacingTokens,
  TypographyTokens,
} from "../tokens";
import {
  semanticColorsForMode,
  type SemanticColorTokens,
  type ThemeMode,
} from "./semanticColors";

export type Theme = {
  mode: ThemeMode;
  color: SemanticColorTokens;
  spacing: SpacingTokens;
  typography: TypographyTokens;
  radius: RadiusTokens;
  shadow: ShadowTokens;
  size: SizeTokens;
  motion: MotionTokens;
  breakpoint: BreakpointTokens;
  layer: LayerTokens;
};

function baseTheme(mode: ThemeMode): Theme {
  return {
    mode,
    color: semanticColorsForMode(mode),
    spacing,
    typography,
    radius,
    shadow: mode === "dark" ? darkShadows : lightShadows,
    size,
    motion,
    breakpoint,
    layer,
  };
}

export const lightTheme: Theme = baseTheme("light");
export const darkTheme: Theme = baseTheme("dark");
export const defaultTheme: Theme = lightTheme;

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends readonly unknown[]
    ? T[K]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

export type CreateThemeOptions = DeepPartial<Omit<Theme, "mode">> & {
  mode?: ThemeMode;
};

type PlainObject = Record<string, unknown>;

function isPlainObject(value: unknown): value is PlainObject {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function mergeDeep(base: PlainObject, override: PlainObject): PlainObject {
  const result = { ...base };

  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) {
      continue;
    }
    const current = result[key];
    result[key] =
      isPlainObject(current) && isPlainObject(value)
        ? mergeDeep(current, value)
        : value;
  }

  return result;
}

/** Light or dark theme with deep-partial overrides on top. */
export function createTheme(options: CreateThemeOptions = {}): Theme {
  const { mode = "light", ...overrides } = options;
  const base = mode === "dark" ? darkTheme : lightTheme;

  return mergeDeep(base, overrides) as Theme;
}
