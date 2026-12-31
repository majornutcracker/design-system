import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Button, ButtonLink, IconButton } from "./Button";

it("does not submit forms unless asked to", () => {
  render(<Button>Save</Button>);

  expect(screen.getByRole("button")).toHaveAttribute("type", "button");
});

it("ignores clicks while loading and keeps the focus", async () => {
  const onClick = vi.fn();
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Button type="submit" loading onClick={onClick}>
        Saving
      </Button>
    </form>,
  );
  const button = screen.getByRole("button", { name: "Saving" });

  await userEvent.click(button);

  expect(onClick).not.toHaveBeenCalled();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute("aria-busy", "true");
});

it("renders the router link given in `as`", () => {
  const RouterLink = ({ href, ...rest }: { href: string }) => (
    <a href={`/en${href}`} {...rest} />
  );
  render(
    <ButtonLink as={RouterLink} href="/projects" variant="accent">
      Projects
    </ButtonLink>,
  );

  expect(screen.getByRole("link")).toHaveAttribute("href", "/en/projects");
  expect(screen.getByRole("link")).toHaveClass("mn-btn--accent");
});

it("names an icon button with its label", () => {
  render(
    <IconButton label="Search">
      <svg />
    </IconButton>,
  );

  expect(screen.getByRole("button", { name: "Search" })).toBeInTheDocument();
});

it("says whether an icon button is on", () => {
  render(
    <IconButton label="Guides" pressed>
      <svg />
    </IconButton>,
  );

  expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
});
