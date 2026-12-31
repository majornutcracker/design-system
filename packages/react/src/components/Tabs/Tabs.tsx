import {
  createContext,
  useContext,
  useId,
  useMemo,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { moveFocus } from "../../utils/rovingFocus";
import { useControllableState } from "../../utils/useControllableState";

type TabsContextValue = {
  baseId: string;
  value: string;
  select: (value: string) => void;
};

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(component: string): TabsContextValue {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error(`${component} must be used inside Tabs.`);
  }

  return context;
}

export type TabsProps = {
  value?: string;
  /** Tab open at the start when `value` is not given. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: ReactNode;
};

/** Switches views without leaving the page. */
export function Tabs({
  value,
  defaultValue = "",
  onValueChange,
  children,
}: TabsProps) {
  const baseId = useId();
  const [selected, select] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  });
  const context = useMemo(
    () => ({ baseId, value: selected, select }),
    [baseId, selected, select],
  );

  return (
    <TabsContext.Provider value={context}>{children}</TabsContext.Provider>
  );
}

export type TabListProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "aria-label"
> & {
  /** Accessible name of the group. */
  label: string;
  /** `bar` goes inside a toolbar: no line below and closer together. */
  variant?: "line" | "bar";
};

export function TabList({
  label,
  variant = "line",
  className,
  ...rest
}: TabListProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const tabs = event.currentTarget.querySelectorAll<HTMLElement>(
      '[role="tab"]:not(:disabled)',
    );
    const focused = moveFocus(event.key, [...tabs], {
      next: "ArrowRight",
      previous: "ArrowLeft",
    });

    if (focused) {
      event.preventDefault();
      focused.click();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cx("mn-tabs", variant === "bar" && "mn-tabs--bar", className)}
      onKeyDown={handleKeyDown}
      {...rest}
    />
  );
}

export type TabProps = Omit<ComponentPropsWithoutRef<"button">, "value"> & {
  value: string;
};

export function Tab({ value, className, onClick, ...rest }: TabProps) {
  const tabs = useTabs("Tab");
  const selected = tabs.value === value;

  return (
    <button
      type="button"
      role="tab"
      id={`${tabs.baseId}-tab-${value}`}
      aria-selected={selected}
      aria-controls={`${tabs.baseId}-panel-${value}`}
      tabIndex={selected ? 0 : -1}
      className={cx("mn-tab", className)}
      onClick={(event) => {
        onClick?.(event);
        tabs.select(value);
      }}
      {...rest}
    />
  );
}

export type TabPanelProps = ComponentPropsWithoutRef<"div"> & {
  value: string;
  /** Without the space above, for a panel that fills its container. */
  flush?: boolean;
};

/** Its content exists only while the tab is open. */
export function TabPanel({
  value,
  flush = false,
  className,
  children,
  ...rest
}: TabPanelProps) {
  const tabs = useTabs("TabPanel");
  const selected = tabs.value === value;

  return (
    <div
      role="tabpanel"
      id={`${tabs.baseId}-panel-${value}`}
      aria-labelledby={`${tabs.baseId}-tab-${value}`}
      tabIndex={0}
      hidden={!selected}
      className={cx("mn-tab-panel", flush && "mn-tab-panel--flush", className)}
      {...rest}
    >
      {selected && children}
    </div>
  );
}
