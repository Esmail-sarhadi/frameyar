import type { Direction } from "dockview-react";
import { translate, type MessageKey } from "../../i18n";
import type { StudioLocale } from "../../utils/studioUiPreferences";

export const PANEL_IDS = [
  "preview",
  "timeline",
  "compositions",
  "assets",
  "code",
  "catalog",
  "design",
  "layers",
  "renders",
  "variables",
  "slideshow",
  "motionBlur",
] as const;

export type PanelId = (typeof PANEL_IDS)[number];
export type PanelZone = "left" | "center" | "right";

export interface PanelDefinition {
  title: string;
  zone: PanelZone;
  /** Where Window > <panel> puts it when it has no saved place: next to `near`. */
  reopen: { near: PanelId; direction: Direction };
  /** Content stays mounted while its tab is hidden (the preview iframe must not reload). */
  keepMounted?: true;
}

export const PANEL_DEFINITIONS = {
  preview: {
    title: "Preview",
    zone: "center",
    reopen: { near: "timeline", direction: "above" },
    keepMounted: true,
  },
  timeline: {
    title: "Timeline",
    zone: "center",
    reopen: { near: "preview", direction: "below" },
    keepMounted: true,
  },
  compositions: {
    title: "Compositions",
    zone: "left",
    reopen: { near: "preview", direction: "left" },
  },
  assets: { title: "Assets", zone: "left", reopen: { near: "compositions", direction: "within" } },
  code: { title: "Code", zone: "left", reopen: { near: "compositions", direction: "within" } },
  catalog: {
    title: "Catalog",
    zone: "left",
    reopen: { near: "compositions", direction: "within" },
  },
  design: { title: "Design", zone: "right", reopen: { near: "preview", direction: "right" } },
  layers: { title: "Layers", zone: "right", reopen: { near: "design", direction: "within" } },
  renders: { title: "Renders", zone: "right", reopen: { near: "design", direction: "within" } },
  variables: { title: "Variables", zone: "right", reopen: { near: "design", direction: "within" } },
  slideshow: { title: "Slideshow", zone: "right", reopen: { near: "design", direction: "within" } },
  motionBlur: {
    title: "Blur",
    zone: "right",
    reopen: { near: "design", direction: "within" },
  },
} as const satisfies Record<PanelId, PanelDefinition>;

/**
 * The title to SHOW for a panel, in the given locale. `PANEL_DEFINITIONS[id].title` stays
 * English on purpose: it is what a saved dock layout stores, so a layout written in one
 * language opens in another.
 */
const PANEL_TITLE_KEYS: Record<PanelId, MessageKey> = {
  preview: "panel.preview",
  timeline: "panel.timeline",
  compositions: "panel.compositions",
  assets: "panel.assets",
  code: "panel.code",
  catalog: "panel.catalog",
  design: "panel.design",
  layers: "panel.layers",
  renders: "panel.renders",
  variables: "panel.variables",
  slideshow: "panel.slideshow",
  motionBlur: "panel.motionBlur",
};

export function panelTitle(id: PanelId, locale: StudioLocale): string {
  return translate(locale, PANEL_TITLE_KEYS[id]);
}

export function isPanelId(value: unknown): value is PanelId {
  return typeof value === "string" && (PANEL_IDS as readonly string[]).includes(value);
}

export function panelsInZone(zone: PanelZone): PanelId[] {
  return PANEL_IDS.filter((id) => PANEL_DEFINITIONS[id].zone === zone);
}
