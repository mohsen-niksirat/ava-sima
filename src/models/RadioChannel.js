import { Channel } from './Channel.js';

/**
 * Specialized Channel subclass for live audio/radio streams.
 */
export class RadioChannel extends Channel {
  /**
   * @param {Object} config
   */
  constructor(config) {
    super({ ...config, mediaType: 'radio' });
    this.supportsBackgroundAudio = true;
    this.artwork = config.artwork || './assets/icons/icon-192.svg';
  }
}
