/** Cinematics are written as plain async functions that run on game time, so they pause, skip and cancel cleanly. */
export class Cancelled extends Error {}
export class Script {
  private waits: { t: number; res: () => void; rej: (e: Error) => void; each?: (k: number, dt: number) => void; dur: number }[] = []; private id = 0; skipping = false; running = false;
  async run(fn: () => Promise<void>): Promise<boolean> {
    this.cancel(); const me = ++this.id; this.running = true; this.skipping = false;
    try { await fn(); return true; } catch (e) { if (e instanceof Cancelled) return false; throw e; } finally { if (me === this.id) { this.running = false; this.skipping = false; } }
  }
  /** Wait, optionally driving something from 0 to 1 every frame. */
  wait(sec: number, each?: (k: number, dt: number) => void): Promise<void> { return new Promise((res, rej) => { if (this.skipping) { each?.(1, 0); res(); return; } this.waits.push({ t: 0, res, rej, each, dur: Math.max(0.001, sec) }); }); }
  update(dt: number) { for (const w of [...this.waits]) { w.t += dt; const k = this.skipping ? 1 : Math.min(1, w.t / w.dur); w.each?.(k, dt); if (k >= 1) { this.waits.splice(this.waits.indexOf(w), 1); w.res(); } } }
  skip() { this.skipping = true; }
  cancel() { this.id++; const w = this.waits; this.waits = []; for (const q of w) q.rej(new Cancelled()); this.running = false; }
}
export const ease = (k: number) => k * k * (3 - 2 * k);
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
