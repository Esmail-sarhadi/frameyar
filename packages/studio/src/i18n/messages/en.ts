/**
 * English messages. This file is the source of truth for the message keys: `MessageKey`
 * is derived from it, so a key that is missing here is a type error at the call site.
 * Persian lives in `fa.ts` and must have every key this file has.
 */
export const en = {
  // Shell: header
  "app.name": "Frameyar",
  "header.capture": "Capture",
  "header.capturing": "Capturing…",
  "header.inspector": "Inspector",
  "header.window": "Window",
  "header.export": "Export",
  "header.rendering": "Rendering…",
  "header.share": "Share",

  // Shell: panel titles
  "panel.preview": "Preview",
  "panel.timeline": "Timeline",
  "panel.compositions": "Compositions",
  "panel.assets": "Assets",
  "panel.code": "Code",
  "panel.catalog": "Catalog",
  "panel.design": "Design",
  "panel.layers": "Layers",
  "panel.renders": "Renders",
  "panel.variables": "Variables",
  "panel.slideshow": "Slideshow",
  "panel.motionBlur": "Blur",

  // Shell: project breadcrumb and empty states
  "shell.project": "Project",
  "shell.switcher": "Switch project",
  "shell.newProject": "New project",
  "shell.openProject": "Open project",
  "shell.settings": "Settings",
  "shell.close": "Close",

  // Locale
  "locale.name.en": "English",
  "locale.name.fa": "فارسی",
  "locale.label": "Language",
} as const;

export type MessageKey = keyof typeof en;
