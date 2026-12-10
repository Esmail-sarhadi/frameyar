import { useSyncExternalStore } from "react";
import {
  readStudioUiPreferences,
  writeStudioUiPreferences,
  type StudioLocale,
} from "../utils/studioUiPreferences";
import { en, type MessageKey } from "./messages/en";
import { fa } from "./messages/fa";

export type { StudioLocale, MessageKey };

/** The writing direction each locale needs; `dir` on <html> mirrors the shell, never the timeline. */
export const LOCALE_DIRECTION: Record<StudioLocale, "ltr" | "rtl"> = {
  en: "ltr",
  fa: "rtl",
};

const MESSAGES: Record<StudioLocale, Record<MessageKey, string>> = { en, fa };

export function savedStudioLocale(): StudioLocale {
  return readStudioUiPreferences().locale ?? "en";
}

export function shownStudioLocale(): StudioLocale {
  return document.documentElement.lang === "fa" ? "fa" : "en";
}

export function setStudioLocale(locale: StudioLocale): void {
  writeStudioUiPreferences({ locale });
  applyStudioLocale(locale);
}

/** Put the locale on <html>. Called before the first paint by index.html and on every change. */
export function applyStudioLocale(locale: StudioLocale): void {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = LOCALE_DIRECTION[locale];
}

type Values = Record<string, string | number>;

/**
 * Translate `key`. `{name}` placeholders are filled from `values`; a missing one is left
 * as written so a broken call is visible on screen rather than silently empty.
 */
export function translate(locale: StudioLocale, key: MessageKey, values?: Values): string {
  let text = MESSAGES[locale][key] ?? en[key];
  if (values) {
    for (const [name, value] of Object.entries(values)) {
      text = text.split(`{${name}}`).join(String(value));
    }
  }
  return text;
}

function subscribe(listener: () => void): () => void {
  const observer = new MutationObserver(listener);
  observer.observe(document.documentElement, { attributeFilter: ["lang"] });
  return () => observer.disconnect();
}

/** Re-renders when the locale on <html> changes. */
export function useStudioLocale(): StudioLocale {
  return useSyncExternalStore(subscribe, shownStudioLocale);
}

/** The bound translator for the locale currently shown. */
export function useT(): (key: MessageKey, values?: Values) => string {
  const locale = useStudioLocale();
  return (key, values) => translate(locale, key, values);
}
