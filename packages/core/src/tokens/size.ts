export type ControlSize = "sm" | "md" | "lg";

export type SizeTokens = {
  /** Height of buttons and inputs. */
  control: Record<ControlSize, number>;
  icon: Record<ControlSize, number>;
  /** Smallest comfortable touch target. */
  targetMin: number;
  borderWidth: number;
  focusWidth: number;
  focusOffset: number;
  /** Maximum widths: `text` for reading, `page` for layouts. */
  container: Record<"text" | "page", number>;
};

export const size: SizeTokens = {
  control: { sm: 32, md: 40, lg: 48 },
  icon: { sm: 16, md: 20, lg: 24 },
  targetMin: 44,
  borderWidth: 1,
  focusWidth: 2,
  focusOffset: 2,
  container: { text: 640, page: 1200 },
};
