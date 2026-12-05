/**
 * Abstract base class for media players (AudioPlayer, VideoPlayer).
 *
 * States: 'idle' | 'loading' | 'playing' | 'paused' | 'error'
 *
 * Events:
 * - 'statechange' ({ state, previousState })
 * - 'error' ({ message, code, fatal })
 * - 'volumechange' ({ volume, muted })
 */
export class BasePlayer extends EventTarget {
  constructor() {
    super();
    this.state = 'idle';
    this.volume = 0.85;
    this.muted = false;
    this.currentChannel = null;
    this.currentSource = null;
  }

  /**
   * @param {'idle'|'loading'|'playing'|'paused'|'error'} nextState
   */
  _setState(nextState) {
    if (this.state === nextState) return;
    const previousState = this.state;
    this.state = nextState;
    this.dispatchEvent(
      new CustomEvent('statechange', {
        detail: { state: nextState, previousState },
      })
    );
  }

  /**
   * @param {string} message
   * @param {string} [code='PLAYBACK_ERROR']
   * @param {boolean} [fatal=true]
   */
  _emitError(message, code = 'PLAYBACK_ERROR', fatal = true) {
    this._setState('error');
    this.dispatchEvent(
      new CustomEvent('error', {
        detail: { message, code, fatal },
      })
    );
  }

  /**
   * @param {import('../models/Channel.js').Channel} _channel
   * @param {import('../models/MediaSource.js').MediaSource} _source
   */
  async play(_channel, _source) {
    throw new Error('BasePlayer.play() must be implemented by subclass.');
  }

  pause() {
    throw new Error('BasePlayer.pause() must be implemented by subclass.');
  }

  async resume() {
    throw new Error('BasePlayer.resume() must be implemented by subclass.');
  }

  stop() {
    throw new Error('BasePlayer.stop() must be implemented by subclass.');
  }

  /** @param {number} volume 0..1 */
  setVolume(volume) {
    const clamped = Math.min(1, Math.max(0, Number(volume)));
    this.volume = clamped;
    this.dispatchEvent(
      new CustomEvent('volumechange', {
        detail: { volume: this.volume, muted: this.muted },
      })
    );
  }

  /** @param {boolean} muted */
  setMuted(muted) {
    this.muted = Boolean(muted);
    this.dispatchEvent(
      new CustomEvent('volumechange', {
        detail: { volume: this.volume, muted: this.muted },
      })
    );
  }

  destroy() {
    this.stop();
  }
}
