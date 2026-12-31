import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { SelectableItem, SelectableList } from "./SelectableList";

it("says which row is on screen and which one is open", async () => {
  const onClick = vi.fn();
  render(
    <SelectableList>
      <SelectableItem title="Today" current onClick={onClick} />
      <SelectableItem title="Yesterday" expanded>
        Three changes
      </SelectableItem>
      <SelectableItem title="Before" expanded={false}>
        One change
      </SelectableItem>
    </SelectableList>,
  );
  const today = screen.getByRole("button", { name: "Today" });

  await userEvent.click(today);

  expect(onClick).toHaveBeenCalledOnce();
  expect(today).toHaveAttribute("aria-current", "true");
  expect(today).not.toHaveAttribute("aria-expanded");
  expect(screen.getByText("Three changes")).toBeVisible();
  expect(screen.queryByText("One change")).not.toBeInTheDocument();
});
