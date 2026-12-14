import '@fontsource/public-sans/latin-400';
import '@fontsource/public-sans/latin-600';
import '@fontsource/ibm-plex-mono/latin-400';
import '@fontsource/ibm-plex-mono/latin-500';
import '@fontsource/rye/latin-400.css';
import '@fontsource/zilla-slab/latin-500.css';
import '@fontsource/zilla-slab/latin-600.css';
import '@fontsource/zilla-slab/latin-700.css';
import './styles.css';
import { start } from './ui/app.ts';
import { posterKey, startPoster } from './ui/poster.ts';
import { bindMeta, bindTitle, has, setupI18n } from '../../../i18n/src';
import { t } from './i18n.ts';

// Falls back to English if the runtime itself failed to load.
const tr = (key: string, en: string): string => (has(`ghost-signal:${key}`) ? t(key) : en);

function fatal(err: unknown): void {
  // Last-resort error boundary: readable panel with a reset.
  const el = document.getElementById('app');
  if (el) {
    el.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'fatal';
    const h1 = document.createElement('h1'); h1.textContent = tr('ui.fatal.title', 'Signal lost');
    const p = document.createElement('p'); p.textContent = tr('ui.fatal.text', 'The case file could not be opened. Resetting the saved data usually clears it.');
    const b = document.createElement('button'); b.className = 'btn primary'; b.textContent = tr('ui.fatal.reset', 'Reset saved data');
    b.onclick = () => { try { localStorage.removeItem('ghost-signal:v1'); } catch { /* ignore */ } location.reload(); };
    box.append(h1, p, b); el.append(box);
  }
  console.error(err);
}

async function boot(): Promise<void> {
  try {
    // The game places the language switcher itself (header, title screen, settings).
    await setupI18n({ ns: 'ghost-signal', files: import.meta.glob('../../../i18n/locales/ghost-signal/*.json'), switcher: 'none' });
    bindTitle('ghost-signal:meta.title');
    bindMeta('description', 'ghost-signal:meta.description');
  } catch (err) {
    console.error('[i18n] setup failed, continuing in English', err);
  }
  try {
    const key = posterKey();
    if (key) startPoster(key); else start();
  } catch (err) {
    fatal(err);
  }
}
void boot();
