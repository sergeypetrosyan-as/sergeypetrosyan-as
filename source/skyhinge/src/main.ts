import '@fontsource-variable/bodoni-moda';
import '@fontsource-variable/instrument-sans';
import './styles/main.css';
import { bindMeta, bindTitle } from '../../../i18n/src';
import { initI18n } from './i18n.ts';
import { App } from './ui/screens.ts';
import { Sky } from './ui/sky.ts';

async function boot(): Promise<void> {
  // Languages first: every screen is built already translated. The switcher lives in the main
  // menu, the settings page and the pause dialog (see ui/screens.ts and ui/match.ts).
  await initI18n();
  bindTitle('meta.title');
  bindMeta('description', 'meta.description');
  const sky = new Sky(document.getElementById('sky') as HTMLCanvasElement);
  const app = new App(document.getElementById('app')!, sky);
  app.menu();
}

void boot();
