import { useEffect, useState } from "react";
import { useT } from "../i18n";

/**
 * A short, in-app tour. It is plain HTML in the Studio shell: no hosted help centre, no network,
 * and the copy comes from the same dictionaries as the rest of the interface.
 */
export function StudioTour() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  const steps = [
    { title: t("tour.s1t"), body: t("tour.s1b") },
    { title: t("tour.s2t"), body: t("tour.s2b") },
    { title: t("tour.s3t"), body: t("tour.s3b") },
    { title: t("tour.s4t"), body: t("tour.s4b") },
    { title: t("tour.s5t"), body: t("tour.s5b") },
  ];
  const last = steps.length - 1;
  // The message is shared, but a Persian UI shows Persian digits.
  const fa = document.documentElement.lang === "fa";
  const digits = (value: number) => (fa ? String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : String(value));

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const forward = event.key === (document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight");
        setStep((value) => Math.min(last, Math.max(0, value + (forward ? 1 : -1))));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, last]);

  return (
    <>
      <button
        type="button"
        className="flex h-8 items-center gap-1.5 rounded-full border border-panel-border bg-panel-surface px-3 text-step-10 font-semibold text-panel-text-2 transition-colors hover:border-panel-accent/60 hover:text-panel-text-0"
        onClick={() => { setStep(0); setOpen(true); }}
        aria-label={t("tour.open")}
        data-testid="studio-tour-open"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
          <path d="m15.2 8.8-2 4.4-4.4 2 2-4.4z" fill="currentColor" />
        </svg>
        <span>{t("tour.label")}</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="studio-tour-title" className="w-full max-w-lg rounded-3xl border border-panel-border bg-panel-surface p-6 shadow-popover">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-step-11 font-bold text-panel-text-2">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-4"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" /><path d="m15.2 8.8-2 4.4-4.4 2 2-4.4z" fill="currentColor" /></svg>
                {t("tour.kicker")}
              </span>
              <button type="button" onClick={() => setOpen(false)} aria-label={t("tour.close")} className="rounded-full px-2 py-1 text-panel-text-3 hover:bg-panel-hover hover:text-panel-text-0">✕</button>
            </div>
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-panel-border">
              <div className="h-full rounded-full bg-gradient-to-r from-[#7c6cf0] to-[#f28bb4] transition-[width] duration-300" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
            </div>
            <p className="mt-3 text-step-9 font-bold text-accent-ink">{t("tour.step", { current: digits(step + 1), total: digits(steps.length) })}</p>
            <h2 id="studio-tour-title" className="mt-1 text-[18px] font-bold leading-tight text-panel-text-0">{steps[step]?.title}</h2>
            <p className="mt-3 min-h-24 text-step-11 leading-relaxed text-panel-text-2" aria-live="polite">{steps[step]?.body}</p>
            <div className="mt-5 flex items-center justify-between gap-2">
              <button type="button" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))} className="rounded-full border border-panel-border px-4 py-2 text-step-10 font-semibold text-panel-text-1 disabled:opacity-40">{t("tour.prev")}</button>
              <button type="button" onClick={() => (step === last ? setOpen(false) : setStep((value) => value + 1))} className="rounded-full bg-accent px-4 py-2 text-step-10 font-bold text-on-accent">{step === last ? t("tour.done") : t("tour.next")}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
