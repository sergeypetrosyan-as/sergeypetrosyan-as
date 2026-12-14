// 19_mystical-western type: Rye for short titles only, Zilla Slab for labels/HUD/numbers, Public Sans for reading.
import '@fontsource/rye/latin-400.css';
import '@fontsource/zilla-slab/latin-500.css';
import '@fontsource/zilla-slab/latin-600.css';
import '@fontsource/zilla-slab/latin-700.css';
import '@fontsource/public-sans/latin-400.css';
import '@fontsource/public-sans/latin-600.css';
import './styles.css';
import { bindMeta, bindText, bindTitle, setupI18n } from '../../../i18n/src';
import { Game } from './game/Game';

function fail(key: string): void {
  document.querySelectorAll<HTMLElement>('.screen').forEach((s) => (s.hidden = true));
  const el = document.getElementById('fatalText');
  if (el) bindText(el, `mystical-western-overdrive:${key}`);
  const f = document.getElementById('s-fatal');
  if (f) f.hidden = false;
}

function hasWebGL2(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

async function boot(): Promise<void> {
  try {
    // Languages first: every screen, HUD label and painted banner is built in the active language.
    // The switcher lives in the title, pause and settings screens (mounted by the Ui), not in a corner
    // where it would cover the race clock.
    await setupI18n({ ns: 'mystical-western-overdrive', files: import.meta.glob('../../../i18n/locales/mystical-western-overdrive/*.json'), switcher: 'none' });
    bindTitle('meta.title');
    bindMeta('description', 'meta.description');
  } catch (err) {
    console.error('i18n failed to load; continuing in English', err);
  }
  const canvas = document.getElementById('view') as HTMLCanvasElement | null;
  if (!canvas) {
    fail('fatal.noView');
    return;
  }
  const q = new URLSearchParams(location.search);
  const want3d = q.get('renderer') !== '2d' && hasWebGL2();
  if (!want3d && !document.createElement('canvas').getContext('2d')) {
    fail('fatal.noCanvas');
    return;
  }
  let game: Game;
  try {
    game = new Game(canvas, {
      want3d,
      demo: q.get('demo') === '1',
      demoTrack: Number(q.get('track') ?? 0) || 0,
      quality: (['low', 'medium', 'high'] as const).find((x) => x === q.get('quality')) ?? null,
      demoAt: Math.max(0, Math.min(600, Number(q.get('at') ?? 9) || 0)),
    });
  } catch (err) {
    console.error(err);
    fail('fatal.failed');
    return;
  }
  game.start();
  window.addEventListener('pagehide', () => game.dispose(), { once: true });
  if (import.meta.env.DEV) (window as unknown as { __overdrive: unknown }).__overdrive = game;
}

/** Signboards and banners are painted into canvases once, so wait (briefly) for their faces. */
function whenFonts(): Promise<unknown> {
  const f = document.fonts;
  if (!f?.load) return Promise.resolve();
  const want = Promise.all(['400 40px "Rye"', '600 40px "Zilla Slab"', '700 40px "Zilla Slab"'].map((d) => f.load(d).catch(() => [])));
  return Promise.race([want, new Promise((r) => setTimeout(r, 1500))]);
}

const run = (): void => void boot();
whenFonts().then(run, run);
