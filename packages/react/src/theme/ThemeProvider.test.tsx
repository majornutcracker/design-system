import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ThemeProvider, useTheme } from "./ThemeProvider";

function Mode() {
  const theme = useTheme();

  return <span>{`${theme.mode} ${theme.color.bg}`}</span>;
}

it("leaves the variables to the stylesheet when nothing is overridden", () => {
  render(
    <ThemeProvider mode="dark" data-testid="root">
      <Mode />
    </ThemeProvider>,
  );
  const root = screen.getByTestId("root");

  expect(root).toHaveAttribute("data-theme", "dark");
  expect(root.style).toHaveLength(0);
  expect(screen.getByText("dark #101014")).toBeInTheDocument();
});

it("puts only the overridden variables inline", () => {
  render(
    <ThemeProvider
      theme={{ mode: "dark", color: { accent: "#123456" } }}
      data-testid="root"
    />,
  );
  const { style } = screen.getByTestId("root");

  expect(style).toHaveLength(1);
  expect(style.getPropertyValue("--mn-accent")).toBe("#123456");
});
