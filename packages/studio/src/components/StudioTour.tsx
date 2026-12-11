import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LOCALE_DIRECTION, translate, useStudioLocale, useT, type StudioLocale } from "../i18n";
import { useDockLayoutStore } from "./dock/dockLayoutStore";
import { fitTourRect, padTourRect, unionTourRects, type TourRect } from "./tour/tourCamera";
import { TOUR_STEPS, tourStepKey, type TourStep } from "./tour/tourSteps";

/** How far the camera may zoom in, how long the move takes, and how long a panel may take to mount. */
const MAX_SCALE = 2.6;
const MOVE_MS = 480;
const FIND_TIMEOUT_MS = 2500;
/** Breathing room around the framed part, and the margin the card keeps from the edges. */
const SPOT_PADDING = 14;
const EDGE = 32;
const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

const rectOf = (element: Element): TourRect => {
  const rect = element.getBoundingClientRect();
  return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
};

const elementsOf = (step: TourStep): Element[] => {
  if (step.target.kind === "app") return [];
  if (step.target.kind === "panel") {
    const tab = document.querySelector(`[role="tab"][data-tab-panel-id="${step.target.panel}"]`);
    const group = tab?.closest(".dv-groupview");
    return group ? [group] : [];
  }
  return [...document.querySelectorAll(step.target.selectors.join(","))].filter((element) => {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });
};

/**
 * The guided tour of the whole Studio. It opens from the header, and every step points a
 * camera at one part of the interface: the shell is zoomed with CSS `zoom` and panned by
 * the document scroll (both are real layout, so every panel, the preview iframe and the
 * timeline stay consistent), everything else is dimmed, and a card explains the part in
 * the interface language and in the other one. Nothing here reaches the network.
 */
