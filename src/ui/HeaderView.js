/**
 * HeaderView — App title, Dark/Light theme toggle, Font Size toggle, and PWA install button.
 */
export class HeaderView {
  /**
   * @param {HTMLElement} mountEl
   * @param {Object} handlers
   * @param {() => void} handlers.onToggleTheme
   * @param {() => void} handlers.onOpenExplore
   * @param {() => void} handlers.onOpenSettings
   * @param {() => void} handlers.onInstallApp
   */
  constructor(mountEl, { onToggleTheme, onOpenExplore, onOpenSettings, onInstallApp }) {
    this.mountEl = mountEl;
    this.onToggleTheme = onToggleTheme;
    this.onOpenExplore = onOpenExplore;
    this.onOpenSettings = onOpenSettings;
    this.onInstallApp = onInstallApp;

    this.state = {
      theme: 'light',
      fontSize: 'large',
      canInstall: false,
    };
  }

  /**
   * @param {Partial<{theme: string, fontSize: string, canInstall: boolean}>} nextState
   */
  render(nextState = {}) {
    this.state = { ...this.state, ...nextState };
    const { theme, fontSize, canInstall } = this.state;

    const themeLabel = theme === 'dark' ? '☀️ حالت روشن' : '🌙 حالت شب';

    this.mountEl.innerHTML = `
      <div class="header-top">
        <div class="app-brand">
          <img
            src="./assets/icons/icon-192.svg"
            alt=""
            width="52"
            height="52"
            class="app-brand-logo"
            aria-hidden="true"
          />
          <div class="app-brand-text">
            <h1 class="app-title">آوا و سیما</h1>
            <p class="app-subtitle">رادیو و تلویزیون زنده</p>
          </div>
        </div>
      </div>
      <div class="header-controls">
        <button type="button" class="header-btn header-btn--explore" data-action="open-explore" aria-label="کاوش و افزودن شبکه‌های جدید">
          🧭 کاوش شبکه‌ها
        </button>
        <button type="button" class="header-btn" data-action="open-settings" aria-label="باز کردن تنظیمات">
          ⚙️ تنظیمات
        </button>
        <button type="button" class="header-btn" data-action="toggle-theme" aria-label="تغییر حالت روشن یا شب">
          ${themeLabel}
        </button>
        ${
          canInstall
            ? `<button type="button" class="header-btn header-btn--install" data-action="install-pwa">
                📲 نصب برنامه روی گوشی
              </button>`
            : ''
        }
      </div>
    `;

    this.mountEl
      .querySelector('[data-action="open-explore"]')
      ?.addEventListener('click', () => this.onOpenExplore?.());

    this.mountEl
      .querySelector('[data-action="open-settings"]')
      ?.addEventListener('click', () => this.onOpenSettings?.());

    this.mountEl
      .querySelector('[data-action="toggle-theme"]')
      ?.addEventListener('click', () => this.onToggleTheme());

    this.mountEl
      .querySelector('[data-action="install-pwa"]')
      ?.addEventListener('click', () => this.onInstallApp());
  }
}
