import '@fontsource/rye/400.css';
import '@fontsource/zilla-slab/500.css';
import '@fontsource/zilla-slab/600.css';
import '@fontsource/zilla-slab/700.css';
import '@fontsource/public-sans/400.css';
import '@fontsource/public-sans/600.css';
import './styles.css';
import { Game } from './game/Game.ts';
import { bindMeta, bindText, bindTitle, setupI18n } from '../../../i18n/src';

function webgl2(): boolean {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
}

function fail(messageKey: string): void {
  document.getElementById('loading')?.classList.add('hidden');
  bindText(document.getElementById('fatalText')!, messageKey);
  document.getElementById('fatal')!.classList.remove('hidden');
}

async function boot(): Promise<void> {
  try {
    await setupI18n({
      ns: 'mystical-western-tanks',
      files: import.meta.glob('../../../i18n/locales/mystical-western-tanks/*.json'),
    });
  } catch (err) {
    console.error('[i18n] setup failed; continuing in English', err);
  }
  bindTitle('meta.title');
  bindMeta('description', 'meta.description');
  if (!webgl2()) {
    fail('mystical-western-tanks:fatal.noWebgl2');
    return;
  }
  const bar = document.getElementById('loadBar');
  if (bar) bar.style.width = '60%';
  let game: Game;
  try {
    game = new Game(document.getElementById('scene') as HTMLCanvasElement);
  } catch (err) {
    console.error(err);
    fail('mystical-western-tanks:fatal.startFailed');
    return;
  }
  game.start();
  if (bar) bar.style.width = '100%';
  // Let the first frames compile shaders before revealing the menu.
  window.setTimeout(() => document.getElementById('loading')?.classList.add('hidden'), 150);
  window.addEventListener('pagehide', () => game.dispose(), { once: true });
  if (import.meta.env.DEV || new URLSearchParams(location.search).has('debug')) {
    (window as unknown as { __nt: Game }).__nt = game;
  }
  if (import.meta.env.DEV) void import('./dev/capture.ts').then((m) => m.install(game));
}

/// Yield so the loading screen paints first; give the slab face a moment so baked sign textures use it.
window.setTimeout(() => {
  const faces = Promise.all([document.fonts.load('700 50px "Zilla Slab"'), document.fonts.load('400 40px Rye')]).catch(() => undefined);
  void Promise.race([faces, new Promise((r) => setTimeout(r, 1500))]).then(() => boot());
}, 30);
