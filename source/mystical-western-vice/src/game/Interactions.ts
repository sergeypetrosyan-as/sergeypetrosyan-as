import type { MarkerKind } from '../ui/UiApi';

/** Something in the world the player can act on with the interact key. */
export interface Interactable {
  x: number;
  z: number;
  radius: number;
  label: string;
  /** Seconds the key must be held; omitted = single press. */
  hold?: number;
  /** Higher wins when several are in reach (mission triggers outrank small talk). */
  priority?: number;
  /** Shows a floating chip above the point while in range of sight. */
  marker?: MarkerKind;
  markerLabel?: string;
  /** Usable but not advertised with a prompt (the obvious default, like stepping out of a car). */
  silent?: boolean;
  markerY?: number;
  use(): void;
}

export type InteractionProvider = (out: Interactable[], px: number, pz: number) => void;

const SCAN_INTERVAL = 0.1;
const SCAN_RANGE = 40;

/**
 * One framework for every "press E" in the game. Systems register providers
 * that list what is interactable near the player; this picks the best
 * candidate (closest, in front, highest priority), exposes it for the HUD
 * prompt, and handles press / hold-to-confirm.
 */
export class Interactions {
  /** Everything listed by providers within marker range this scan. */
  readonly nearby: Interactable[] = [];
  current: Interactable | null = null;
  /** 0..1 progress of a hold action. */
  holdProgress = 0;
  private readonly providers: InteractionProvider[] = [];
  private timer = 0;

  addProvider(p: InteractionProvider): void {
    this.providers.push(p);
  }

  /**
   * @param pressed  interact key went down this frame
   * @param held     interact key is down
   */
  update(dt: number, px: number, pz: number, facing: number, pressed: boolean, held: boolean, enabled: boolean): void {
    this.timer -= dt;
    if (this.timer <= 0) {
      this.timer = SCAN_INTERVAL;
      this.scan(px, pz, facing, enabled);
    }
    const c = this.current;
    if (!c || !enabled) {
      this.holdProgress = 0;
      return;
    }
    if (c.hold) {
      this.holdProgress = held ? Math.min(1, this.holdProgress + dt / c.hold) : Math.max(0, this.holdProgress - dt * 2);
      if (this.holdProgress >= 1) {
        this.holdProgress = 0;
        this.current = null;
        this.timer = 0;
        c.use();
      }
    } else if (pressed) {
      this.current = null;
      this.timer = 0;
      c.use();
    }
  }

  private scan(px: number, pz: number, facing: number, enabled: boolean): void {
    const list = this.nearby;
    list.length = 0;
    for (const p of this.providers) p(list, px, pz);
    let best: Interactable | null = null;
    let bestScore = Infinity;
    const fx = Math.sin(facing), fz = Math.cos(facing);
    for (let i = list.length - 1; i >= 0; i--) {
      const it = list[i];
      const dx = it.x - px, dz = it.z - pz;
      const d = Math.hypot(dx, dz);
      if (d > SCAN_RANGE) { list.splice(i, 1); continue; }
      if (d > it.radius) continue;
      const facingPenalty = d > 0.6 ? (1 - (dx * fx + dz * fz) / d) * 0.5 : 0;
      const score = d + facingPenalty - (it.priority ?? 0) * 3;
      if (score < bestScore) { bestScore = score; best = it; }
    }
    const next = enabled ? best : null;
    if (next?.label !== this.current?.label || next?.x !== this.current?.x) this.holdProgress = 0;
    this.current = next;
  }

  reset(): void {
    this.current = null;
    this.nearby.length = 0;
    this.holdProgress = 0;
  }
}
