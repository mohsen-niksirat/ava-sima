import { EXPLORE_CATEGORIES, EXPLORE_CHANNELS } from '../data/exploreCatalog.js';

/**
 * Manages the optional Explore Catalog («کاوش شبکه‌ها») of domestic & international
 * live TV and Radio channels. Users can add/remove channels to/from their home screen
 * without cluttering the default view, and choices persist across app updates.
 *
 * Events:
 * - 'catalog:change' ({ channelId, added })
 */
export class ExploreCatalogService extends EventTarget {
  /**
   * @param {Object} options
   * @param {import('./ChannelRegistry.js').ChannelRegistry} options.registry
   * @param {import('./StorageService.js').StorageService} options.storage
   * @param {Array} [options.categories]
   * @param {Array} [options.channels]
   */
  constructor({
    registry,
    storage,
    categories = EXPLORE_CATEGORIES,
    channels = EXPLORE_CHANNELS,
  }) {
    super();
    this.registry = registry;
    this.storage = storage;
    this._categories = new Map(categories.map((cat) => [cat.id, cat]));
    this._channels = new Map(channels.map((ch) => [ch.id, ch]));
  }

  /** @returns {import('../models/Category.js').Category[]} */
  getCatalogCategories() {
    return Array.from(this._categories.values()).sort(
      (a, b) => a.order - b.order
    );
  }

  /** @returns {import('../models/Channel.js').Channel[]} */
  getCatalogChannels() {
    return Array.from(this._channels.values());
  }

  /**
   * @param {string} id
   * @returns {boolean}
   */
  isAdded(id) {
    return this.storage.isExploreChannelAdded(id);
  }

  /** @returns {number} */
  getAddedCount() {
    return this.storage.getExploreChannelIds().filter((id) => this._channels.has(id)).length;
  }

  /**
   * Filters explore catalog channels by search query, category, mediaType, and origin.
   * @param {Object} [options]
   * @param {string} [options.query='']
   * @param {string} [options.categoryId='all']
   * @param {'all'|'radio'|'tv'} [options.mediaType='all']
   * @param {'all'|'domestic'|'international'} [options.origin='all']
   * @returns {import('../models/Channel.js').Channel[]}
   */
  filter({
    query = '',
    categoryId = 'all',
    mediaType = 'all',
    origin = 'all',
  } = {}) {
    return this.getCatalogChannels().filter((ch) => {
      if (origin && origin !== 'all' && ch.origin !== origin) {
        return false;
      }
      return ch.matchesFilter({ mediaType, categoryId, query });
    });
  }

  /**
   * Restores all user-added explore channels (and their categories) into ChannelRegistry.
   * Call once on app startup.
   */
  syncAddedToRegistry() {
    const addedIds = this.storage.getExploreChannelIds();
    for (const id of addedIds) {
      const ch = this._channels.get(id);
      if (!ch) continue;
      const cat = this._categories.get(ch.categoryId);
      if (cat && !this.registry.getCategoryById(cat.id)) {
        this.registry.registerCategory(cat);
      }
      if (!this.registry.getChannelById(ch.id)) {
        this.registry.registerChannel(ch);
      }
    }
  }

  /**
   * Adds or removes an explore channel from the user's home screen and persists it.
   * @param {string} id
   * @returns {boolean} New added state
   */
  toggleChannel(id) {
    const ch = this._channels.get(id);
    if (!ch) return false;

    const added = this.storage.toggleExploreChannel(id);
    if (added) {
      const cat = this._categories.get(ch.categoryId);
      if (cat && !this.registry.getCategoryById(cat.id)) {
        this.registry.registerCategory(cat);
      }
      this.registry.registerChannel(ch);
    } else {
      this.registry.unregisterChannel(id);
    }

    this.dispatchEvent(
      new CustomEvent('catalog:change', {
        detail: { channelId: id, added },
      })
    );
    return added;
  }
}
