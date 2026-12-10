/**
 * پیام‌های فارسی. هر کلیدی که در en.ts هست این‌جا هم باید باشد.
 * لحن: مفرد و غیررسمی، بدون علامت تعجب. نام محصول با نیم‌فاصله: فریم‌یار
 */
import type { MessageKey } from "./en";

export const fa: Record<MessageKey, string> = {
  // پوسته: نوار بالا
  "app.name": "فریم‌یار",
  "header.capture": "عکس گرفتن",
  "header.capturing": "در حال گرفتن عکس…",
  "header.inspector": "بازرسی",
  "header.window": "پنجره",
  "header.export": "خروجی",
  "header.rendering": "در حال رندر…",
  "header.share": "اشتراک",

  // پوسته: عنوان پنل‌ها
  "panel.preview": "پیش‌نمایش",
  "panel.timeline": "تایم‌لاین",
  "panel.compositions": "کامپوزیشن‌ها",
  "panel.assets": "فایل‌ها",
  "panel.code": "کد",
  "panel.catalog": "کاتالوگ",
  "panel.design": "طراحی",
  "panel.layers": "لایه‌ها",
  "panel.renders": "رندرها",
  "panel.variables": "متغیرها",
  "panel.slideshow": "اسلایدشو",
  "panel.motionBlur": "تاری",

  // پوسته: مسیر پروژه و حالت‌های خالی
  "shell.project": "پروژه",
  "shell.switcher": "تعویض پروژه",
  "shell.newProject": "پروژه‌ی جدید",
  "shell.openProject": "باز کردن پروژه",
  "shell.settings": "تنظیمات",
  "shell.close": "بستن",

  // زبان
  "locale.name.en": "English",
  "locale.name.fa": "فارسی",
  "locale.label": "زبان",
};
