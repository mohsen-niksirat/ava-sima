import { AudioPlayer } from './AudioPlayer.js';
import { VideoPlayer } from './VideoPlayer.js';

/**
 * High-level OOP orchestrator coordinating AudioPlayer, VideoPlayer,
 * automatic source fallback, manual source switching («منبع جایگزین»),
 * and volume/last-channel persistence.
 *
 * Events (CustomEvent with detail):
 * - 'channel:change' ({ channel, source, sourceIndex })
 * - 'state:change'   ({ state, channel, source, sourceIndex })
 * - 'source:change'  ({ channel, source, sourceIndex, reason })
 * - 'volume:change'  ({ volume, muted })
 * - 'error'          ({ message, channel, source, hasNextSource })
 * - 'external:open'  ({ url, channel, source })
 */
export class PlayerController extends EventTarget {
  /**
   * @param {Object} [options]
   * @param {import('../services/StorageService.js').StorageService} [options.storage]
   */
  constructor({ storage = null } = {}) {
    super();
    this.storage = storage;
    this.audioPlayer = new AudioPlayer();
    this.videoPlayer = new VideoPlayer();

    this._activePlayer = null;
    this.currentChannel = null;
    this.currentSourceIndex = 0;
    this._triedSources = new Set();

    const initialVolume = storage ? storage.getVolume() : 0.85;
    this.volume = initialVolume;
    this.muted = false;
    this.audioPlayer.setVolume(initialVolume);
    this.videoPlayer.setVolume(initialVolume);

    this._bindPlayerEvents(this.audioPlayer);
    this._bindPlayerEvents(this.videoPlayer);
  }

  /** @param {HTMLElement} containerEl */
  attachVideoContainer(containerEl) {
    this.videoPlayer.attachContainer(containerEl);
  }

  get currentSource() {
    if (!this.currentChannel) return null;
    return this.currentChannel.getSource(this.currentSourceIndex);
  }

  get state() {
    return this._activePlayer ? this._activePlayer.state : 'idle';
  }

  get isPlaying() {
    return this.state === 'playing';
  }

  get isLoading() {
    return this.state === 'loading';
  }

  get activeMediaType() {
    return this.currentChannel ? this.currentChannel.mediaType : null;
  }

  _bindPlayerEvents(player) {
    player.addEventListener('statechange', (event) => {
      if (player !== this._activePlayer) return;
      this.dispatchEvent(
        new CustomEvent('state:change', {
          detail: {
            state: event.detail.state,
            channel: this.currentChannel,
            source: this.currentSource,
            sourceIndex: this.currentSourceIndex,
          },
        })
      );
    });

    player.addEventListener('error', (event) => {
      if (player !== this._activePlayer || !this.currentChannel) return;
      const nextIndex = this._findNextUntriedSourceIndex();
      if (nextIndex !== -1) {
        this._playSourceAtIndex(nextIndex, 'auto-fallback');
        return;
      }
      this.dispatchEvent(
        new CustomEvent('error', {
          detail: {
            message: event.detail.message,
            channel: this.currentChannel,
            source: this.currentSource,
            hasNextSource: this.currentChannel.hasMultipleSources(),
          },
        })
      );
    });
  }

  _findNextUntriedSourceIndex() {
    if (!this.currentChannel) return -1;
    const total = this.currentChannel.getSourceCount();
    for (let i = 0; i < total; i += 1) {
      if (!this._triedSources.has(i)) return i;
    }
    return -1;
  }

  /**
   * Plays a channel starting at sourceIndex (default 0).
   * @param {import('../models/Channel.js').Channel} channel
   * @param {number} [sourceIndex=0]
   */
  async playChannel(channel, sourceIndex = 0) {
    if (!channel) return;
    this.stop();

    this.currentChannel = channel;
    this._triedSources.clear();
    if (this.storage) {
      this.storage.setLastChannelId(channel.id);
    }

    await this._playSourceAtIndex(sourceIndex, 'user');
  }

