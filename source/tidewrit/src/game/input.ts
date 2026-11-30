/** Keyboard and mouse state, sampled once per frame. Knows nothing about what the keys mean. */
export class Input {
  private down = new Set<string>();
  private fresh = new Set<string>();
  private mx = 0;
  private my = 0;
  locked = false;
  /** When false, held keys read as released (a panel is open, a cutscene is playing). */
  enabled = true;
  private canvas: HTMLCanvasElement;
  onLockChange: (locked: boolean) => void = () => {};

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!this.down.has(e.code)) this.fresh.add(e.code);
      this.down.add(e.code);
      if (e.code === 'Space' && this.locked) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => this.down.delete(e.code));
    window.addEventListener('blur', () => this.down.clear());
    document.addEventListener('mousemove', (e) => {
      if (!this.locked) return;
      this.mx += e.movementX;
      this.my += e.movementY;
    });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.canvas;
      if (!this.locked) this.down.clear();
      this.onLockChange(this.locked);
    });
  }

  lock(): void {
    if (!this.locked) void this.canvas.requestPointerLock()?.catch?.(() => {});
  }
  unlock(): void {
    if (this.locked) document.exitPointerLock();
  }

  held(code: string): boolean {
    return this.enabled && this.down.has(code);
  }
  /** True only on the frame the key went down. */
  pressed(code: string): boolean {
    return this.enabled && this.fresh.has(code);
  }
  axis(neg: string, pos: string): number {
    return (this.held(pos) ? 1 : 0) - (this.held(neg) ? 1 : 0);
  }
  /** Mouse travel since the last call, in pixels. */
  look(): { x: number; y: number } {
    const out = { x: this.enabled ? this.mx : 0, y: this.enabled ? this.my : 0 };
    this.mx = 0;
    this.my = 0;
    return out;
  }
  endFrame(): void {
    this.fresh.clear();
  }
}
