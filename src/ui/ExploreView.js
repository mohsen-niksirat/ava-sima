/**
 * ExploreView — Senior-friendly Persian RTL modal for browsing & adding
 * domestic and international channels to the home screen.
 */
export class ExploreView {
  /**
   * @param {HTMLElement} mountEl
   * @param {Object} handlers
   * @param {(filters: {query: string, origin: string, mediaType: string, categoryId: string}) => Array<Object>} handlers.onQueryChannels
   * @param {() => Array<Object>} handlers.onGetCategories
   * @param {(channelId: string) => boolean} handlers.onIsAdded
   * @param {(channelId: string) => boolean} handlers.onToggleChannel
   * @param {(channel: Object) => void} handlers.onPlayChannel
   * @param {() => void} handlers.onClose
   */
  constructor(mountEl, { onQueryChannels, onGetCategories, onIsAdded, onToggleChannel, onPlayChannel, onClose }) {
    this.mountEl = mountEl;
    this.onQueryChannels = onQueryChannels;
    this.onGetCategories = onGetCategories;
    this.onIsAdded = onIsAdded;
    this.onToggleChannel = onToggleChannel;
    this.onPlayChannel = onPlayChannel;
    this.onClose = onClose;

    this._isOpen = false;
    this._filters = {
      query: '',
      origin: 'all',     // 'all' | 'domestic' | 'international'
      mediaType: 'all',  // 'all' | 'radio' | 'tv'
      categoryId: 'all',
    };
  }

  get isOpen() {
    return this._isOpen;
  }

  open() {
    this._isOpen = true;
    this._renderShell();
    this._renderResults();
  }

  close() {
    this._isOpen = false;
    if (this.mountEl) {
      this.mountEl.hidden = true;
      this.mountEl.innerHTML = '';
    }
  }

