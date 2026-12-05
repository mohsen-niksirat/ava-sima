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

  // ========================
  // MORE DOMESTIC IRIB (داخلی بیشتر)
  // ========================
  new TvChannel({
    id: 'irib-tv4',
    name: 'شبکه چهار سیما',
    shortName: 'شبکه چهار',
    description: 'برنامه‌های علمی، فرهنگی، هنری و مستند',
    categoryId: 'culture',
    origin: 'domestic',
    logo: './assets/logos/irib-tv.svg',
    accentColor: '#0EA5E9',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/tv4/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'irib-sepehr',
    name: 'شبکه سپهر',
    shortName: 'شبکه سپهر',
    description: 'پخش زنده شبکه سپهر',
    categoryId: 'general-tv',
    origin: 'domestic',
    logo: './assets/logos/irib-tv.svg',
    accentColor: '#2563EB',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/sepehr/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'irib-radio-maaref',
    name: 'رادیو معارف',
    shortName: 'رادیو معارف',
    description: 'برنامه‌های دینی، اخلاقی و فرهنگی',
    categoryId: 'culture',
    origin: 'domestic',
    logo: './assets/logos/irib-tv.svg',
    accentColor: '#0D9488',
    sources: [
      new MediaSource({
        url: 'https://ncdn.telewebion.ir/radiomaaref/live/playlist.m3u8',
        type: 'hls',
        label: 'پخش مستقیم رادیو (HLS)',
        corsSupported: true,
      }),
    ],
  }),

  // ========================
  // MORE PERSIAN CINEMA & RADIO (فیلم و رادیوی فارسی)
  // ========================
  new TvChannel({
    id: 'persiana-4k',
    name: 'پرشیانا ۴K',
    shortName: 'پرشیانا ۴K',
    description: 'پخش باکیفیت فیلم و سرگرمی فارسی',
    categoryId: 'cinema',
    origin: 'international',
    logo: './assets/logos/cinema.svg',
    accentColor: '#8B5CF6',
    sources: [
      new MediaSource({
        url: 'https://4kuhls.persiana.live/hls/stream.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HD)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'cafe-film-tv',
    name: 'کافه فیلم',
    shortName: 'کافه فیلم',
    description: 'پخش زنده فیلم‌های سینمایی فارسی',
    categoryId: 'cinema',
    origin: 'international',
    logo: './assets/logos/cinema.svg',
    accentColor: '#EC4899',
    sources: [
      new MediaSource({
        url: 'https://cafefhls.wns.live/hls/stream.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HLS)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-meher',
    name: 'رادیو مهر',
    shortName: 'رادیو مهر',
    description: 'موسیقی و ترانه‌های فارسی و دری',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/persian-music.svg',
    accentColor: '#D97706',
    sources: [
      new MediaSource({
        url: 'https://streams.radio.co/s08eb94fbc/listen',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-yar-la',
    name: 'رادیو یار (لس‌آنجلس)',
    shortName: 'رادیو یار',
    description: 'پخش زنده موسیقی و برنامه‌های فارسی',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/persian-music.svg',
    accentColor: '#EA580C',
    sources: [
      new MediaSource({
        url: 'https://stream.zeno.fm/oyb5oh6ne3tuv',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-yar-plus',
    name: 'رادیو یار پلاس',
    shortName: 'یار پلاس',
    description: 'ترانه‌های خاطره‌انگیز و موسیقی فارسی',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/persian-classic.svg',
    accentColor: '#B45309',
    sources: [
      new MediaSource({
        url: 'https://stream.zeno.fm/yxemzpoaocavv',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  // ========================
  // MORE INTERNATIONAL TV (تلویزیون بین‌المللی)
  // ========================
  new TvChannel({
    id: 'trt-world-tv',
    name: 'TRT World (اخبار جهان)',
    shortName: 'TRT World',
    description: 'اخبار بین‌المللی ۲۴ ساعته به زبان انگلیسی',
    categoryId: 'world-news',
    origin: 'international',
    logo: './assets/logos/world-news.svg',
    accentColor: '#0284C7',
    language: 'en',
    sources: [
      new MediaSource({
        url: 'https://tv-trtworld.medya.trt.com.tr/master.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HD)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'al-jazeera-arabic',
    name: 'الجزیره عربی',
    shortName: 'الجزیره',
    description: 'اخبار زنده جهان و خاورمیانه (عربی)',
    categoryId: 'world-news',
    origin: 'international',
    logo: './assets/logos/world-news.svg',
    accentColor: '#D97706',
    language: 'ar',
    sources: [
      new MediaSource({
        url: 'https://live-hls-web-aja.getaj.net/AJA/index.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HD)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'trt-arabi-tv',
    name: 'TRT عربی',
    shortName: 'TRT عربی',
    description: 'اخبار و گزارش‌های منطقه (عربی)',
    categoryId: 'world-news',
    origin: 'international',
    logo: './assets/logos/world-news.svg',
    accentColor: '#DC2626',
    language: 'ar',
    sources: [
      new MediaSource({
        url: 'https://tv-trtarabi.medya.trt.com.tr/master.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HD)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  new TvChannel({
    id: 'redbull-tv',
    name: 'Red Bull TV (ورزش و هیجان)',
    shortName: 'Red Bull TV',
    description: 'مسابقات ورزشی، ماجراجویی و مستندهای ورزشی',
    categoryId: 'sports',
    origin: 'international',
    logo: './assets/logos/persiana-sports.svg',
    accentColor: '#E11D48',
    language: 'en',
    sources: [
      new MediaSource({
        url: 'https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8',
        type: 'hls',
        label: 'پخش زنده مستقیم (HD)',
        quality: 'HD',
        corsSupported: true,
      }),
    ],
  }),

  // ========================
  // MORE INTERNATIONAL, TURKISH & AZERI RADIO
  // ========================
  new RadioChannel({
    id: 'radio-swiss-classic',
    name: 'رادیو کلاسیک سوئیس',
    shortName: 'کلاسیک سوئیس',
    description: 'موسیقی کلاسیک آرامش‌بخش ۲۴ ساعته بدون تبلیغ',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/intl-radio.svg',
    accentColor: '#6366F1',
    language: 'de',
    sources: [
      new MediaSource({
        url: 'https://stream.srg-ssr.ch/m/rsc_de/mp3_128',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'radio-swiss-pop',
    name: 'رادیو پاپ سوئیس',
    shortName: 'پاپ سوئیس',
    description: 'موسیقی پاپ بین‌المللی بدون تبلیغ',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/intl-radio.svg',
    accentColor: '#EC4899',
    language: 'en',
    sources: [
      new MediaSource({
        url: 'https://stream.srg-ssr.ch/m/rsp/mp3_128',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'trt-fm-radio',
    name: 'رادیو TRT FM (ترکی)',
    shortName: 'TRT FM',
    description: 'موسیقی محبوب و ترانه‌های ترکی',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/turkish-music.svg',
    accentColor: '#DC2626',
    language: 'tr',
    sources: [
      new MediaSource({
        url: 'https://rd-trtfm.medya.trt.com.tr/master_128.m3u8',
        type: 'hls',
        label: 'پخش مستقیم رادیو (HLS)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'trt-radyo1',
    name: 'رادیو TRT 1 (اخبار و فرهنگ ترکی)',
    shortName: 'TRT 1',
    description: 'برنامه‌های فرهنگی، خبری و گفتگو (ترکی)',
    categoryId: 'world-news',
    origin: 'international',
    logo: './assets/logos/turkish-music.svg',
    accentColor: '#B91C1C',
    language: 'tr',
    sources: [
      new MediaSource({
        url: 'https://rd-trtradyo1.medya.trt.com.tr/master_128.m3u8',
        type: 'hls',
        label: 'پخش مستقیم رادیو (HLS)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'trt-radyo3',
    name: 'رادیو TRT 3 (کلاسیک و جاز)',
    shortName: 'TRT 3',
    description: 'موسیقی کلاسیک و جاز از رادیو دولتی ترکیه',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/turkish-music.svg',
    accentColor: '#991B1B',
    language: 'tr',
    sources: [
      new MediaSource({
        url: 'https://rd-trtradyo3.medya.trt.com.tr/master_128.m3u8',
        type: 'hls',
        label: 'پخش مستقیم رادیو (HLS)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'azeri-enerji-fm',
    name: 'رادیو انرژی باکو (آذربایجانی)',
    shortName: 'انرژی باکو',
    description: 'پخش زنده موسیقی از باکو (آذربایجان)',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/azeri-music.svg',
    accentColor: '#0284C7',
    language: 'az',
    sources: [
      new MediaSource({
        url: 'https://icecast.livetv.az/antennfm',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),

  new RadioChannel({
    id: 'hyevibes-radio',
    name: 'رادیو موسیقی ملل (HyeVibes)',
    shortName: 'موسیقی ملل',
    description: 'موسیقی فولک، سنتی و ملل منطقه',
    categoryId: 'traditional-music',
    origin: 'international',
    logo: './assets/logos/intl-radio.svg',
    accentColor: '#7C3AED',
    sources: [
      new MediaSource({
        url: 'https://stream.hyevibes.com/listen/hyevibes/radio.mp3',
        type: 'audio',
        label: 'پخش مستقیم رادیو (MP3)',
        corsSupported: true,
      }),
    ],
  }),
];
