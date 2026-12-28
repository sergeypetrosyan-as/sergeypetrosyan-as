import '@fontsource/sofia-sans-extra-condensed/700.css';
import '@fontsource/sofia-sans-extra-condensed/900.css';
import '@fontsource/sofia-sans/400.css';
import '@fontsource/sofia-sans/600.css';
import './styles/main.scss';
import { gsap } from 'gsap';
import { createRoot } from 'react-dom/client';
import { audio } from './audio/audio';
import { director } from './game/director';
import { initI18n } from './i18n';
import { game } from './state/store';
import { App } from './ui/App';

const canvas = document.getElementById('scene') as HTMLCanvasElement;

const hasWebGL2 = (): boolean => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } };

// Slow frames must not stretch interface animations.
gsap.ticker.lagSmoothing(0);

async function boot(): Promise<void> {
  await initI18n();
  createRoot(document.getElementById('root') as HTMLElement).render(<App />);
  for (const e of ['pointerdown', 'keydown'] as const) addEventListener(e, () => audio.unlock(), { capture: true });
  if (!hasWebGL2()) { game().set({ fatal: 'error.webgl' }); return; }
  try { await director.boot(canvas); } catch (e) { console.error(e); game().set({ fatal: 'error.boot' }); }
}

void boot();
if (import.meta.env.DEV) void import('./dev/bot').then(({ Bot }) => Object.assign(window, { game, director, newBot: () => new Bot(director) }));
