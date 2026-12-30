import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { Button, IconButton } from "../Button/Button";
import { Tooltip } from "./Tooltip";

it("shows on focus, describes the button and closes with Escape", async () => {
  render(
    <Tooltip content="Copies the address">
      <Button>Copy</Button>
    </Tooltip>,
  );

  await userEvent.tab();

  expect(await screen.findByRole("tooltip")).toBeInTheDocument();
  expect(screen.getByRole("button")).toHaveAccessibleDescription(
    "Copies the address",
  );

  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
});

it("shows on hover without repeating the name of the button", async () => {
  render(
    <Tooltip content="Copy link" delay={0}>
      <IconButton label="Copy link">
        <svg />
      </IconButton>
    </Tooltip>,
  );

  await userEvent.hover(screen.getByRole("button"));

  expect(await screen.findByRole("tooltip")).toBeInTheDocument();
  expect(screen.getByRole("button")).not.toHaveAttribute("aria-describedby");
});
