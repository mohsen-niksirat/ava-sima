import { Category, RadioChannel, TvChannel, MediaSource } from '../models/index.js';

/**
 * Additional categories available through the Explore Catalog («کاوش شبکه‌ها»).
 * Existing default categories (news, traditional-music, sports, documentary, podcasts)
 * can also be referenced by explore channels.
 */
export const EXPLORE_CATEGORIES = [
  new Category({
    id: 'general-tv',
    name: 'عمومی و ملی',
    icon: '📡',
    order: 6,
    description: 'شبکه‌های سراسری و عمومی تلویزیون و رادیو',
  }),
  new Category({
    id: 'cinema',
    name: 'فیلم و سرگرمی',
    icon: '🎞️',
    order: 7,
    description: 'شبکه‌های فیلم، سریال، طنز و سرگرمی',
  }),
  new Category({
    id: 'culture',
    name: 'فرهنگی و مذهبی',
    icon: '🕌',
    order: 8,
    description: 'شبکه‌های قرآن، سلامت و فرهنگ',
  }),
  new Category({
    id: 'world-news',
    name: 'اخبار جهان',
    icon: '🌐',
    order: 9,
    description: 'شبکه‌های خبری بین‌المللی به زبان انگلیسی',
  }),
];

/**
 * Verified domestic & international live channels for the Explore Catalog.
 * All primary streams are pure HTTPS with CORS enabled.
 */
