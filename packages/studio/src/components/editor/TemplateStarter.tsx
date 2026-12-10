import { useCallback, useEffect, useId, useMemo, useState } from "react";
import { useFileManagerContextOptional } from "../../contexts/FileManagerContext";
import { useT } from "../../i18n";
import { studioApiFetch } from "../../utils/studioApiFetch";

export interface FrameyarTemplate {
  id: string;
  /** Persian, from the template's <title>. */
  title: string;
  duration: number | null;
  width: number | null;
  height: number | null;
}

type TemplateStatus = "idle" | "loading" | "ready" | "failed";

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** A count in Persian digits. The template titles and lengths are data, shown in the UI language's digits. */
export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** "portrait" for the 9:16 templates, "landscape" for 1080p, "other" when a size is missing. */
export function orientationOf(t: FrameyarTemplate): "portrait" | "landscape" | "other" {
  if (!t.width || !t.height) return "other";
  return t.height > t.width ? "portrait" : "landscape";
}

/**
 * The name a template gets as a new composition: the template id without its
 * `frameyar-` prefix, then -2, -3, … while a composition with that name exists.
 */
export function uniqueCompositionName(existing: Iterable<string>, templateId: string): string {
  const base = templateId.replace(/^frameyar-/, "");
  const taken = new Set(existing);
  if (!taken.has(base)) return base;
  for (let n = 2; n < 1000; n += 1) {
    if (!taken.has(`${base}-${n}`)) return `${base}-${n}`;
  }
  return `${base}-${Date.now()}`;
}

/**
 * Make a shipped template safe to add beside a project's own compositions. The template is a
 * whole document whose composition is "main"; both the id and the timeline key take the new
 * name, or two compositions in one project would share the id "main".
 */
export function templateAsComposition(html: string, name: string): { path: string; html: string } {
  return {
    path: `compositions/${name}.html`,
    html: html
      .replace(/data-composition-id="main"/g, `data-composition-id="${name}"`)
      .replace(/window\.__timelines\["main"\]/g, `window.__timelines["${name}"]`),
  };
}

async function fetchTemplates(): Promise<FrameyarTemplate[]> {
  const res = await studioApiFetch("/api/frameyar/templates");
  if (!res.ok) throw new Error(`templates: ${res.status}`);
  const data = (await res.json()) as { templates?: FrameyarTemplate[] };
  return data.templates ?? [];
}

/**
 * "Start from a template": the Frameyar templates shipped inside the CLI, as cards. Choosing
 * one writes it into the project as a new composition under compositions/ and refreshes the
 * file tree. This fills the empty inspector, where five desktop-app buttons used to sit.
 */
