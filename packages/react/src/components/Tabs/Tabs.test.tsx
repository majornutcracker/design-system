import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it } from "vitest";
import { Tab, TabList, TabPanel, Tabs } from "./Tabs";

beforeEach(() => {
  render(
    <Tabs defaultValue="summary">
      <TabList label="Project">
        <Tab value="summary">Summary</Tab>
        <Tab value="design" disabled>
          Design
        </Tab>
        <Tab value="code">Code</Tab>
      </TabList>
      <TabPanel value="summary">About it</TabPanel>
      <TabPanel value="code">Source</TabPanel>
    </Tabs>,
  );
});

it("shows only the open panel", async () => {
  expect(screen.getByRole("tabpanel", { name: "Summary" })).toHaveTextContent(
    "About it",
  );

  await userEvent.click(screen.getByRole("tab", { name: "Code" }));

  expect(screen.getByRole("tabpanel", { name: "Code" })).toHaveTextContent(
    "Source",
  );
  expect(screen.queryByText("About it")).not.toBeInTheDocument();
});

it("moves with the arrows, skips disabled tabs and wraps around", async () => {
  await userEvent.tab();
  expect(screen.getByRole("tab", { name: "Summary" })).toHaveFocus();

  await userEvent.keyboard("{ArrowRight}");
  expect(screen.getByRole("tab", { name: "Code" })).toHaveFocus();
  expect(screen.getByRole("tab", { selected: true })).toHaveTextContent("Code");

  await userEvent.keyboard("{ArrowRight}");
  expect(screen.getByRole("tab", { name: "Summary" })).toHaveFocus();

  await userEvent.keyboard("{End}");
  expect(screen.getByRole("tab", { name: "Code" })).toHaveFocus();
});
