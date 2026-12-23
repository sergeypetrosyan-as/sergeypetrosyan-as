import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/500.css';
import './styles/ui.css';
import { bindMeta, bindTitle } from '../../../i18n/src';
import { createAudio } from './audio/index.ts';
import { App } from './engine/app.ts';
import { initI18n, t } from './i18n.ts';
import { MISSIONS } from './missions/index.ts';
import { createFilm } from './scenes/film.ts';
import { createMenuScene } from './scenes/menu.ts';
import { Ui } from './ui/ui.ts';

async function boot(): Promise<void> {
  const loading = document.getElementById('loading')!;
  try {
    await initI18n();
    bindTitle('meta.title');
    bindMeta('description', 'meta.description');
    const app = new App(document.getElementById('scene') as HTMLCanvasElement, createAudio());
    app.factories = MISSIONS; app.makeMenu = createMenuScene; app.makeFilm = createFilm;
    const ui = new Ui(document.getElementById('ui')!, app);
    app.ui = ui;
    window.addEventListener('pointerdown', () => app.audio.unlock(), { once: true });
    // Two frames for first paint; the timer covers a tab that is not being painted.
    await new Promise<void>((r) => { requestAnimationFrame(() => requestAnimationFrame(() => r())); setTimeout(r, 400); });
    ui.title();
    app.boot();
    loading.remove();
    // A handle for debugging from the console; the game itself never reads it.
    (window as unknown as { cc3d: App }).cc3d = app;
  } catch (err) {
    console.error(err);
    loading.classList.add('failed');
    loading.textContent = t('app.failed');
  }
}

void boot();
