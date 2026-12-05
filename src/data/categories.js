import { Category } from '../models/index.js';

/**
 * Extensible category list.
 * To add future categories, append a new Category here or call `registry.registerCategory(...)`.
 */
export const DEFAULT_CATEGORIES = [
  new Category({
    id: 'news',
    name: 'اخبار',
    icon: '📰',
    order: 1,
    description: 'شبکه‌های خبری زنده رادیویی و تلویزیونی فارسی',
  }),
  new Category({
    id: 'traditional-music',
    name: 'موسیقی و ترانه',
    icon: '🎵',
    order: 2,
    description: 'رادیوهای ۲۴ ساعته موسیقی سنتی، کلاسیک ایرانی، آذربایجانی و ترکی',
  }),
  new Category({
    id: 'sports',
    name: 'ورزشی',
    icon: '⚽',
    order: 3,
    description: 'شبکه‌های زنده و برنامه‌های ورزشی',
  }),
  new Category({
    id: 'documentary',
    name: 'مستند',
    icon: '🎬',
    order: 4,
    description: 'مستندهای علمی، تاریخی و طبیعت',
  }),
  new Category({
    id: 'podcasts',
    name: 'پادکست خبری',
    icon: '🎙️',
    order: 5,
    description: 'پادکست‌های تحلیلی و خبری فارسی',
  }),
];
