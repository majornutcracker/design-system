import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Segment, SegmentedControl } from "./SegmentedControl";

it("chooses with a press and with the arrows", async () => {
  const onValueChange = vi.fn();
  render(
    <SegmentedControl
      label="Align"
      defaultValue="left"
      onValueChange={onValueChange}
    >
      <Segment value="left" label="Left" />
      <Segment value="center" label="Center" hideLabel icon={<svg />} />
    </SegmentedControl>,
  );
  const center = screen.getByRole("radio", { name: "Center" });

  expect(screen.getByRole("radiogroup", { name: "Align" })).toBeVisible();
  await userEvent.click(center);
  expect(center).toBeChecked();

  await userEvent.keyboard("{ArrowLeft}");
  expect(screen.getByRole("radio", { name: "Left" })).toBeChecked();
  expect(onValueChange.mock.calls).toEqual([["center"], ["left"]]);
});

it("follows its value and says what the dot means", () => {
  render(
    <SegmentedControl label="Version" value="draft" disabled>
      <Segment value="draft" label="Draft" mark="With changes" />
      <Segment value="live" label="Live" />
    </SegmentedControl>,
  );

  const draft = screen.getByRole("radio", { name: /Draft\s*With changes/ });
  expect(draft).toBeChecked();
  expect(draft).toBeDisabled();
});
