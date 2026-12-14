import '@fontsource/spectral/latin-400.css';
import '@fontsource/spectral/latin-400-italic.css';
// 19_mystical-western type: Rye for short titles, Zilla Slab for labels and numbers, Public Sans for reading.
// Spectral (italic margin prose) and Caveat (Ilse's hand) stay for the notes.
import '@fontsource/rye/latin-400.css';
import '@fontsource/zilla-slab/latin-500.css';
import '@fontsource/zilla-slab/latin-600.css';
import '@fontsource/zilla-slab/latin-700.css';
import '@fontsource/public-sans/latin-400.css';
import '@fontsource/public-sans/latin-600.css';
import '@fontsource/caveat/latin-500.css';
import './ui/styles.css';
import { Game } from './state/game.ts';
import { bindMeta, bindText, bindTitle, setupI18n } from '../../../i18n/src';
import { t } from './i18n.ts';

function boot(): void {
  const canvas = document.getElementById('view') as HTMLCanvasElement | null;
  const status = document.getElementById('hudMsg');
  window.addEventListener('error', () => {
    if (status) {
      status.textContent = t('errors.generic');
      status.classList.add('show');
    }
  });
  if (!canvas) return;
  try {
    new Game(canvas);
  } catch (err) {
    const p = document.createElement('p');
    p.className = 'fatal';
    bindText(p, 'errors.fatal');
    document.body.appendChild(p);
    void err;
  }
}

/** The lever letters are painted into canvases once, so wait (briefly) for the slab face. */
function whenFonts(): Promise<unknown> {
  const f = document.fonts;
  if (!f?.load) return Promise.resolve();
  const want = Promise.all(['700 40px "Zilla Slab"', '400 40px "Rye"'].map((d) => f.load(d).catch(() => [])));
  return Promise.race([want, new Promise((r) => setTimeout(r, 1500))]);
}

/** Languages first (English + the visitor's), then the fonts, then the House. */
async function start(): Promise<void> {
  try {
    // The switcher lives on the title sheet, the plans, the pause menu and Settings (see ui.ts),
    // so the floating corner one would only cover the HUD's title block.
    await setupI18n({ ns: 'paradox-room', files: import.meta.glob('../../../i18n/locales/paradox-room/*.json'), switcher: 'none' });
    bindTitle('meta.title');
    bindMeta('description', 'meta.description');
  } catch (err) {
    console.error(err);
  }
  await whenFonts().catch(() => undefined);
  boot();
}

void start();
