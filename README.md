# فریم‌یار / Frameyar

**ویدیو بساز، با HTML.**

استودیوی ویدیوی متنباز، فارسیاول و محلی. فریمیار از هستهٔ متنباز HyperFrames (Apache-2.0) مشتق شده و برای فارسی، راستبهچپ و کار آفلاین بازسازی شده است. اپ دسکتاپ بستهٔ HeyGen کپی نشده و سرویسهای ابری آن (ورود، اعتبار، آواتار، اشتراک ابری) در این پروژه وجود ندارند.

---

## فهرست

- [آنچه هست](#آنچه-هست)
- [شروع سریع](#شروع-سریع)
- [قالبها](#قالبها)
- [تور راهنما](#تور-راهنما)
- [سایت و ویدیوهای نمونه](#سایت-و-ویدیوهای-نمونه)
- [ساختار ریپو](#ساختار-ریپو)
- [محدودیتهای شناختهشده](#محدودیتهای-شناختهشده)
- [مجوزها](#مجوزها)
- [English summary](#english-summary)

---

## آنچه هست

- **ویرایشگر در مرورگر**: کامپوزیشنها، تایم لاین، پیشنمایش زنده، پنل کد و دو زبان کامل (فریمیار / Frameyar).
- **رندر محلی**: کروم و FFmpeg روی ماشین خودت. هیچ آپلود، صف و حساب کاربریای وجود ندارد.
- **تلهمتری خاموش**: کلید PostHog در تمام محلها خالی شده؛ تستی ثابت میکند تحت هیچ شرطی تلهمتری روشن نمیشود.
- **تبلیغ HeyGen حذف شد**: دکمههای اپ دسکتاپ و کارتهای مرتبط از هدر، استوریبورد و حالت خالی پنل طراحی برداشته شدند.
- **ده قالب فارسی**: آفلاین و خودکفا (فونت Vazirmatn داخل هر قالب، GSAP محلی).
- **شروع از قالب درون استودیو**: پنل طراحی خالی قالبها را نشان میدهد؛ با یک کلیک کامپوزیشن تازه ساخته میشود.
- **تور داخلی**: هم در سایت و هم در استودیو، فارسی و انگلیسی.

---

## شروع سریع

### ویندوز

پوشهٔ `app/Frameyar` خروجی قابل نصب است. یک فایل تکی کافی نیست، چون استودیو، قالبها و workerها کنار exe خوانده میشوند.

```powershell
cd path\to\your-project
C:\path\to\Frameyar\frameyar.exe preview
```

آدرس چاپشده (`http://localhost:...`) را باز کن. برای رندر، FFmpeg را نصب کن یا `ffmpeg.exe` و `ffprobe.exe` را کنار `frameyar.exe` بگذار. exe امضا نشده است، پس SmartScreen تا زمان اضافه شدن گواهی امضا هشدار میدهد.

ساخت دوبارهٔ پوشهٔ ویندوز:

```bash
bun run build
BUN_EXE=/path/to/bun.exe node packages/cli/scripts/package-frameyar.mjs
```

### لینوکس

خروجی لینوکس یک لانچر کوچک است که CLI ساختهشده را با Node سیستم اجرا میکند (Node 22 یا بالاتر).

```bash
bun install
bun run build
bash scripts/build-linux.sh              # -> app/Frameyar-Linux
bash scripts/install-linux.sh            # -> ~/.local/bin/frameyar
cd ~/my-project
frameyar preview
frameyar render
```

بررسی بدون کپی فایلها: `bash scripts/build-linux.sh --check`. پیشنیازها: Node 22+، npm، FFmpeg/FFprobe روی `PATH` و Chromium/Chrome (اولین رندر آن را در کش دانلود میکند).

### ساخت از سورس

```bash
bun install
bun run build
cd packages/studio && bun run typecheck
cd ../cli && bun run typecheck
```

---

## قالبها

ده قالب در `packages/cli/src/templates/frameyar-*`:

```bash
frameyar init my-film --example frameyar-launch --non-interactive --skip-skills
cd my-film && frameyar render
```

| قالب | مدت | توضیح |
|---|---:|---|
| `frameyar-intro` | ۵s | لوگو، نام و شعار |
| `frameyar-features` | ۸s | سه ویژگی |
| `frameyar-stat` | ۶s | عدد شمارنده |
| `frameyar-quote` | ۶s | نقلقول کلمهبهکلمه |
| `frameyar-outro` | ۵s | دعوت و نشانی |
| `frameyar-showcase` | ۷s | اسکرینشات با سه اشارهگر |
| `frameyar-story` | ۱۰s | استوری عمودی ۱۰۸۰×۱۹۲۰ |
| `frameyar-changelog` | ۸s | تغییرات نسخه |
| `frameyar-bilingual` | ۸s | زیرنویس فارسی/انگلیسی |
| `frameyar-launch` | ۱۵s | ویدیوی سهصحنهای |

همه رنگها و فونت از `:root` خوانده میشوند؛ متنها نمونهاند و باید با اطلاعات واقعی عوض شوند.

---

## تور راهنما

- **سایت**: دکمهٔ «تور» پنج مرحله را با کلیدهای جهت و Escape نشان میدهد.
- **استودیو**: دکمهٔ «تور» در هدر، همان پنج مرحله را با متنهایی از دیکشنری UI میدهد.

---

## سایت و ویدیوهای نمونه

- `site/` — سایت تکصفحهای فارسی/انگلیسی (HTML/CSS/JS بدون وابستگی). فونت، لوگو و ویدیوها محلیاند.
  ```bash
  cd site && python -m http.server 5400
  # Vercel: import repo, Root Directory = site
  ```
- `samples/` — ویدیو برای شبکههای اجتماعی:
  - `linkedin-product-story.mp4` (۱۲۰۰×۶۲۸)
  - `linkedin-features.mp4` (۱۲۰۰×۶۲۸)
  - `instagram-story.mp4` (۱۰۸۰×۱۹۲۰)
  - `instagram-reel-quote.mp4` (۱۰۸۰×۱۹۲۰)

تمام ویدیوها از قالبهای فریمیار رندر شدهاند؛ برشهای اجتماعی با FFmpeg از همان رندرها گرفته شدهاند.

---

## ساختار ریپو

```
packages/studio/           ویرایشگر React + i18n (757+ کلید در هر زبان)
packages/cli/              CLI، سرور استودیو، قالبها، بستهبندی ویندوز
packages/studio-server/    سرویسهای پیشنمایش و فایل
packages/producer/         رندر و بارگذاری رانتایم
site/                      سایت معرفی دو زبانه
samples/                   ویدیوهای نمونه
scripts/build-linux.sh     بسته لینوکس
scripts/install-linux.sh   نصب لانچر لینوکس
```

---

## محدودیتهای شناختهشده

- exe ویندوز امضا نشده است.
- بدون FFmpeg رندر متوقف میشود و پیام نصب چاپ میشود.
- تایم لاین در هر دو زبان چپ به راست میماند؛ فقط پوسته جهت میگیرد.
- نام بلوکهای کاتالوگ از ریجستری upstream انگلیسیاند (دادهاند، نه UI).
- پیام `«عنوان» opened` از کتابخانهٔ Dockview میآید و ترجمه نشده است.

---

## مجوزها

- هسته و استودیو از HyperFrames (Apache-2.0) مشتق شدهاند؛ تغییرات فریمیار تحت همان مجوزند.
- Vazirmatn تحت SIL Open Font License 1.1 است (`brand/vazir/OFL.txt`).
- GSAP بهصورت محلی توسط CLI vendor میشود.

---

## English summary

Frameyar is a Persian-first, bilingual fork of the Apache-2.0 HyperFrames core: a local video editor with HTML scenes, local GSAP, Vazirmatn, Chrome + FFmpeg rendering, no account and no telemetry. The HeyGen desktop app and cloud services are **not** part of this project.

- Windows: run `app/Frameyar/frameyar.exe` from a project folder; rebuild with `packages/cli/scripts/package-frameyar.mjs`.
- Linux: `bash scripts/build-linux.sh` then `bash scripts/install-linux.sh`; Node 22+ and FFmpeg are required.
- Ten offline templates, an in-app guided tour, a bilingual static site in `site/` and social samples in `samples/` are included.
- The Windows executable is unsigned. FFmpeg must be installed or placed beside the exe.
