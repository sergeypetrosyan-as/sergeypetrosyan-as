import '@fontsource/rye/latin-400.css';
import '@fontsource/zilla-slab/latin-700.css';
import '@fontsource/public-sans/latin-400.css';
import '@fontsource/public-sans/latin-600.css';
import './styles.css';
import { bindMeta, bindText, bindTitle, mountLanguageSwitcher, setupI18n } from '../../../i18n/src';
import { Game } from './game/Game';
import { NS } from './lang';

function fail(key: string): void {
  document.getElementById('title')?.classList.add('hidden');
  bindText(document.getElementById('fatalText')!, key);
  document.getElementById('fatal')!.classList.remove('hidden');
}

async function boot(): Promise<void> {
  try {
    await setupI18n({ ns: NS, files: import.meta.glob('../../../i18n/locales/mystical-western-jump/*.json'), switcher: 'none' });
  } catch (err) {
    console.error(err); // a missing language chunk must not stop the game: English stays in the page
  }
  bindTitle('meta.title');
  bindMeta('description', 'meta.description');
  // The HUD owns the top corners during play, so the switcher lives on the title screen, in Settings and in Pause.
  mountLanguageSwitcher(document.getElementById('langTitle')!, { variant: 'pill' });
  mountLanguageSwitcher(document.getElementById('langSettings')!, { variant: 'pill', align: 'start' });
  mountLanguageSwitcher(document.getElementById('langPause')!, { variant: 'compact' });
  const pix = document.getElementById('pix') as HTMLCanvasElement;
  const glow = document.getElementById('glow') as HTMLCanvasElement;
  if (!pix.getContext('2d')) {
    fail('fatal.noCanvas');
    return;
  }
  // The title uses Rye and the HUD Zilla Slab; wait briefly so the title doesn't reflow.
  try {
    await Promise.race([Promise.all([document.fonts.load('16px Rye'), document.fonts.load('700 16px "Zilla Slab"')]), new Promise((r) => setTimeout(r, 1500))]);
  } catch {
    /* fall back to system faces */
  }
  let game: Game;
  try {
    game = new Game(pix, glow);
  } catch (err) {
    console.error(err);
    fail('fatal.crashed');
    return;
  }
  game.start();
  window.addEventListener('pagehide', () => game.dispose(), { once: true });
  // Dev builds expose the game for scripted play-testing.
  if (import.meta.env.DEV) {
    const { playtest } = await import('./dev/playtest');
    Object.assign(window, { __nj: game, __pt: playtest });
  }
}

void boot();
