import { describe, expect, it } from "vitest";
import { fitTourRect, padTourRect, unionTourRects } from "./tourCamera";

const box = { x: 32, y: 32, width: 1000, height: 500 };

describe("tour camera", () => {
  it("unions rects into the smallest rect that contains them", () => {
    expect(
      unionTourRects([
        { x: 10, y: 20, width: 30, height: 40 },
        { x: 100, y: 5, width: 10, height: 10 },
      ]),
    ).toEqual({ x: 10, y: 5, width: 100, height: 55 });
    expect(unionTourRects([])).toBeNull();
  });

  it("fits a small part at the largest scale the box allows", () => {
    const target = { x: 200, y: 100, width: 100, height: 50 };
    expect(fitTourRect(target, box, 4)).toBe(4);
  });

  it("never zooms out and never exceeds the maximum scale", () => {
    const huge = { x: 0, y: 0, width: 4000, height: 2000 };
    expect(fitTourRect(huge, box, 2.6)).toBe(1);
    const tiny = { x: 0, y: 0, width: 4, height: 4 };
    expect(fitTourRect(tiny, box, 2.6)).toBe(2.6);
  });

  it("pads a rect on every side", () => {
    expect(padTourRect({ x: 10, y: 10, width: 20, height: 20 }, 5)).toEqual({
      x: 5,
      y: 5,
      width: 30,
      height: 30,
    });
  });
});
