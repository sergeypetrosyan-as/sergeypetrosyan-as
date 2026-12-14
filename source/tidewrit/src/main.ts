import { bindMeta, bindTitle, setupI18n } from '../../../i18n/src';
import { createAudio } from './audio/index.ts';
import { Game } from './game/game.ts';
import { createUi } from './ui/index.ts';

async function boot(): Promise<void> {
  // Languages first: every screen below is built already translated. The switcher lives in the
  // main menu and the pause sheet (see ui/menus.ts), so it never covers the HUD.
  await setupI18n({ ns: 'tidewrit', files: import.meta.glob('../../../i18n/locales/tidewrit/*.json'), switcher: 'none' });
  bindTitle('meta.title');
  bindMeta('description', 'meta.description');
  const canvas = document.getElementById('scene') as HTMLCanvasElement;
  const game = new Game(canvas, createAudio());
  createUi(game);
  // A handle for debugging from the console; not used by the game itself.
  (window as unknown as { tidewrit: Game }).tidewrit = game;
  await game.boot();
}

void boot();
