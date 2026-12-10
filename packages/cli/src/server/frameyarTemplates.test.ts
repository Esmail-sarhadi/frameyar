import { Hono } from "hono";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  bundledTemplatesDir,
  listFrameyarTemplates,
  mountFrameyarTemplateRoutes,
  readFrameyarTemplate,
} from "./frameyarTemplates.js";

const INTRO = `<!doctype html><html><head><title>معرفی</title></head><body>
<div data-composition-id="main" data-start="0" data-duration="5" data-width="1920" data-height="1080"></div>
</body></html>`;

function fixture(): string {
  const root = mkdtempSync(join(tmpdir(), "frameyar-templates-"));
  mkdirSync(join(root, "frameyar-intro"));
  writeFileSync(join(root, "frameyar-intro", "index.html"), INTRO, "utf8");
  // a multi-scene template: index + compositions/
  mkdirSync(join(root, "frameyar-launch", "compositions"), { recursive: true });
  writeFileSync(join(root, "frameyar-launch", "index.html"), INTRO.replace("5\"", "15\""), "utf8");
  writeFileSync(join(root, "frameyar-launch", "compositions", "scene-cta.html"), "<p>1</p>", "utf8");
  writeFileSync(join(root, "frameyar-launch", "compositions", "scene-problem.html"), "<p>2</p>", "utf8");
  // not a Frameyar template, and a broken one: both must be left out
  mkdirSync(join(root, "blank"));
  writeFileSync(join(root, "blank", "index.html"), "<title>Blank</title>", "utf8");
  mkdirSync(join(root, "frameyar-empty"));
  return root;
}

let root: string;
beforeEach(() => {
  root = fixture();
});
afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe("Frameyar template routes", () => {
  it("lists only Frameyar templates that have an index.html, with size, length and scenes", () => {
    const list = listFrameyarTemplates(root);
    expect(list.map((t) => t.id)).toEqual(["frameyar-intro", "frameyar-launch"]);
    expect(list[0]).toMatchObject({ title: "معرفی", duration: 5, width: 1920, height: 1080, scenes: [] });
    expect(list[1]).toMatchObject({ duration: 15, scenes: ["scene-cta", "scene-problem"] });
  });

  it("serves the list and one template's html", async () => {
    const app = new Hono();
    mountFrameyarTemplateRoutes(app, root);
    const list = await app.request("/api/frameyar/templates");
    expect(list.status).toBe(200);
    expect((await list.json()).templates).toHaveLength(2);
    const one = await app.request("/api/frameyar/templates/frameyar-intro");
    expect(one.status).toBe(200);
    expect((await one.json()).html).toContain('data-composition-id="main"');
  });

  it("refuses ids that are not a shipped Frameyar template", async () => {
    const app = new Hono();
    mountFrameyarTemplateRoutes(app, root);
    for (const id of ["blank", "..%2F..%2Fpackage", "frameyar-missing", "Frameyar-Intro"]) {
      const res = await app.request(`/api/frameyar/templates/${id}`);
      expect(res.status, id).toBe(404);
    }
    expect(readFrameyarTemplate(root, "../../package")).toBeNull();
  });

  it("returns an empty list for a folder that does not exist", () => {
    expect(listFrameyarTemplates(join(root, "nope"))).toEqual([]);
  });

  it("finds the templates shipped with this checkout", () => {
    const real = listFrameyarTemplates(bundledTemplatesDir());
    const ids = real.map((t) => t.id);
    for (const id of [
      "frameyar-intro",
      "frameyar-features",
      "frameyar-stat",
      "frameyar-quote",
      "frameyar-outro",
      "frameyar-showcase",
      "frameyar-story",
      "frameyar-changelog",
      "frameyar-bilingual",
      "frameyar-launch",
    ]) {
      expect(ids, id).toContain(id);
    }
    // the 9:16 story is portrait; the rest are 1080p landscape
    const story = real.find((t) => t.id === "frameyar-story");
    expect(story).toMatchObject({ width: 1080, height: 1920, duration: 10 });
    expect(real.find((t) => t.id === "frameyar-launch")?.scenes).toHaveLength(3);
  });
});
