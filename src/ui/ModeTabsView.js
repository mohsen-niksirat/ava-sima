/**
 * ModeTabsView — Main mode tabs (رادیو / تلویزیون / همه / علاقه‌مندی‌ها)
 * plus extensible category filter chips auto-rendered from ChannelRegistry.
 */
export class ModeTabsView {
  /**
   * @param {HTMLElement} tabsMountEl
   * @param {HTMLElement} categoryMountEl
   * @param {Object} handlers
   * @param {(mode: string) => void} handlers.onSelectMode
   * @param {(categoryId: string) => void} handlers.onSelectCategory
   */
  constructor(tabsMountEl, categoryMountEl, { onSelectMode, onSelectCategory }) {
    this.tabsMountEl = tabsMountEl;
    this.categoryMountEl = categoryMountEl;
    this.onSelectMode = onSelectMode;
    this.onSelectCategory = onSelectCategory;

    this.modes = [
      { id: 'radio', label: '📻 رادیو (شنیداری)' },
      { id: 'tv', label: '📺 تلویزیون (تصویری)' },
      { id: 'all', label: '🌐 همه' },
      { id: 'favorites', label: '⭐ علاقه‌مندی‌ها' },
    ];
  }

  /**
   * @param {Object} params
   * @param {string} params.activeMode
   * @param {Array<{id: string, name: string, icon?: string}>} params.categories
   * @param {string} params.activeCategory
   */
  render({ activeMode, categories = [], activeCategory = 'all' }) {
    this.tabsMountEl.innerHTML = `
      <div class="mode-tabs-grid" role="group" aria-label="فیلتر اصلی">
        ${this.modes
          .map(
            (m) => `
          <button
            type="button"
            class="mode-tab"
            data-mode="${m.id}"
            aria-pressed="${activeMode === m.id ? 'true' : 'false'}"
          >
            ${m.label}
          </button>
        `
          )
          .join('')}
      </div>
    `;

    this.tabsMountEl.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.onSelectMode(btn.getAttribute('data-mode'));
      });
    });

    // Extensible category filter: show when more than 1 category exists
    if (categories.length > 1) {
      this.categoryMountEl.hidden = false;
      const allChip = { id: 'all', name: 'همه موضوعات', icon: '📂' };
      const list = [allChip, ...categories];

      this.categoryMountEl.innerHTML = `
        <div class="category-list" role="group" aria-label="فیلتر دسته‌بندی">
          ${list
            .map(
              (cat) => `
            <button
              type="button"
              class="category-chip"
              data-category="${cat.id}"
              aria-pressed="${activeCategory === cat.id ? 'true' : 'false'}"
            >
              ${cat.icon ? `${cat.icon} ` : ''}${cat.name}
            </button>
          `
            )
            .join('')}
        </div>
      `;

      this.categoryMountEl.querySelectorAll('[data-category]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.onSelectCategory(btn.getAttribute('data-category'));
        });
      });
    } else {
      this.categoryMountEl.hidden = true;
      this.categoryMountEl.innerHTML = '';
    }
  }
}
