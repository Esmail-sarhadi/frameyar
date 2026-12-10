// Compat shim — the registry resolver (packages/cli/src/registry/) is the
// canonical implementation. Kept so init.ts and any external imports that
// reference this path keep working. Converts new RegistryItem manifests back
// into the TemplateOption shape the init wizard still uses. Deletable once
// init.ts is fully ported to call the resolver directly.

import { listRegistryItems, loadAllItems } from "../registry/index.js";

export type TemplateSource = "bundled" | "remote";

export interface TemplateOption {
  id: string;
  label: string;
  hint: string;
  source: TemplateSource;
}

/** Templates bundled in the CLI package (available offline). */
export const BUNDLED_TEMPLATES: TemplateOption[] = [
  {
    id: "blank",
    label: "Blank",
    hint: "Centered Inter stage, paused timeline",
    source: "bundled",
  },
  // Frameyar templates: Persian, right to left, Vazirmatn bundled, palette in :root.
  {
    id: "frameyar-intro",
    label: "معرفی",
    hint: "لوگو، نام محصول و شعار — ۵ ثانیه",
    source: "bundled",
  },
  {
    id: "frameyar-features",
    label: "ویژگی‌ها",
    hint: "سه ویژگی با عنوان و یک خط توضیح — ۸ ثانیه",
    source: "bundled",
  },
  {
    id: "frameyar-stat",
    label: "آمار",
    hint: "یک عدد بزرگ که بالا می‌شمارد — ۶ ثانیه",
    source: "bundled",
  },
  {
    id: "frameyar-quote",
    label: "نقل‌قول",
    hint: "یک جمله که کلمه‌به‌کلمه ظاهر می‌شود — ۶ ثانیه",
    source: "bundled",
  },
  {
    id: "frameyar-outro",
    label: "پایان",
    hint: "لوگو، دعوت به اقدام و نشانی — ۵ ثانیه",
    source: "bundled",
  },
  {
    id: "frameyar-showcase",
    label: "نمای محصول",
    hint: "اسکرین‌شات قاب‌شده با سه اشاره‌گر — ۷ ثانیه",
    source: "bundled",
  },
  {
    id: "frameyar-story",
    label: "استوری",
    hint: "عمودی ۹:۱۶ برای اینستاگرام و تلگرام — ۱۰ ثانیه",
    source: "bundled",
  },
  {
    id: "frameyar-changelog",
    label: "تغییرات نسخه",
    hint: "نشان نسخه و فهرست تغییرات — ۸ ثانیه",
    source: "bundled",
  },
  {
    id: "frameyar-bilingual",
    label: "زیرنویس دوزبانه",
    hint: "فارسی و انگلیسی روی هم، برای روی فیلم خودت — ۸ ثانیه",
    source: "bundled",
  },
  {
    id: "frameyar-launch",
    label: "داستان محصول",
    hint: "ویدیوی کامل ۱۵ ثانیه‌ای در سه صحنه",
    source: "bundled",
  },
];

/**
 * Resolve the full template list by merging bundled templates with remote
 * examples fetched from the registry. Offline / unreachable → bundled only.
 */
export async function resolveTemplateList(): Promise<TemplateOption[]> {
  const bundled = [...BUNDLED_TEMPLATES];
  const bundledIds = new Set(bundled.map((t) => t.id));

  const entries = await listRegistryItems({ type: "hyperframes:example" });
  const items = await loadAllItems(entries);

  const remoteOptions: TemplateOption[] = items
    .filter((item) => !bundledIds.has(item.name))
    .map((item) => ({
      id: item.name,
      label: item.title,
      hint: item.description,
      source: "remote" as const,
    }));

  return [...bundled, ...remoteOptions];
}
