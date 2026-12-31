import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import { InfoTip } from "./InfoTip";

const onKeyDown = vi.fn();
const button = () => screen.getByRole("button", { name: "Help: Columns" });
const bubble = () => screen.queryByRole("tooltip");

beforeEach(() => {
  onKeyDown.mockClear();
  render(
    <div onKeyDown={onKeyDown}>
      <InfoTip about="Columns">Two at most.</InfoTip>
      <p>Outside</p>
    </div>,
  );
});

it("always describes its button, also while it is closed", () => {
  expect(bubble()).not.toBeInTheDocument();
  expect(button()).toHaveAccessibleDescription("Two at most.");
});

it("opens on press and closes with a press outside", async () => {
  await userEvent.click(button());
  expect(bubble()).toBeVisible();

  await userEvent.click(screen.getByText("Outside"));
  expect(bubble()).not.toBeInTheDocument();
});

it("closes with Escape without closing what is around", async () => {
  await userEvent.tab();
  expect(bubble()).toBeVisible();
  onKeyDown.mockClear();

  await userEvent.keyboard("{Escape}");

  expect(bubble()).not.toBeInTheDocument();
  expect(onKeyDown).not.toHaveBeenCalled();
});
