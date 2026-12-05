/**
 * SettingsView — Senior-friendly, high-contrast Settings modal («⚙️ تنظیمات»).
 * Controls: Default Video Quality (low/auto/high), Keep Screen Awake (Wake Lock),
 * Font Size (large/xlarge), and Theme (light/dark).
 */
export class SettingsView {
  /**
   * @param {HTMLElement} mountEl
   * @param {Object} handlers
   * @param {(quality: 'low'|'auto'|'high') => void} handlers.onSelectVideoQuality
   * @param {() => void} handlers.onToggleWakeLock
   * @param {() => void} handlers.onToggleFontSize
   * @param {() => void} handlers.onToggleTheme
   * @param {() => void} handlers.onForceUpdate
   * @param {() => void} handlers.onClose
   */
  constructor(mountEl, { onSelectVideoQuality, onToggleWakeLock, onToggleFontSize, onToggleTheme, onForceUpdate, onClose }) {
    this.mountEl = mountEl;
    this.onSelectVideoQuality = onSelectVideoQuality;
    this.onToggleWakeLock = onToggleWakeLock;
    this.onToggleFontSize = onToggleFontSize;
    this.onToggleTheme = onToggleTheme;
    this.onForceUpdate = onForceUpdate;
    this.onClose = onClose;

    this._isOpen = false;
    this._state = {
      videoQuality: 'auto',
      wakeLockEnabled: true,
      wakeLockSupported: true,
      fontSize: 'large',
      theme: 'light',
    };
  }

  get isOpen() {
    return this._isOpen;
  }

  open(state = {}) {
    this._isOpen = true;
    this.render(state);
  }

  close() {
    this._isOpen = false;
    if (this.mountEl) {
      this.mountEl.hidden = true;
      this.mountEl.innerHTML = '';
    }
  }

  /**
   * @param {Partial<typeof this._state>} nextState
   */
  render(nextState = {}) {
    this._state = { ...this._state, ...nextState };
    if (!this._isOpen || !this.mountEl) return;

    const { videoQuality, wakeLockEnabled, fontSize, theme } = this._state;
    this.mountEl.hidden = false;

    const qualityOptions = [
      { id: 'low', label: '📶 کم‌مصرف (اینترنت موبایل)' },
      { id: 'auto', label: '✨ خودکار' },
      { id: 'high', label: '🎬 کیفیت بالا' },
    ];

    this.mountEl.innerHTML = `
      <div class="settings-backdrop" data-action="backdrop-close">
        <div class="settings-dialog" role="dialog" aria-modal="true" aria-labelledby="settings-title">
          <div class="settings-header">
            <h2 id="settings-title" class="settings-title">⚙️ تنظیمات برنامه</h2>
          </div>

          <div class="settings-body">
            <section class="settings-section">
              <h3 class="settings-label">کیفیت پیش‌فرض ویدیو (تلویزیون)</h3>
              <p class="settings-hint">برای صرفه‌جویی در اینترنت موبایل، گزینه «کم‌مصرف» را انتخاب کنید.</p>
              <div class="settings-options settings-options--col">
                ${qualityOptions
                  .map(
                    (opt) => `
                  <button
                    type="button"
                    class="settings-option-btn"
                    data-quality="${opt.id}"
                    aria-pressed="${videoQuality === opt.id ? 'true' : 'false'}"
                  >
                    ${opt.label}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </section>

            <section class="settings-section">
              <h3 class="settings-label">بیدار نگه داشتن صفحه</h3>
              <p class="settings-hint">هنگام پخش، صفحه گوشی خاموش نشود</p>
              <button
                type="button"
                class="settings-option-btn settings-toggle-btn"
                data-action="toggle-wakelock"
                aria-pressed="${wakeLockEnabled ? 'true' : 'false'}"
              >
                ${wakeLockEnabled ? '☀️ روشن (صفحه بیدار می‌ماند)' : '🌙 خاموش (حالت عادی گوشی)'}
              </button>
            </section>

            <section class="settings-section">
              <h3 class="settings-label">اندازه نوشته‌ها و ظاهر</h3>
              <div class="settings-options">
                <button
                  type="button"
                  class="settings-option-btn"
                  data-action="toggle-font"
                >
                  ${fontSize === 'xlarge' ? '🔤 متن: خیلی بزرگ' : '🔤 متن: بزرگ'}
                </button>
                <button
                  type="button"
                  class="settings-option-btn"
                  data-action="toggle-theme"
                >
                  ${theme === 'dark' ? '🌙 تم: شب' : '☀️ تم: روز'}
                </button>
              </div>
            </section>
            <section class="settings-section">
              <h3 class="settings-label">بروزرسانی برنامه</h3>
              <p class="settings-hint">اگر تغییرات جدید را نمی‌بینید، دکمه زیر را بزنید تا آخرین نسخه بارگذاری شود.</p>
              <button
                type="button"
                class="settings-option-btn"
                data-action="force-update"
              >
                🔄 بروزرسانی برنامه
              </button>
            </section>
          </div>

          <div class="settings-footer">
            <button type="button" class="settings-close-btn" data-action="close-settings">
              ✕ بستن تنظیمات
            </button>
          </div>
        </div>
      </div>
    `;

    this.mountEl.querySelector('[data-action="backdrop-close"]')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) this.onClose();
    });

    this.mountEl.querySelectorAll('[data-quality]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.onSelectVideoQuality(btn.getAttribute('data-quality'));
      });
    });

    this.mountEl
      .querySelector('[data-action="toggle-wakelock"]')
      ?.addEventListener('click', () => this.onToggleWakeLock());

    this.mountEl
      .querySelector('[data-action="toggle-font"]')
      ?.addEventListener('click', () => this.onToggleFontSize());

    this.mountEl
      .querySelector('[data-action="toggle-theme"]')
      ?.addEventListener('click', () => this.onToggleTheme());

    this.mountEl
      .querySelector('[data-action="force-update"]')
      ?.addEventListener('click', () => this.onForceUpdate?.());

    this.mountEl
      .querySelector('[data-action="close-settings"]')
      ?.addEventListener('click', () => this.onClose());
  }
}
