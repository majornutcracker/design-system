import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { initials } from "../../utils/initials";
import { Avatar } from "./Avatar";

it.each([
  ["Ada Lovelace", "AL"],
  ["Ada King Lovelace", "AL"],
  ["  ada ", "A"],
  ["Ñusta Íñiguez", "ÑÍ"],
  ["", ""],
])("initials of %j are %j", (name, expected) => {
  expect(initials(name)).toBe(expected);
});

it("falls back to the initials when the photo fails", () => {
  const { container } = render(<Avatar name="Ada Lovelace" src="broken.png" />);

  fireEvent.error(container.querySelector("img")!);

  expect(screen.getByRole("img", { name: "Ada Lovelace" })).toHaveTextContent(
    "AL",
  );
});
