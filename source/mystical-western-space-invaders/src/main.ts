import { bindMeta, bindTitle, mountLanguageSwitcher, setupI18n } from '../../../i18n/src';
import { initGame } from './game.js';

const NS = 'mystical-western-space-invaders';

async function boot(): Promise<void> {
  try {
    // The page has its own top bar, so the switcher sits there (next to the sound toggle)
    // instead of the floating corner pill, which would cover the bar's controls.
    await setupI18n({ ns: NS, files: import.meta.glob('../../../i18n/locales/mystical-western-space-invaders/*.json'), switcher: 'none' });
    bindTitle('meta.title');
    bindMeta('description', 'meta.description');
    const slot = document.getElementById('langSlot');
    if (slot) mountLanguageSwitcher(slot, { variant: 'compact' });
  } catch (err) {
    // The English text in index.html stays in place; the game still runs.
    console.error(err);
  }
  initGame();
}

void boot();
