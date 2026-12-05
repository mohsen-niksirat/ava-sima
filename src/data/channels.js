import { RadioChannel, TvChannel, MediaSource } from '../models/index.js';

/**
 * Verified Persian News Radio & TV channels.
 * All primary audio/HLS streams are pure HTTPS with CORS enabled for GitHub Pages.
 */
export const DEFAULT_CHANNELS = [
  // ========================
  // RADIO CHANNELS (شنیداری)
  // ========================
  new RadioChannel({
    id: 'iran-intl-radio',
    name: 'رادیو ایران اینترنشنال',
    shortName: 'ایران اینترنشنال',
    description: 'پخش زنده صوتی ۲۴ ساعته اخبار ایران و جهان',
    categoryId: 'news',
    logo: './assets/logos/iran-intl.svg',
    accentColor: '#E11D48',
    websiteUrl: 'https://www.iranintl.com/radio',
    sources: [
      new MediaSource({
        url: 'https://stream.radiojar.com/dfnrphnr5f0uv',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://hlspackager.akamaized.net/live/DB/IRAN_INTERNATIONAL/HLS/IRAN_INTERNATIONAL.m3u8',
        type: 'hls',
        label: 'منبع جایگزین (HLS)',
        isFallback: true,
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://www.iranintl.com/radio',
        type: 'external',
        label: 'سایت رسمی ایران اینترنشنال',
        isFallback: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-farda',
    name: 'رادیو فردا',
    shortName: 'رادیو فردا',
    description: 'اخبار لحظه‌ای، گزارش‌ها و تحلیل‌های ایران و جهان',
    categoryId: 'news',
    logo: './assets/logos/radio-farda.svg',
    accentColor: '#EA580C',
    websiteUrl: 'https://www.radiofarda.com/live/audio/79',
    sources: [
      new MediaSource({
        url: 'https://stream.radiojar.com/cp13r2cpn3quv',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://www.radiofarda.com/live/audio/79',
        type: 'external',
        label: 'سایت رسمی رادیو فردا',
        isFallback: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'bbc-persian-radio',
    name: 'رادیو بی‌بی‌سی فارسی',
    shortName: 'بی‌بی‌سی فارسی',
    description: 'پخش صوتی زنده اخبار و برنامه‌های بی‌بی‌سی فارسی',
    categoryId: 'news',
    logo: './assets/logos/bbc-persian.svg',
    accentColor: '#B91C1C',
    websiteUrl: 'https://www.bbc.com/persian',
    sources: [
      new MediaSource({
        url: 'https://vs-hls-pushb-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_persian_tv/iptv_hd_abr_v1.m3u8',
        type: 'hls',
        label: 'پخش مستقیم صوتی (HLS)',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://vs-hls-pushb-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_persian_tv/pc_hd_abr_v2.m3u8',
        type: 'hls',
        label: 'منبع جایگزین (HLS)',
        isFallback: true,
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://www.bbc.com/persian',
        type: 'external',
        label: 'سایت رسمی بی‌بی‌سی فارسی',
        isFallback: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'voa-persian-radio',
    name: 'رادیو صدای آمریکا',
    shortName: 'صدای آمریکا',
    description: 'پخش زنده صوتی بخش فارسی صدای آمریکا (VOA)',
    categoryId: 'news',
    logo: './assets/logos/voa-persian.svg',
    accentColor: '#1D4ED8',
    websiteUrl: 'https://ir.voanews.com/',
    sources: [
      new MediaSource({
        url: 'https://voa-ingest.akamaized.net/hls/live/2033876/tvmc07/playlist.m3u8',
        type: 'hls',
        label: 'پخش مستقیم صوتی (HLS)',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://ir.voanews.com/',
        type: 'external',
        label: 'سایت رسمی صدای آمریکا',
        isFallback: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-zamaneh',
    name: 'رادیو زمانه',
    shortName: 'رادیو زمانه',
    description: 'اخبار، پادکست و برنامه‌های مستقل فارسی (باز شدن در مرورگر)',
    categoryId: 'news',
    logo: './assets/logos/radio-zamaneh.svg',
    accentColor: '#D97706',
    websiteUrl: 'https://www.radiozamaneh.com/',
    sources: [
      new MediaSource({
        url: 'https://www.radiozamaneh.com/',
        type: 'external',
        label: 'سایت رسمی رادیو زمانه',
      }),
      new MediaSource({
        url: 'https://www.youtube.com/@Radiozamanehplus',
        type: 'external',
        label: 'کانال یوتیوب رادیو زمانه',
        isFallback: true,
      }),
    ],
  }),

  // ========================
  // TV CHANNELS (تصویری)
  // ========================
  new TvChannel({
    id: 'iran-intl-tv',
    name: 'تلویزیون ایران اینترنشنال',
    shortName: 'ایران اینترنشنال TV',
    description: 'پخش زنده تصویری ۲۴ ساعته شبکه خبری ایران اینترنشنال',
    categoryId: 'news',
    logo: './assets/logos/iran-intl.svg',
    accentColor: '#E11D48',
    websiteUrl: 'https://www.iranintl.com/live',
    sources: [
      new MediaSource({
        url: 'https://hlspackager.akamaized.net/live/DB/IRAN_INTERNATIONAL/HLS/IRAN_INTERNATIONAL.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HD)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://live.livetvstream.co.uk/LS-63503-4/index.m3u8',
        type: 'hls',
        label: 'منبع جایگزین (HLS)',
        isFallback: true,
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://www.iranintl.com/live',
        type: 'external',
        label: 'سایت رسمی ایران اینترنشنال',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'bbc-persian-tv',
    name: 'تلویزیون بی‌بی‌سی فارسی',
    shortName: 'بی‌بی‌سی TV',
    description: 'پخش زنده تصویری شبکه خبری بی‌بی‌سی فارسی',
    categoryId: 'news',
    logo: './assets/logos/bbc-persian.svg',
    accentColor: '#B91C1C',
    websiteUrl: 'https://www.bbc.com/persian',
    sources: [
      new MediaSource({
        url: 'https://vs-hls-pushb-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_persian_tv/pc_hd_abr_v2.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HD)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://vs-hls-pushb-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_persian_tv/iptv_hd_abr_v1.m3u8',
        type: 'hls',
        label: 'منبع جایگزین (HLS)',
        isFallback: true,
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://www.bbc.com/persian',
        type: 'external',
        label: 'سایت رسمی بی‌بی‌سی فارسی',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'voa-persian-tv',
    name: 'تلویزیون صدای آمریکا',
    shortName: 'صدای آمریکا TV',
    description: 'پخش زنده تصویری شبکه خبری صدای آمریکا فارسی',
    categoryId: 'news',
    logo: './assets/logos/voa-persian.svg',
    accentColor: '#1D4ED8',
    websiteUrl: 'https://ir.voanews.com/live',
    sources: [
      new MediaSource({
        url: 'https://voa-ingest.akamaized.net/hls/live/2033876/tvmc07/playlist.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://ir.voanews.com/live',
        type: 'external',
        label: 'سایت رسمی صدای آمریکا',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'afghanistan-intl-tv',
    name: 'تلویزیون افغانستان اینترنشنال',
    shortName: 'افغانستان اینترنشنال',
    description: 'پخش زنده تصویری اخبار افغانستان، منطقه و جهان به فارسی',
    categoryId: 'news',
    logo: './assets/logos/afghanistan-intl.svg',
    accentColor: '#0F766E',
    websiteUrl: 'https://www.afintl.com/live',
    sources: [
      new MediaSource({
        url: 'https://hls.afintl.com/hls/stream.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://www.afintl.com/live',
        type: 'external',
        label: 'سایت رسمی افغانستان اینترنشنال',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'irane-farda-tv',
    name: 'تلویزیون ایران فردا',
    shortName: 'ایران فردا TV',
    description: 'پخش زنده تصویری برنامه‌های خبری و تحلیلی ایران فردا',
    categoryId: 'news',
    logo: './assets/logos/irane-farda.svg',
    accentColor: '#7C3AED',
    websiteUrl: 'https://iranefardalive.com/',
    sources: [
      new MediaSource({
        url: 'https://iranefardalive.com/stream/live.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://iranefardalive.com/',
        type: 'external',
        label: 'سایت رسمی ایران فردا',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'euronews-persian',
    name: 'یورونیوز فارسی',
    shortName: 'یورونیوز فارسی',
    description: 'پخش زنده اخبار اروپا و جهان به فارسی (یوتیوب / سایت رسمی)',
    categoryId: 'news',
    logo: './assets/logos/euronews.svg',
    accentColor: '#0284C7',
    websiteUrl: 'https://per.euronews.com/live',
    sources: [
      new MediaSource({
        url: 'https://www.youtube.com/@euronewspe/live',
        type: 'external',
        label: 'پخش زنده در یوتیوب',
      }),
      new MediaSource({
        url: 'https://per.euronews.com/live',
        type: 'external',
        label: 'سایت رسمی یورونیوز فارسی',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'dw-persian',
    name: 'دویچه‌وله فارسی',
    shortName: 'دویچه‌وله فارسی',
    description: 'اخبار و برنامه‌های دویچه‌وله فارسی (یوتیوب / سایت رسمی)',
    categoryId: 'news',
    logo: './assets/logos/dw-persian.svg',
    accentColor: '#0369A1',
    websiteUrl: 'https://www.dw.com/fa-ir',
    sources: [
      new MediaSource({
        url: 'https://www.youtube.com/@dwpersian/live',
        type: 'external',
        label: 'پخش زنده در یوتیوب',
      }),
      new MediaSource({
        url: 'https://www.dw.com/fa-ir',
        type: 'external',
        label: 'سایت رسمی دویچه‌وله فارسی',
        isFallback: true,
      }),
    ],
  }),

  // ========================
  // TRADITIONAL MUSIC (موسیقی سنتی)
  // ========================
  new RadioChannel({
    id: 'persian-traditional-radio',
    name: 'رادیو موسیقی سنتی ایران',
    shortName: 'موسیقی سنتی',
    description: 'پخش ۲۴ ساعته موسیقی اصیل، آواز و تصنیف‌های سنتی ایرانی',
    categoryId: 'traditional-music',
    logo: './assets/logos/traditional-music.svg',
    accentColor: '#B45309',
    websiteUrl: 'https://zeno.fm/radio/radio-golha/',
    sources: [
      new MediaSource({
        url: 'https://stream.zeno.fm/3q0k3nxazjkvv',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://zeno.fm/radio/radio-golha/',
        type: 'external',
        label: 'پخش در سایت Zeno',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'persiana-music-tv',
    name: 'تلویزیون موسیقی پرشیانا',
    shortName: 'پرشیانا موزیک',
    description: 'پخش زنده تصویری موسیقی و نماهنگ‌های ایرانی',
    categoryId: 'traditional-music',
    logo: './assets/logos/persiana-music.svg',
    accentColor: '#D97706',
    websiteUrl: 'https://persianagroup.tv/',
    sources: [
      new MediaSource({
        url: 'https://musichls.persiana.live/hls/stream.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://persianagroup.tv/',
        type: 'external',
        label: 'سایت رسمی پرشیانا',
        isFallback: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-golha',
    name: 'رادیو گلها (آرشیو سنتی)',
    shortName: 'رادیو گلها',
    description: 'گنجینه برنامه‌های گلهای جاویدان، گلهای رنگارنگ و موسیقی کلاسیک ایرانی',
    categoryId: 'traditional-music',
    logo: './assets/logos/traditional-music.svg',
    accentColor: '#92400E',
    websiteUrl: 'https://www.golha.co.uk/',
    sources: [
      new MediaSource({
        url: 'https://streema.com/radios/Radio_Golha',
        type: 'external',
        label: 'پخش آنلاین رادیو گلها',
      }),
      new MediaSource({
        url: 'https://www.golha.co.uk/',
        type: 'external',
        label: 'آرشیو رسمی پروژه گلها',
        isFallback: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-navahang',
    name: 'رادیو نواهنگ',
    shortName: 'رادیو نواهنگ',
    description: 'پخش زنده موسیقی و ترانه‌های فارسی',
    categoryId: 'traditional-music',
    logo: './assets/logos/persian-music.svg',
    accentColor: '#D97706',
    sources: [
      new MediaSource({
        url: 'https://navairan.com/;stream.nsv',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://hls.navahang.live/hls/stream.m3u8',
        type: 'hls',
        label: 'منبع جایگزین (HLS)',
        isFallback: true,
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-faaz',
    name: 'رادیو فاز',
    shortName: 'رادیو فاز',
    description: 'پخش زنده ترانه‌های محبوب فارسی',
    categoryId: 'traditional-music',
    logo: './assets/logos/persian-music.svg',
    accentColor: '#EA580C',
    sources: [
      new MediaSource({
        url: 'https://free.rcast.net/230792',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-hamrah',
    name: 'رادیو همراه',
    shortName: 'رادیو همراه',
    description: 'موسیقی و برنامه‌های زنده فارسی',
    categoryId: 'traditional-music',
    logo: './assets/logos/persian-classic.svg',
    accentColor: '#B45309',
    sources: [
      new MediaSource({
        url: 'https://stream.zenolive.com/gxdq0awu30duv.aac',
        type: 'audio',
        label: 'پخش مستقیم رادیو',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'persian-vibe-radio',
    name: 'رادیو آرامش فارسی',
    shortName: 'آرامش فارسی',
    description: 'موسیقی ملایم و شنیدنی فارسی',
    categoryId: 'traditional-music',
    logo: './assets/logos/persian-classic.svg',
    accentColor: '#92400E',
    sources: [
      new MediaSource({
        url: 'https://radio.aydayazdani.com/stream',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  // Azerbaijani Music Radios (موسیقی آذربایجانی)
  new RadioChannel({
    id: 'azeri-yurd-fm',
    name: 'رادیو یورد (آذربایجانی)',
    shortName: 'رادیو یورد',
    description: 'موسیقی محلی و اصیل آذربایجانی',
    categoryId: 'traditional-music',
    logo: './assets/logos/azeri-music.svg',
    accentColor: '#0284C7',
    sources: [
      new MediaSource({
        url: 'https://icecast.livetv.az/yurdfm',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'azeri-dalga-fm',
    name: 'رادیو دالغا (آذربایجانی)',
    shortName: 'رادیو دالغا',
    description: 'ترانه‌های آذربایجانی و نوستالژی',
    categoryId: 'traditional-music',
    logo: './assets/logos/azeri-music.svg',
    accentColor: '#0369A1',
    sources: [
      new MediaSource({
        url: 'https://live.dinle.az/dalgafm',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'azeri-media-classic',
    name: 'رادیو کلاسیک آذربایجان',
    shortName: 'کلاسیک آذربایجان',
    description: 'موسیقی کلاسیک و آرام آذربایجانی',
    categoryId: 'traditional-music',
    logo: './assets/logos/azeri-music.svg',
    accentColor: '#0EA5E9',
    sources: [
      new MediaSource({
        url: 'https://icecast.livetv.az/mediafm',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  // Turkish Music Radios (موسیقی ترکی)
  new RadioChannel({
    id: 'trt-turku',
    name: 'رادیو TRT تورکو (ترکی)',
    shortName: 'TRT تورکو',
    description: 'موسیقی محلی و فولکلور ترکی (رسمی TRT)',
    categoryId: 'traditional-music',
    logo: './assets/logos/turkish-music.svg',
    accentColor: '#DC2626',
    sources: [
      new MediaSource({
        url: 'https://rd-trtturku.medya.trt.com.tr/master_128.m3u8',
        type: 'hls',
        label: 'پخش مستقیم رادیو (HLS)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'trt-nagme',
    name: 'رادیو TRT نغمه (ترکی)',
    shortName: 'TRT نغمه',
    description: 'موسیقی سنتی و کلاسیک ترکی (رسمی TRT)',
    categoryId: 'traditional-music',
    logo: './assets/logos/turkish-music.svg',
    accentColor: '#B91C1C',
    sources: [
      new MediaSource({
        url: 'https://rd-trtnagme.medya.trt.com.tr/master_128.m3u8',
        type: 'hls',
        label: 'پخش مستقیم رادیو (HLS)',
        corsSupported: true,
      }),
    ],
  }),

  // ========================
  // SPORTS (ورزشی)
  // ========================
  new TvChannel({
    id: 'irib-varzesh-tv',
    name: 'شبکه ورزش',
    shortName: 'شبکه ورزش',
    description: 'پخش زنده مسابقات فوتبال، والیبال، کشتی و اخبار ورزشی',
    categoryId: 'sports',
    logo: './assets/logos/irib-varzesh.svg',
    accentColor: '#16A34A',
    websiteUrl: 'https://telewebion.com/live/varzesh',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/varzesh/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://telewebion.com/live/varzesh',
        type: 'external',
        label: 'پخش در تلوبیون',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'irib-tv3-sports',
    name: 'شبکه سه (فوتبال و ورزش)',
    shortName: 'شبکه سه',
    description: 'پخش زنده مسابقات فوتبال ایران و اروپا و برنامه‌های ورزشی',
    categoryId: 'sports',
    logo: './assets/logos/irib-tv3.svg',
    accentColor: '#15803D',
    websiteUrl: 'https://telewebion.com/live/tv3',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/tv3/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://telewebion.com/live/tv3',
        type: 'external',
        label: 'پخش در تلوبیون',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'persiana-fight-tv',
    name: 'پرشیانا ورزش',
    shortName: 'پرشیانا ورزش',
    description: 'پخش زنده مسابقات و برنامه‌های ورزشی پرشیانا',
    categoryId: 'sports',
    logo: './assets/logos/persiana-sports.svg',
    accentColor: '#059669',
    websiteUrl: 'https://persianagroup.tv/',
    sources: [
      new MediaSource({
        url: 'https://fighthls.persiana.live/hls/stream.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://persianagroup.tv/',
        type: 'external',
        label: 'سایت رسمی پرشیانا',
        isFallback: true,
      }),
    ],
  }),

  // ========================
  // DOCUMENTARY (مستند)
  // ========================
  new TvChannel({
    id: 'irib-mostanad-tv',
    name: 'شبکه مستند',
    shortName: 'شبکه مستند',
    description: 'پخش زنده مستندهای طبیعت، تاریخ، حیات وحش و علمی',
    categoryId: 'documentary',
    logo: './assets/logos/irib-mostanad.svg',
    accentColor: '#0D9488',
    websiteUrl: 'https://telewebion.com/live/mostanad',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/mostanad/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://telewebion.com/live/mostanad',
        type: 'external',
        label: 'پخش در تلوبیون',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'persiana-docs-tv',
    name: 'پرشیانا مستند',
    shortName: 'پرشیانا مستند',
    description: 'پخش زنده مستندهای علمی، فناوری و جهان با دوبله و زیرنویس فارسی',
    categoryId: 'documentary',
    logo: './assets/logos/persiana-docs.svg',
    accentColor: '#0F766E',
    websiteUrl: 'https://persianagroup.tv/',
    sources: [
      new MediaSource({
        url: 'https://scihls.persiana.live/hls/stream.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://persianagroup.tv/',
        type: 'external',
        label: 'سایت رسمی پرشیانا',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'persiana-travel-tv',
    name: 'پرشیانا سفر و طبیعت',
    shortName: 'سفر و طبیعت',
    description: 'مستندهای گردشگری، طبیعت و فرهنگ‌های جهان به زبان فارسی',
    categoryId: 'documentary',
    logo: './assets/logos/persiana-docs.svg',
    accentColor: '#0891B2',
    websiteUrl: 'https://persianagroup.tv/',
    sources: [
      new MediaSource({
        url: 'https://ptravelhls.persiana.live/hls/stream.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://persianagroup.tv/',
        type: 'external',
        label: 'سایت رسمی پرشیانا',
        isFallback: true,
      }),
    ],
  }),

  // ========================
  // PODCASTS (پادکست خبری)
  // ========================
  new RadioChannel({
    id: 'farda-podcasts',
    name: 'پادکست‌های رادیو فردا',
    shortName: 'پادکست فردا',
    description: 'پادکست‌های خبری، تحلیلی و برنامه‌های ویژه رادیو فردا',
    categoryId: 'podcasts',
    logo: './assets/logos/radio-farda.svg',
    accentColor: '#EA580C',
    websiteUrl: 'https://www.radiofarda.com/podcasts',
    sources: [
      new MediaSource({
        url: 'https://stream.radiojar.com/cp13r2cpn3quv',
        type: 'audio',
        label: 'پخش زنده صوتی (MP3)',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://www.radiofarda.com/podcasts',
        type: 'external',
        label: 'آرشیو پادکست‌های رادیو فردا',
        isFallback: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'bbc-persian-podcasts',
    name: 'پادکست‌های بی‌بی‌سی فارسی',
    shortName: 'پادکست بی‌بی‌سی',
    description: 'پرگار، شصت دقیقه و پادکست‌های تحلیلی بی‌بی‌سی فارسی',
    categoryId: 'podcasts',
    logo: './assets/logos/bbc-persian.svg',
    accentColor: '#B91C1C',
    websiteUrl: 'https://www.bbc.com/persian/podcasts',
    sources: [
      new MediaSource({
        url: 'https://www.bbc.com/persian/podcasts',
        type: 'external',
        label: 'آرشیو پادکست‌های بی‌بی‌سی',
      }),
      new MediaSource({
        url: 'https://vs-hls-pushb-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_persian_tv/iptv_hd_abr_v1.m3u8',
        type: 'hls',
        label: 'پخش زنده صوتی بی‌بی‌سی',
        isFallback: true,
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'iran-intl-podcasts',
    name: 'پادکست‌های ایران اینترنشنال',
    shortName: 'پادکست ایران‌اینترنشنال',
    description: 'پادکست‌های خبری و تحلیلی ایران اینترنشنال',
    categoryId: 'podcasts',
    logo: './assets/logos/iran-intl.svg',
    accentColor: '#E11D48',
    websiteUrl: 'https://www.iranintl.com/podcasts',
    sources: [
      new MediaSource({
        url: 'https://www.iranintl.com/podcasts',
        type: 'external',
        label: 'آرشیو پادکست‌های ایران اینترنشنال',
      }),
      new MediaSource({
        url: 'https://stream.radiojar.com/dfnrphnr5f0uv',
        type: 'audio',
        label: 'پخش زنده صوتی (MP3)',
        isFallback: true,
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'zamaneh-podcasts',
    name: 'پادکست‌های رادیو زمانه',
    shortName: 'پادکست زمانه',
    description: 'پادکست‌های مستقل خبری، فرهنگی و اجتماعی رادیو زمانه',
    categoryId: 'podcasts',
    logo: './assets/logos/radio-zamaneh.svg',
    accentColor: '#D97706',
    websiteUrl: 'https://www.radiozamaneh.com/podcast/',
    sources: [
      new MediaSource({
        url: 'https://www.radiozamaneh.com/podcast/',
        type: 'external',
        label: 'آرشیو پادکست‌های زمانه',
      }),
      new MediaSource({
        url: 'https://www.youtube.com/@Radiozamanehplus',
        type: 'external',
        label: 'کانال یوتیوب رادیو زمانه',
        isFallback: true,
      }),
    ],
  }),
];
