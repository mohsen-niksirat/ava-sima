/**
 * Manages PWA lifecycle: Service Worker registration, Android install prompt,
 * standalone detection, and online/offline network status.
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

    await this.registerServiceWorker();
  }

  async registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return null;
    try {
      const registration = await navigator.serviceWorker.register(this.swPath, {
        scope: './',
      });
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (
            newWorker.state === 'installed' &&
            navigator.serviceWorker.controller
          ) {
            this.dispatchEvent(
              new CustomEvent('sw:updated', { detail: { registration } })
            );
          }
        });
      });
      return registration;
    } catch (err) {
      console.warn('[PwaManager] Service Worker registration skipped:', err);
      return null;
    }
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
