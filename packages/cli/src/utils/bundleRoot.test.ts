import { describe, expect, it } from "vitest";
import { bundleRoot, isCompiledExecutable } from "./bundleRoot.js";

describe("isCompiledExecutable", () => {
  it("recognises the virtual folder a Bun executable serves its modules from", () => {
    expect(isCompiledExecutable("B:\\~BUN\\root")).toBe(true);
    expect(isCompiledExecutable("file:///B:/%7EBUN/root/probe.exe")).toBe(false); // a URL, not a folder
  });

  it("is false for a source checkout and for the built dist", () => {
    expect(isCompiledExecutable("C:\\repo\\packages\\cli\\src\\server")).toBe(false);
    expect(isCompiledExecutable("/repo/packages/cli/dist/server")).toBe(false);
    expect(isCompiledExecutable("")).toBe(false);
  });

  it("needs `~BUN` directly above `root`", () => {
    expect(isCompiledExecutable("C:\\work\\~BUN\\other\\root")).toBe(false);
    expect(isCompiledExecutable("C:\\work\\root")).toBe(false);
  });
});

describe("bundleRoot", () => {
  it("is the module's own folder when not compiled", () => {
    expect(bundleRoot("/repo/packages/cli/dist/server", "/usr/bin/node")).toBe(
      "/repo/packages/cli/dist/server",
    );
  });

  it("is the exe's folder when compiled, wherever the exe was started from", () => {
    expect(bundleRoot("B:\\~BUN\\root", "C:\\Program Files\\Frameyar\\frameyar.exe")).toBe(
      "C:\\Program Files\\Frameyar",
    );
  });

  it("does not depend on the current working directory", () => {
    const cwd = process.cwd();
    expect(bundleRoot("B:\\~BUN\\root", "D:\\apps\\frameyar.exe")).toBe("D:\\apps");
    expect(process.cwd()).toBe(cwd);
  });
});
