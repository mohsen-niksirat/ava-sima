import { BasePlayer } from './BasePlayer.js';

/**
 * VideoPlayer for live TV streams.
 * Supports HTML5 <video> + hls.js (.m3u8), native video, and YouTube/iframe embeds.
 */
export class VideoPlayer extends BasePlayer {
  constructor() {
    super();
    /** @type {HTMLElement|null} */
    this._container = null;
    /** @type {HTMLVideoElement|null} */
    this._video = null;
    /** @type {HTMLIFrameElement|null} */
    this._iframe = null;
    this._hls = null;
    this._retryCount = 0;
    this._maxRetries = 2;
    /** @type {'low'|'auto'|'high'} */
    this.videoQuality = 'auto';
  }

  /**
   * Sets preferred HLS video quality ('low' saves mobile data, 'auto', 'high').
   * @param {'low'|'auto'|'high'} quality
   */
  setVideoQuality(quality) {
    this.videoQuality = ['low', 'auto', 'high'].includes(quality) ? quality : 'auto';
    this._applyHlsQuality();
  }

  _applyHlsQuality() {
    if (!this._hls) return;
    const levels = this._hls.levels || [];
    if (this.videoQuality === 'low') {
      this._hls.autoLevelCapping = 0;
      this._hls.currentLevel = 0;
    } else if (this.videoQuality === 'high' && levels.length > 0) {
      this._hls.autoLevelCapping = -1;
      this._hls.currentLevel = levels.length - 1;
    } else {
      this._hls.autoLevelCapping = -1;
      this._hls.currentLevel = -1;
    }
  }

  /**
   * Attaches the DOM container where <video> or <iframe> will be mounted.
   * @param {HTMLElement} containerEl
   */
  attachContainer(containerEl) {
    this._container = containerEl;
  }

  _clearContainer() {
    this._destroyHls();
    if (this._video) {
      this._video.pause();
      this._video.removeAttribute('src');
      this._video.load();
      this._video = null;
    }
    if (this._iframe) {
      this._iframe.src = 'about:blank';
      this._iframe = null;
    }
    if (this._container) {
      this._container.innerHTML = '';
    }
  }

  _destroyHls() {
    if (this._hls) {
      try {
        this._hls.destroy();
      } catch {
        // Ignore
      }
      this._hls = null;
    }
  }

  /**
   * @param {import('../models/Channel.js').Channel} channel
   * @param {import('../models/MediaSource.js').MediaSource} source
   */
  async play(channel, source) {
    this.stop();
    this.currentChannel = channel;
    this.currentSource = source;
    this._retryCount = 0;
    this._setState('loading');

    if (!this._container) {
      this._emitError('محل نمایش ویدیو آماده نیست.', 'NO_CONTAINER', true);
      return;
    }

    if (source.type === 'youtube' || source.type === 'iframe') {
      this._mountIframe(source.url, channel.name);
      return;
    }

    if (source.type === 'hls' || source.type === 'video') {
      await this._mountVideo(source);
      return;
    }

    this._emitError('نوع منبع ویدیویی پشتیبانی نمی‌شود.', 'UNSUPPORTED_SOURCE', true);
  }

  _mountIframe(url, title) {
    const iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.title = title;
    iframe.className = 'video-embed-frame';
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.addEventListener('load', () => {
      this._setState('playing');
    });
    this._iframe = iframe;
    this._container.appendChild(iframe);
  }

  async _mountVideo(source) {
    const video = document.createElement('video');
    video.className = 'video-native-player';
    video.playsInline = true;
    video.controls = true;
    video.autoplay = true;
    video.volume = this.volume;
    video.muted = this.muted;
    if (source.corsSupported !== false) {
      video.crossOrigin = 'anonymous';
    }

    video.addEventListener('waiting', () => {
      if (this.currentSource) this._setState('loading');
    });
    video.addEventListener('playing', () => {
      this._retryCount = 0;
      this._setState('playing');
    });
    video.addEventListener('pause', () => {
      if (this.state === 'playing' || this.state === 'loading') {
        this._setState('paused');
      }
    });
    video.addEventListener('error', () => {
      if (!this.currentSource || this._hls) return;
      this._emitError('خطا در پخش تصویری این شبکه.', 'VIDEO_ERROR', true);
    });

    this._video = video;
    this._container.appendChild(video);

    try {
      if (source.type === 'hls') {
        await this._playHlsOnVideo(video, source.url);
      } else {
        video.src = source.url;
        video.load();
        await video.play();
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      this._emitError(
        'امکان پخش مستقیم تصویر وجود ندارد.',
        err?.name || 'VIDEO_PLAY_FAILED',
        true
      );
    }
  }

  async _playHlsOnVideo(video, url) {
    const HlsLib = window.Hls;
    if (HlsLib && HlsLib.isSupported()) {
      this._hls = new HlsLib({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 30,
        startLevel: this.videoQuality === 'low' ? 0 : -1,
      });

      this._hls.on(HlsLib.Events.ERROR, (_event, data) => {
        if (!data.fatal) return;
        if (
          data.type === HlsLib.ErrorTypes.NETWORK_ERROR &&
          this._retryCount < this._maxRetries
        ) {
          this._retryCount += 1;
          this._hls.startLoad();
          return;
        }
        if (
          data.type === HlsLib.ErrorTypes.MEDIA_ERROR &&
          this._retryCount < this._maxRetries
        ) {
          this._retryCount += 1;
          this._hls.recoverMediaError();
          return;
        }
        this._destroyHls();
        this._emitError(
          'پخش زنده تصویری در دسترس نیست.',
          data.details || 'HLS_VIDEO_FATAL',
          true
        );
      });

      this._hls.loadSource(url);
      this._hls.attachMedia(video);
      await new Promise((resolve, reject) => {
        this._hls.once(HlsLib.Events.MANIFEST_PARSED, () => {
          this._applyHlsQuality();
          video.play().then(resolve).catch(reject);
        });
        this._hls.once(HlsLib.Events.ERROR, (_e, data) => {
          if (data.fatal) reject(new Error(data.details || 'HLS_VIDEO_ERROR'));
        });
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url;
      video.load();
      await video.play();
    } else {
      throw new Error('HLS_UNSUPPORTED');
    }
  }

  pause() {
    if (this._video) {
      this._video.pause();
      this._setState('paused');
    } else if (this._iframe) {
      // Iframes cannot be paused cross-origin reliably; stop instead
      this.stop();
    }
  }

  async resume() {
    if (this._video) {
      try {
        this._setState('loading');
        await this._video.play();
      } catch {
        this._emitError('خطا در ادامه پخش ویدیو.', 'VIDEO_RESUME_FAILED', true);
      }
    } else if (this.currentChannel && this.currentSource) {
      await this.play(this.currentChannel, this.currentSource);
    }
  }

  stop() {
    this._clearContainer();
    this.currentChannel = null;
    this.currentSource = null;
    this._setState('idle');
  }

  setVolume(volume) {
    super.setVolume(volume);
    if (this._video) {
      this._video.volume = this.volume;
    }
  }

  setMuted(muted) {
    super.setMuted(muted);
    if (this._video) {
      this._video.muted = this.muted;
    }
  }

  /** @returns {boolean} */
  isFullscreen() {
    return Boolean(document.fullscreenElement);
  }

  async toggleFullscreen() {
    const target = this._video || this._iframe || this._container;
    if (!target) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (target.requestFullscreen) {
        await target.requestFullscreen();
      } else if (this._video && this._video.webkitEnterFullscreen) {
        this._video.webkitEnterFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy
    }
  }
}
