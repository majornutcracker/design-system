export type FloatingSide = "top" | "bottom";
export type FloatingAlign = "start" | "center" | "end";

export type FloatingOptions = {
  side: FloatingSide;
  align: FloatingAlign;
  /** Distance to the anchor. */
  gap: number;
};

type Box = Pick<DOMRect, "top" | "right" | "bottom" | "left">;
type Size = { width: number; height: number };

/** Free space kept between a floating element and the edge of the screen. */
export const SCREEN_MARGIN = 12;

const opposite = { top: "bottom", bottom: "top" } as const;

/**
 * Where a floating element goes, in screen coordinates. It changes side when
 * it does not fit and there is more room on the other, and shifts sideways to
 * stay on screen. `room` is the height it can take there.
 */
export function placeFloating(
  anchor: Box,
  { width, height }: Size,
  screen: Size,
  { side, align, gap }: FloatingOptions,
): { side: FloatingSide; top: number; left: number; room: number } {
  const roomAt = {
    top: anchor.top - gap - SCREEN_MARGIN,
    bottom: screen.height - anchor.bottom - gap - SCREEN_MARGIN,
  };
  const finalSide =
    height > roomAt[side] && roomAt[opposite[side]] > roomAt[side]
      ? opposite[side]
      : side;
  const room = Math.max(roomAt[finalSide], 0);
  const wantedLeft = {
    start: anchor.left,
    center: (anchor.left + anchor.right - width) / 2,
    end: anchor.right - width,
  }[align];
  const lastLeft = screen.width - width - SCREEN_MARGIN;

  return {
    side: finalSide,
    top:
      finalSide === "bottom"
        ? anchor.bottom + gap
        : anchor.top - gap - Math.min(height, room),
    left: Math.max(SCREEN_MARGIN, Math.min(wantedLeft, lastLeft)),
    room,
  };
}
