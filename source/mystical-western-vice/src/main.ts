// 19_mystical-western type: Rye for short titles, Zilla Slab for labels and numbers,
// Public Sans for instructions. Self-hosted through @fontsource (no CDN).
import '@fontsource/rye/400.css';
import '@fontsource/zilla-slab/500.css';
import '@fontsource/zilla-slab/600.css';
import '@fontsource/zilla-slab/700.css';
import '@fontsource/public-sans/400.css';
import '@fontsource/public-sans/600.css';
import './styles/main.css';
import { Game } from './game/Game';
import { bindMeta, bindText, bindTitle } from '../../../i18n/src';
import { initI18n } from './i18n';

function webglAvailable(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!c.getContext('webgl2');
  } catch {
    return false;
  }
}

/** Shows the fatal screen with a translated (and live) message. */
function fail(key: string): void {
  document.getElementById('loading')?.classList.add('hidden');
  document.getElementById('title')?.classList.add('hidden');
  const fatal = document.getElementById('fatal')!;
  bindText(document.getElementById('fatalText')!, key);
  fatal.classList.remove('hidden');
}

async function boot(): Promise<void> {
  try {
    await initI18n();
  } catch (err) {
    // A failed language load must never block the game: English text stays in the page.
    console.error(err);
  }
  bindTitle('meta.title');
  bindMeta('description', 'meta.description');
  if (!webglAvailable()) {
    fail('fatal.noWebgl');
    return;
  }
  const canvas = document.getElementById('scene') as HTMLCanvasElement;
  let game: Game;
  try {
    game = await Game.create(canvas);
  } catch (err) {
    console.error(err);
    fail('fatal.startFailed');
    return;
  }
  game.start();
  // Let the first frames render (shader compile) before revealing the title.
  setTimeout(() => document.getElementById('loading')?.classList.add('hidden'), 250);
  window.addEventListener('pagehide', () => game.dispose(), { once: true });
  if (import.meta.env.DEV) (window as unknown as { __nv: unknown }).__nv = game;
}

// Street signs are painted into canvases at build time, so wait (briefly) for their slab face first.
const signFont = document.fonts?.load('700 32px "Zilla Slab"').catch(() => undefined) ?? Promise.resolve();
Promise.race([signFont, new Promise((r) => setTimeout(r, 1500))]).then(() => setTimeout(() => void boot(), 30));
