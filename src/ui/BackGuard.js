/**
 * BackGuard — Prevents accidental app exit on Android PWA/browser back button.
 * Priority:
 *  1. Exit fullscreen if active
 *  2. Stop/close active player if a channel is playing
 *  3. Double-back within 2.5s to exit from the main list
 */
export class BackGuard {
  /**
   * @param {Object} deps
   * @param {import('../players/PlayerController.js').PlayerController} deps.player
   * @param {import('./ToastView.js').ToastView} deps.toast
   * @param {() => boolean} [deps.isSettingsOpen]
   * @param {() => void} [deps.onCloseSettings]
   * @param {number} [deps.exitWindowMs=2500]
   */
  constructor({ player, toast, isSettingsOpen, onCloseSettings, isExploreOpen, onCloseExplore, exitWindowMs = 2500 }) {
    this.player = player;
    this.toast = toast;
    this.isSettingsOpen = isSettingsOpen;
    this.onCloseSettings = onCloseSettings;
    this.isExploreOpen = isExploreOpen;
    this.onCloseExplore = onCloseExplore;
    this.exitWindowMs = exitWindowMs;

    this._lastBackAt = 0;
    this._onPopState = this._handlePopState.bind(this);
  }

  init() {
    // Push an initial guard state so the first hardware/browser Back triggers popstate
    try {
      window.history.pushState({ avaSimaGuard: true }, '');
    } catch {
      // Ignore history errors in restricted environments
    }
    window.addEventListener('popstate', this._onPopState);
  }

  destroy() {
    window.removeEventListener('popstate', this._onPopState);
  }

  _pushGuard() {
    try {
      window.history.pushState({ avaSimaGuard: true }, '');
    } catch {
      // Ignore
    }
  }

  _handlePopState() {
    // 1. If in fullscreen, exit fullscreen and keep user in app
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
      this._pushGuard();
      return;
    }

    // 1.5. If Explore modal is open, close it first
    if (this.isExploreOpen?.()) {
      this.onCloseExplore?.();
      this._pushGuard();
      return;
    }

    // 1.6. If Settings modal is open, close it first
    if (this.isSettingsOpen?.()) {
      this.onCloseSettings?.();
      this._pushGuard();
      return;
    }

    // 2. If a channel is currently active, close/stop player instead of exiting app
    if (this.player?.currentChannel) {
      this.player.stop();
      this._lastBackAt = 0;
      this._pushGuard();
      return;
    }

    // 3. On main list: require double-back within exitWindowMs
    const now = Date.now();
    if (now - this._lastBackAt <= this.exitWindowMs) {
      // Allow normal exit
      window.removeEventListener('popstate', this._onPopState);
      window.history.back();
      return;
    }

    this._lastBackAt = now;
    this.toast?.show('برای خروج دوباره دکمه بازگشت را بزنید', 'info', this.exitWindowMs);
    this._pushGuard();
  }
}
