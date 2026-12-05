/**
 * OOP wrapper around the Screen Wake Lock API (navigator.wakeLock).
 * Keeps the phone screen awake during live TV/Radio playback and
 * automatically re-acquires the lock when returning to the tab.
 *
 * Events:
 * - 'wakelock:change' ({ active: boolean })
 */
export class WakeLockService extends EventTarget {
  constructor() {
    super();
    this._sentinel = null;
    this._shouldHold = false;
    this._boundVisibilityHandler = this._onVisibilityChange.bind(this);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._boundVisibilityHandler);
    }
  }

  /** @returns {boolean} */
  get isSupported() {
    return (
      typeof navigator !== 'undefined' &&
      'wakeLock' in navigator &&
      typeof navigator.wakeLock?.request === 'function'
    );
  }

  /** @returns {boolean} */
  get isActive() {
    return Boolean(this._sentinel && !this._sentinel.released);
  }

  async acquire() {
    this._shouldHold = true;
    if (!this.isSupported || this.isActive) return this.isActive;
    if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
      return false;
    }
    try {
      this._sentinel = await navigator.wakeLock.request('screen');
      this._sentinel.addEventListener('release', () => {
        this._sentinel = null;
        this._emitChange(false);
      });
      this._emitChange(true);
      return true;
    } catch {
      this._sentinel = null;
      this._emitChange(false);
      return false;
    }
  }

  async release() {
    this._shouldHold = false;
    if (!this._sentinel) return;
    try {
      await this._sentinel.release();
    } catch {
      // Ignore release errors
    } finally {
      this._sentinel = null;
      this._emitChange(false);
    }
  }

  async _onVisibilityChange() {
    if (document.visibilityState === 'visible' && this._shouldHold && !this.isActive) {
      await this.acquire();
    }
  }

  _emitChange(active) {
    this.dispatchEvent(
      new CustomEvent('wakelock:change', { detail: { active } })
    );
  }

  destroy() {
    this.release();
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._boundVisibilityHandler);
    }
  }
}
