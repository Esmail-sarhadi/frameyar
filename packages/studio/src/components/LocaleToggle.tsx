import { Globe } from "@phosphor-icons/react";
import { setStudioLocale, translate, useStudioLocale, type StudioLocale } from "../i18n";
import { IconButton, Tooltip } from "./ui";

const NEXT: Record<StudioLocale, StudioLocale> = { en: "fa", fa: "en" };

/**
 * Header switch between Persian and English. Shows the language you would switch TO,
 * in its own script, so it reads the same in either locale.
 */
export function LocaleToggle() {
  const locale = useStudioLocale();
  const next = NEXT[locale];
  const nextName = translate(next, next === "fa" ? "locale.name.fa" : "locale.name.en");
  const label = translate(locale, "locale.toggle", { name: nextName });
  return (
    <Tooltip label={label} side="bottom">
      <IconButton
        onClick={() => setStudioLocale(next)}
        aria-label={label}
        data-testid="header-locale"
        lang={next}
        icon={
          <span className="inline-flex items-center gap-1">
            <Globe size={14} aria-hidden="true" />
            <span className="text-step-11 font-semibold leading-none">{next === "fa" ? "فا" : "EN"}</span>
          </span>
        }
      />
    </Tooltip>
  );
}
