/**
 * Manages PWA lifecycle: Service Worker registration with auto-update on open,
 * Android install prompt, standalone detection, online/offline status,
 * and manual forceUpdate().
 *
 * Events:
 * - 'install:available' ({ canInstall: true })
 * - 'install:installed' ({ installed: true })
 * - 'network:change' ({ isOnline: boolean })
 * - 'sw:updated' ({ registration })
 */
export class PwaManager extends EventTarget {
  /**
   * @param {Object} [options]
   * @param {string} [options.swPath='./sw.js']
   */
  constructor({ swPath = './sw.js' } = {}) {
    super();
    this.swPath = swPath;
    this._deferredPrompt = null;
    this._registration = null;
    this._reloading = false;
    this.isInstalled = this._detectStandalone();
    this.isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
    this._initialized = false;
  }

  _detectStandalone() {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }

  /**
   * Initializes listeners and registers the Service Worker.
   */
  async init() {
    if (this._initialized || typeof window === 'undefined') return;
    this._initialized = true;

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      this._deferredPrompt = event;
      this.dispatchEvent(
        new CustomEvent('install:available', { detail: { canInstall: true } })
      );
    });

    window.addEventListener('appinstalled', () => {
      this._deferredPrompt = null;
      this.isInstalled = true;
      this.dispatchEvent(
        new CustomEvent('install:installed', { detail: { installed: true } })
      );
    });

    window.addEventListener('online', () => {
      this.isOnline = true;
      this.dispatchEvent(
        new CustomEvent('network:change', { detail: { isOnline: true } })
      );
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
      this.dispatchEvent(
        new CustomEvent('network:change', { detail: { isOnline: false } })
      );
    });

    // Check for SW updates every time the user opens/returns to the PWA
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.checkForUpdates();
      }
    });

    await this.registerServiceWorker();
  }

  async registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return null;
    try {
      const hadController = Boolean(navigator.serviceWorker.controller);

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || this._reloading) return;
        this._reloading = true;
        window.location.reload();
      });

      const registration = await navigator.serviceWorker.register(this.swPath, {
        scope: './',
        updateViaCache: 'none',
      });
      this._registration = registration;

      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            newWorker.postMessage({ type: 'SKIP_WAITING' });
            this.dispatchEvent(
              new CustomEvent('sw:updated', { detail: { registration } })
            );
          }
        });
      });

      // Immediately check for updates on app open
      await this.checkForUpdates();
      return registration;
    } catch (err) {
      console.warn('[PwaManager] Service Worker registration skipped:', err);
      return null;
    }
  }

  async checkForUpdates() {
    if (!this._registration) return;
    try {
      await this._registration.update();
    } catch {
      // Offline or transient network error
    }
  }

  /**
   * Clears all PWA caches, updates/unregisters the Service Worker, and reloads.
   */
  async forceUpdate() {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((reg) => reg.unregister()));
      }
    } catch {
      // Ignore cleanup errors and reload anyway
    }
    window.location.reload();
  }

  /** @returns {boolean} */
  canInstall() {
    return Boolean(this._deferredPrompt) && !this.isInstalled;
  }

  /**
   * Triggers the native Android/Chrome PWA install prompt.
   * @returns {Promise<'accepted'|'dismissed'|'unavailable'>}
   */
  async promptInstall() {
    if (!this._deferredPrompt) return 'unavailable';
    try {
      this._deferredPrompt.prompt();
      const { outcome } = await this._deferredPrompt.userChoice;
      this._deferredPrompt = null;
      if (outcome === 'accepted') {
        this.isInstalled = true;
      }
      return outcome;
    } catch {
      return 'unavailable';
    }
  }
}
