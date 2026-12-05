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
];
