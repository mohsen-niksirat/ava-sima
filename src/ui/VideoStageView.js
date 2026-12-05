/**
 * VideoStageView — Clean, large TV video stage with persistent <video>/<iframe> container
 * and big accessible controls (Play/Pause, Fullscreen, Switch Source, Close).
 */
export class VideoStageView {
  /**
   * @param {HTMLElement} mountEl
   * @param {Object} handlers
   * @param {() => void} handlers.onTogglePlay
   * @param {() => void} handlers.onSwitchSource
   * @param {() => void} handlers.onClose
   */
  constructor(mountEl, { onTogglePlay, onSwitchSource, onClose }) {
    this.mountEl = mountEl;
    this.onTogglePlay = onTogglePlay;
    this.onSwitchSource = onSwitchSource;
    this.onClose = onClose;

    this._initialized = false;
    this.videoContainerEl = null;
    this._titleEl = null;
    this._statusEl = null;
    this._playBtn = null;
    this._sourceBtn = null;
  }

  /**
   * Build the stage DOM once so the video/iframe element inside is not destroyed on state updates.
   */
  init() {
    if (this._initialized) return;
    this._initialized = true;

    this.mountEl.innerHTML = `
      <div class="video-stage-header">
        <div>
          <h2 class="video-stage-title" data-ref="title">تلویزیون زنده</h2>
          <p class="video-stage-status" data-ref="status">در حال آماده شدن...</p>
        </div>
      </div>

      <div class="video-frame-wrap" data-ref="video-container"></div>

      <div class="video-stage-controls">
        <button type="button" class="stage-btn stage-btn--primary" data-action="toggle-play">
          ⏸ توقف
        </button>
        <button type="button" class="stage-btn" data-action="fullscreen">
          ⛶ تمام‌صفحه
        </button>
        <button type="button" class="stage-btn stage-btn--warning" data-action="switch-source">
          🔄 منبع جایگزین
        </button>
        <button type="button" class="stage-btn stage-btn--danger" data-action="close">
          ✕ بستن تصویر
        </button>
      </div>
    `;

    this.videoContainerEl = this.mountEl.querySelector('[data-ref="video-container"]');
    this._titleEl = this.mountEl.querySelector('[data-ref="title"]');
    this._statusEl = this.mountEl.querySelector('[data-ref="status"]');
    this._playBtn = this.mountEl.querySelector('[data-action="toggle-play"]');
    this._sourceBtn = this.mountEl.querySelector('[data-action="switch-source"]');

    this._playBtn?.addEventListener('click', () => this.onTogglePlay());
    this._sourceBtn?.addEventListener('click', () => this.onSwitchSource());
    this.mountEl.querySelector('[data-action="close"]')?.addEventListener('click', () => this.onClose());
    this.mountEl.querySelector('[data-action="fullscreen"]')?.addEventListener('click', () => this.requestFullscreen());
  }

  /**
   * Returns the container element where VideoPlayer can mount its <video> or <iframe>.
   * @returns {HTMLElement}
   */
  getVideoContainer() {
    this.init();
    return this.videoContainerEl;
  }

  requestFullscreen() {
    if (!this.videoContainerEl) return;
    const videoEl = this.videoContainerEl.querySelector('video') || this.videoContainerEl;
    if (videoEl.requestFullscreen) {
      videoEl.requestFullscreen().catch(() => {});
    } else if (videoEl.webkitEnterFullscreen) {
      videoEl.webkitEnterFullscreen();
    } else if (videoEl.webkitRequestFullscreen) {
      videoEl.webkitRequestFullscreen();
    }
  }

  /**
   * Update stage visibility and labels without recreating the video/iframe container.
   */
  update({ channel, status = 'idle', sourceIndex = 0, sourceCount = 1, errorMessage = null }) {
    this.init();

    if (!channel || channel.mediaType !== 'tv') {
      this.mountEl.hidden = true;
      return;
    }

    this.mountEl.hidden = false;
    const iconVal = channel.icon || '📺';
    const isImgIcon = typeof iconVal === 'string' && (iconVal.startsWith('./') || /\.(svg|png|webp|jpg)$/i.test(iconVal));
    this._titleEl.innerHTML = isImgIcon
      ? `<img class="channel-logo channel-logo--sm" src="${iconVal}" alt="" aria-hidden="true"> <span>${channel.name}</span>`
      : `${iconVal} ${channel.name}`;

    let statusText = 'در حال پخش زنده';
    if (status === 'loading') statusText = '⏳ در حال اتصال به تصویر...';
    else if (status === 'paused') statusText = '⏸ متوقف شده';
    else if (status === 'error') statusText = errorMessage || '⚠️ خطا در پخش تصویر؛ منبع جایگزین را بزنید';

    this._statusEl.textContent =
      sourceCount > 1 ? `${statusText} (منبع ${sourceIndex + 1} از ${sourceCount})` : statusText;

    if (this._playBtn) {
      this._playBtn.textContent = status === 'playing' ? '⏸ توقف' : '▶️ پخش';
    }

    if (this._sourceBtn) {
      this._sourceBtn.hidden = sourceCount <= 1 && status !== 'error';
    }
  }
}
