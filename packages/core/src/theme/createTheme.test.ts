import { describe, expect, it } from "vitest";
import {
  createTheme,
  darkColors,
  darkShadows,
  darkTheme,
  lightTheme,
} from "..";

describe("createTheme", () => {
  it("returns the light theme by default", () => {
    expect(createTheme()).toEqual(lightTheme);
  });

  it("switches colors and shadows with the mode", () => {
    const theme = createTheme({ mode: "dark" });

    expect(theme.mode).toBe("dark");
    expect(theme.color).toEqual(darkColors);
    expect(theme.shadow).toEqual(darkShadows);
  });

  it("merges nested overrides and keeps the rest", () => {
    const theme = createTheme({
      mode: "dark",
      radius: { md: 10 },
      typography: { text: { body: { fontSize: 17 } } },
    });

    expect(theme.radius).toEqual({ ...darkTheme.radius, md: 10 });
    expect(theme.typography.text.body).toEqual({
      ...darkTheme.typography.text.body,
      fontSize: 17,
    });
    expect(theme.color).toEqual(darkColors);
  });

  it("replaces easing curves instead of merging them", () => {
    const theme = createTheme({
      motion: { easing: { standard: [0, 0, 1, 1] } },
    });

    expect(theme.motion.easing.standard).toEqual([0, 0, 1, 1]);
  });

  it("ignores undefined overrides and never mutates the base", () => {
    const theme = createTheme({ color: { accent: undefined, text: "#000" } });

    expect(theme.color.accent).toBe(lightTheme.color.accent);
    expect(lightTheme.color.text).toBe("#101014");
  });
});
