import { MediaSource } from './MediaSource.js';

/**
 * Base OOP class for any playable media channel (Radio, TV, Podcast, etc.).
 */
export class Channel {
  /**
   * @param {Object} config
   * @param {string} config.id - Unique channel identifier
   * @param {string} config.name - Full Persian name
   * @param {string} [config.shortName] - Short display name for compact badges
   * @param {string} [config.description=''] - Brief Persian description
   * @param {'radio'|'tv'} config.mediaType - Channel media type
   * @param {string} [config.categoryId='news'] - Category ID from Category registry
   * @param {string} [config.logo=''] - Emoji, monogram, or image URL
   * @param {string} [config.accentColor='#0f766e'] - Brand accent hex color
   * @param {Array<MediaSource|Object>} [config.sources=[]] - Ordered list of stream sources
   * @param {string} [config.websiteUrl=''] - Official website URL
   * @param {boolean} [config.isLive=true] - Whether this is a live broadcast
   * @param {string} [config.language='fa'] - Language code
   */
  constructor({
    id,
    name,
    shortName,
    description = '',
    mediaType,
    categoryId = 'news',
    logo = '',
    accentColor = '#0f766e',
    sources = [],
    websiteUrl = '',
    isLive = true,
    language = 'fa',
    origin = 'international',
  }) {
    if (!id || !name || !mediaType) {
      throw new Error('Channel requires id, name, and mediaType.');
    }
    this.id = id;
    this.name = name;
    this.shortName = shortName || name;
    this.description = description;
    this.mediaType = mediaType;
    this.categoryId = categoryId;
    this.logo = logo;
    this.accentColor = accentColor;
    this.sources = sources.map((src) =>
      src instanceof MediaSource ? src : new MediaSource(src)
    );
    this.websiteUrl = websiteUrl;
    this.isLive = Boolean(isLive);
    this.language = language;
    this.origin = origin;
  }

  /** @returns {string} Alias for logo */
  get icon() {
    return this.logo;
  }

  /** @returns {MediaSource|null} */
  getPrimarySource() {
    return this.sources[0] || null;
  }

  /**
   * @param {number} index
   * @returns {MediaSource|null}
   */
  getSource(index) {
    if (index < 0 || index >= this.sources.length) return null;
    return this.sources[index];
  }

  /** @returns {number} */
  getSourceCount() {
    return this.sources.length;
  }

  /** @returns {boolean} */
  hasMultipleSources() {
    return this.sources.length > 1;
  }

  /**
   * @param {Object} filters
   * @param {string} [filters.mediaType]
   * @param {string} [filters.categoryId]
   * @param {string} [filters.query]
   * @returns {boolean}
   */
  matchesFilter({ mediaType, categoryId, query } = {}) {
    if (mediaType && mediaType !== 'all' && this.mediaType !== mediaType) {
      return false;
    }
    if (categoryId && categoryId !== 'all' && this.categoryId !== categoryId) {
      return false;
    }
    if (query && query.trim()) {
      const q = query.trim().toLowerCase();
      const haystack = `${this.name} ${this.shortName} ${this.description}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  }
}
