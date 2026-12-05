/**
 * Represents an extensible channel category (e.g. News, Sports, Music, Podcasts).
 */
export class Category {
  /**
   * @param {Object} config
   * @param {string} config.id - Unique slug (e.g. 'news', 'sports', 'music')
   * @param {string} config.name - Persian display name (e.g. 'اخبار')
   * @param {string} [config.icon='📻'] - Emoji or icon identifier
   * @param {number} [config.order=0] - Sort order
   * @param {string} [config.description=''] - Short Persian description
   */
  constructor({ id, name, icon = '📻', order = 0, description = '' }) {
    if (!id || !name) {
      throw new Error('Category requires id and name.');
    }
    this.id = id;
    this.name = name;
    this.icon = icon;
    this.order = order;
    this.description = description;
  }
}
