import { describe, expect, it } from "vitest";
import { placeFloating } from "./placeFloating";

const screen = { width: 400, height: 600 };
const size = { width: 200, height: 100 };
const anchorAt = (left: number, top: number) => ({
  left,
  top,
  right: left + 40,
  bottom: top + 40,
});
const below = { side: "bottom", align: "start", gap: 4 } as const;

describe("placeFloating", () => {
  it("lines up with the anchor", () => {
    const anchor = anchorAt(180, 100);

    expect(placeFloating(anchor, size, screen, below)).toMatchObject({
      side: "bottom",
      top: 144,
      left: 180,
    });
    expect(
      placeFloating(anchor, size, screen, { ...below, align: "center" }).left,
    ).toBe(100);
    expect(
      placeFloating(anchor, size, screen, { ...below, align: "end" }).left,
    ).toBe(20);
  });

  it("stays inside the screen", () => {
    expect(placeFloating(anchorAt(350, 100), size, screen, below).left).toBe(
      188,
    );
    expect(
      placeFloating(anchorAt(0, 100), size, screen, { ...below, align: "end" })
        .left,
    ).toBe(12);
  });

  it("changes side only when the other has more room", () => {
    expect(placeFloating(anchorAt(0, 540), size, screen, below)).toMatchObject({
      side: "top",
      top: 436,
    });
    expect(
      placeFloating(
        anchorAt(0, 20),
        { width: 200, height: 900 },
        screen,
        below,
      ),
    ).toMatchObject({ side: "bottom", room: 524 });
  });

  it("does not leave the top of the screen when it is too tall", () => {
    const { side, top } = placeFloating(
      anchorAt(0, 500),
      { width: 200, height: 900 },
      screen,
      below,
    );

    expect(side).toBe("top");
    expect(top).toBe(12);
  });
});
