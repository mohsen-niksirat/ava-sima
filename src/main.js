import { StorageService, ChannelRegistry, PwaManager } from './services/index.js';
import { PlayerController } from './players/index.js';
import { DEFAULT_CATEGORIES } from './data/categories.js';
import { DEFAULT_CHANNELS } from './data/channels.js';
import { AppView } from './ui/index.js';

/**
 * Application entry point — bootstraps OOP services, registry, player, and UI.
 */
async function bootstrap() {
  const storage = new StorageService();
  const registry = new ChannelRegistry();
  registry.registerCategories(DEFAULT_CATEGORIES);
  registry.registerChannels(DEFAULT_CHANNELS);

  const player = new PlayerController({ storage });
  const pwa = new PwaManager({ swPath: './sw.js' });

  const app = new AppView({ registry, storage, player, pwa });
  await app.init();

  // Expose for debugging / future extensibility
  window.__RADIO_APP__ = { app, registry, storage, player, pwa };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    bootstrap().catch((err) => console.error('[RadioApp] Bootstrap failed:', err));
  });
} else {
  bootstrap().catch((err) => console.error('[RadioApp] Bootstrap failed:', err));
}
