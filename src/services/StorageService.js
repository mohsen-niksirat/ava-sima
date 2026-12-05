/**
 * Persistent user preferences & favorites storage using localStorage.
 * Gracefully degrades to in-memory Map if storage is unavailable.
 */
export class StorageService {
  /**
   * @param {string} [prefix='persian_radio_pwa_']
   */
  constructor(prefix = 'persian_radio_pwa_') {
    this.prefix = prefix;
    this._memory = new Map();
    this._available = this._checkAvailability();
  }

  _checkAvailability() {
    try {
      const testKey = `${this.prefix}__test__`;
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  _get(key, fallback = null) {
    const fullKey = `${this.prefix}${key}`;
    try {
      const raw = this._available
        ? window.localStorage.getItem(fullKey)
        : this._memory.get(fullKey);
      if (raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  _set(key, value) {
    const fullKey = `${this.prefix}${key}`;
    const serialized = JSON.stringify(value);
    if (this._available) {
      try {
        window.localStorage.setItem(fullKey, serialized);
        return;
      } catch {
        // Fallback to memory
      }
    }
    this._memory.set(fullKey, serialized);
  }

  /** @returns {string[]} */
  getFavorites() {
    const favs = this._get('favorites', []);
    return Array.isArray(favs) ? favs : [];
  }

  /**
   * @param {string} channelId
   * @returns {boolean}
   */
  isFavorite(channelId) {
    return this.getFavorites().includes(channelId);
  }

  /**
   * Toggles a channel's favorite status.
   * @param {string} channelId
   * @returns {boolean} New favorite state
   */
  toggleFavorite(channelId) {
    const favs = new Set(this.getFavorites());
    let isFav;
    if (favs.has(channelId)) {
      favs.delete(channelId);
      isFav = false;
    } else {
      favs.add(channelId);
      isFav = true;
    }
    this._set('favorites', Array.from(favs));
    return isFav;
  }

  /** @returns {string|null} */
  getLastChannelId() {
    return this._get('last_channel_id', null);
  }

  /** @param {string|null} channelId */
  setLastChannelId(channelId) {
    this._set('last_channel_id', channelId);
  }

  /** @returns {number} 0..1 */
  getVolume() {
    const vol = Number(this._get('volume', 0.85));
    if (Number.isNaN(vol)) return 0.85;
    return Math.min(1, Math.max(0, vol));
  }

  /** @param {number} volume 0..1 */
  setVolume(volume) {
    const clamped = Math.min(1, Math.max(0, Number(volume)));
    this._set('volume', clamped);
  }

  /** @returns {'light'|'dark'} */
  getTheme() {
    const theme = this._get('theme', 'light');
    return theme === 'dark' ? 'dark' : 'light';
  }

  /** @param {'light'|'dark'} theme */
  setTheme(theme) {
    this._set('theme', theme === 'dark' ? 'dark' : 'light');
  }

  /** @returns {'large'|'xlarge'} */
  getFontScale() {
    const scale = this._get('font_scale', 'large');
    return scale === 'xlarge' ? 'xlarge' : 'large';
  }

  /** @param {'large'|'xlarge'} scale */
  setFontScale(scale) {
    this._set('font_scale', scale === 'xlarge' ? 'xlarge' : 'large');
  }

  /** @returns {'radio'|'tv'|'all'|'favorites'} */
  getActiveTab() {
    const tab = this._get('active_tab', 'radio');
    return ['radio', 'tv', 'all', 'favorites'].includes(tab) ? tab : 'radio';
  }

  /** @param {'radio'|'tv'|'all'|'favorites'} tab */
  setActiveTab(tab) {
    this._set('active_tab', tab);
  }

  /** @returns {string} */
  getActiveCategory() {
    return this._get('active_category', 'all');
  }

  /** @param {string} categoryId */
  setActiveCategory(categoryId) {
    this._set('active_category', categoryId || 'all');
  }

  /** @returns {'low'|'auto'|'high'} */
  getVideoQuality() {
    const q = this._get('video_quality', 'auto');
    return ['low', 'auto', 'high'].includes(q) ? q : 'auto';
  }

  /** @param {'low'|'auto'|'high'} quality */
  setVideoQuality(quality) {
    const valid = ['low', 'auto', 'high'].includes(quality) ? quality : 'auto';
    this._set('video_quality', valid);
  }

  /** @returns {boolean} */
  getWakeLockEnabled() {
    const enabled = this._get('wake_lock_enabled', true);
    return enabled !== false;
  }

  /** @param {boolean} enabled */
  setWakeLockEnabled(enabled) {
    this._set('wake_lock_enabled', Boolean(enabled));
  }

  /** @returns {string[]} */
  getExploreChannelIds() {
    const ids = this._get('explore_added_channels', []);
    return Array.isArray(ids) ? ids : [];
  }

  /**
   * @param {string} channelId
   * @returns {boolean}
   */
  isExploreChannelAdded(channelId) {
    return this.getExploreChannelIds().includes(channelId);
  }

  /** @param {string} channelId */
  addExploreChannel(channelId) {
    const ids = new Set(this.getExploreChannelIds());
    ids.add(channelId);
    this._set('explore_added_channels', Array.from(ids));
  }

  /** @param {string} channelId */
  removeExploreChannel(channelId) {
    const ids = new Set(this.getExploreChannelIds());
    ids.delete(channelId);
    this._set('explore_added_channels', Array.from(ids));
  }

  /**
   * @param {string} channelId
   * @returns {boolean} New added state
   */
  toggleExploreChannel(channelId) {
    const ids = new Set(this.getExploreChannelIds());
    let added;
    if (ids.has(channelId)) {
      ids.delete(channelId);
      added = false;
    } else {
      ids.add(channelId);
      added = true;
    }
    this._set('explore_added_channels', Array.from(ids));
    return added;
  }
}
