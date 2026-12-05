import { Category, Channel, RadioChannel, TvChannel } from '../models/index.js';

/**
 * Central extensible OOP registry for categories and channels.
 * Future categories (sports, music, podcasts) and channels can be registered
 * dynamically without changing UI or player code.
 *
 * Events:
 * - 'registry:updated' ({ categoriesCount, channelsCount })
 */
export class ChannelRegistry extends EventTarget {
  constructor() {
    super();
    /** @type {Map<string, Category>} */
    this._categories = new Map();
    /** @type {Map<string, Channel>} */
    this._channels = new Map();
  }

  /**
   * Register a single Category instance or plain config object.
   * @param {Category|Object} category
   * @returns {ChannelRegistry}
   */
  registerCategory(category) {
    const instance =
      category instanceof Category ? category : new Category(category);
    this._categories.set(instance.id, instance);
    this._emitUpdate();
    return this;
  }

  /**
   * @param {Array<Category|Object>} categories
   * @returns {ChannelRegistry}
   */
  registerCategories(categories = []) {
    for (const cat of categories) {
      const instance = cat instanceof Category ? cat : new Category(cat);
      this._categories.set(instance.id, instance);
    }
    this._emitUpdate();
    return this;
  }

  /**
   * Factory helper that instantiates RadioChannel, TvChannel, or Channel from config.
   * @param {Channel|Object} config
   * @returns {Channel}
   */
  static createChannelFromConfig(config) {
    if (config instanceof Channel) return config;
    if (config.mediaType === 'radio') return new RadioChannel(config);
    if (config.mediaType === 'tv') return new TvChannel(config);
    return new Channel(config);
  }

  /**
   * Register a single Channel instance or plain config object.
   * @param {Channel|Object} channel
   * @returns {ChannelRegistry}
   */
  registerChannel(channel) {
    const instance = ChannelRegistry.createChannelFromConfig(channel);
    this._channels.set(instance.id, instance);
    this._emitUpdate();
    return this;
  }

  /**
   * @param {Array<Channel|Object>} channels
   * @returns {ChannelRegistry}
   */
  registerChannels(channels = []) {
    for (const ch of channels) {
      const instance = ChannelRegistry.createChannelFromConfig(ch);
      this._channels.set(instance.id, instance);
    }
    this._emitUpdate();
    return this;
  }

  /**
   * Unregisters a channel by ID (e.g. when removing an Explore channel).
   * @param {string} id
   * @returns {boolean}
   */
  unregisterChannel(id) {
    const deleted = this._channels.delete(id);
    if (deleted) {
      this._emitUpdate();
    }
    return deleted;
  }

  /** @returns {Category[]} Sorted by order */
  getCategories() {
    return Array.from(this._categories.values()).sort(
      (a, b) => a.order - b.order
    );
  }

  /**
   * @param {string} id
   * @returns {Category|null}
   */
  getCategoryById(id) {
    return this._categories.get(id) || null;
  }

  /** @returns {Channel[]} */
  getChannels() {
    return Array.from(this._channels.values());
  }

  /**
   * @param {string} id
   * @returns {Channel|null}
   */
  getChannelById(id) {
    return this._channels.get(id) || null;
  }

  /**
   * @param {'radio'|'tv'} mediaType
   * @returns {Channel[]}
   */
  getByMediaType(mediaType) {
    return this.getChannels().filter((ch) => ch.mediaType === mediaType);
  }

  /**
   * @param {string} categoryId
   * @returns {Channel[]}
   */
  getByCategory(categoryId) {
    if (!categoryId || categoryId === 'all') return this.getChannels();
    return this.getChannels().filter((ch) => ch.categoryId === categoryId);
  }

  /**
   * Flexible filter combining mediaType, categoryId, favorites, and search query.
   * @param {Object} [options]
   * @param {'radio'|'tv'|'all'} [options.mediaType='all']
   * @param {string} [options.categoryId='all']
   * @param {string[]|null} [options.favoriteIds=null] - If provided, restricts to these IDs
   * @param {string} [options.query='']
   * @returns {Channel[]}
   */
  filter({
    mediaType = 'all',
    categoryId = 'all',
    favoriteIds = null,
    query = '',
  } = {}) {
    const favSet = Array.isArray(favoriteIds) ? new Set(favoriteIds) : null;
    return this.getChannels().filter((ch) => {
      if (favSet && !favSet.has(ch.id)) return false;
      return ch.matchesFilter({ mediaType, categoryId, query });
    });
  }

  _emitUpdate() {
    this.dispatchEvent(
      new CustomEvent('registry:updated', {
        detail: {
          categoriesCount: this._categories.size,
          channelsCount: this._channels.size,
        },
      })
    );
  }
}
