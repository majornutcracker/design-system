import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ThemeProvider } from "../../theme/ThemeProvider";
import { Logo } from "./Logo";

it("links to the website of the brand", () => {
  render(<Logo />);

  expect(screen.getByRole("link", { name: "Majornutcracker" })).toHaveAttribute(
    "href",
    "https://majornutcracker.com",
  );
});

it("follows the theme, unless the background is another", () => {
  render(
    <ThemeProvider mode="dark">
      <Logo label="Theme" />
      <Logo label="Inverse" mode="light" />
    </ThemeProvider>,
  );

  expect(screen.getByAltText("Theme")).toHaveAttribute(
    "src",
    expect.stringContaining("logotipo-full-dark.svg"),
  );
  expect(screen.getByAltText("Inverse")).toHaveAttribute(
    "src",
    expect.stringContaining("logotipo-full-light.svg"),
  );
});

it("reserves its space and names each variant", () => {
  render(<Logo variant="poweredBy" tone="mono" width={206} />);
  const image = screen.getByAltText("Powered by Majornutcracker");

  expect(image).toHaveAttribute("width", "206");
  expect(image).toHaveAttribute("height", "69");
});

it("can go home with the link of a router", () => {
  const RouterLink = (props: React.ComponentPropsWithoutRef<"a">) => (
    <a data-router {...props} />
  );
  render(<Logo as={RouterLink} href="/" />);

  const link = screen.getByRole("link");
  expect(link).toHaveAttribute("href", "/");
  expect(link).toHaveAttribute("data-router");
});
