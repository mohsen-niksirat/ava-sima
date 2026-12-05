import { HeaderView } from './HeaderView.js';
import { ModeTabsView } from './ModeTabsView.js';
import { ChannelGridView } from './ChannelGridView.js';
import { PlayerBarView } from './PlayerBarView.js';
import { VideoStageView } from './VideoStageView.js';
import { ToastView } from './ToastView.js';
import { BackGuard } from './BackGuard.js';
import { SettingsView } from './SettingsView.js';
import { ExploreView } from './ExploreView.js';

/**
 * AppView — Top-level OOP UI coordinator that wires ChannelRegistry,
 * PlayerController, StorageService, and PwaManager to all sub-views.
 */
export class AppView {
  /**
   * @param {Object} deps
   * @param {import('../services/ChannelRegistry.js').ChannelRegistry} deps.registry
   * @param {import('../services/StorageService.js').StorageService} deps.storage
   * @param {import('../players/PlayerController.js').PlayerController} deps.player
   * @param {import('../services/PwaManager.js').PwaManager} deps.pwa
   */
  constructor({ registry, storage, player, pwa, explore }) {
    this.registry = registry;
    this.storage = storage;
    this.player = player;
    this.pwa = pwa;
    this.explore = explore;

    this.activeTab = this.storage.getActiveTab() || 'radio';
    this.activeCategory = this.storage.getActiveCategory() || 'all';
    this.lastError = null;

    this.toast = new ToastView(document.getElementById('toast-mount'));

    this.header = new HeaderView(document.getElementById('app-header'), {
      onToggleTheme: () => this._handleToggleTheme(),
      onOpenExplore: () => this.exploreView.open(),
      onOpenSettings: () => this._handleOpenSettings(),
      onInstallApp: () => this._handleInstallApp(),
    });

    this.modeTabs = new ModeTabsView(
      document.getElementById('mode-tabs-mount'),
      document.getElementById('category-filter-mount'),
      {
        onSelectMode: (mode) => this._handleSelectMode(mode),
        onSelectCategory: (catId) => this._handleSelectCategory(catId),
      }
    );

    this.channelGrid = new ChannelGridView(document.getElementById('channel-grid-mount'), {
      onSelectChannel: (channelId) => this._handleSelectChannel(channelId),
      onToggleFavorite: (channelId) => this._handleToggleFavorite(channelId),
      onRemoveExploreChannel: (channelId) => this._handleRemoveExploreFromHome(channelId),
    });

    this.videoStage = new VideoStageView(document.getElementById('video-stage-mount'), {
      onTogglePlay: () => this.player.togglePlayPause(),
      onSwitchSource: () => this._handleSwitchSource(),
      onClose: () => this.player.stop(),
    });

    this.playerBar = new PlayerBarView(document.getElementById('player-bar-mount'), {
      onTogglePlay: () => this.player.togglePlayPause(),
      onVolumeStep: (delta) => {
        if (delta > 0) this.player.volumeUp(delta);
        else this.player.volumeDown(Math.abs(delta));
      },
      onSwitchSource: () => this._handleSwitchSource(),
      onClose: () => this.player.stop(),
    });

    this.settings = new SettingsView(document.getElementById('settings-mount'), {
      onSelectVideoQuality: (q) => this._handleSelectVideoQuality(q),
      onToggleWakeLock: () => this._handleToggleWakeLock(),
      onToggleFontSize: () => this._handleToggleFontSize(),
      onToggleTheme: () => this._handleToggleTheme(),
      onForceUpdate: () => this._handleForceUpdate(),
      onClose: () => this.settings.close(),
    });

    this.exploreView = new ExploreView(document.getElementById('explore-mount'), {
      onQueryChannels: (filters) => (this.explore ? this.explore.filter(filters) : []),
      onGetCategories: () => (this.explore ? this.explore.getCatalogCategories() : []),
      onIsAdded: (id) => (this.explore ? this.explore.isAdded(id) : false),
      onToggleChannel: (id) => this._handleToggleExploreChannel(id),
      onPlayChannel: (channel) => this._handlePlayFromExplore(channel),
      onClose: () => this.exploreView.close(),
    });

    this.backGuard = new BackGuard({
      player: this.player,
      toast: this.toast,
      isExploreOpen: () => this.exploreView.isOpen,
      onCloseExplore: () => this.exploreView.close(),
      isSettingsOpen: () => this.settings.isOpen,
      onCloseSettings: () => this.settings.close(),
    });
  }

  /**
   * Initialize DOM, apply saved preferences, bind events, and render initial UI.
   */
  async init() {
    this._applyTheme(this.storage.getTheme() || 'light');
    this._applyFontScale(this.storage.getFontScale() || 'large');

    // Attach video container to PlayerController
    const videoContainer = this.videoStage.getVideoContainer();
    this.player.attachVideoContainer(videoContainer);

    this.backGuard.init();
    this._bindEvents();
    this.renderAll();

    // Initialize PWA service worker & install prompt listener
    await this.pwa.init();
    this._renderHeader();
  }

