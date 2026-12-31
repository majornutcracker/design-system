import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { expect, it, vi } from "vitest";
import { Dialog } from "./Dialog";

function Example({
  onClose = () => {},
  closeOnOutsideClick,
}: {
  onClose?: () => void;
  closeOnOutsideClick?: boolean;
}) {
  const [open, setOpen] = useState(true);

  return (
    <Dialog
      open={open}
      onClose={() => {
        onClose();
        setOpen(false);
      }}
      title="Delete this project"
      closeOnOutsideClick={closeOnOutsideClick}
    >
      <p>This cannot be undone.</p>
    </Dialog>
  );
}

it("stays open without a way out when it is not dismissible", async () => {
  render(
    <Dialog open dismissible={false} title="Choose a version">
      Someone else changed this page.
    </Dialog>,
  );

  expect(screen.queryByRole("button")).not.toBeInTheDocument();
  await userEvent.click(dialog()!);
  fireEvent(dialog()!, new Event("cancel", { cancelable: true }));
  // The browser can still close it, for example with a second Escape.
  await act(async () => (dialog() as HTMLDialogElement).close());

  expect(dialog()).toHaveAttribute("open");
});

const dialog = () => screen.queryByRole("dialog");

it("opens with its title as name", () => {
  render(<Example />);

  expect(dialog()).toHaveAccessibleName("Delete this project");
});

it.each([
  [
    "the close button",
    () => userEvent.click(screen.getByRole("button", { name: "Close" })),
  ],
  [
    "Escape",
    async () => {
      fireEvent(dialog()!, new Event("cancel", { cancelable: true }));
    },
  ],
  ["a click outside", () => userEvent.click(dialog()!)],
])("closes once with %s", async (_, close) => {
  const onClose = vi.fn();
  render(<Example onClose={onClose} />);

  await close();
  await act(async () => {});

  expect(onClose).toHaveBeenCalledOnce();
  expect(dialog()).not.toBeInTheDocument();
});

it("stays open when the click is inside or outside clicks are off", async () => {
  render(<Example closeOnOutsideClick={false} />);

  await userEvent.click(screen.getByText("This cannot be undone."));
  await userEvent.click(dialog()!);

  expect(dialog()).toBeInTheDocument();
});

it("ignores the cancel event of a file input inside", () => {
  const onClose = vi.fn();
  render(<Example onClose={onClose} />);

  fireEvent(
    screen.getByText("This cannot be undone."),
    new Event("cancel", { bubbles: true }),
  );

  expect(onClose).not.toHaveBeenCalled();
});
