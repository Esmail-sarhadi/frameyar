import type { Hono } from "hono";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readBundleFile } from "./readBundleFile.js";

const here = dirname(fileURLToPath(import.meta.url));

/**
 * The templates folder of this CLI. Built, it is `dist/templates` beside the server
 * bundle (`dist/server`); from source it is `src/templates` one level up.
 */
export function bundledTemplatesDir(): string {
  for (const dir of [resolve(here, "templates"), resolve(here, "..", "templates")]) {
    if (existsSync(dir)) return dir;
  }
  return resolve(here, "templates");
}

/** Template ids are folder names under templates/: lowercase words and dashes only. */
const TEMPLATE_ID = /^[a-z0-9-]{1,48}$/;

export interface FrameyarTemplateSummary {
  id: string;
  title: string;
  /** Seconds, from the composition's data-duration. */
  duration: number | null;
  width: number | null;
  height: number | null;
  /** Whether the template is one file or a folder of scenes. */
  scenes: string[];
}

/**
 * The templates that ship inside the CLI bundle. `init --example <id>` copies the same
 * folder into a new project; the Studio lists them so a scene can be added without the terminal.
 */
export function templatesRoot(base: string): string {
  return join(base, "templates");
}

function readDurationAttrs(html: string): { duration: number | null; width: number | null; height: number | null } {
  // The root element's attributes are the composition's declared size and length.
  const root = html.match(/<[a-z]+[^>]*data-composition-id="main"[^>]*>/i)?.[0] ?? "";
  const num = (name: string): number | null => {
    const value = root.match(new RegExp(`data-${name}="([0-9.]+)"`))?.[1];
    return value === undefined ? null : Number(value);
  };
  return { duration: num("duration"), width: num("width"), height: num("height") };
}

function readTitle(html: string, fallback: string): string {
  return html.match(/<title>([^<]{1,120})<\/title>/i)?.[1]?.trim() || fallback;
}

export function listFrameyarTemplates(root: string): FrameyarTemplateSummary[] {
  if (!existsSync(root)) return [];
  const out: FrameyarTemplateSummary[] = [];
  for (const name of readdirSync(root).sort()) {
    if (!name.startsWith("frameyar-") || !TEMPLATE_ID.test(name)) continue;
    const dir = join(root, name);
    const index = join(dir, "index.html");
    if (!statSync(dir).isDirectory() || !existsSync(index)) continue;
    const html = readFileSync(index, "utf8");
    const compositions = join(dir, "compositions");
    const scenes = existsSync(compositions)
      ? readdirSync(compositions)
          .filter((f) => f.endsWith(".html"))
          .sort()
          .map((f) => f.replace(/\.html$/, ""))
      : [];
    out.push({ id: name, title: readTitle(html, name), scenes, ...readDurationAttrs(html) });
  }
  return out;
}

/** One template's index.html, or null when the id is not a shipped Frameyar template. */
export function readFrameyarTemplate(root: string, id: string): string | null {
  if (!TEMPLATE_ID.test(id) || !id.startsWith("frameyar-")) return null;
  const file = readBundleFile(join(root, id, "index.html"));
  return file ? file.toString("utf8") : null;
}

export function mountFrameyarTemplateRoutes(app: Hono, templatesDir: string): void {
  app.get("/api/frameyar/templates", (c) => c.json({ templates: listFrameyarTemplates(templatesDir) }));
  app.get("/api/frameyar/templates/:id", (c) => {
    const id = c.req.param("id");
    const html = readFrameyarTemplate(templatesDir, id);
    if (html === null) return c.json({ error: "not-found" }, 404);
    return c.json({ id, html });
  });
}
