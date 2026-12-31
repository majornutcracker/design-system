import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Select, TextField } from "./TextField";

it("links the label and the help to the control", () => {
  render(<TextField label="Email" help="Only to answer you." />);

  expect(screen.getByLabelText("Email")).toHaveAccessibleDescription(
    "Only to answer you.",
  );
  expect(screen.getByLabelText("Email")).not.toHaveAttribute("aria-invalid");
});

it("replaces the help with the error and marks the control", () => {
  render(
    <TextField
      label="Email"
      help="Only to answer you."
      error="Add a domain."
    />,
  );
  const input = screen.getByLabelText("Email");

  expect(input).toBeInvalid();
  expect(input).toHaveAccessibleDescription("Add a domain.");
  expect(screen.queryByText("Only to answer you.")).not.toBeInTheDocument();
});

it("announces an error that appears later", () => {
  const { rerender } = render(<TextField id="email" label="Email" />);
  const region = document.getElementById("email-message");

  expect(region).toHaveAttribute("aria-live", "polite");
  rerender(<TextField id="email" label="Email" error="Add a domain." />);
  expect(region).toHaveTextContent("Add a domain.");
});

it("passes native attributes to the select", () => {
  render(
    <Select label="Type" name="type" defaultValue="app">
      <option value="web">Website</option>
      <option value="app">App</option>
    </Select>,
  );

  expect(screen.getByLabelText("Type")).toHaveValue("app");
  expect(screen.getByLabelText("Type")).toHaveAttribute("name", "type");
});

it("counts without cutting the text", async () => {
  render(<TextField label="Title" maxCount={3} defaultValue="ab" />);
  const field = screen.getByLabelText("Title");
  expect(field).toHaveAccessibleDescription("2 / 3");

  await userEvent.type(field, "cd");

  expect(field).toHaveValue("abcd");
  expect(screen.getByText("4 / 3")).toHaveClass("mn-field__count--over");
});

it("clears the field and keeps the focus in it", async () => {
  const onClear = vi.fn();
  render(<TextField label="Search" onClear={onClear} defaultValue="logo" />);
  const field = screen.getByLabelText("Search");

  await userEvent.click(screen.getByRole("button", { name: "Clear" }));

  expect(onClear).toHaveBeenCalledOnce();
  expect(field).toHaveValue("");
  expect(field).toHaveFocus();
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});