  _renderShell() {
    if (!this.mountEl) return;
    this.mountEl.hidden = false;

    const categories = this.onGetCategories ? this.onGetCategories() : [];

    this.mountEl.innerHTML = `
      <div class="settings-backdrop" data-action="backdrop-close">
        <div class="explore-dialog" role="dialog" aria-modal="true" aria-labelledby="explore-title">
          <div class="explore-header">
            <h2 id="explore-title" class="settings-title">🧭 کاوش و افزودن شبکه</h2>
            <button type="button" class="explore-header-close" data-action="close-explore" aria-label="بستن کاوش">
              ✕ بستن
            </button>
          </div>

          <div class="explore-controls">
            <input
              type="search"
              class="explore-search"
              data-ref="search-input"
              placeholder="🔍 جستجوی نام شبکه یا رادیو..."
              value="${this._filters.query}"
              aria-label="جستجوی نام شبکه یا رادیو"
            />

            <div class="explore-filter-row" role="group" aria-label="فیلتر مبدا و نوع">
              <button type="button" class="explore-pill" data-quick="all" aria-pressed="${this._isQuickActive('all')}">همه</button>
              <button type="button" class="explore-pill" data-quick="domestic" aria-pressed="${this._isQuickActive('domestic')}">🇮🇷 داخلی</button>
              <button type="button" class="explore-pill" data-quick="international" aria-pressed="${this._isQuickActive('international')}">🌍 خارجی</button>
              <button type="button" class="explore-pill" data-quick="radio" aria-pressed="${this._isQuickActive('radio')}">📻 رادیو</button>
              <button type="button" class="explore-pill" data-quick="tv" aria-pressed="${this._isQuickActive('tv')}">📺 تلویزیون</button>
            </div>

            ${
              categories.length > 0
                ? `<div class="explore-filter-row" role="group" aria-label="فیلتر موضوع">
                    <button type="button" class="explore-pill" data-cat="all" aria-pressed="${this._filters.categoryId === 'all' ? 'true' : 'false'}">همه موضوعات</button>
                    ${categories
                      .map(
                        (c) => `
                      <button type="button" class="explore-pill" data-cat="${c.id}" aria-pressed="${this._filters.categoryId === c.id ? 'true' : 'false'}">
                        ${c.icon ? `${c.icon} ` : ''}${c.name}
                      </button>
                    `
                      )
                      .join('')}
                  </div>`
                : ''
            }
          </div>

          <div class="explore-list" data-ref="results-list"></div>
        </div>
      </div>
    `;

    this.mountEl.querySelector('[data-action="backdrop-close"]')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) this.onClose();
    });

    this.mountEl
      .querySelector('[data-action="close-explore"]')
      ?.addEventListener('click', () => this.onClose());

    const searchInput = this.mountEl.querySelector('[data-ref="search-input"]');
    searchInput?.addEventListener('input', (e) => {
      this._filters.query = e.target.value || '';
      this._renderResults();
    });

    this.mountEl.querySelectorAll('[data-quick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-quick');
        if (val === 'all') {
          this._filters.origin = 'all';
          this._filters.mediaType = 'all';
        } else if (val === 'domestic' || val === 'international') {
          this._filters.origin = this._filters.origin === val ? 'all' : val;
        } else if (val === 'radio' || val === 'tv') {
          this._filters.mediaType = this._filters.mediaType === val ? 'all' : val;
        }
        this._syncFilterButtons();
        this._renderResults();
      });
    });

    this.mountEl.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._filters.categoryId = btn.getAttribute('data-cat');
        this._syncFilterButtons();
        this._renderResults();
      });
    });
  }

  _isQuickActive(val) {
    if (val === 'all') {
      return this._filters.origin === 'all' && this._filters.mediaType === 'all' ? 'true' : 'false';
    }
    if (val === 'domestic' || val === 'international') {
      return this._filters.origin === val ? 'true' : 'false';
    }
    if (val === 'radio' || val === 'tv') {
      return this._filters.mediaType === val ? 'true' : 'false';
    }
    return 'false';
  }

  _syncFilterButtons() {
    this.mountEl.querySelectorAll('[data-quick]').forEach((btn) => {
      btn.setAttribute('aria-pressed', this._isQuickActive(btn.getAttribute('data-quick')));
    });
    this.mountEl.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.setAttribute('aria-pressed', this._filters.categoryId === btn.getAttribute('data-cat') ? 'true' : 'false');
    });
  }

  _renderResults() {
    const listEl = this.mountEl?.querySelector('[data-ref="results-list"]');
    if (!listEl) return;

    const channels = this.onQueryChannels ? this.onQueryChannels({ ...this._filters }) : [];

    if (!channels.length) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon" aria-hidden="true">🧭</div>
          <p class="empty-state-text">هیچ شبکه‌ای با این فیلتر پیدا نشد.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = channels
      .map((ch) => {
        const isAdded = this.onIsAdded ? this.onIsAdded(ch.id) : false;
        const isTv = ch.mediaType === 'tv';
        const iconVal = ch.icon || ch.logo || (isTv ? '📺' : '📻');
        const isImgIcon = typeof iconVal === 'string' && (iconVal.startsWith('./') || /\.(svg|png|webp|jpg)$/i.test(iconVal));
        const iconMarkup = isImgIcon
          ? `<img class="channel-logo" src="${iconVal}" alt="${ch.name}" loading="lazy">`
          : iconVal;
        const originLabel = ch.origin === 'domestic' ? '🇮🇷 داخلی' : '🌍 خارجی';
        const typeLabel = isTv ? '📺 تلویزیون' : '📻 رادیو';

        return `
          <article class="explore-card">
            <div class="explore-card-top">
              <div class="channel-badge${isImgIcon ? ' channel-badge--logo' : ''}" style="background-color: ${ch.accentColor || '#0369a1'}" aria-hidden="true">
                ${iconMarkup}
              </div>
              <div class="explore-card-info">
                <h3 class="channel-name">${ch.name}</h3>
                ${ch.description ? `<p class="explore-card-desc">${ch.description}</p>` : ''}
                <div class="channel-meta">
                  <span class="channel-type-pill">${originLabel}</span>
                  <span class="channel-type-pill">${typeLabel}</span>
                </div>
              </div>
            </div>
            <div class="explore-card-actions">
              <button
                type="button"
                class="explore-play-btn"
                data-play-id="${ch.id}"
                aria-label="پخش ${ch.name}"
              >
                ▶️ پخش
              </button>
              <button
                type="button"
                class="explore-toggle-btn${isAdded ? ' explore-toggle-btn--added' : ''}"
                data-toggle-id="${ch.id}"
              >
                ${isAdded ? '✓ در صفحه اصلی (حذف)' : '+ افزودن به صفحه اصلی'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    const channelMap = new Map(channels.map((c) => [c.id, c]));

    listEl.querySelectorAll('[data-play-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ch = channelMap.get(btn.getAttribute('data-play-id'));
        if (ch) this.onPlayChannel?.(ch);
      });
    });

    listEl.querySelectorAll('[data-toggle-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-id');
        this.onToggleChannel?.(id);
        this._renderResults();
      });
    });
  }
}
