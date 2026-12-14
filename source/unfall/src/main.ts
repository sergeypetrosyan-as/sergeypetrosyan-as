import '@fontsource/rye/400.css';
import '@fontsource/zilla-slab/500.css';
import '@fontsource/zilla-slab/600.css';
import '@fontsource/zilla-slab/700.css';
import '@fontsource/public-sans/400.css';
import '@fontsource/public-sans/600.css';
import './styles.css';
import { bindMeta, bindTitle, bindText, setupI18n } from '../../../i18n/src';
import { Game } from './game/Game';

/** `key` is an i18n key; the message stays translated if the language changes. */
function fail(key: string): void {
  document.getElementById('title')?.classList.add('hidden');
  bindText(document.getElementById('fatalText')!, key);
  document.getElementById('fatal')!.classList.remove('hidden');
}

async function boot(): Promise<void> {
  // Language first: every screen below is built from translated text. The switcher is mounted by
  // the UI into the title, pause and settings screens so it never sits on top of the play HUD.
  await setupI18n({ ns: 'unfall', files: import.meta.glob('../../../i18n/locales/unfall/*.json'), switcher: 'none' });
  bindTitle('meta.title');
  bindMeta('description', 'meta.description');
  const canvas = document.getElementById('view') as HTMLCanvasElement;
  if (!canvas.getContext('2d')) {
    fail('fatal.noCanvas');
    return;
  }
  // Signs and billboards bake their painted lettering per district (and again on a language
  // change), so wait briefly for the faces before the first bake.
  try {
    await Promise.race([
      Promise.all([document.fonts.load('700 40px "Zilla Slab"'), document.fonts.load('400 40px Rye')]),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
  } catch {
    /* fall back to system faces */
  }
  let game: Game;
  try {
    game = new Game(canvas);
  } catch (err) {
    console.error(err);
    fail('fatal.startFailed');
    return;
  }
  game.start();
  window.addEventListener('pagehide', () => game.dispose(), { once: true });
  if (import.meta.env.DEV) (window as unknown as { __unfall: unknown }).__unfall = game;
}

void boot();
