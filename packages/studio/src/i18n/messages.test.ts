import { describe, expect, it } from "vitest";
import { en } from "./messages/en";
import { fa } from "./messages/fa";
import { LOCALE_DIRECTION, translate } from "./index";

describe("Frameyar messages", () => {
  it("Persian has every English key, and no extra ones", () => {
    expect(Object.keys(fa).sort()).toEqual(Object.keys(en).sort());
  });

  it("no message is empty in either language", () => {
    for (const [key, text] of Object.entries(en)) expect(text.trim(), key).not.toBe("");
    for (const [key, text] of Object.entries(fa)) expect(text.trim(), key).not.toBe("");
  });

  it("Persian is laid out right to left and English left to right", () => {
    expect(LOCALE_DIRECTION).toEqual({ en: "ltr", fa: "rtl" });
  });

  it("translates the shell and the shared actions", () => {
    expect(translate("en", "common.cancel")).toBe("Cancel");
    expect(translate("fa", "common.cancel")).toBe("لغو");
    expect(translate("fa", "common.delete")).toBe("حذف");
    expect(translate("fa", "app.name")).toBe("فریم‌یار");
    expect(translate("fa", "panel.timeline")).toBe("تایم‌لاین");
  });
});
