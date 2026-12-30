import {
  createContext,
  useContext,
  useMemo,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";
import {
  createTheme,
  cssVariables,
  darkTheme,
  defaultTheme,
  lightTheme,
  type CreateThemeOptions,
  type Theme,
  type ThemeMode,
} from "@majornutcracker/design-system-core";
import { cx } from "../utils/cx";

const ThemeContext = createContext<Theme>(defaultTheme);

export type ThemeProviderProps = ComponentPropsWithoutRef<"div"> & {
  /** Used unless `theme.mode` is set. */
  mode?: ThemeMode;
  /** Overrides on top of the light or dark theme. */
  theme?: CreateThemeOptions;
};

/** Only the variables that differ from the stylesheet go inline. */
function overriddenVariables(theme: Theme): CSSProperties {
  const base = cssVariables(theme.mode === "dark" ? darkTheme : lightTheme);

  return Object.fromEntries(
    Object.entries(cssVariables(theme)).filter(
      ([name, value]) => base[name] !== value,
    ),
  ) as CSSProperties;
}

export function ThemeProvider({
  mode = "light",
  theme: overrides,
  className,
  style,
  ...rest
}: ThemeProviderProps) {
  const theme = useMemo(
    () => createTheme({ ...overrides, mode: overrides?.mode ?? mode }),
    [mode, overrides],
  );
  const variables = useMemo(() => overriddenVariables(theme), [theme]);

  return (
    <ThemeContext.Provider value={theme}>
      <div
        className={cx("mn-root", className)}
        data-theme={theme.mode}
        style={{ ...variables, ...style }}
        {...rest}
      />
    </ThemeContext.Provider>
  );
}

/** Tokens of the closest provider, for values that CSS cannot reach. */
export function useTheme(): Theme {
  return useContext(ThemeContext);
}
