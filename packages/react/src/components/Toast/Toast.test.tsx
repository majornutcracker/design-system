import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ToastProvider, useToast, type ToastOptions } from "./Toast";

function Trigger(options: ToastOptions) {
  const toast = useToast();

  return (
    <button type="button" onClick={() => toast.show(options)}>
      Archive
    </button>
  );
}

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

it("announces the message and leaves after six seconds", () => {
  render(
    <ToastProvider>
      <Trigger message="Project archived" />
    </ToastProvider>,
  );
  expect(screen.getByRole("status")).toBeEmptyDOMElement();

  fireEvent.click(screen.getByText("Archive"));
  expect(screen.getByRole("status")).toHaveTextContent("Project archived");

  wait(5999);
  expect(screen.getByText("Project archived")).toBeInTheDocument();
  wait(1);
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
});

it("waits while the pointer is on it", () => {
  render(
    <ToastProvider>
      <Trigger message="Project archived" />
    </ToastProvider>,
  );
  fireEvent.click(screen.getByText("Archive"));

  fireEvent.mouseEnter(screen.getByText("Project archived"));
  wait(20000);
  expect(screen.getByText("Project archived")).toBeInTheDocument();

  fireEvent.mouseLeave(screen.getByText("Project archived"));
  wait(6000);
  expect(screen.queryByText("Project archived")).not.toBeInTheDocument();
});

it("runs its action and closes", () => {
  const onClick = vi.fn();
  render(
    <ToastProvider>
      <Trigger message="Project archived" action={{ label: "Undo", onClick }} />
    </ToastProvider>,
  );
  fireEvent.click(screen.getByText("Archive"));
  fireEvent.click(screen.getByText("Undo"));

  expect(onClick).toHaveBeenCalledOnce();
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
});
