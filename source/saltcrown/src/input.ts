/** Keyboard, mouse (with pointer lock or drag) and touch, gathered into held keys and one-shot actions. */
export class Input {
  private readonly held = new Set<string>();
  private readonly pressed: string[] = [];
  dx = 0;
  dy = 0;
  wheel = 0;
  spy = false;
  private drag: { id: number; x: number; y: number; moved: number } | null = null;
  private readonly canvas: HTMLCanvasElement;
  /** Set while menus are open so keys and clicks stay with the page. */
  active = false;
  onUnlock: () => void = () => {};

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (this.active && ['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (!e.repeat) this.pressed.push(e.code);
      this.held.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.held.delete(e.code));
    window.addEventListener('blur', () => this.release());
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('pointerdown', (e) => {
      if (!this.active) return;
      if (e.button === 2) {
        this.spy = true;
        return;
      }
      if (document.pointerLockElement === canvas) {
        this.pressed.push('Fire');
        return;
      }
      canvas.setPointerCapture(e.pointerId);
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0 };
    });
    canvas.addEventListener('pointermove', (e) => {
      if (document.pointerLockElement === canvas) {
        this.dx += e.movementX;
        this.dy += e.movementY;
      } else if (this.drag && e.pointerId === this.drag.id) {
        this.dx += e.clientX - this.drag.x;
        this.dy += e.clientY - this.drag.y;
        this.drag.moved += Math.abs(e.clientX - this.drag.x) + Math.abs(e.clientY - this.drag.y);
        this.drag.x = e.clientX;
        this.drag.y = e.clientY;
      }
    });
    const end = (e: PointerEvent): void => {
      if (e.button === 2) this.spy = false;
      if (!this.drag || e.pointerId !== this.drag.id) return;
      // A click that did not drag takes the pointer; on a touch screen it does nothing.
      if (this.drag.moved < 6 && e.pointerType === 'mouse' && this.active) this.lock();
      this.drag = null;
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('wheel', (e) => {
      this.wheel += Math.sign(e.deltaY);
      e.preventDefault();
    }, { passive: false });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement !== canvas) this.onUnlock();
    });
  }

  get locked(): boolean {
    return document.pointerLockElement === this.canvas;
  }

  lock(): void {
    // Refused without a fresh gesture, and missing on touch devices; dragging still works.
    try {
      void Promise.resolve(this.canvas.requestPointerLock?.()).catch(() => {});
    } catch {
      /* drag to look instead */
    }
  }

  unlock(): void {
    if (this.locked) document.exitPointerLock();
  }

  down(...codes: string[]): boolean {
    return codes.some((c) => this.held.has(c));
  }

  hold(code: string, on: boolean): void {
    if (on) this.held.add(code);
    else this.held.delete(code);
  }

  press(code: string): void {
    this.pressed.push(code);
  }

  drain(): string[] {
    return this.pressed.splice(0);
  }

  release(): void {
    this.held.clear();
    this.spy = false;
    this.drag = null;
  }
}
