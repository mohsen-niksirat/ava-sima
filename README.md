<div align="center">
  <img src="./assets/icons/icon-192.svg" alt="آوا و سیما" width="110" height="110" />
  <h1>آوا و سیما (Ava & Sima)</h1>
  <p><strong>اپلیکیشن وب (PWA) رادیو و تلویزیون زنده فارسی — ساده، خوانا و طراحی‌شده برای استفاده روزمره روی گوشی</strong></p>
  <p><em>A senior-friendly, RTL Persian News Radio &amp; TV Progressive Web App built with zero-build OOP ES Modules for GitHub Pages.</em></p>

  <p>
    <a href="https://mohsen-niksirat.github.io/ava-sima/"><strong>🌐 نسخه زنده (Live Demo)</strong></a>
    &nbsp;•&nbsp;
    <span>📱 قابل نصب روی اندروید (PWA)</span>
    &nbsp;•&nbsp;
    <span>⚡ بدون نیاز به بیلد (Pure ES Modules)</span>
  </p>
</div>

---

## 📸 تصاویر محیط برنامه (Screenshots)

| نمای موبایل — رادیو (روشن) | نمای موبایل — تلویزیون (روشن) |
| :---: | :---: |
| <img src="./docs/screenshots/mobile-radio.png" alt="نمای رادیو روی موبایل" width="280" /> | <img src="./docs/screenshots/mobile-tv.png" alt="نمای تلویزیون روی موبایل" width="280" /> |

### نمای دسکتاپ — حالت شب (Dark Mode)

<p align="center">
  <img src="./docs/screenshots/desktop-dark.png" alt="نمای دسکتاپ در حالت شب" width="760" />
</p>

---

## ✨ ویژگی‌ها (Features)

- **طراحی بسیار ساده و خوانا (Senior-Friendly RTL UI)**: فونت فارسی وزیرمتن (`Vazirmatn`)، کنتراست بالا، دکمه‌های بسیار بزرگ (`64px` تا `84px`) و پخش با یک لمس.
- **رادیو و تلویزیون زنده**: پشتیبانی از پخش مستقیم استریم‌های صوتی (`MP3/AAC`) و تصویری (`HLS .m3u8` از طریق `hls.js`) و کنترل پخش در صفحه قفل گوشی (`Media Session API`).
- **تغییر خودکار و دستی منبع جایگزین**: اگر استریم اصلی قطع شود، دکمه بزرگ **«منبع جایگزین»** به منبع بعدی یا صفحه رسمی شبکه متصل می‌شود.
- **حالت شب / روز و تغییر اندازه متن**: تغییر سریع بین حالت روشن/شب و اندازه متن **«بزرگ»** / **«خیلی بزرگ»**.
- **علاقه‌مندی‌ها (Favorites)**: ذخیره شبکه‌های پرکاربرد در حافظه مرورگر (`localStorage`).
- **قابل نصب روی گوشی (Android PWA)**: دارای `manifest.webmanifest`، آیکون اختصاصی و `Service Worker` با دکمه اختصاصی **«نصب برنامه روی گوشی»**.

---

## 📻📺 شبکه‌های موجود (Included Channels)

### رادیو (شنیداری)
1. **رادیو ایران اینترنشنال** (پخش مستقیم صوتی + منبع جایگزین HLS)
2. **رادیو فردا** (پخش مستقیم صوتی)
3. **رادیو بی‌بی‌سی فارسی** (پخش مستقیم صوتی HLS)
4. **رادیو صدای آمریکا** (پخش مستقیم صوتی HLS)
5. **رادیو زمانه** (لینک صفحه رسمی)

### تلویزیون (تصویری)
6. **تلویزیون ایران اینترنشنال** (پخش زنده HLS + منبع جایگزین)
7. **تلویزیون بی‌بی‌سی فارسی** (پخش زنده HLS + منبع جایگزین)
8. **تلویزیون صدای آمریکا** (پخش زنده HLS)
9. **تلویزیون افغانستان اینترنشنال** (پخش زنده HLS)
10. **تلویزیون ایران فردا** (پخش زنده HLS)
11. **یورونیوز فارسی** (پخش زنده رسمی)
12. **دویچه‌وله فارسی** (پخش زنده رسمی)

