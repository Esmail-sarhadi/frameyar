import type { PanelId } from "../dock/panelRegistry";

/** What a step points the camera at. */
export type TourTarget =
  /** The whole window, unzoomed: the opening and closing steps. */
  | { kind: "app" }
  /** A dock panel: the step activates it first, then frames its group. */
  | { kind: "panel"; panel: PanelId }
  /** Anything addressable in the DOM; the step frames the union of the matches. */
  | { kind: "selectors"; selectors: readonly string[] };

export interface TourStep {
  /** The copy lives in the dictionaries as `tour.<id>.title` and `tour.<id>.body`. */
  id: string;
  target: TourTarget;
}

/**
 * Every part of the Studio, in the order a new user meets them: the top bar, the left
 * column, the film and its transport, the timeline, the right column, and the way out.
 */
export const TOUR_STEPS = [
  { id: "welcome", target: { kind: "app" } },
  { id: "header", target: { kind: "selectors", selectors: ['[data-tour-id="header"]'] } },
  { id: "project", target: { kind: "selectors", selectors: ['[data-tour-id="header-project"]'] } },
  { id: "tools", target: { kind: "selectors", selectors: ['[data-tour-id="header-tools"]'] } },
  {
    id: "language",
    target: {
      kind: "selectors",
      selectors: ['[data-testid="studio-tour-open"]', '[data-testid="header-locale"]'],
    },
  },
  { id: "window", target: { kind: "selectors", selectors: ['[data-tour-id="header-window"]'] } },
  { id: "share", target: { kind: "selectors", selectors: ['[data-tour-id="header-share"]'] } },
  { id: "export", target: { kind: "selectors", selectors: ['[data-testid="header-export"]'] } },
  { id: "compositions", target: { kind: "panel", panel: "compositions" } },
  { id: "assets", target: { kind: "panel", panel: "assets" } },
  { id: "code", target: { kind: "panel", panel: "code" } },
  { id: "catalog", target: { kind: "panel", panel: "catalog" } },
  { id: "lint", target: { kind: "selectors", selectors: ['[data-tour-id="lint"]'] } },
  { id: "preview", target: { kind: "panel", panel: "preview" } },
  {
    id: "stage-tools",
    target: { kind: "selectors", selectors: ['[data-tour-id="preview-tools"]'] },
  },
  {
    id: "transport",
    target: { kind: "selectors", selectors: ['[data-tour-id="preview-transport"]'] },
  },
  { id: "timeline", target: { kind: "panel", panel: "timeline" } },
  {
    id: "timeline-tools",
    target: { kind: "selectors", selectors: ['[data-tour-id="timeline-toolbar"]'] },
  },
  { id: "tracks", target: { kind: "selectors", selectors: ['[data-tour-id="timeline-tracks"]'] } },
  { id: "design", target: { kind: "panel", panel: "design" } },
  { id: "layers", target: { kind: "panel", panel: "layers" } },
  { id: "renders", target: { kind: "panel", panel: "renders" } },
  { id: "variables", target: { kind: "panel", panel: "variables" } },
  { id: "blur", target: { kind: "panel", panel: "motionBlur" } },
  { id: "slideshow", target: { kind: "panel", panel: "slideshow" } },
  { id: "finish", target: { kind: "app" } },
] as const satisfies readonly TourStep[];

export type TourStepId = (typeof TOUR_STEPS)[number]["id"];

/** The dictionary key of a step's title or body. */
export function tourStepKey(id: TourStepId, part: "title" | "body") {
  return `tour.${id}.${part}` as const;
}
