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
      <NavLink href="#work">Work</NavLink>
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

it("does not fold a single link, unless it is next to an action", () => {
  const link = <NavLink href="#developers">Developers</NavLink>;
  const { rerender } = render(<NavBar brand="Majornutcracker">{link}</NavBar>);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();

  rerender(
    <NavBar brand="Majornutcracker" action={<a href="#contact">Contact</a>}>
      {link}
    </NavBar>,
  );
  expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();

  rerender(
    <NavBar brand="Majornutcracker">
      <>
        {link}
        {link}
      </>
    </NavBar>,
  );
  expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
});