export const EXPLORE_CHANNELS = [
  // ========================
  // DOMESTIC TV (شبکه‌های تلویزیونی داخلی)
  // ========================
  new TvChannel({
    id: 'irib-tv2',
    name: 'شبکه دو سیما',
    shortName: 'شبکه دو',
    description: 'پخش زنده شبکه دو سیما (عمومی و خانوادگی)',
    categoryId: 'general-tv',
    origin: 'domestic',
    logo: './assets/logos/irib-tv.svg',
    accentColor: '#2563EB',
    websiteUrl: 'https://telewebion.com/live/tv2',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/tv2/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://telewebion.com/live/tv2',
        type: 'external',
        label: 'پخش در تلوبیون',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'irib-nasim',
    name: 'شبکه نسیم',
    shortName: 'شبکه نسیم',
    description: 'پخش زنده شبکه نسیم (سرگرمی و طنز)',
    categoryId: 'general-tv',
    origin: 'domestic',
    logo: './assets/logos/irib-tv.svg',
    accentColor: '#7C3AED',
    websiteUrl: 'https://telewebion.com/live/nasim',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/nasim/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://telewebion.com/live/nasim',
        type: 'external',
        label: 'پخش در تلوبیون',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'irib-salamat',
    name: 'شبکه سلامت',
    shortName: 'شبکه سلامت',
    description: 'برنامه‌های پزشکی، تغذیه و تندرستی',
    categoryId: 'culture',
    origin: 'domestic',
    logo: './assets/logos/irib-tv.svg',
    accentColor: '#059669',
    websiteUrl: 'https://telewebion.com/live/salamat',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/salamat/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://telewebion.com/live/salamat',
        type: 'external',
        label: 'پخش در تلوبیون',
        isFallback: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'irib-quran',
    name: 'شبکه قرآن و معارف',
    shortName: 'شبکه قرآن',
    description: 'تلاوت قرآن و برنامه‌های مذهبی',
    categoryId: 'culture',
    origin: 'domestic',
    logo: './assets/logos/irib-tv.svg',
    accentColor: '#0D9488',
    websiteUrl: 'https://telewebion.com/live/quran',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/quran/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
      new MediaSource({
        url: 'https://telewebion.com/live/quran',
        type: 'external',
        label: 'پخش در تلوبیون',
        isFallback: true,
      }),
    ],
  }),

  // ========================
  // DOMESTIC RADIO (رادیوهای داخلی ایران)
  // ========================
  new RadioChannel({
    id: 'irib-radio-iran',
    name: 'رادیو ایران',
    shortName: 'رادیو ایران',
    description: 'پخش زنده رادیو سراسری ایران',
    categoryId: 'general-tv',
    origin: 'domestic',
    logo: './assets/logos/irib-tv.svg',
    accentColor: '#1D4ED8',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/radioiran/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش مستقیم رادیو (HLS)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'irib-radio-ava',
    name: 'رادیو آوا',
    shortName: 'رادیو آوا',
    description: 'پخش زنده موسیقی و نغمه‌های ایرانی',
    categoryId: 'traditional-music',
    origin: 'domestic',
    logo: './assets/logos/traditional-music.svg',
    accentColor: '#D97706',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/radioava/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش مستقیم رادیو (HLS)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'irib-radio-javan',
    name: 'رادیو جوان',
    shortName: 'رادیو جوان',
    description: 'برنامه‌های شاد، گفتگو و موسیقی',
    categoryId: 'general-tv',
    origin: 'domestic',
    logo: './assets/logos/persian-music.svg',
    accentColor: '#EA580C',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/radiojavan/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش مستقیم رادیو (HLS)',
        corsSupported: true,
      }),
    ],
  }),

  // ========================
  // PERSIAN ENTERTAINMENT (سرگرمی و فیلم فارسی)
  // ========================
  new TvChannel({
    id: 'persiana-comedy',
    name: 'پرشیانا کمدی',
    shortName: 'پرشیانا کمدی',
    description: 'فیلم‌ها و سریال‌های کمدی فارسی',
    categoryId: 'cinema',
    origin: 'international',
    logo: './assets/logos/cinema.svg',
    accentColor: '#F59E0B',
    websiteUrl: 'https://persianagroup.tv/',
    sources: [
      new MediaSource({
        url: 'https://comedyhls.persiana.live/hls/stream.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'persiana-vibe',
    name: 'پرشیانا وایب',
    shortName: 'پرشیانا وایب',
    description: 'موسیقی و موزیک‌ویدیو فارسی',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/persiana-music.svg',
    accentColor: '#EC4899',
    websiteUrl: 'https://persianagroup.tv/',
    sources: [
      new MediaSource({
        url: 'https://raphls.persiana.live/hls/stream.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  // ========================
  // INTERNATIONAL TV (شبکه‌های خبری و مستند خارجی)
  // ========================
  new TvChannel({
    id: 'dw-english',
    name: 'DW English (دویچه‌وله انگلیسی)',
    shortName: 'DW English',
    description: 'اخبار بین‌المللی و گزارش‌های جهان (انگلیسی)',
    categoryId: 'world-news',
    origin: 'international',
    logo: './assets/logos/world-news.svg',
    accentColor: '#0369A1',
    language: 'en',
    sources: [
      new MediaSource({
        url: 'https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HD)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'cgtn-documentary',
    name: 'مستند بین‌المللی CGTN',
    shortName: 'CGTN مستند',
    description: 'مستندهای تاریخ، فرهنگ و طبیعت (انگلیسی)',
    categoryId: 'documentary',
    origin: 'international',
    logo: './assets/logos/persiana-docs.svg',
    accentColor: '#0F766E',
    language: 'en',
    sources: [
      new MediaSource({
        url: 'https://amg00405-rakutentv-cgtndocumentary-rakuten-0ql8j.amagi.tv/master.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HD)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  // ========================
  // INTERNATIONAL RADIO (رادیوهای خارجی)
  // ========================
  new RadioChannel({
    id: 'bbc-world-service',
    name: 'رادیو BBC World Service',
    shortName: 'BBC World',
    description: 'اخبار ۲۴ ساعته جهان به زبان انگلیسی',
    categoryId: 'world-news',
    origin: 'international',
    logo: './assets/logos/intl-radio.svg',
    accentColor: '#B91C1C',
    language: 'en',
    sources: [
      new MediaSource({
        url: 'https://as-hls-ww-live.akamaized.net/pool_87948813/live/ww/bbc_world_service/bbc_world_service.isml/bbc_world_service-audio%3d96000.norewind.m3u8',
        type: 'hls',
        label: 'پخش مستقیم رادیو (HLS)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-swiss-jazz',
    name: 'رادیو جاز سوئیس',
    shortName: 'جاز سوئیس',
    description: 'موسیقی ملایم جاز و کلاسیک بی‌کلام',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/intl-radio.svg',
    accentColor: '#6366F1',
    language: 'en',
    sources: [
      new MediaSource({
        url: 'https://stream.srg-ssr.ch/m/rsj/mp3_128',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),
];
