/** Persistence for the save. Storage can be missing or full; the game keeps running either way. */
import { type Save, defaultSave, reviveSave } from './progression.ts';

const KEY = 'skyhinge.save.v1';
type Listener = (s: Save) => void;

class Store {
  private save: Save;
  private listeners = new Set<Listener>();

  constructor() {
    let raw: unknown = null;
    try {
      const text = localStorage.getItem(KEY);
      raw = text ? JSON.parse(text) : null;
    } catch {
      raw = null;
    }
    this.save = reviveSave(raw);
  }

  get(): Save {
    return this.save;
  }

  set(next: Save): void {
    this.save = next;
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* private mode or full: progress lives for this session only */
    }
    for (const l of this.listeners) l(next);
  }

  update(fn: (s: Save) => Save): void {
    this.set(fn(structuredClone(this.save)));
  }

  reset(): void {
    this.set(defaultSave());
  }

  subscribe(l: Listener): () => void {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  }
}

export const store = new Store();