export function TemplateStarter() {
  const t = useT();
  const files = useFileManagerContextOptional();
  const [templates, setTemplates] = useState<FrameyarTemplate[]>([]);
  const [status, setStatus] = useState<TemplateStatus>("idle");
  const [busy, setBusy] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [justAdded, setJustAdded] = useState<string | null>(null);
  const idBase = useId().replace(/:/g, "");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetchTemplates()
      .then((list) => {
        if (cancelled) return;
        setTemplates(list);
        setStatus(list.length ? "ready" : "idle");
      })
      .catch(() => {
        if (!cancelled) setStatus("failed");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const existing = useMemo(() => {
    const names = new Set<string>();
    for (const comp of files?.compositions ?? []) {
      const m = /^(?:compositions\/)?([^/]+)\.html$/.exec(comp);
      if (m) names.add(m[1]);
    }
    return names;
  }, [files?.compositions]);

  const add = useCallback(
    async (template: FrameyarTemplate) => {
      if (!files || busy) return;
      setBusy(template.id);
      setFailed(false);
      try {
        const res = await studioApiFetch(`/api/frameyar/templates/${encodeURIComponent(template.id)}`);
        if (!res.ok) throw new Error(`template: ${res.status}`);
        const { html } = (await res.json()) as { html: string };
        const name = uniqueCompositionName(existing, template.id);
        const target = templateAsComposition(html, name);
        await files.writeProjectFile(target.path, target.html);
        await files.refreshFileTree();
        setJustAdded(name);
      } catch {
        setFailed(true);
      } finally {
        setBusy(null);
      }
    },
    [files, busy, existing],
  );

  if (!files) return null;

  return (
    <div className="flex w-full flex-col gap-2.5 px-3 pb-3 text-start" data-testid="template-starter">
      <div className="flex flex-col gap-0.5">
        <span className="text-step-12 font-semibold text-panel-text-1">{t("starter.title")}</span>
        <span className="text-step-10 leading-normal text-panel-text-4">{t("starter.subtitle")}</span>
      </div>
      {status === "loading" && <span className="text-step-10 text-panel-text-4">{t("starter.loading")}</span>}
      {status === "failed" && (
        <span className="text-step-10 leading-normal text-panel-danger">{t("starter.unavailable")}</span>
      )}
      {status === "ready" && (
        // A compact two-column list: the inspector is about 340px wide and the cards have to
        // leave the empty-state message above them on screen.
        <ul className="grid grid-cols-2 gap-1.5" aria-label={t("starter.title")}>
          {templates.map((template) => {
            const shape = orientationOf(template);
            const gradientId = `${idBase}-${template.id}`;
            const seconds =
              template.duration === null ? "" : `${toPersianDigits(template.duration)} ${t("starter.secondsUnit")}`;
            return (
              <li key={template.id} className="min-w-0">
                <button
                  type="button"
                  className="group flex h-10 w-full min-w-0 items-center gap-2 rounded-xl border border-panel-border bg-panel-surface pe-2 ps-1.5 text-start transition-[border-color,background-color,transform] duration-150 enabled:hover:border-panel-accent/50 enabled:hover:bg-panel-hover enabled:active:scale-[0.97] disabled:cursor-default disabled:opacity-60 motion-reduce:transition-none"
                  data-template={template.id}
                  aria-busy={busy === template.id || undefined}
                  disabled={busy !== null}
                  onClick={() => void add(template)}
                >
                  <span
                    className="grid size-7 shrink-0 place-items-center rounded-lg bg-[linear-gradient(140deg,#efeafd_0%,#fdeef5_58%,#fff3e4_100%)]"
                    data-shape={shape}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 100 100" fill="none" className="size-[18px]">
                      <path
                        d="M56.2 14.1H34.4A20.3 20.3 0 0 0 14.1 34.4v31.2a20.3 20.3 0 0 0 20.3 20.3h31.2a20.3 20.3 0 0 0 20.3-20.3V43.8"
                        stroke={`url(#${gradientId})`}
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <path
                        d="M41.4 37.8c0-2.6 2.8-4.3 5.1-2.9l19.3 12.2a3.4 3.4 0 0 1 0 5.8L46.5 65.1c-2.3 1.4-5.1-.3-5.1-2.9z"
                        fill={`url(#${gradientId})`}
                      />
                      <circle cx="74" cy="21" r="9" fill="#FFB86B" />
                      <defs>
                        <linearGradient id={gradientId} x1="12" y1="9" x2="90" y2="93" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#9B8FF5" />
                          <stop offset="1" stopColor="#F28BB4" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </span>
                  <span className="flex min-w-0 flex-col leading-tight">
                    <span className="truncate text-step-11 font-semibold text-panel-text-0">{template.title}</span>
                    <span className="truncate text-step-9 tabular-nums text-panel-text-4">
                      {seconds}
                      {shape === "portrait" ? ` · 9:16` : ""}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {justAdded && busy === null && !failed && (
        <span className="rounded-lg bg-panel-accent/10 px-2.5 py-1.5 text-step-10 leading-normal text-accent-ink" role="status">
          {t("starter.added", { name: justAdded })}
        </span>
      )}
      {failed && (
        <span className="text-step-10 leading-normal text-panel-danger" role="alert">
          {t("starter.failed")}
        </span>
      )}
    </div>
  );
}
