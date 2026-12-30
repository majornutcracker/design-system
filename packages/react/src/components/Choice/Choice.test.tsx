import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Checkbox, Radio, RadioGroup, Switch } from "./Choice";

it("toggles from the text and keeps the help out of the name", async () => {
  render(<Checkbox label="Email notices" help="When a project changes." />);
  const checkbox = screen.getByRole("checkbox", { name: "Email notices" });

  await userEvent.click(screen.getByText("When a project changes."));

  expect(checkbox).toBeChecked();
  expect(checkbox).toHaveAccessibleDescription("When a project changes.");
});

it("shows the indeterminate state", () => {
  render(<Checkbox label="All" indeterminate />);

  expect(screen.getByRole("checkbox")).toBePartiallyChecked();
});

it("is announced as a switch", () => {
  render(<Switch label="Dark mode" defaultChecked />);

  expect(screen.getByRole("switch", { name: "Dark mode" })).toBeChecked();
});

it("keeps one radio selected and reports the change", async () => {
  const onValueChange = vi.fn();
  render(
    <RadioGroup label="Plan" defaultValue="month" onValueChange={onValueChange}>
      <Radio value="month" label="Monthly" />
      <Radio value="year" label="Yearly" />
    </RadioGroup>,
  );

  expect(screen.getByRole("radiogroup", { name: "Plan" })).toBeInTheDocument();
  await userEvent.click(screen.getByLabelText("Yearly"));

  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("year");
  expect(screen.getByLabelText("Yearly")).toBeChecked();
  expect(screen.getByLabelText("Monthly")).not.toBeChecked();
});

it("does not move a controlled group on its own", async () => {
  render(
    <RadioGroup label="Plan" value="month">
      <Radio value="month" label="Monthly" />
      <Radio value="year" label="Yearly" />
    </RadioGroup>,
  );

  await userEvent.click(screen.getByLabelText("Yearly"));

  expect(screen.getByLabelText("Monthly")).toBeChecked();
});
