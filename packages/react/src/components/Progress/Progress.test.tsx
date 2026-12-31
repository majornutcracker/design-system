import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Progress } from "./Progress";

it("says how much is done, without leaving its limits", () => {
  render(<Progress label="Uploading" value={150} />);
  const bar = screen.getByRole("progressbar", { name: "Uploading" });

  expect(bar).toHaveAttribute("aria-valuenow", "100");
  expect(bar).toHaveAttribute("aria-valuetext", "100%");
});

it("says no number when it is not known", () => {
  render(<Progress label="Publishing" />);
  const bar = screen.getByRole("progressbar", { name: "Publishing" });

  expect(bar).not.toHaveAttribute("aria-valuenow");
  expect(bar).not.toHaveAttribute("aria-valuetext");
  expect(screen.queryByText(/%/)).not.toBeInTheDocument();
});

it("can be only a drawing", () => {
  render(<Progress label="Site under construction" decorative />);

  expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
  expect(screen.queryByText("Site under construction")).not.toBeInTheDocument();
});
