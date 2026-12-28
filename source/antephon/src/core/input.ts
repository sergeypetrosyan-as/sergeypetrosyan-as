import type { Action } from './settings';
import { settings } from './settings';
/** Keyboard and mouse, read as named actions so everything can be rebound. */
export class Input {
  private held = new Set<string>(); private hit = new Set<string>(); mx = 0; my = 0; locked = false; enabled = false;
  onLock: ((on: boolean) => void) | null = null; onEscape: (() => void) | null = null; capture: ((code: string) => void) | null = null;
  constructor(private el: HTMLElement) {
    const dn = (c: string) => { if (this.capture) { const f = this.capture; this.capture = null; f(c); return; } if (!this.held.has(c)) this.hit.add(c); this.held.add(c); };
    window.addEventListener('keydown', (e) => { if (e.code === 'Escape') { if (this.capture) { this.capture = null; return; } this.onEscape?.(); return; } if (e.repeat) return; if (this.enabled && (e.code === 'Tab' || e.code === 'Space')) e.preventDefault(); dn(e.code); });
    window.addEventListener('keyup', (e) => this.held.delete(e.code)); window.addEventListener('blur', () => this.held.clear());
    window.addEventListener('mousedown', (e) => { if (this.enabled || this.capture) dn('Mouse' + e.button); }); window.addEventListener('mouseup', (e) => this.held.delete('Mouse' + e.button));
    window.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => { if (!this.locked || !this.enabled) return; if (Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return; this.mx += e.movementX; this.my += e.movementY; });
    document.addEventListener('pointerlockchange', () => { this.locked = document.pointerLockElement === this.el; this.onLock?.(this.locked); });
  }
  lock() { try { const p = this.el.requestPointerLock() as unknown as Promise<void> | undefined; p?.catch?.(() => { /* refused until the next click */ }); } catch { /* unsupported */ } }
  unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
  down(a: Action) { return this.enabled && this.held.has(settings.keys[a]); }
  pressed(a: Action) { return this.enabled && this.hit.has(settings.keys[a]); }
  anyPressed() { return this.hit.size > 0; }
  flush() { this.hit.clear(); this.mx = this.my = 0; }
  clear() { this.held.clear(); this.flush(); }
}
