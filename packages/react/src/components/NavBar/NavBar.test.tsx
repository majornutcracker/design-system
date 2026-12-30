import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { NavBar, NavLink } from "./NavBar";

it("opens the menu, closes it with Escape and when a link is used", async () => {
  render(
    <NavBar brand="Majornutcracker">
      <NavLink href="#home" current>
        Home
      </NavLink>
    </NavBar>,
  );
  const toggle = screen.getByRole("button", { name: "Open menu" });

  await userEvent.click(toggle);
  expect(toggle).toHaveAccessibleName("Close menu");
  expect(toggle).toHaveAttribute("aria-expanded", "true");

  await userEvent.keyboard("{Escape}");
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(toggle).toHaveFocus();

  await userEvent.click(toggle);
  await userEvent.click(screen.getByRole("link", { name: "Home" }));
  expect(toggle).toHaveAttribute("aria-expanded", "false");
});
