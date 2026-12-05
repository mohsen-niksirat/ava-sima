import { Category } from '../models/index.js';

/**
 * Extensible category list.
 * To add future categories (e.g. sports, music, podcasts), append a new Category here
 * or call `registry.registerCategory(...)` at runtime.
 */
export const DEFAULT_CATEGORIES = [
  new Category({
    id: 'news',
    name: 'اخبار',
    icon: '📰',
    order: 1,
    description: 'شبکه‌های خبری زنده رادیویی و تلویزیونی فارسی',
  }),
];
