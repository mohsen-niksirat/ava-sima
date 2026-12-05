/**
 * ToastView — High-contrast, large-text Persian toast notifications.
 */
export class ToastView {
  /**
   * @param {HTMLElement} mountEl
   */
  constructor(mountEl) {
    this.mountEl = mountEl;
    this._timer = null;
  }

  /**
   * Show a temporary toast message.
   * @param {string} message
   * @param {'info'|'error'} [type='info']
   * @param {number} [durationMs=4000]
   */
  show(message, type = 'info', durationMs = 4000) {
    if (!this.mountEl) return;
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }

    this.mountEl.innerHTML = '';
    const el = document.createElement('div');
    el.className = `toast-item${type === 'error' ? ' toast-item--error' : ''}`;
    el.textContent = message;
    this.mountEl.appendChild(el);

    this._timer = setTimeout(() => {
      this.clear();
    }, durationMs);
  }

  clear() {
    if (this.mountEl) {
      this.mountEl.innerHTML = '';
    }
    if (this._timer) {
      clearTimeout(this._timer);
      this._timer = null;
    }
  }
}