  async _playSourceAtIndex(index, reason) {
    if (!this.currentChannel) return;
    const source = this.currentChannel.getSource(index);
    if (!source) return;

    this.currentSourceIndex = index;
    this._triedSources.add(index);

    // Stop both players before starting the target one
    this.audioPlayer.stop();
    this.videoPlayer.stop();

    if (source.isExternal()) {
      this._activePlayer = null;
      this.dispatchEvent(
        new CustomEvent('external:open', {
          detail: {
            url: source.url,
            channel: this.currentChannel,
            source,
          },
        })
      );
      this.dispatchEvent(
        new CustomEvent('channel:change', {
          detail: {
            channel: this.currentChannel,
            source,
            sourceIndex: index,
          },
        })
      );
      return;
    }

    // Choose AudioPlayer for radio direct streams, VideoPlayer for TV or embeds
    const useVideo =
      this.currentChannel.mediaType === 'tv' || source.isEmbed();
    this._activePlayer = useVideo ? this.videoPlayer : this.audioPlayer;

    this.dispatchEvent(
      new CustomEvent('channel:change', {
        detail: {
          channel: this.currentChannel,
          source,
          sourceIndex: index,
        },
      })
    );

    if (reason !== 'user') {
      this.dispatchEvent(
        new CustomEvent('source:change', {
          detail: {
            channel: this.currentChannel,
            source,
            sourceIndex: index,
            reason,
          },
        })
      );
    }

    await this._activePlayer.play(this.currentChannel, source);
  }

  /**
   * Manually cycles to the next source («منبع جایگزین»).
   */
  async switchSource() {
    if (!this.currentChannel || !this.currentChannel.hasMultipleSources()) {
      return;
    }
    const nextIndex =
      (this.currentSourceIndex + 1) % this.currentChannel.getSourceCount();
    this._triedSources.clear();
    await this._playSourceAtIndex(nextIndex, 'manual');
  }

  async togglePlayPause() {
    if (!this.currentChannel) return;
    if (this.state === 'playing' || this.state === 'loading') {
      this.pause();
    } else if (this.state === 'paused') {
      await this.resume();
    } else {
      await this._playSourceAtIndex(this.currentSourceIndex, 'user');
    }
  }

  pause() {
    if (this._activePlayer) {
      this._activePlayer.pause();
    }
  }

  async resume() {
    if (this._activePlayer) {
      await this._activePlayer.resume();
    }
  }

  stop() {
    this.audioPlayer.stop();
    this.videoPlayer.stop();
    this._activePlayer = null;
    this.currentChannel = null;
    this.currentSourceIndex = 0;
    this._triedSources.clear();
    this.dispatchEvent(
      new CustomEvent('state:change', {
        detail: { state: 'idle', channel: null, source: null, sourceIndex: 0 },
      })
    );
  }

  /** @param {number} volume 0..1 */
  setVolume(volume) {
    const clamped = Math.min(1, Math.max(0, Number(volume)));
    this.volume = clamped;
    this.muted = clamped === 0;
    this.audioPlayer.setVolume(clamped);
    this.videoPlayer.setVolume(clamped);
    this.audioPlayer.setMuted(this.muted);
    this.videoPlayer.setMuted(this.muted);
    if (this.storage) {
      this.storage.setVolume(clamped);
    }
    this.dispatchEvent(
      new CustomEvent('volume:change', {
        detail: { volume: this.volume, muted: this.muted },
      })
    );
  }

  volumeUp(step = 0.1) {
    this.setVolume(Math.min(1, Math.round((this.volume + step) * 100) / 100));
  }

  volumeDown(step = 0.1) {
    this.setVolume(Math.max(0, Math.round((this.volume - step) * 100) / 100));
  }

  toggleMute() {
    this.muted = !this.muted;
    this.audioPlayer.setMuted(this.muted);
    this.videoPlayer.setMuted(this.muted);
    this.dispatchEvent(
      new CustomEvent('volume:change', {
        detail: { volume: this.volume, muted: this.muted },
      })
    );
  }

  async toggleFullscreen() {
    await this.videoPlayer.toggleFullscreen();
  }
}