export function StudioTour() {
  const t = useT();
  const locale = useStudioLocale();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [hole, setHole] = useState<TourRect | null>(null);
  const [reframe, setReframe] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const total = TOUR_STEPS.length;
  const step = TOUR_STEPS[index];
  const otherLocale: StudioLocale = locale === "fa" ? "en" : "fa";
  const digits = (value: number) =>
    locale === "fa"
      ? String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)])
      : String(value);

  const close = useCallback(() => setOpen(false), []);
  const go = useCallback(
    (next: number) => setIndex(Math.min(total - 1, Math.max(0, next))),
    [total],
  );

  // Undo the camera whenever the tour is not on screen.
  useEffect(() => {
    if (open) return;
    const root = document.getElementById("root");
    const scroller = document.scrollingElement;
    if (root) root.style.zoom = "";
    if (scroller) {
      scroller.scrollLeft = 0;
      scroller.scrollTop = 0;
    }
    document.documentElement.style.removeProperty("scrollbar-width");
    setHole(null);
  }, [open]);

  useEffect(
    () => () => {
      const root = document.getElementById("root");
      const scroller = document.scrollingElement;
      if (root) root.style.zoom = "";
      if (scroller) {
        scroller.scrollLeft = 0;
        scroller.scrollTop = 0;
      }
      document.documentElement.style.removeProperty("scrollbar-width");
    },
    [],
  );

  // Point the camera at the step's part. A panel has to be opened first, and the dock
  // mounts it a frame or two later, so the part is looked up until it shows or the wait ends.
  useEffect(() => {
    if (!open) return;
    const root = document.getElementById("root");
    const scroller = document.scrollingElement;
    if (!root || !scroller) return;
    const current = TOUR_STEPS[index];
    if (current.target.kind === "panel") {
      useDockLayoutStore.getState().activatePanel(current.target.panel);
    }
    // The document grows under zoom, so its own scrollbars would flash.
    document.documentElement.style.setProperty("scrollbar-width", "none");

    let cancelled = false;
    let raf = 0;
    const started = performance.now();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setZoom = (scale: number) => {
      root.style.zoom = scale === 1 ? "" : String(scale);
    };
    const unionOf = (elements: readonly Element[]): TourRect | null =>
      unionTourRects(elements.map(rectOf));

    const aim = () => {
      if (cancelled) return;
      const elements = elementsOf(current);
      const waited = performance.now() - started > FIND_TIMEOUT_MS;
      if (elements.length === 0 && current.target.kind !== "app" && !waited) {
        raf = requestAnimationFrame(aim);
        return;
      }
      const cardHeight = cardRef.current?.offsetHeight ?? 260;
      const box: TourRect = {
        x: EDGE,
        y: EDGE,
        width: Math.max(320, window.innerWidth - EDGE * 2),
        height: Math.max(200, window.innerHeight - cardHeight - EDGE * 2),
      };

      // Measure the part at its natural size, then decide how far to zoom.
      setZoom(1);
      const natural = unionOf(elements);
      const toScale = natural
        ? fitTourRect(
            padTourRect({ x: 0, y: 0, width: natural.width, height: natural.height }, SPOT_PADDING),
            box,
            MAX_SCALE,
          )
        : 1;
      const fromScale = parseFloat(root.style.zoom || "1") || 1;
      const fromPanX = scroller.scrollLeft;
      const fromPanY = scroller.scrollTop;

      let toPanX = fromPanX;
      let toPanY = fromPanY;
      setZoom(toScale);
      const framed = unionOf(elements);
      if (framed) {
        const centerX = box.x + box.width / 2;
        const centerY = box.y + box.height / 2;
        // Moving the part right on screen scrolls the document left, and the scroll
        // range differs per writing direction, so the browser clamps the assignment.
        toPanX = fromPanX - (centerX - (framed.x + framed.width / 2));
        toPanY = fromPanY - (centerY - (framed.y + framed.height / 2));
        scroller.scrollLeft = toPanX;
        scroller.scrollTop = toPanY;
      }
      const atRest = framed;
      if (still || (fromScale === toScale && fromPanX === toPanX && fromPanY === toPanY)) {
        setHole(atRest);
        return;
      }
      // Nothing painted yet: rewind to the start camera and fly to the final one.
      setZoom(fromScale);
      scroller.scrollLeft = fromPanX;
      scroller.scrollTop = fromPanY;
      const start = performance.now();
      const tick = () => {
        if (cancelled) return;
        const gone = Math.min(1, (performance.now() - start) / MOVE_MS);
        const ease = 1 - Math.pow(1 - gone, 3);
        const lerp = (a: number, b: number) => a + (b - a) * ease;
        setZoom(lerp(fromScale, toScale));
        scroller.scrollLeft = lerp(fromPanX, toPanX);
        scroller.scrollTop = lerp(fromPanY, toPanY);
        setHole(unionOf(elements));
        if (gone < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    aim();
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [open, index, reframe]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => setReframe((value) => value + 1);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      const rtl = document.documentElement.dir === "rtl";
      if (event.key === "Escape") {
        setOpen(false);
      } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const forward = event.key === (rtl ? "ArrowLeft" : "ArrowRight");
        setIndex((value) => Math.min(total - 1, Math.max(0, value + (forward ? 1 : -1))));
      } else if (event.key === "Home") {
        setIndex(0);
      } else if (event.key === "End") {
        setIndex(total - 1);
      } else {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open, total]);

  useEffect(() => {
    if (open) cardRef.current?.focus();
  }, [open, index]);

  const title = t(tourStepKey(step.id, "title"));
  const body = t(tourStepKey(step.id, "body"));
  const otherTitle = translate(otherLocale, tourStepKey(step.id, "title"));
  const otherBody = translate(otherLocale, tourStepKey(step.id, "body"));

  return (
    <>
      <button
        type="button"
        className="flex h-8 items-center gap-1.5 rounded-full border border-panel-border bg-panel-surface px-3 text-step-10 font-semibold text-panel-text-2 transition-colors hover:border-panel-accent/60 hover:text-panel-text-0"
        onClick={() => {
          setIndex(0);
          setOpen(true);
        }}
        aria-label={t("tour.open")}
        data-testid="studio-tour-open"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-3.5">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
          <path d="m15.2 8.8-2 4.4-4.4 2 2-4.4z" fill="currentColor" />
        </svg>
        <span>{t("tour.label")}</span>
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[400]"
            role="dialog"
            aria-modal="true"
            aria-label={t("tour.kicker")}
          >
            {/* Blocks the interface while the tour drives; the dimming is the ring's shadow. */}
            <div className="absolute inset-0" onMouseDown={close} />
            {hole ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute rounded-2xl ring-2 ring-accent transition-[left,top,width,height] duration-150 ease-out"
                style={{
                  left: hole.x,
                  top: hole.y,
                  width: hole.width,
                  height: hole.height,
                  boxShadow: "0 0 0 100vmax rgba(9, 7, 18, 0.62)",
                }}
              />
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#090712]/60"
              />
            )}

            <div
              ref={cardRef}
              tabIndex={-1}
              dir={LOCALE_DIRECTION[locale]}
              lang={locale}
              className="absolute bottom-7 left-1/2 w-[min(680px,calc(100vw-32px))] -translate-x-1/2 rounded-3xl border border-panel-border bg-panel-surface p-5 shadow-popover outline-none"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-step-11 font-bold text-panel-text-2">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-4">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
                    <path d="m15.2 8.8-2 4.4-4.4 2 2-4.4z" fill="currentColor" />
                  </svg>
                  {t("tour.kicker")}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-step-10 font-bold text-accent-ink">
                    {t("tour.step", { current: digits(index + 1), total: digits(total) })}
                  </span>
                  <button
                    type="button"
                    onClick={close}
                    aria-label={t("tour.close")}
                    className="rounded-full px-2 py-1 text-panel-text-3 hover:bg-panel-hover hover:text-panel-text-0"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="mt-3 h-1 overflow-hidden rounded-full bg-panel-border">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#7c6cf0] to-[#f28bb4] transition-[width] duration-300"
                  style={{ width: `${((index + 1) / total) * 100}%` }}
                />
              </div>

              <h2 className="mt-3 text-[18px] font-bold leading-tight text-panel-text-0">
                {title}
              </h2>
              <p className="mt-2 text-step-11 leading-relaxed text-panel-text-1" aria-live="polite">
                {body}
              </p>

              <div
                dir={LOCALE_DIRECTION[otherLocale]}
                lang={otherLocale}
                className="mt-3 rounded-2xl bg-panel-hover px-3 py-2"
              >
                <p className="text-step-11 font-bold text-panel-text-2">{otherTitle}</p>
                <p className="mt-1 text-step-10 leading-relaxed text-panel-text-3">{otherBody}</p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => go(index - 1)}
                  className="rounded-full border border-panel-border px-4 py-2 text-step-10 font-semibold text-panel-text-1 disabled:opacity-40"
                >
                  {t("tour.prev")}
                </button>
                <span className="hidden text-step-9 text-panel-text-3 sm:inline">
                  {t("tour.hint")}
                </span>
                <button
                  type="button"
                  onClick={() => (index === total - 1 ? close() : go(index + 1))}
                  className="rounded-full bg-accent px-4 py-2 text-step-10 font-bold text-on-accent"
                >
                  {index === total - 1 ? t("tour.done") : t("tour.next")}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
