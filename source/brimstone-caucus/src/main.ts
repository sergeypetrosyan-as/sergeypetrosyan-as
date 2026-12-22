// Display type: Rye for the logo, Zilla Slab for headings, Public Sans for text. Self-hosted (no CDN).
import '@fontsource/rye/400.css';
import '@fontsource/zilla-slab/500.css';
import '@fontsource/zilla-slab/700.css';
import '@fontsource/public-sans/400.css';
import '@fontsource/public-sans/600.css';
import './styles/ui.css';
import { bindMeta, bindTitle } from '../../../i18n/src';
import { createAudio } from './audio/index.ts';
import { Game } from './game/game.ts';
import { initI18n, t } from './i18n.ts';
import { Ui } from './ui/screens.ts';

async function boot(): Promise<void> {
  const loading = document.getElementById('loading')!;
  try {
    // Languages first: every screen is built already translated.
    await initI18n();
    bindTitle('meta.title');
    bindMeta('description', 'meta.description');
    const game = new Game(document.getElementById('scene') as HTMLCanvasElement, createAudio());
    const ui = new Ui(document.getElementById('ui')!, game);
    // Give the loading line one painted frame before the synchronous scene build.
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    game.boot();
    ui.title();
    loading.remove();
    // A handle for debugging from the console; the game itself never reads it.
    (window as unknown as { brimstone: Game }).brimstone = game;
  } catch (err) {
    console.error(err);
    loading.classList.add('failed');
    // If the languages themselves failed to load, t() returns the key; fall back to nothing rather than show it.
    const msg = t('title.failed');
    loading.textContent = msg === 'title.failed' ? 'WebGL 2' : msg;
  }
}

void boot();
