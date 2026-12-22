import type { PadState } from '../combat/match.ts';
import type { Action } from '../combat/types.ts';

export type MenuCmd = 'up' | 'down' | 'left' | 'right' | 'ok' | 'back' | 'pause';

type Bind = Partial<Record<Action | 'block' | 'up' | 'down' | 'left' | 'right', string[]>>;
const KEYS: [Bind, Bind] = [
  { up: ['KeyW'], down: ['KeyS'], left: ['KeyA'], right: ['KeyD'], light: ['KeyJ'], heavy: ['KeyK'], special: ['KeyL'], grab: ['KeyI'], ult: ['KeyU'], dodge: ['Space'], block: ['ShiftLeft', 'KeyH'] },
  { up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], light: ['Numpad1', 'Comma'], heavy: ['Numpad2', 'Period'], special: ['Numpad3', 'Slash'], grab: ['Numpad4', 'KeyM'], ult: ['Numpad6', 'Quote'], dodge: ['Numpad0', 'KeyN'], block: ['Numpad5', 'ShiftRight', 'ControlRight'] },
];
/** Standard-mapping gamepad buttons. */
const PAD: Record<Action | 'block', number[]> = { light: [2], heavy: [3], special: [1], dodge: [0], grab: [5], ult: [7], block: [4, 6] };
const ACTIONS: Action[] = ['light', 'heavy', 'special', 'grab', 'dodge', 'ult'];

/** Keyboard, gamepads and on-screen touch controls behind one per-player reader. */
export class Input {
  private down = new Set<string>();
  private queue: [Action[], Action[]] = [[], []];
  private padPrev: [boolean[], boolean[]] = [[], []];
  private menuPrev: Record<string, boolean> = {};
  private menuHandlers = new Set<(cmd: MenuCmd) => void>();
  private anyHandlers = new Set<() => void>();
  /** Touch state (player one only). */
  touch = { x: 0, y: 0, block: false };
  /** In local versus the arrow keys belong to player two; otherwise they also steer player one. */
  twoPlayers = false;

  constructor() {
    window.addEventListener('keydown', (e) => {
      if (e.repeat) { if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); return; }
      this.down.add(e.code);
      const typing = (e.target as HTMLElement | null)?.tagName === 'INPUT';
      if (!typing && (e.code.startsWith('Arrow') || e.code === 'Space')) e.preventDefault();
      for (const p of [0, 1] as const) for (const a of ACTIONS) if (KEYS[p][a]!.includes(e.code)) this.queue[p].push(a);
      const cmd = this.menuKey(e.code);
      if (cmd) this.emit(cmd);
      this.anyHandlers.forEach((h) => h());
    });
    window.addEventListener('keyup', (e) => this.down.delete(e.code));
    window.addEventListener('blur', () => this.down.clear());
    window.addEventListener('pointerdown', () => this.anyHandlers.forEach((h) => h()));
  }

  private menuKey(code: string): MenuCmd | null {
    switch (code) {
      case 'ArrowUp': case 'KeyW': return 'up';
      case 'ArrowDown': case 'KeyS': return 'down';
      case 'ArrowLeft': case 'KeyA': return 'left';
      case 'ArrowRight': case 'KeyD': return 'right';
      case 'KeyJ': return 'ok';
      case 'Backspace': return 'back';
      case 'Escape': case 'KeyP': return 'pause';
      default: return null;
    }
  }

  private emit(cmd: MenuCmd): void { this.menuHandlers.forEach((h) => h(cmd)); }
  onMenu(fn: (cmd: MenuCmd) => void): () => void { this.menuHandlers.add(fn); return () => this.menuHandlers.delete(fn); }
  /** Fires on any key, click or pad button (title screen, audio unlock, skipping intros). */
  onAny(fn: () => void): () => void { this.anyHandlers.add(fn); return () => this.anyHandlers.delete(fn); }
  press(player: 0 | 1, a: Action): void { this.queue[player].push(a); }

  private held(player: 0 | 1, k: keyof Bind): boolean {
    if (KEYS[player][k]!.some((c) => this.down.has(c))) return true;
    // Solo play: arrows steer player one too.
    return player === 0 && !this.twoPlayers && (k === 'up' || k === 'down' || k === 'left' || k === 'right') && KEYS[1][k]!.some((c) => this.down.has(c));
  }

  /** Polls gamepads once per frame: queues presses and menu commands. */
  frame(): void {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let slot = 0;
    for (const gp of pads) {
      if (!gp || slot > 1) continue;
      const p = slot++ as 0 | 1, prev = this.padPrev[p];
      const now = gp.buttons.map((b) => b.pressed);
      for (const a of ACTIONS) if (PAD[a].some((i) => now[i] && !prev[i])) this.queue[p].push(a);
      if (now.some((b, i) => b && !prev[i])) this.anyHandlers.forEach((h) => h());
      this.padPrev[p] = now;
      if (p === 0) {
        const ax = gp.axes[0] ?? 0, ay = gp.axes[1] ?? 0;
        const m: Record<MenuCmd, boolean> = { up: !!now[12] || ay < -0.6, down: !!now[13] || ay > 0.6, left: !!now[14] || ax < -0.6, right: !!now[15] || ax > 0.6, ok: !!now[0], back: !!now[1], pause: !!now[9] };
        for (const k of Object.keys(m) as MenuCmd[]) { if (m[k] && !this.menuPrev[k]) this.emit(k); this.menuPrev[k] = m[k]; }
      }
    }
  }

  /** Reads and clears one player's state for a simulation tick. */
  read = (player: 0 | 1): PadState => {
    let x = (this.held(player, 'right') ? 1 : 0) - (this.held(player, 'left') ? 1 : 0);
    let y = (this.held(player, 'up') ? 1 : 0) - (this.held(player, 'down') ? 1 : 0);
    let block = this.held(player, 'block');
    const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter((g): g is Gamepad => !!g) : [];
    const gp = pads[player];
    if (gp) {
      const ax = gp.axes[0] ?? 0, ay = gp.axes[1] ?? 0;
      if (Math.hypot(ax, ay) > 0.3) { x = ax; y = -ay; }
      if (gp.buttons[14]?.pressed) x = -1; if (gp.buttons[15]?.pressed) x = 1;
      if (gp.buttons[12]?.pressed) y = 1; if (gp.buttons[13]?.pressed) y = -1;
      if (PAD.block.some((i) => gp.buttons[i]?.pressed)) block = true;
    }
    if (player === 0) {
      if (Math.hypot(this.touch.x, this.touch.y) > 0.25) { x = this.touch.x; y = this.touch.y; }
      block ||= this.touch.block;
    }
    const press = this.queue[player];
    this.queue[player] = [];
    return { x, y, block, press };
  };

  clear(): void { this.queue = [[], []]; }
}
