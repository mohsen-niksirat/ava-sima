/**
 * Represents a single playable media stream source for a channel.
 * Supported types: 'hls' | 'audio' | 'video' | 'youtube' | 'iframe' | 'external'
 */
export class MediaSource {
  /**
   * @param {Object} config
   * @param {string} config.url - Stream or embed URL
   * @param {'hls'|'audio'|'video'|'youtube'|'iframe'|'external'} config.type - Playback transport type
   * @param {string} [config.label] - Human-readable Persian label (e.g. "پخش مستقیم", "یوتیوب زنده")
   * @param {string} [config.quality] - Optional quality label (e.g. "HD", "Audio")
   * @param {boolean} [config.isFallback=false] - Whether this is a fallback source
   * @param {boolean} [config.corsSupported=true] - Whether direct browser playback has CORS support
   */
  constructor({
    url,
    type,
    label = 'پخش مستقیم',
    quality = '',
    isFallback = false,
    corsSupported = true,
  }) {
    if (!url || typeof url !== 'string') {
      throw new Error('MediaSource requires a valid url string.');
    }
    this.url = url.trim();
    this.type = type || 'audio';
    this.label = label;
    this.quality = quality;
    this.isFallback = Boolean(isFallback);
    this.corsSupported = Boolean(corsSupported);
  }

  /** @returns {boolean} */
  isDirectStream() {
    return this.type === 'hls' || this.type === 'audio' || this.type === 'video';
  }

  /** @returns {boolean} */
  isEmbed() {
    return this.type === 'youtube' || this.type === 'iframe';
  }

  /** @returns {boolean} */
  isExternal() {
    return this.type === 'external';
  }
}