---

## 🧱 معماری شیءگرا و توسعه‌پذیر (OOP Architecture)

پروژه بدون هیچ ابزار بیلد (Zero-Build) و با ماژول‌های استاندارد جاوااسکریپت (`ES Modules`) طراحی شده تا افزودن دسته‌بندی‌های جدید (مثل **ورزشی**، **موسیقی**، **پادکست**) و شبکه‌های تازه بسیار ساده باشد:

```text
Radio/
├── index.html                 # صفحه اصلی RTL + فونت وزیرمتن + hls.js
├── manifest.webmanifest       # تنظیمات نصب PWA
├── sw.js                      # Service Worker (کش پوسته برنامه، بدون کش استریم زنده)
├── assets/icons/              # آیکون‌های SVG اختصاصی آوا و سیما
├── styles/                    # tokens.css (تم‌ها و اندازه متن) + main.css
└── src/
    ├── main.js                # نقطه شروع و اتصال سرویس‌ها به UI
    ├── models/                # MediaSource, Category, Channel, RadioChannel, TvChannel
    ├── services/              # ChannelRegistry, StorageService, PwaManager
    ├── players/               # BasePlayer, AudioPlayer, VideoPlayer, PlayerController
    ├── data/                  # categories.js, channels.js
    └── ui/                    # AppView, HeaderView, ModeTabsView, ChannelGridView,
                               # PlayerBarView, VideoStageView, ToastView
```

### نمونه افزودن دسته‌بندی و شبکه جدید

کافی است در `src/data/categories.js` و `src/data/channels.js` یک نمونه جدید بسازید؛ فیلتر دسته‌بندی‌ها به‌صورت خودکار در رابط کاربری ظاهر می‌شود:

```js
import { Category, RadioChannel, MediaSource } from '../models/index.js';

// ۱. افزودن دسته‌بندی جدید
const musicCategory = new Category({
  id: 'music',
  name: 'موسیقی',
  icon: '🎵',
});

// ۲. افزودن شبکه جدید با منبع اصلی و جایگزین
const sampleRadio = new RadioChannel({
  id: 'sample-music-radio',
  name: 'رادیو موسیقی سنتی',
  categoryId: 'music',
  accentColor: '#0F766E',
  icon: '🎵',
  sources: [
    new MediaSource({ url: 'https://example.com/stream.mp3', type: 'audio', label: 'پخش اصلی' }),
    new MediaSource({ url: 'https://example.com/live', type: 'external', label: 'وب‌سایت رسمی' }),
  ],
});
```

---

## 🚀 انتشار روی GitHub Pages و نصب روی گوشی اندروید

### انتشار روی GitHub Pages
1. در مخزن GitHub وارد **Settings → Pages** شوید.
2. در بخش **Build and deployment**، گزینه **Source** را روی **Deploy from a branch** بگذارید.
3. شاخه `main` و پوشه `/ (root)` را انتخاب کرده و **Save** بزنید.
4. پس از ۱ دقیقه، برنامه روی آدرس زیر در دسترس است:
   `https://mohsen-niksirat.github.io/ava-sima/`

### نصب روی گوشی اندروید (برای استفاده آسان)
1. لینک برنامه را در مرورگر **Chrome** گوشی باز کنید.
2. روی دکمه سبز **«📲 نصب برنامه روی گوشی»** در بالای صفحه بزنید (یا از منوی سه‌نقطه کروم گزینه **Add to Home screen / Install app** را انتخاب کنید).
3. آیکون **«آوا و سیما»** روی صفحه اصلی گوشی اضافه می‌شود و مانند یک اپلیکیشن مستقل باز خواهد شد.
