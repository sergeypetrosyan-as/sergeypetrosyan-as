import { createAudio } from './audio/index.ts';
import { Game } from './game/game.ts';
import { createUi } from './ui/index.ts';

const canvas = document.getElementById('scene') as HTMLCanvasElement;
const game = new Game(canvas, createAudio());
createUi(game);
// A handle for debugging from the console; not used by the game itself.
(window as unknown as { tidewrit: Game }).tidewrit = game;
void game.boot();
