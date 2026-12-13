/// <reference lib="webworker" />
import { Rng } from '../engine/rng.ts';
import type { GameState } from '../engine/types.ts';
import { type Level, chooseAction } from './ai.ts';

interface Request {
  id: number;
  state: GameState;
  level: Level;
  seed: number;
}

self.onmessage = (e: MessageEvent<Request>) => {
  const { id, state, level, seed } = e.data;
  try {
    postMessage({ id, action: chooseAction(state, level, new Rng(seed)) });
  } catch (err) {
    postMessage({ id, error: String(err) });
  }
};
