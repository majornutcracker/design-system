import { describe, expect, it } from "vitest";
import { createTheme, cssVariables, cssVariablesString, darkTheme } from "..";
import { tokensCss } from "./tokensCss";

describe("cssVariables", () => {
  it("names variables in kebab case, with their units", () => {
    expect(cssVariables()).toMatchObject({
      "--mn-accent-fill-hover": "#493FC9",
      "--mn-space-4": "16px",
      "--mn-duration-fast": "120ms",
      "--mn-ease-standard": "cubic-bezier(0.2, 0, 0, 1)",
      "--mn-z-dialog": "300",
      "--mn-shadow-md": "0px 8px 24px rgba(16, 16, 20, 0.08)",
      "--mn-type-heading-lg": "600 32px/40px var(--mn-font-display)",
      "--mn-type-heading-lg-tracking": "-0.01em",
      "--mn-type-body-tracking": "normal",
    });
  });

  it("uses the prefix in names and references", () => {
    expect(cssVariables(darkTheme, "x")).toMatchObject({
      "--x-bg": "#101014",
      "--x-type-body": "400 16px/24px var(--x-font-sans)",
    });
  });

  it("reflects overrides", () => {
    const theme = createTheme({ color: { accent: "#123456" } });

    expect(cssVariablesString(theme)).toContain("--mn-accent: #123456;");
  });
});

describe("tokensCss", () => {
  const css = tokensCss();

  it("keeps everything in a layer the consumer can override", () => {
    expect(css).toMatch(/^\/\*.*\*\/\n@layer mn\.tokens \{/);
  });

  it("declares every variable that cssVariables returns", () => {
    for (const name of Object.keys(cssVariables())) {
      expect(css).toContain(`${name}: `);
    }
  });

  it("includes the palette, both modes and the compact sizes", () => {
    expect(css).toContain("--mn-violet-500: #6C63FF;");
    expect(css).toContain('[data-theme="dark"] {\n    color-scheme: dark;');
    expect(css).toContain("@media (max-width: 767px)");
    expect(css).toContain(
      "--mn-type-display: 600 40px/44px var(--mn-font-display);",
    );
  });
});
