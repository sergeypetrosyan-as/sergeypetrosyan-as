/** Runs the AI off the main thread so the board never stutters while a rival thinks. */
import { Rng } from '../engine/rng.ts';
import type { Action, GameState } from '../engine/types.ts';
import { type Level, chooseAction } from './ai.ts';

type Pending = { resolve: (a: Action) => void; state: GameState; level: Level; seed: number };

class AiClient {
  private worker: Worker | null = null;
  private pending = new Map<number, Pending>();
  private next = 1;
  private failed = false;

  private ensure(): Worker | null {
    if (this.failed) return null;
    if (this.worker) return this.worker;
    try {
      this.worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
      this.worker.onmessage = (e: MessageEvent<{ id: number; action?: Action; error?: string }>) => {
        const p = this.pending.get(e.data.id);
        if (!p) return;
        this.pending.delete(e.data.id);
        if (e.data.action) p.resolve(e.data.action);
        else p.resolve(chooseAction(p.state, p.level, new Rng(p.seed)));
      };
      this.worker.onerror = () => this.fallback();
    } catch {
      this.failed = true;
      return null;
    }
    return this.worker;
  }

  /** Something went wrong with the worker: answer everything still waiting on the main thread. */
  private fallback(): void {
    this.failed = true;
    this.worker?.terminate();
    this.worker = null;
    for (const [id, p] of this.pending) {
      this.pending.delete(id);
      p.resolve(chooseAction(p.state, p.level, new Rng(p.seed)));
    }
  }

  choose(state: GameState, level: Level, seed: number): Promise<Action> {
    return new Promise((resolve) => {
      const w = this.ensure();
      if (!w) {
        setTimeout(() => resolve(chooseAction(state, level, new Rng(seed))), 0);
        return;
      }
      const id = this.next++;
      this.pending.set(id, { resolve, state, level, seed });
      w.postMessage({ id, state, level, seed });
    });
  }
}

export const ai = new AiClient();
