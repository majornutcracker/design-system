import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet } from "react-native";
import {
  AccordionItem,
  Badge,
  Button,
  Checkbox,
  Dialog,
  IconButton,
  Logo,
  Progress,
  Radio,
  RadioGroup,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Tag,
  Text,
  TextField,
  ThemeProvider,
  ToastProvider,
  useToast,
} from ".";

describe("theme", () => {
  it("colors the components with the closest provider", async () => {
    await render(
      <ThemeProvider mode="dark" theme={{ color: { accentText: "#123456" } }}>
        <Text>Body</Text>
        <Text tone="accent">Accent</Text>
      </ThemeProvider>,
    );

    expect(StyleSheet.flatten(screen.getByText("Body").props.style).color).toBe(
      "#FFFFFF",
    );
    expect(
      StyleSheet.flatten(screen.getByText("Accent").props.style).color,
    ).toBe("#123456");
  });
});

describe("Button", () => {
  it("runs its action", async () => {
    const onPress = jest.fn();
    await render(<Button onPress={onPress}>Save</Button>);

    await fireEvent.press(screen.getByRole("button", { name: "Save" }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("ignores presses while loading and says it is busy", async () => {
    const onPress = jest.fn();
    await render(
      <Button loading onPress={onPress}>
        Saving
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Saving" });

    await fireEvent.press(button);

    expect(onPress).not.toHaveBeenCalled();
    expect(button).toBeBusy();
    expect(button).toBeDisabled();
  });

  it("names an icon button and gives it a 44 pt target", async () => {
    await render(<IconButton label="Search" icon={() => null} />);
    const button = screen.getByRole("button", { name: "Search" });

    expect(StyleSheet.flatten(button.props.style).minHeight).toBe(40);
    expect(button.props.hitSlop).toBe(2);
  });
});

describe("TextField", () => {
  it("names the input and replaces the help with the error", async () => {
    const { rerender } = await render(
      <TextField label="Email" help="Only to answer you." />,
    );
    expect(screen.getByLabelText("Email").props.accessibilityHint).toBe(
      "Only to answer you.",
    );

    await rerender(
      <TextField
        label="Email"
        help="Only to answer you."
        error="Add a domain."
      />,
    );
    expect(screen.getByText("Add a domain.")).toBeOnTheScreen();
    expect(screen.queryByText("Only to answer you.")).toBeNull();
  });

  it("cannot be edited while disabled", async () => {
    const onChangeText = jest.fn();
    await render(
      <TextField label="Email" disabled onChangeText={onChangeText} />,
    );

    await fireEvent.changeText(screen.getByLabelText("Email"), "a");

    expect(onChangeText).not.toHaveBeenCalled();
  });
});

describe("choices", () => {
  it("toggles a checkbox from its row", async () => {
    const onCheckedChange = jest.fn();
    await render(
      <Checkbox label="Email notices" onCheckedChange={onCheckedChange} />,
    );
    const checkbox = screen.getByRole("checkbox", { name: "Email notices" });

    await fireEvent.press(checkbox);

    expect(checkbox).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("announces a partly checked box", async () => {
    await render(<Checkbox label="All" indeterminate />);

    expect(screen.getByRole("checkbox")).toBePartiallyChecked();
  });

  it("is announced as one switch, not two", async () => {
    await render(<Switch label="Dark mode" defaultChecked />);

    expect(screen.getAllByRole("switch")).toHaveLength(1);
    expect(screen.getByRole("switch", { name: "Dark mode" })).toBeChecked();
  });

  it("keeps one radio selected", async () => {
    const onValueChange = jest.fn();
    await render(
      <RadioGroup
        label="Plan"
        defaultValue="month"
        onValueChange={onValueChange}
      >
        <Radio value="month" label="Monthly" />
        <Radio value="year" label="Yearly" />
        <Radio value="custom" label="Custom" disabled />
      </RadioGroup>,
    );

    await fireEvent.press(screen.getByRole("radio", { name: "Custom" }));
    await fireEvent.press(screen.getByRole("radio", { name: "Yearly" }));

    expect(onValueChange.mock.calls).toEqual([["year"]]);
    expect(screen.getByRole("radio", { name: "Yearly" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Monthly" })).not.toBeChecked();
  });
});

describe("small pieces", () => {
  it("removes a tag", async () => {
    const onRemove = jest.fn();
    await render(<Tag onRemove={onRemove}>Design</Tag>);

    await fireEvent.press(
      screen.getByRole("button", { name: "Remove Design" }),
    );

    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("shows a badge with a number", async () => {
    await render(<Badge tone="solid">{3}</Badge>);

    expect(screen.getByText("3")).toBeOnTheScreen();
  });

  it("reports the progress within its limits", async () => {
    await render(<Progress label="Uploading" value={150} />);

    expect(
      screen.getByRole("progressbar", { name: "Uploading" }),
    ).toHaveAccessibilityValue({ now: 100, text: "100%" });
  });
});

describe("Logo", () => {
  it("opens the website of the brand", async () => {
    const openURL = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<Logo />);

    await fireEvent.press(
      screen.getByRole("link", { name: "Majornutcracker" }),
    );

    expect(openURL).toHaveBeenCalledWith("https://majornutcracker.com");
    openURL.mockRestore();
  });

  it("does what the app says instead", async () => {
    const openURL = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    const onPress = jest.fn();
    await render(<Logo variant="isotype" onPress={onPress} />);

    await fireEvent.press(screen.getByRole("link"));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(openURL).not.toHaveBeenCalled();
    openURL.mockRestore();
  });

  it("uses the version for the background", async () => {
    await render(
      <ThemeProvider mode="dark">
        <Logo variant="poweredBy" tone="mono" />
      </ThemeProvider>,
    );

    expect(
      screen.getByTestId(/powerby\/logotipo-white-dark\.svg$/, {
        includeHiddenElements: true,
      }),
    ).toBeTruthy();
  });
});

describe("Tabs", () => {
  it("shows only the open panel", async () => {
    await render(
      <Tabs defaultValue="summary">
        <TabList label="Project">
          <Tab value="summary">Summary</Tab>
          <Tab value="code">Code</Tab>
        </TabList>
        <TabPanel value="summary">
          <Text>About it</Text>
        </TabPanel>
        <TabPanel value="code">
          <Text>Source</Text>
        </TabPanel>
      </Tabs>,
    );

    await fireEvent.press(screen.getByRole("tab", { name: "Code" }));

    expect(screen.getByRole("tab", { name: "Code" })).toBeSelected();
    expect(screen.getByText("Source")).toBeOnTheScreen();
    expect(screen.queryByText("About it")).toBeNull();
  });
});

describe("AccordionItem", () => {
  it("opens and closes", async () => {
    await render(<AccordionItem title="Question">Answer</AccordionItem>);
    const header = screen.getByRole("button", { name: "Question" });

    expect(header).toBeCollapsed();
    await fireEvent.press(header);
    expect(header).toBeExpanded();
    expect(screen.getByText("Answer")).toBeOnTheScreen();
  });
});

describe("Dialog", () => {
  it.each([
    [true, 2],
    [false, 1],
  ])(
    "with outside presses %s it asks to close %i times",
    async (closeOnOutsidePress, times) => {
      const onClose = jest.fn();
      await render(
        <Dialog
          open
          onClose={onClose}
          title="Delete this project"
          closeOnOutsidePress={closeOnOutsidePress}
        >
          This cannot be undone.
        </Dialog>,
      );

      await fireEvent.press(screen.getByRole("button", { name: "Close" }));
      await fireEvent.press(
        screen.getByTestId("dialog-overlay", { includeHiddenElements: true }),
      );

      expect(onClose).toHaveBeenCalledTimes(times);
    },
  );
});

describe("Toast", () => {
  function Trigger({ onUndo }: { onUndo?: () => void }) {
    const toast = useToast();

    return (
      <Button
        onPress={() =>
          toast.show({
            message: "Project archived",
            action: onUndo && { label: "Undo", onPress: onUndo },
          })
        }
      >
        Archive
      </Button>
    );
  }

  beforeEach(() => void jest.useFakeTimers());
  afterEach(() => void jest.useRealTimers());

  it("leaves after six seconds", async () => {
    await render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    await fireEvent.press(screen.getByRole("button", { name: "Archive" }));
    expect(screen.getByText("Project archived")).toBeOnTheScreen();

    await act(async () => void jest.advanceTimersByTime(6000));
    expect(screen.queryByText("Project archived")).toBeNull();
  });

  it("runs its action and closes", async () => {
    const onUndo = jest.fn();
    await render(
      <ToastProvider>
        <Trigger onUndo={onUndo} />
      </ToastProvider>,
    );
    await fireEvent.press(screen.getByRole("button", { name: "Archive" }));
    await fireEvent.press(screen.getByRole("button", { name: "Undo" }));

    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Project archived")).toBeNull();
  });
});
