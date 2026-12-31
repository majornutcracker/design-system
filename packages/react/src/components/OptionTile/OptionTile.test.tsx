import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { OptionTile, OptionTileGroup, OptionTileSection } from "./OptionTile";

it("chooses one tile among all the sections", async () => {
  const onValueChange = vi.fn();
  render(
    <OptionTileGroup
      label="Icon"
      defaultValue="star"
      onValueChange={onValueChange}
    >
      <OptionTileSection label="Basic">
        <OptionTile value="star" label="Star" icon={<svg />} />
      </OptionTileSection>
      <OptionTileSection label="Photos">
        <OptionTile value="desk" label="Desk" image="/desk.webp" hideLabel />
      </OptionTileSection>
    </OptionTileGroup>,
  );

  await userEvent.click(screen.getByRole("radio", { name: "Desk" }));

  expect(onValueChange).toHaveBeenCalledWith("desk");
  expect(screen.getByRole("radio", { name: "Star" })).not.toBeChecked();
  expect(screen.getByRole("group", { name: "Photos" })).toBeVisible();
});