  _bindEvents() {
    this.registry.addEventListener('registry:updated', () => {
      this.renderAll();
    });

    this.player.addEventListener('channel:change', () => {
      this.lastError = null;
      this._renderPlaybackViews();
      this._renderChannelGrid();
    });

    this.player.addEventListener('state:change', (e) => {
      const { state } = e.detail || {};
      if (state === 'playing') {
        this.lastError = null;
      }
      this._renderPlaybackViews();
      this._renderChannelGrid();
    });

    this.player.addEventListener('source:change', (e) => {
      const { sourceIndex } = e.detail || {};
      this.lastError = null;
      this.toast.show(`در حال اتصال به منبع جایگزین شماره ${(sourceIndex ?? 0) + 1}...`);
      this._renderPlaybackViews();
    });

    this.player.addEventListener('volume:change', () => {
      this._renderPlayerBar();
    });

    this.player.addEventListener('settings:change', () => {
      this._renderSettingsIfOpen();
    });

    this.player.addEventListener('error', (e) => {
      const { message, hasNextSource } = e.detail || {};
      this.lastError = message || 'خطا در پخش شبکه';
      const hint = hasNextSource ? ' — دکمه «منبع جایگزین» را بزنید.' : '';
      this.toast.show(`${this.lastError}${hint}`, 'error', 5000);
      this._renderPlaybackViews();
      this._renderChannelGrid();
    });

    this.player.addEventListener('external:open', (e) => {
      const { url, channel } = e.detail || {};
      if (url) {
        this.toast.show(`باز کردن ${channel?.name || 'شبکه'} در صفحه رسمی...`);
      }
    });

    this.pwa.addEventListener('install:available', () => {
      this._renderHeader();
    });

    this.pwa.addEventListener('install:installed', () => {
      this._renderHeader();
      this.toast.show('برنامه با موفقیت روی گوشی نصب شد ✅');
    });

    this.pwa.addEventListener('network:change', (e) => {
      const { isOnline } = e.detail || {};
      if (!isOnline) {
        this.toast.show('اتصال اینترنت قطع شده است ⚠️', 'error', 5000);
      } else {
        this.toast.show('اتصال اینترنت برقرار شد ✅');
      }
    });
  }

