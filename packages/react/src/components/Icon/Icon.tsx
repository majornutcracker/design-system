import type { ReactNode } from "react";
import type { ControlSize } from "@majornutcracker/design-system-core";
import { cx } from "../../utils/cx";

export type IconSlotProps = {
  size?: ControlSize;
  className?: string;
  children: ReactNode;
};

/** Sizes any SVG with the icon tokens and hides it from assistive technology. */
export function IconSlot({ size = "md", className, children }: IconSlotProps) {
  return (
    <span
      aria-hidden="true"
      className={cx("mn-icon", size !== "md" && `mn-icon--${size}`, className)}
    >
      {children}
    </span>
  );
}

/*
 * The few icons the components draw themselves. Paths from Tabler Icons
 * (MIT, https://tabler.io/icons), outline set, 24 px box and 2 px stroke.
 */
const paths = {
  alertCircle: [
    "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0",
    "M12 8v4",
    "M12 16h.01",
  ],
  alertTriangle: [
    "M12 9v4",
    "M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z",
    "M12 16h.01",
  ],
  check: ["M5 12l5 5l10 -10"],
  chevronDown: ["M6 9l6 6l6 -6"],
  chevronLeft: ["M15 6l-6 6l6 6"],
  chevronRight: ["M9 6l6 6l-6 6"],
  circleCheck: ["M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", "M9 12l2 2l4 -4"],
  infoCircle: [
    "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0",
    "M12 9h.01",
    "M11 12h1v4h1",
  ],
  menu: ["M4 6l16 0", "M4 12l16 0", "M4 18l16 0"],
  x: ["M18 6l-12 12", "M6 6l12 12"],
} as const;

export type IconName = keyof typeof paths;

/** Internal: products bring their own icons as React nodes. */
export function Icon({
  name,
  ...slot
}: { name: IconName } & Omit<IconSlotProps, "children">) {
  return (
    <IconSlot {...slot}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[name].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </IconSlot>
  );
}
