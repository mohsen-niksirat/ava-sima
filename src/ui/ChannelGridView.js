/**
 * ChannelGridView — Renders large, one-tap senior-friendly channel cards.
 */
export class ChannelGridView {
  /**
   * @param {HTMLElement} mountEl
   * @param {Object} handlers
   * @param {(channelId: string) => void} handlers.onSelectChannel
   * @param {(channelId: string) => void} handlers.onToggleFavorite
   * @param {(channelId: string) => void} [handlers.onRemoveExploreChannel]
   */
  constructor(mountEl, { onSelectChannel, onToggleFavorite, onRemoveExploreChannel }) {
    this.mountEl = mountEl;
    this.onSelectChannel = onSelectChannel;
    this.onToggleFavorite = onToggleFavorite;
    this.onRemoveExploreChannel = onRemoveExploreChannel;
  }

  /**
   * @param {Object} params
   * @param {Array<Object>} params.channels
   * @param {string|null} params.activeChannelId
   * @param {string} params.playbackState - 'idle'|'loading'|'playing'|'paused'|'error'
   * @param {Set<string>} params.favoriteIds
   * @param {Set<string>} [params.addedExploreIds]
   * @param {string} params.activeMode
   */
  render({ channels = [], activeChannelId = null, playbackState = 'idle', favoriteIds = new Set(), addedExploreIds = new Set(), activeMode = 'all' }) {
    if (!channels.length) {
      const emptyMsg =
        activeMode === 'favorites'
          ? 'هنوز شبکه‌ای به علاقه‌مندی‌ها اضافه نکرده‌اید. روی ستاره کنار هر شبکه بزنید.'
          : 'هیچ شبکه‌ای در این بخش پیدا نشد.';

      this.mountEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon" aria-hidden="true">${activeMode === 'favorites' ? '⭐' : '📻'}</div>
          <p class="empty-state-text">${emptyMsg}</p>
        </div>
      `;
      return;
    }

    this.mountEl.innerHTML = `
      <div class="channel-grid">
        ${channels
          .map((ch) => {
            const isActive = ch.id === activeChannelId;
            const isFav = favoriteIds.has(ch.id);
            const isTv = ch.mediaType === 'tv';
            const badgeColor = ch.accentColor || ch.color || (isTv ? '#0369a1' : '#047857');
            const iconVal = ch.icon || (isTv ? '📺' : '📻');
            const isImgIcon = typeof iconVal === 'string' && (iconVal.startsWith('./') || /\.(svg|png|webp|jpg)$/i.test(iconVal));
            const iconMarkup = isImgIcon
              ? `<img class="channel-logo" src="${iconVal}" alt="${ch.name}" loading="lazy">`
              : iconVal;
            const typeLabel = isTv ? '📺 تلویزیون' : '📻 رادیو';

            let statusBadge = '';
            if (isActive) {
              if (playbackState === 'loading') {
                statusBadge = `<span class="channel-live-indicator">⏳ در حال اتصال...</span>`;
              } else if (playbackState === 'playing') {
                statusBadge = `<span class="channel-live-indicator">🔊 در حال پخش</span>`;
              } else if (playbackState === 'paused') {
                statusBadge = `<span class="channel-live-indicator">⏸ متوقف شده</span>`;
              } else if (playbackState === 'error') {
                statusBadge = `<span class="channel-live-indicator" style="background:var(--danger)">⚠️ خطا در پخش</span>`;
              }
            }

            return `
              <article class="channel-card${isActive ? ' channel-card--active' : ''}" data-channel-id="${ch.id}">
                <button
                  type="button"
                  class="channel-play-area"
                  data-action="play"
                  data-id="${ch.id}"
                  aria-label="پخش ${ch.name}"
                >
                  <div class="channel-badge${isImgIcon ? ' channel-badge--logo' : ''}" style="background-color: ${badgeColor}" aria-hidden="true">
                    ${iconMarkup}
                  </div>
                  <div class="channel-info">
                    <h2 class="channel-name">${ch.name}</h2>
                    <div class="channel-meta">
                      <span class="channel-type-pill">${typeLabel}</span>
                      ${statusBadge}
                    </div>
                  </div>
                </button>
                <div class="channel-card-actions">
                  <button
                    type="button"
                    class="channel-fav-btn"
                    data-action="favorite"
                    data-id="${ch.id}"
                    aria-pressed="${isFav ? 'true' : 'false'}"
                    aria-label="${isFav ? `حذف ${ch.name} از علاقه‌مندی‌ها` : `افزودن ${ch.name} به علاقه‌مندی‌ها`}"
                    title="${isFav ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}"
                  >
                    ${isFav ? '★' : '☆'}
                  </button>
                  ${
                    addedExploreIds.has(ch.id)
                      ? `<button
                          type="button"
                          class="channel-remove-btn"
                          data-action="remove-explore"
                          data-id="${ch.id}"
                          aria-label="حذف ${ch.name} از صفحه اصلی"
                          title="حذف از صفحه اصلی"
                        >
                          ✕ حذف
                        </button>`
                      : ''
                  }
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;

    this.mountEl.querySelectorAll('[data-action="play"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.onSelectChannel(btn.getAttribute('data-id'));
      });
    });

    this.mountEl.querySelectorAll('[data-action="favorite"]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onToggleFavorite(btn.getAttribute('data-id'));
      });
    });

    this.mountEl.querySelectorAll('[data-action="remove-explore"]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onRemoveExploreChannel?.(btn.getAttribute('data-id'));
      });
    });
  }
}
