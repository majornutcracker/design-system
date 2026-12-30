import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./Pagination";
import { pageRange } from "./pageRange";

describe("pageRange", () => {
  it.each([
    [1, 1, [1]],
    [2, 5, [1, 2, 3, 4, 5]],
    [1, 20, [1, 2, 3, "gap", 20]],
    [4, 20, [1, 2, 3, 4, 5, "gap", 20]],
    [10, 20, [1, "gap", 9, 10, 11, "gap", 20]],
    [17, 20, [1, "gap", 16, 17, 18, 19, 20]],
    [20, 20, [1, "gap", 18, 19, 20]],
  ])("page %i of %i", (page, pageCount, expected) => {
    expect(pageRange(page, pageCount)).toEqual(expected);
  });
});

it("reports the new page and stops at the ends", async () => {
  const onPageChange = vi.fn();
  render(<Pagination page={1} pageCount={3} onPageChange={onPageChange} />);

  expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
  await userEvent.click(screen.getByRole("button", { name: "Next page" }));

  expect(onPageChange).toHaveBeenCalledExactlyOnceWith(2);
  expect(screen.getByRole("button", { current: "page" })).toHaveTextContent(
    "1",
  );
});

it("uses links when it knows the address of each page", () => {
  render(
    <Pagination page={2} pageCount={3} getHref={(page) => `?page=${page}`} />,
  );

  expect(screen.getByRole("link", { name: "3" })).toHaveAttribute(
    "href",
    "?page=3",
  );
});
