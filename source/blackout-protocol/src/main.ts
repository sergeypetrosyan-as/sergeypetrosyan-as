// Fonts are bundled (OFL-1.1, Latin subset) so the game never touches the network.
import '@fontsource/ibm-plex-sans-condensed/latin-500';
import '@fontsource/ibm-plex-sans-condensed/latin-600';
import '@fontsource/ibm-plex-mono/latin-500';
import '@fontsource/ibm-plex-serif/latin-400';
import '@fontsource/ibm-plex-serif/latin-400-italic';
import '@fontsource/rye/latin-400.css';
import '@fontsource/zilla-slab/latin-500.css';
import '@fontsource/zilla-slab/latin-600.css';
import '@fontsource/zilla-slab/latin-700.css';
import './styles.css';
import { Game } from './game/game.ts';
import { bindMeta, bindTitle, setupI18n } from '../../../i18n/src';

// Canvas-drawn labels (terminal plates, crate stencils) use Zilla Slab: warm the faces up front.
try { void document.fonts?.load('700 16px "Zilla Slab"'); void document.fonts?.load('600 16px "Zilla Slab"'); } catch { /* ignore */ }

async function boot(): Promise<void> {
  // The game's own top-right facility meter would sit under a floating switcher, so the switcher is
  // mounted by the game into the title menu, the pause menu and the settings panel instead.
  try {
    await setupI18n({ ns: 'blackout-protocol', files: import.meta.glob('../../../i18n/locales/blackout-protocol/*.json'), switcher: 'none' });
    bindTitle('meta.title');
    bindMeta('description', 'meta.description');
  } catch (err) {
    console.error('BLACKOUT PROTOCOL: translations failed to load, continuing in English', err);
  }
  const game = new Game();
  game.start();
}
void boot();
