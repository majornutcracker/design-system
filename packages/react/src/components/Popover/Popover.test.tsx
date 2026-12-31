import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it } from "vitest";
import { axeViolations } from "../../../test/axe";
import { Button } from "../Button/Button";
import { Popover } from "./Popover";

const trigger = () => screen.getByRole("button", { name: "Changes" });
const panel = () => screen.queryByRole("dialog", { name: "Pending changes" });

beforeEach(() => {
  render(
    <>
      <Popover label="Pending changes" trigger={<Button>Changes</Button>}>
        {({ close }) => (
          <>
            <a href="#home">Home</a>
            <Button onClick={close}>Publish</Button>
          </>
        )}
      </Popover>
      <button>After</button>
      <p>Outside</p>
    </>,
  );
});

it("opens on its first control and has no axe violations", async () => {
  expect(trigger()).toHaveAttribute("aria-expanded", "false");

  await userEvent.click(trigger());

  expect(screen.getByRole("link", { name: "Home" })).toHaveFocus();
  expect(trigger()).toHaveAttribute("aria-expanded", "true");
  expect(await axeViolations(document.body)).toEqual([]);
});

it.each([
  ["Escape", () => userEvent.keyboard("{Escape}")],
  ["its button", () => userEvent.click(trigger())],
  [
    "a control inside",
    () => userEvent.click(screen.getByRole("button", { name: "Publish" })),
  ],
])("closes with %s and gives the focus back", async (_, close) => {
  await userEvent.click(trigger());
  await close();

  expect(panel()).not.toBeInTheDocument();
  expect(trigger()).toHaveFocus();
});

it("closes when Tab leaves it, without holding the focus", async () => {
  await userEvent.click(trigger());
  await userEvent.tab();
  expect(panel()).toBeInTheDocument();
  await userEvent.tab();

  expect(panel()).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
});

it("closes with a press outside", async () => {
  await userEvent.click(trigger());
  await userEvent.click(screen.getByText("Outside"));

  expect(panel()).not.toBeInTheDocument();
});
