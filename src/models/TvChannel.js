import { Channel } from './Channel.js';

/**
 * Specialized Channel subclass for live video/TV streams.
 */
export class TvChannel extends Channel {
  /**
   * @param {Object} config
   */
  constructor(config) {
    super({ ...config, mediaType: 'tv' });
    this.aspectRatio = config.aspectRatio || '16/9';
    this.supportsFullscreen = true;
    this.supportsAudioOnly = Boolean(config.supportsAudioOnly);
  }
}
