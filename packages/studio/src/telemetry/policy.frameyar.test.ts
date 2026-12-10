// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Frameyar ships no PostHog key. With no key the policy must say no for every
// profile, whatever any single control says. These tests pin that, so adding a
// key back is a decision someone has to make here, not an accident.

describe("Frameyar telemetry", () => {
  let browserTelemetryAllowed: typeof import("./policy").browserTelemetryAllowed;
  let isApiKeyConfigured: typeof import("./policy").isApiKeyConfigured;

  beforeEach(async () => {
    localStorage.clear();
    delete window.__HF_CLI_TELEMETRY_DISABLED;
    vi.resetModules();
    ({ browserTelemetryAllowed, isApiKeyConfigured } = await import("./policy"));
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("ships no telemetry key", () => {
    expect(isApiKeyConfigured()).toBe(false);
  });

  it("is off in a production-like env with nothing else set", () => {
    vi.stubEnv("DEV", false);
    vi.stubEnv("VITE_HYPERFRAMES_NO_TELEMETRY", "");
    Object.defineProperty(navigator, "doNotTrack", { value: null, configurable: true });
    expect(browserTelemetryAllowed()).toBe(false);
  });

  it("stays off even when the CLI, the build flag and the browser storage all permit it", () => {
    vi.stubEnv("DEV", false);
    vi.stubEnv("VITE_HYPERFRAMES_NO_TELEMETRY", "");
    Object.defineProperty(navigator, "doNotTrack", { value: null, configurable: true });
    window.__HF_CLI_TELEMETRY_DISABLED = false;
    localStorage.setItem("hyperframes-studio:telemetryDisabled", "0");
    expect(browserTelemetryAllowed()).toBe(false);
  });
});