  _applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#020617' : '#0f172a');
    }
  }

  _applyFontScale(scale) {
    document.documentElement.setAttribute('data-font-size', scale);
  }

  _handleToggleTheme() {
    const current = this.storage.getTheme() || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    this.storage.setTheme(next);
    this._applyTheme(next);
    this._renderHeader();
    this._renderSettingsIfOpen();
  }

  _handleToggleFontSize() {
    const current = this.storage.getFontScale() || 'large';
    const next = current === 'xlarge' ? 'large' : 'xlarge';
    this.storage.setFontScale(next);
    this._applyFontScale(next);
    this._renderHeader();
    this._renderSettingsIfOpen();
  }

  _getSettingsState() {
    return {
      videoQuality: this.player.getVideoQuality?.() ?? this.storage.getVideoQuality?.() ?? 'auto',
      wakeLockEnabled: this.storage.getWakeLockEnabled?.() ?? true,
      fontSize: this.storage.getFontScale() || 'large',
      theme: this.storage.getTheme() || 'light',
    };
  }

  _handleOpenSettings() {
    this.settings.open(this._getSettingsState());
  }

  _renderSettingsIfOpen() {
    if (this.settings.isOpen) {
      this.settings.render(this._getSettingsState());
    }
  }

  _handleSelectVideoQuality(quality) {
    if (this.player.setVideoQuality) {
      this.player.setVideoQuality(quality);
    } else if (this.storage.setVideoQuality) {
      this.storage.setVideoQuality(quality);
    }
    const labels = { low: 'کم‌مصرف', auto: 'خودکار', high: 'کیفیت بالا' };
    this.toast.show(`کیفیت ویدیو روی «${labels[quality] || quality}» تنظیم شد ✅`);
    this._renderSettingsIfOpen();
  }

  _handleToggleWakeLock() {
    const current = this.storage.getWakeLockEnabled?.() ?? true;
    const next = !current;
    if (this.player.setWakeLockEnabled) {
      this.player.setWakeLockEnabled(next);
    } else if (this.storage.setWakeLockEnabled) {
      this.storage.setWakeLockEnabled(next);
    }
    this.toast.show(next ? 'بیدار نگه داشتن صفحه روشن شد ☀️' : 'بیدار نگه داشتن صفحه خاموش شد 🌙');
    this._renderSettingsIfOpen();
  }

  async _handleForceUpdate() {
    this.toast.show('در حال دریافت آخرین نسخه برنامه... 🔄', 'info', 4000);
    if (this.pwa.forceUpdate) {
      await this.pwa.forceUpdate();
    } else {
      window.location.reload();
    }
  }

  async _handleInstallApp() {
    const outcome = await this.pwa.promptInstall();
    if (outcome === 'unavailable') {
      this.toast.show('برای نصب، از منوی مرورگر گزینه «Add to Home screen» را بزنید.');
    }
    this._renderHeader();
  }

  _handlePlayFromExplore(channel) {
    if (!channel) return;
    this.player.playChannel(channel, 0);
    if (channel.mediaType === 'tv') {
      this.exploreView.close();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      this.toast.show(`در حال پخش «${channel.name}»... 📻`);
    }
  }

  _handleRemoveExploreFromHome(channelId) {
    if (!this.explore || !this.explore.isAdded(channelId)) return;
    const ch = this.registry.getChannelById(channelId);
    this.explore.toggleChannel(channelId);
    this.toast.show(
      ch
        ? `«${ch.name}» از صفحه اصلی حذف شد (در کاوش شبکه‌ها موجود است)`
        : 'از صفحه اصلی حذف شد (در کاوش شبکه‌ها موجود است)'
    );
  }

  _handleToggleExploreChannel(channelId) {
    if (!this.explore) return false;
    const added = this.explore.toggleChannel(channelId);
    const ch = this.explore.getCatalogChannels?.().find((c) => c.id === channelId);
    if (ch) {
      this.toast.show(
        added
          ? `«${ch.name}» به صفحه اصلی اضافه شد ✅`
          : `«${ch.name}» از صفحه اصلی حذف شد`
      );
    }
    return added;
  }

  _handleSelectMode(mode) {
    this.activeTab = mode;
    this.storage.setActiveTab(mode);
    this._renderModeTabs();
    this._renderChannelGrid();
  }

  _handleSelectCategory(categoryId) {
    this.activeCategory = categoryId;
    this.storage.setActiveCategory(categoryId);
    this._renderModeTabs();
    this._renderChannelGrid();
  }

  _handleSelectChannel(channelId) {
    const channel = this.registry.getChannelById(channelId);
    if (!channel) return;

    // If tapping the currently playing channel, toggle play/pause
    if (this.player.currentChannel?.id === channel.id && this.player.state !== 'error') {
      this.player.togglePlayPause();
      return;
    }

    this.player.playChannel(channel, 0);

    // Scroll to top smoothly if TV channel so user immediately sees the video stage
    if (channel.mediaType === 'tv') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  _handleToggleFavorite(channelId) {
    const added = this.storage.toggleFavorite(channelId);
    const channel = this.registry.getChannelById(channelId);
    if (channel) {
      this.toast.show(
        added
          ? `«${channel.name}» به علاقه‌مندی‌ها اضافه شد ⭐`
          : `«${channel.name}» از علاقه‌مندی‌ها حذف شد`
      );
    }
    this._renderChannelGrid();
  }

  _handleSwitchSource() {
    const switched = this.player.switchSource();
    if (switched === false) {
      this.toast.show('منبع جایگزین دیگری برای این شبکه ثبت نشده است.', 'error');
    }
  }

  renderAll() {
    this._renderHeader();
    this._renderModeTabs();
    this._renderChannelGrid();
    this._renderPlaybackViews();
  }

  _renderHeader() {
    this.header.render({
      theme: this.storage.getTheme() || 'light',
      fontSize: this.storage.getFontScale() || 'large',
      canInstall: this.pwa.canInstall(),
    });
  }

  _renderModeTabs() {
    this.modeTabs.render({
      activeMode: this.activeTab,
      categories: this.registry.getCategories(),
      activeCategory: this.activeCategory,
    });
  }

  _renderChannelGrid() {
    const favoriteList = this.storage.getFavorites() || [];
    const favoriteIds = new Set(favoriteList);

    const mediaType =
      this.activeTab === 'radio' || this.activeTab === 'tv' ? this.activeTab : 'all';

    const channels = this.registry.filter({
      mediaType,
      categoryId: this.activeCategory,
      favoriteIds: this.activeTab === 'favorites' ? favoriteList : null,
      query: '',
    });

    const addedExploreIds = new Set(this.storage.getExploreChannelIds?.() || []);

    this.channelGrid.render({
      channels,
      activeChannelId: this.player.currentChannel?.id || null,
      playbackState: this.player.state,
      favoriteIds,
      addedExploreIds,
      activeMode: this.activeTab,
    });
  }

  _renderPlaybackViews() {
    const channel = this.player.currentChannel;
    const sourceCount = channel?.sources?.length || 1;
    const sourceIndex = this.player.currentSourceIndex || 0;

    this.videoStage.update({
      channel,
      status: this.player.state,
      sourceIndex,
      sourceCount,
      errorMessage: this.lastError,
    });

    this._renderPlayerBar();
  }

  _renderPlayerBar() {
    const channel = this.player.currentChannel;
    const sourceCount = channel?.sources?.length || 1;
    const sourceIndex = this.player.currentSourceIndex || 0;

    this.playerBar.render({
      channel,
      status: this.player.state,
      volume: this.player.volume,
      sourceIndex,
      sourceCount,
      errorMessage: this.lastError,
    });
  }
}
