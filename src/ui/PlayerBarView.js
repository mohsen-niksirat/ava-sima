/**
 * PlayerBarView — Sticky bottom player bar with huge Play/Pause, Volume +/-,
 * and Switch Source («منبع جایگزین») buttons.
 */
export class PlayerBarView {
  /**
   * @param {HTMLElement} mountEl
   * @param {Object} handlers
   * @param {() => void} handlers.onTogglePlay
   * @param {(delta: number) => void} handlers.onVolumeStep
   * @param {() => void} handlers.onSwitchSource
   * @param {() => void} handlers.onClose
   */
  constructor(mountEl, { onTogglePlay, onVolumeStep, onSwitchSource, onClose }) {
    this.mountEl = mountEl;
    this.onTogglePlay = onTogglePlay;
    this.onVolumeStep = onVolumeStep;
    this.onSwitchSource = onSwitchSource;
    this.onClose = onClose;
  }

  /**
   * @param {Object} params
   * @param {Object|null} params.channel
   * @param {string} params.status - 'idle'|'loading'|'playing'|'paused'|'error'
   * @param {number} params.volume - 0..1
   * @param {number} params.sourceIndex
   * @param {number} params.sourceCount
   * @param {string|null} params.errorMessage
   */
  render({ channel, status = 'idle', volume = 1, sourceIndex = 0, sourceCount = 1, errorMessage = null }) {
    if (!channel) {
      this.mountEl.hidden = true;
      this.mountEl.innerHTML = '';
      return;
    }

    this.mountEl.hidden = false;

    const isPlaying = status === 'playing';
    const isLoading = status === 'loading';
    const isError = status === 'error';

    let statusText = 'آماده پخش';
    if (isLoading) statusText = '⏳ در حال اتصال به شبکه...';
    else if (isPlaying) statusText = '🔊 در حال پخش زنده';
    else if (status === 'paused') statusText = '⏸ متوقف شده';
    else if (isError) statusText = errorMessage || '⚠️ خطا در پخش؛ منبع جایگزین را امتحان کنید';

    const volPercent = Math.round(Math.max(0, Math.min(1, volume)) * 100);
    const showSwitchSource = sourceCount > 1 || isError;
    const iconVal = channel.icon || (channel.mediaType === 'tv' ? '📺' : '📻');
    const isImgIcon = typeof iconVal === 'string' && (iconVal.startsWith('./') || /\.(svg|png|webp|jpg)$/i.test(iconVal));
    const iconMarkup = isImgIcon
      ? `<img class="channel-logo channel-logo--sm" src="${iconVal}" alt="" aria-hidden="true">`
      : `<span aria-hidden="true">${iconVal}</span>`;

    this.mountEl.innerHTML = `
      <div class="player-bar-inner">
        <div class="player-bar-header">
          <div class="player-bar-brand">
            ${iconMarkup}
            <div>
              <h2 class="player-bar-title">${channel.name}</h2>
              <p class="player-bar-status${isError ? ' player-bar-status--error' : ''}">
                ${statusText}${sourceCount > 1 ? ` (منبع ${sourceIndex + 1} از ${sourceCount})` : ''}
              </p>
            </div>
          </div>
          <div style="font-size: var(--text-sm); font-weight: 800; color: #cbd5e1;" aria-label="میزان صدا">
            🔊 ${volPercent}٪
          </div>
        </div>

        <div class="player-bar-controls">
          <button
            type="button"
            class="player-btn player-btn--play"
            data-action="toggle-play"
            aria-label="${isPlaying ? 'توقف پخش' : 'شروع پخش'}"
          >
            ${isPlaying ? '⏸ توقف' : isLoading ? '⏳ صبر...' : '▶️ پخش'}
          </button>

          <button
            type="button"
            class="player-btn player-btn--close"
            data-action="close-player"
            aria-label="بستن پخش‌کننده"
          >
            ✕ بستن
          </button>

          <button
            type="button"
            class="player-btn player-btn--vol"
            data-action="vol-up"
            aria-label="زیاد کردن صدا"
          >
            <span class="vol-icon" aria-hidden="true">🔊</span>
            <span class="vol-sign" aria-hidden="true">+</span>
          </button>

          <button
            type="button"
            class="player-btn player-btn--vol"
            data-action="vol-down"
            aria-label="کم کردن صدا"
          >
            <span class="vol-icon" aria-hidden="true">🔉</span>
            <span class="vol-sign" aria-hidden="true">−</span>
          </button>

          ${
            showSwitchSource
              ? `<button
                  type="button"
                  class="player-btn player-btn--source"
                  data-action="switch-source"
                >
                  🔄 منبع جایگزین
                </button>`
              : ''
          }
        </div>
      </div>
    `;

    this.mountEl
      .querySelector('[data-action="toggle-play"]')
      ?.addEventListener('click', () => this.onTogglePlay());

    this.mountEl
      .querySelector('[data-action="vol-down"]')
      ?.addEventListener('click', () => this.onVolumeStep(-0.15));

    this.mountEl
      .querySelector('[data-action="vol-up"]')
      ?.addEventListener('click', () => this.onVolumeStep(0.15));

    this.mountEl
      .querySelector('[data-action="close-player"]')
      ?.addEventListener('click', () => this.onClose?.());

    this.mountEl
      .querySelector('[data-action="switch-source"]')
      ?.addEventListener('click', () => this.onSwitchSource());
  }
}
