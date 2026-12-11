/**
 * The tour's camera helpers. The zoom is CSS `zoom` on the app shell (real layout, so
 * dockview, the preview iframe and the timeline all stay consistent), and the pan is the
 * document scroll. These helpers only do the rectangle arithmetic.
 */

export interface TourRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** The smallest rect that contains every input rect, or null when there is none. */
export function unionTourRects(rects: readonly TourRect[]): TourRect | null {
  if (rects.length === 0) return null;
  let left = Number.POSITIVE_INFINITY;
  let top = Number.POSITIVE_INFINITY;
  let right = Number.NEGATIVE_INFINITY;
  let bottom = Number.NEGATIVE_INFINITY;
  for (const rect of rects) {
    left = Math.min(left, rect.x);
    top = Math.min(top, rect.y);
    right = Math.max(right, rect.x + rect.width);
    bottom = Math.max(bottom, rect.y + rect.height);
  }
  return { x: left, y: top, width: right - left, height: bottom - top };
}

/** `rect` grown by `padding` on every side. */
export function padTourRect(rect: TourRect, padding: number): TourRect {
  return {
    x: rect.x - padding,
    y: rect.y - padding,
    width: rect.width + padding * 2,
    height: rect.height + padding * 2,
  };
}

/**
 * The zoom that frames `target` inside `box`: centred, as large as fits, never smaller
 * than 1 (the tour never zooms out) and never larger than `maxScale`.
 */
export function fitTourRect(target: TourRect, box: TourRect, maxScale: number): number {
  const fit = Math.min(
    box.width / Math.max(target.width, 1),
    box.height / Math.max(target.height, 1),
  );
  return Math.min(maxScale, Math.max(1, fit));
}
