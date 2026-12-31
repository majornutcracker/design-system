import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { IconButton } from "../Button/Button";
import { CollapsibleItem, CollapsibleList } from "./CollapsibleList";

it("opens with its row, but not with its actions", async () => {
  const onRemove = vi.fn();
  render(
    <CollapsibleList>
      <CollapsibleItem
        title="Button"
        summary="Goes to About"
        actions={
          <IconButton label="Remove button 1" onClick={onRemove}>
            <svg />
          </IconButton>
        }
      >
        Fields
      </CollapsibleItem>
    </CollapsibleList>,
  );

  await userEvent.click(screen.getByRole("button", { name: /Remove/ }));
  expect(onRemove).toHaveBeenCalledOnce();
  expect(screen.queryByText("Fields")).not.toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: /Goes to About/ }));
  expect(screen.getByText("Fields")).toBeVisible();
});

it("can be opened from outside and shows the error in the row", async () => {
  const onOpenChange = vi.fn();
  render(
    <CollapsibleItem
      title="Button"
      summary="Goes to About"
      error="Choose a page"
      open
      onOpenChange={onOpenChange}
    >
      Fields
    </CollapsibleItem>,
  );
  const toggle = screen.getByRole("button", { name: /Choose a page/ });

  expect(toggle).toHaveAttribute("aria-expanded", "true");
  expect(screen.queryByText("Goes to About")).not.toBeInTheDocument();

  await userEvent.click(toggle);
  expect(onOpenChange).toHaveBeenCalledWith(false);
  expect(screen.getByText("Fields")).toBeVisible();
});
