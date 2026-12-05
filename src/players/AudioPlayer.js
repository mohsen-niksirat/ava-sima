import { BasePlayer } from './BasePlayer.js';

/**
 * AudioPlayer for live radio streams.
 * Supports direct HTML5 audio (MP3/AAC/OGG), HLS (.m3u8 via hls.js or native Safari HLS),
 * and Android/mobile Media Session API lock-screen controls.
 */
export class AudioPlayer extends BasePlayer {
  constructor() {
    super();
    this._audio = new Audio();
    this._audio.preload = 'none';
    this._audio.playsInline = true;
    this._audio.crossOrigin = 'anonymous';
    this._audio.volume = this.volume;
    this._hls = null;
    this._retryCount = 0;
    this._maxRetries = 2;
    this._bindAudioEvents();
  }

  _bindAudioEvents() {
    this._audio.addEventListener('waiting', () => {
      if (this.currentSource) this._setState('loading');
    });

    this._audio.addEventListener('playing', () => {
      this._retryCount = 0;
      this._setState('playing');
      this._updateMediaSessionPlaybackState('playing');
    });

    this._audio.addEventListener('pause', () => {
      if (this.state === 'playing' || this.state === 'loading') {
        this._setState('paused');
        this._updateMediaSessionPlaybackState('paused');
      }
    });

    this._audio.addEventListener('error', () => {
      if (!this.currentSource) return;
      // If hls.js is active, let hls.js handle recovery/errors
      if (this._hls) return;
      this._emitError('خطا در اتصال به پخش صوتی این شبکه.', 'AUDIO_ERROR', true);
    });
  }

  _destroyHls() {
    if (this._hls) {
      try {
        this._hls.destroy();
      } catch {
        // Ignore cleanup errors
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
    this._updateMediaSessionMetadata(channel);

    // Some streams do not send CORS headers; HTML5 audio still plays them if crossOrigin is omitted
    if (source.corsSupported === false) {
      this._audio.removeAttribute('crossorigin');
    } else {
      this._audio.crossOrigin = 'anonymous';
    }

    try {
      if (source.type === 'hls') {
        await this._playHls(source.url);
      } else {
        this._audio.src = source.url;
        this._audio.load();
        await this._audio.play();
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      this._emitError(
        'امکان پخش این منبع صوتی وجود ندارد.',
        err?.name || 'PLAY_FAILED',
        true
      );
    }
  }

  async _playHls(url) {
    const HlsLib = window.Hls;
    if (HlsLib && HlsLib.isSupported()) {
      this._hls = new HlsLib({
        enableWorker: true,
        lowLatencyMode: true,
        backBufferLength: 30,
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
          'اتصال به پخش زنده برقرار نشد.',
          data.details || 'HLS_FATAL',
          true
        );
      });

      this._hls.loadSource(url);
      this._hls.attachMedia(this._audio);
      await new Promise((resolve, reject) => {
        this._hls.once(HlsLib.Events.MANIFEST_PARSED, () => {
          this._audio.play().then(resolve).catch(reject);
        });
        this._hls.once(HlsLib.Events.ERROR, (_e, data) => {
          if (data.fatal) reject(new Error(data.details || 'HLS_ERROR'));
        });
      });
    } else if (this._audio.canPlayType('application/vnd.apple.mpegurl')) {
      this._audio.src = url;
      this._audio.load();
      await this._audio.play();
    } else {
      throw new Error('HLS_UNSUPPORTED');
    }
  }

  pause() {
    this._audio.pause();
    this._setState('paused');
    this._updateMediaSessionPlaybackState('paused');
  }

  async resume() {
    if (!this.currentSource) return;
    try {
      this._setState('loading');
      await this._audio.play();
    } catch {
      this._emitError('خطا در ادامه پخش.', 'RESUME_FAILED', true);
    }
  }

  stop() {
    this._destroyHls();
    this._audio.pause();
    this._audio.removeAttribute('src');
    this._audio.load();
    this.currentChannel = null;
    this.currentSource = null;
    this._setState('idle');
    this._updateMediaSessionPlaybackState('none');
  }

  setVolume(volume) {
    super.setVolume(volume);
    this._audio.volume = this.volume;
  }

  setMuted(muted) {
    super.setMuted(muted);
    this._audio.muted = this.muted;
  }

  /**
   * Wires Android/mobile lock-screen & notification media controls.
   * @param {import('../models/Channel.js').Channel} channel
   */
  _updateMediaSessionMetadata(channel) {
    if (!('mediaSession' in navigator) || !channel) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: channel.name,
        artist: 'پخش زنده رادیو خبری',
        album: 'آوا و سیما',
        artwork: [
          {
            src: channel.artwork || './assets/icons/icon-192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
          },
        ],
      });
      navigator.mediaSession.setActionHandler('play', () => this.resume());
      navigator.mediaSession.setActionHandler('pause', () => this.pause());
      navigator.mediaSession.setActionHandler('stop', () => this.stop());
    } catch {
      // Ignore on browsers with partial MediaSession support
    }
  }

  _updateMediaSessionPlaybackState(playbackState) {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.playbackState = playbackState;
    } catch {
      // Ignore
    }
  }
}
