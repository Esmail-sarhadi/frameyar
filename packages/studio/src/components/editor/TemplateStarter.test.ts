import { describe, expect, it } from "vitest";
import { orientationOf, templateAsComposition, toPersianDigits, uniqueCompositionName } from "./TemplateStarter";

const t = (id: string, width: number | null = 1920, height: number | null = 1080) => ({
  id,
  title: id,
  duration: 5,
  width,
  height,
});

describe("toPersianDigits", () => {
  it("writes numbers in Persian digits", () => {
    expect(toPersianDigits(8)).toBe("۸");
    expect(toPersianDigits("15")).toBe("۱۵");
    expect(toPersianDigits(1080)).toBe("۱۰۸۰");
  });

  it("leaves anything that is not a digit alone", () => {
    expect(toPersianDigits("7.5s")).toBe("۷.۵s");
  });
});

describe("orientationOf", () => {
  it("calls a taller-than-wide template portrait", () => {
    expect(orientationOf(t("frameyar-story", 1080, 1920))).toBe("portrait");
    expect(orientationOf(t("frameyar-intro", 1920, 1080))).toBe("landscape");
  });

  it("does not guess when a size is missing", () => {
    expect(orientationOf(t("frameyar-intro", null, 1080))).toBe("other");
    expect(orientationOf(t("frameyar-intro", 1920, null))).toBe("other");
  });
});

describe("uniqueCompositionName", () => {
  it("drops the frameyar- prefix", () => {
    expect(uniqueCompositionName([], "frameyar-intro")).toBe("intro");
  });

  it("adds -2, -3, … while the name is taken", () => {
    expect(uniqueCompositionName(["intro"], "frameyar-intro")).toBe("intro-2");
    expect(uniqueCompositionName(["intro", "intro-2", "intro-3"], "frameyar-intro")).toBe("intro-4");
  });

  it("never collides with the project's own index", () => {
    expect(uniqueCompositionName(["index"], "frameyar-index")).toBe("index-2");
  });
});

describe("templateAsComposition", () => {
  const shipped = `<!doctype html>
<div id="root" data-composition-id="main" data-start="0" data-duration="5"></div>
<div data-composition-src="compositions/scene-a.html" data-composition-id="scene-a"></div>
<script>
  const tl = gsap.timeline({ paused: true });
  window.__timelines["main"] = tl;
  tl.seek(0);
</script>`;

  it("writes the template under compositions/<name>.html", () => {
    expect(templateAsComposition(shipped, "intro").path).toBe("compositions/intro.html");
  });

  it("renames the composition id and the timeline key so it can live beside the project's main", () => {
    const { html } = templateAsComposition(shipped, "intro");
    expect(html).toContain('data-composition-id="intro"');
    expect(html).not.toContain('data-composition-id="main"');
    expect(html).toContain('window.__timelines["intro"]');
    expect(html).not.toContain('window.__timelines["main"]');
  });

  it("leaves a multi-scene template's scene references alone", () => {
    const { html } = templateAsComposition(shipped, "intro");
    expect(html).toContain('data-composition-src="compositions/scene-a.html"');
    expect(html).toContain('data-composition-id="scene-a"');
  });
});
