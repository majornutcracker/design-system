import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { useWindowDimensions, type TextStyle } from "react-native";
import {
  createTheme,
  defaultTheme,
  type CreateThemeOptions,
  type TextVariant,
  type Theme,
  type ThemeMode,
} from "@majornutcracker/design-system-core";
import { textStyle, type ThemeFonts } from "./textStyle";

type ThemeContextValue = { theme: Theme; fonts: ThemeFonts };

const noFonts: ThemeFonts = {};
const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultTheme,
  fonts: noFonts,
});

export type ThemeProviderProps = {
  /** Used unless `theme.mode` is set. */
  mode?: ThemeMode;
  /** Overrides on top of the light or dark theme. */
  theme?: CreateThemeOptions;
  fonts?: ThemeFonts;
  children: ReactNode;
};

export function ThemeProvider({
  mode = "light",
  theme: overrides,
  fonts = noFonts,
  children,
}: ThemeProviderProps) {
  const theme = useMemo(
    () => createTheme({ ...overrides, mode: overrides?.mode ?? mode }),
    [mode, overrides],
  );
  const value = useMemo(() => ({ theme, fonts }), [theme, fonts]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

/** Tokens of the closest provider. */
export function useTheme(): Theme {
  return useContext(ThemeContext).theme;
}

/** Style of each text variant, for the current fonts and window width. */
export function useTextStyle(): (variant: TextVariant) => TextStyle {
  const { theme, fonts } = useContext(ThemeContext);
  const { width } = useWindowDimensions();

  return useCallback(
    (variant) => textStyle(theme, fonts, variant, width),
    [theme, fonts, width],
  );
}
