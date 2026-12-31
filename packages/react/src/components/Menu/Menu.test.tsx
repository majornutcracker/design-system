import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import { axeViolations } from "../../../test/axe";
import { Button } from "../Button/Button";
import { Menu, MenuItem, MenuSeparator } from "./Menu";

const onDuplicate = vi.fn();
const trigger = () => screen.getByRole("button", { name: "Options" });
const item = (name: string) => screen.getByRole("menuitem", { name });

beforeEach(() => {
  onDuplicate.mockClear();
  render(
    <>
      <Menu label="Project options" trigger={<Button>Options</Button>}>
        <MenuItem>Edit</MenuItem>
        <MenuItem onSelect={onDuplicate}>Duplicate</MenuItem>
        <MenuItem disabled>Move</MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">Delete</MenuItem>
      </Menu>
      <p>Outside</p>
    </>,
  );
});

it("opens on the first item and has no axe violations", async () => {
  expect(trigger()).toHaveAttribute("aria-expanded", "false");

  await userEvent.click(trigger());

  expect(item("Edit")).toHaveFocus();
  expect(trigger()).toHaveAttribute("aria-expanded", "true");
  expect(await axeViolations(document.body)).toEqual([]);
});

it("moves with arrows and letters, skipping disabled items", async () => {
  await userEvent.click(trigger());

  await userEvent.keyboard("{ArrowUp}");
  expect(item("Delete")).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}");
  expect(item("Edit")).toHaveFocus();
  await userEvent.keyboard("d");
  expect(item("Duplicate")).toHaveFocus();
  await userEvent.keyboard("d");
  expect(item("Delete")).toHaveFocus();
});

it("opens on the last item with the up arrow", async () => {
  trigger().focus();
  await userEvent.keyboard("{ArrowUp}");

  expect(item("Delete")).toHaveFocus();
});

it("runs the action, closes and gives the focus back", async () => {
  await userEvent.click(trigger());
  await userEvent.click(item("Duplicate"));

  expect(onDuplicate).toHaveBeenCalledOnce();
  expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  expect(trigger()).toHaveFocus();
});

it("closes with Escape and with a click outside", async () => {
  await userEvent.click(trigger());
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  expect(trigger()).toHaveFocus();

  await userEvent.click(trigger());
  await userEvent.click(screen.getByText("Outside"));
  expect(screen.queryByRole("menu")).not.toBeInTheDocument();
});

it("can have links, which Space also follows", async () => {
  const onSelect = vi.fn();
  render(
    <Menu label="Account" trigger={<Button>Account</Button>}>
      <MenuItem href="#logout" onSelect={onSelect}>
        Log out
      </MenuItem>
    </Menu>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Account" }));
  expect(item("Log out")).toHaveAttribute("href", "#logout");

  await userEvent.keyboard(" ");

  expect(onSelect).toHaveBeenCalledOnce();
  expect(screen.queryByRole("menu")).not.toBeInTheDocument();
});
