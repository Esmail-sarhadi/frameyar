<div align="center">
  <img src="docs/assets/readme/banner.png" alt="فریم‌یار — ویدیو بساز، با HTML." width="100%">
</div>

<div align="center">

[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](CONTRIBUTING.md)
[![Font](https://img.shields.io/badge/made%20with-Vazirmatn-C4A2FF)](#مجوزها)
[![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20Linux-lightgrey)](#شروع-سریع)

</div>

---

**فریم‌یار** استودیوی ویدیوی متنباز، فارسی‌اول و کاملاً محلی است: کامپوزیشن‌های HTML + GSAP را در مرورگر می‌سازی و روی ماشین خودت با کرومِ بدون سر و FFmpeg به MP4 رندر می‌گیری. از هستهٔ متنباز HyperFrames (Apache-2.0) مشتق شده و برای فارسی، راست‌به‌چپ و کار آفلاین بازسازی شده است — بدون ورود، بدون تلهمتری، بدون ابر. اپ دسکتاپ بستهٔ HeyGen کپی نشده و سرویس‌های ابری آن در این پروژه نیستند.

> *Frameyar is a Persian-first, bilingual fork of the Apache-2.0 HyperFrames core: build HTML + GSAP compositions in the browser and render them to MP4 locally with headless Chrome + FFmpeg. No sign-in, no telemetry, no cloud.*

---

## فهرست

- [دانلود](#دانلود)
- [ساخته‌شده با فریم‌یار](#ساختهشده-با-فریم‌یار)
- [تور راهنما](#تور-راهنما)
- [استودیو در یک نگاه](#استودیو-در-یک-نگاه)
- [آنچه هست](#آنچه-هست)
- [شروع سریع](#شروع-سریع)
- [قالب‌ها](#قالب‌ها)
- [نمونه‌ها](#نمونه‌ها)
- [ساختار ریپو](#ساختار-ریپو)
- [محدودیت‌های شناخته‌شده](#محدودیت‌های-شناخته‌شده)
- [مجوزها](#مجوزها)
- [English summary](#english-summary)

---

## دانلود

نسخهٔ آمادهٔ ویندوز و ویدیوهای نمونه در [صفحهٔ ریلیز](https://github.com/Esmail-sarhadi/frameyar/releases/tag/v0.10.30-fa1) هستند:

| فایل | توضیح |
| --- | --- |
| `frameyar-win-x64-portable.zip` | استودیوی فریم‌یار برای ویندوز ۶۴‑بیت. پوشه را از حالت فشرده خارج کن و `frameyar.exe` را اجرا کن؛ Node یا حساب کاربری نمی‌خواهد. |
| `frameyar-tour-fa.mp4` | تور کامل فارسی استودیو — ۲۶ قدم با زوم دوربین، روایت صوتی و موسیقی، ۲:۵۶. |
| `frameyar-tour-en.mp4` | همان تور به انگلیسی، ۳:۱۶، با موسیقی و افکت و بدون روایت صوتی. |
| `frameyar-promo-fa.mp4` | تیزر معرفی، ۳۲ ثانیه. |

همهٔ این ویدیوها با همین استودیو رندر شده‌اند: کامپوزیشن HTML + GSAP، رندر با کرومِ بدون سر و FFmpeg روی ماشین محلی.

---

## ساخته‌شده با فریم‌یار

همهٔ این‌ها با همین ریپو رندر شده‌اند — HTML + GSAP، کرومِ بدون سر و FFmpeg محلی. روی هر قالب کلیک کن تا فایلش را ببینی.

<div align="center">
<table>
  <tr>
    <td align="center" width="33%"><img src="docs/assets/readme/grid-intro.gif" alt="قالب معرفی"><br><sub><b>معرفی</b> · ۵ ثانیه</sub></td>
    <td align="center" width="33%"><img src="docs/assets/readme/grid-features.gif" alt="قالب ویژگی‌ها"><br><sub><b>ویژگی‌ها</b> · ۸ ثانیه</sub></td>
    <td align="center" width="33%"><img src="docs/assets/readme/grid-stat.gif" alt="قالب آمار"><br><sub><b>آمار</b> · ۶ ثانیه</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/assets/readme/grid-quote.gif" alt="قالب نقل‌قول"><br><sub><b>نقل‌قول</b> · ۶ ثانیه</sub></td>
    <td align="center"><img src="docs/assets/readme/grid-story.gif" alt="قالب استوری"><br><sub><b>استوری</b> · ۹:۱۶ · ۱۰ ثانیه</sub></td>
    <td align="center"><img src="docs/assets/readme/grid-launch.gif" alt="قالب داستان محصول"><br><sub><b>داستان محصول</b> · ۱۵ ثانیه</sub></td>
  </tr>
</table>
</div>

---

## تور راهنما

دکمهٔ «تور» در هدر استودیو، راهنمای **۲۶ مرحله‌ای** را باز می‌کند: دوربین با زوم واقعی وارد هر بخش می‌شود — نوار بالا، کامپوزیشن‌ها، کاتالوگ، تایم‌لاین، طراحی، رندرها و بقیه — و هر کدام را با متن‌های دیکشنری UI توضیح می‌دهد. با کلیدهای جهت جلو و عقب می‌روی و با Escape بیرون می‌آیی؛ همهٔ متن‌ها فارسی و انگلیسی‌اند و با تغییر زبان، جهت چیدمان هم عوض می‌شود. روی [سایت معرفی](site/index.html) هم دکمهٔ «تور» همان راهنما را نمایش می‌دهد.

<div align="center">
  <img src="docs/assets/readme/tour-sheet.png" alt="چهار گام از تور راهنمای استودیو" width="100%">
</div>

---

## استودیو در یک نگاه

<p>
  <img src="docs/assets/readme/studio-welcome-full.png" alt="نمای کل استودیو، فارسی" width="49%">
  <img src="docs/assets/readme/studio-timeline.png" alt="کاتالوگ و تایم‌لاین" width="49%">
</p>
<p>
  <img src="docs/assets/readme/studio-code.png" alt="پنل کد با HTML فارسی" width="49%">
  <img src="docs/assets/readme/studio-renders.png" alt="پنل رندر" width="49%">
</p>

---

## آنچه هست

- **ویرایشگر در مرورگر** — کامپوزیشن‌ها، تایم‌لاین، پیش‌نمایش زنده، پنل کد؛ دو زبان کامل (فارسی / English) با RTL کامل و فونت Vazirmatn از داخل.
- **رندر محلی** — کروم و FFmpeg روی ماشین خودت؛ هیچ آپلود، صف و حساب کاربری‌ای وجود ندارد.
- **تلهمتری خاموش** — کلید PostHog در همهٔ محل‌ها خالی شده و با تست قفل شده است.
- **ده قالب فارسی آماده** — آفلاین و خودکفا (فونت و GSAP داخل هر قالب).
- **شروع از قالب درون استودیو** — پنل طراحیِ خالی قالب‌ها را نشان می‌دهد؛ یک کلیک، یک کامپوزیشن تازه.
- **اپ ویندوز و مسیر لینوکس** — پوشهٔ آمادهٔ `app/Frameyar` و لانچر لینوکس.

*Browser editor with full bilingual (fa/en) RTL UI, local rendering with headless Chrome + FFmpeg, telemetry off by construction, ten Persian templates, and Windows/Linux app builds.*

---

## شروع سریع

### ویندوز

پوشهٔ `app/Frameyar` خروجی قابل نصب است — یک فایل تکی کافی نیست، چون استودیو، قالب‌ها و workerها کنار exe خوانده می‌شوند. از پوشهٔ پروژه:

```powershell
cd path\to\your-project
C:\path\to\Frameyar\frameyar.exe preview
```

آدرس چاپ‌شده (`http://localhost:...`) را باز کن. برای رندر، FFmpeg را نصب کن یا `ffmpeg.exe` و `ffprobe.exe` را کنار `frameyar.exe` بگذار. exe امضا نشده است، پس SmartScreen تا اضافه شدن گواهی امضا هشدار می‌دهد.

ساخت دوبارهٔ پوشهٔ ویندوز:

```bash
bun run build
BUN_EXE=/path/to/bun.exe node packages/cli/scripts/package-frameyar.mjs   # -> app/Frameyar
```

### لینوکس

خروجی لینوکس یک لانچر کوچک است که CLI ساخته‌شده را با Node سیستم اجرا می‌کند (Node 22 یا بالاتر):

```bash
bun install && bun run build
bash scripts/build-linux.sh          # -> app/Frameyar-Linux
bash scripts/install-linux.sh        # -> ~/.local/bin/frameyar
cd ~/my-project
frameyar preview
frameyar render
```

بررسی بدون کپی فایل‌ها: `bash scripts/build-linux.sh --check`. پیش‌نیازها: Node 22+، npm، FFmpeg/FFprobe روی `PATH` و Chromium/Chrome (اولین رندر آن را در کش دانلود می‌کند).

### CLI

با هر نصب (`frameyar`) یا از سورس (`npx hyperframes`):

```bash
frameyar init my-film --example frameyar-launch --non-interactive --skip-skills
cd my-film && frameyar render
```

---

## قالب‌ها

ده قالب در `packages/cli/src/templates/frameyar-*`. همهٔ رنگ‌ها و فونت از `:root` خوانده می‌شوند؛ متن‌ها نمونه‌اند و باید با اطلاعات واقعی عوض شوند.

<div align="center">
  <img src="docs/assets/readme/templates-fa.png" alt="شش قالب از ده قالب فارسی" width="100%">
</div>

| قالب | فایل | مدت | قاب |
|---|---|---:|---|
| معرفی | `frameyar-intro` | ۵ ثانیه | ۱۶:۹ |
| ویژگی‌ها | `frameyar-features` | ۸ ثانیه | ۱۶:۹ |
| آمار | `frameyar-stat` | ۶ ثانیه | ۱۶:۹ |
| نقل‌قول | `frameyar-quote` | ۶ ثانیه | ۱۶:۹ |
| نمای محصول | `frameyar-showcase` | ۷ ثانیه | ۱۶:۹ |
| داستان محصول | `frameyar-launch` | ۱۵ ثانیه | ۱۶:۹ |
| پایان | `frameyar-outro` | ۵ ثانیه | ۱۶:۹ |
| استوری | `frameyar-story` | ۱۰ ثانیه | ۹:۱۶ — ۱۰۸۰×۱۹۲۰ |
| تغییرات نسخه | `frameyar-changelog` | ۸ ثانیه | ۱۶:۹ |
| زیرنویس دوزبانه | `frameyar-bilingual` | ۸ ثانیه | ۱۶:۹ |

---

## نمونه‌ها

تور فارسی و تیزر معرفی با صدای خودم و موسیقی متن، و تور انگلیسی با موسیقی و افکت (بدون روایت)، در [صفحهٔ ریلیز](https://github.com/Esmail-sarhadi/frameyar/releases/tag/v0.10.30-fa1) هستند (GitHub ویدیوی داخل ریپو را پخش نمی‌کند؛ دانلود کن):

| ویدیو | مدت | فایل |
| --- | --- | --- |
| تور فارسی استودیو | ۲:۵۶ | `frameyar-tour-fa.mp4` |
| تور انگلیسی استودیو | ۳:۱۶ | `frameyar-tour-en.mp4` |
| تیزر معرفی | ۳۲ ثانیه | `frameyar-promo-fa.mp4` |

`site/` هم سایت تک‌صفحه‌ای فارسی/انگلیسی است (HTML/CSS/JS بدون وابستگی؛ فونت، لوگو و ویدیوها محلی):

```bash
cd site && python -m http.server 5400   # یا روی Vercel با Root Directory = site
```

---

## ساختار ریپو

```
packages/studio/           ویرایشگر React + i18n (۸۲۶ کلید در هر زبان)
packages/cli/              CLI، سرور استودیو، قالب‌ها، بسته‌بندی ویندوز
packages/studio-server/    سرویس‌های پیش‌نمایش و فایل
packages/producer/         رندر و بارگذاری رانتایم
site/                      سایت معرفی دوزبانه
samples/                   ویدیوهای نمونه
app/Frameyar/              خروجی اپ ویندوز (ساخته‌شده)
scripts/build-linux.sh     بستهٔ لینوکس
scripts/install-linux.sh   نصب لانچر لینوکس
docs/assets/readme/        تصاویر همین README
```

---

## محدودیت‌های شناخته‌شده

- exe ویندوز امضا نشده است؛ SmartScreen هشدار می‌دهد.
- بدون FFmpeg رندر متوقف می‌شود و پیام نصب چاپ می‌شود.
- پیش‌نمایش داخل iframe سندباکس‌شده اجرا می‌شود؛ کامپوزیشن‌ها نباید از `localStorage` استفاده کنند.
- تایم‌لاین در هر دو زبان چپ‌به‌راست می‌ماند؛ فقط پوسته جهت می‌گیرد.
- نام بلوک‌های کاتالوگ از ریجستری upstream انگلیسی‌اند (داده‌اند، نه UI).
- پیام `«عنوان» opened` از کتابخانهٔ Dockview می‌آید و ترجمه نشده است.

---

## مجوزها

- هسته و استودیو از HyperFrames (Apache-2.0) مشتق شده‌اند؛ تغییرات فریم‌یار تحت همان مجوزند — [LICENSE](LICENSE).
- Vazirmatn تحت SIL Open Font License 1.1 است (کنار هر قالب: `OFL.txt`).
- GSAP به‌صورت محلی توسط CLI vendor می‌شود.

---

## English summary

**Frameyar** is a Persian-first, bilingual (fa/en) fork of the Apache-2.0 HyperFrames core: a local video studio where HTML + GSAP compositions are edited in the browser and rendered to MP4 on your own machine with headless Chrome + local FFmpeg — no account, no upload, no telemetry (the PostHog key is emptied and pinned by a test). Vazirmatn is bundled, the whole UI is RTL-capable, and GSAP is vendored locally.

- **Windows**: run `app/Frameyar/frameyar.exe` from a project folder (`frameyar.exe preview`); rebuild with `packages/cli/scripts/package-frameyar.mjs`. The exe is unsigned (SmartScreen warning); FFmpeg must be installed or placed beside the exe.
- **Linux**: `bash scripts/build-linux.sh` then `bash scripts/install-linux.sh` (Node 22+, npm, FFmpeg/FFprobe on `PATH`); then `frameyar preview` / `frameyar render`.
- **Ten offline Persian templates** (4–15 s, one 9:16 story) in `packages/cli/src/templates/frameyar-*`; pick one from the empty Design panel or `frameyar init my-film --example frameyar-launch --non-interactive --skip-skills`.
- **26-step guided tour** in the Studio header: the camera zooms into every part of the app, in Persian and English; the bilingual site in `site/` carries its own tour.
- **Samples** in `samples/` (2 × 1080×1920, 2 × 1200×628) were rendered from these templates.

---

<div align="center">

ساخته شده توسط [اسماعیل سحرخیز](https://github.com/Esmail-sarhadi) · Made by [Esmail Sarhadi](https://github.com/Esmail-sarhadi)

</div>
