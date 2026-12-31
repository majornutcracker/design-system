import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import { FileButton } from "./FileButton";

const onFiles = vi.fn();
const input = () => document.querySelector<HTMLInputElement>("input")!;

beforeEach(() => {
  onFiles.mockClear();
  render(<FileButton onFiles={onFiles}>Add image</FileButton>);
});

it("opens the picker of the browser", async () => {
  const click = vi.spyOn(input(), "click");

  await userEvent.click(screen.getByRole("button", { name: "Add image" }));

  expect(click).toHaveBeenCalledOnce();
});

it("gives the files, also the same one twice, but not an empty list", async () => {
  const file = new File(["a"], "a.png", { type: "image/png" });

  await userEvent.upload(input(), file);
  await userEvent.upload(input(), file);
  fireEvent.change(input(), { target: { files: [] } });

  expect(onFiles.mock.calls).toEqual([[[file]], [[file]]]);
});
