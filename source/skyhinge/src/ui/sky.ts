/**
 * The living backdrop: the stalled dusk over Vesperhal. Its colour, stars and
 * sun follow the Sky value of the match in progress, so the background is a
 * second gauge, readable from the corner of the eye. Strikes send ripples
 * across it.
 */

type RGB = [number, number, number];
const hex = (s: string): RGB => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = (c: RGB, a = 1): string => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

// top, middle, horizon at night (-1), dusk (0) and dawn (+1)
const NIGHT = ['#04030a', '#110d24', '#2a1838'].map(hex);
const DUSK = ['#100c22', '#3a2150', '#c25a36'].map(hex);
const DAWN = ['#283c6c', '#c7807f', '#ffd296'].map(hex);

interface Star { x: number; y: number; r: number; p: number }
interface Mote { x: number; y: number; vx: number; vy: number; life: number; r: number }
interface Ripple { x: number; y: number; t: number; color: string }

export class Sky {
  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private value = 0;
  private target = 0;
  private stars: Star[] = [];
  private motes: Mote[] = [];
  private ripples: Ripple[] = [];
  private city: HTMLCanvasElement | null = null;
  private raf = 0;
  private last = 0;
  private still = false;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
    this.resize();
    window.addEventListener('resize', () => this.resize());
    document.addEventListener('visibilitychange', () => {
      cancelAnimationFrame(this.raf);
      if (!document.hidden) this.loop(performance.now());
    });
    this.loop(performance.now());
  }

  /** -1 deep night .. 0 the stalled dusk .. 1 dawn. */
  set(v: number, instant = false): void {
    this.target = Math.max(-1, Math.min(1, v));
    if (instant) this.value = this.target;
    if (this.still) this.draw(0);
  }

  setStill(still: boolean): void {
    const was = this.still;
    this.still = still;
    if (was && !still) this.loop(performance.now());
    if (still) {
      this.motes = [];
      this.value = this.target;
      this.draw(0);
    }
  }

  ripple(x: number, y: number, color: string): void {
    if (this.still) return;
    this.ripples.push({ x, y, t: 0, color });
  }

  private resize(): void {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    let seed = 7;
    const rnd = (): number => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    this.stars = Array.from({ length: Math.round((this.w * this.h) / 6000) }, () => ({ x: rnd() * this.w, y: rnd() * this.h * 0.7, r: rnd() * 1.2 + 0.2, p: rnd() * 6.28 }));
    this.city = this.drawCity();
    this.draw(0);
  }

  /** The bell towers of Vesperhal along the horizon, drawn once. */
  private drawCity(): HTMLCanvasElement {
    const c = document.createElement('canvas');
    const ch = Math.round(this.h * 0.32);
    c.width = Math.round(this.w * this.dpr);
    c.height = Math.round(ch * this.dpr);
    const g = c.getContext('2d')!;
    g.scale(this.dpr, this.dpr);
    let seed = 42;
    const rnd = (): number => ((seed = (seed * 48271) % 2147483647) / 2147483647);
    const layer = (base: number, alpha: number, scale: number): void => {
      g.fillStyle = `rgba(6,4,12,${alpha})`;
      g.beginPath();
      g.moveTo(0, ch);
      let x = 0;
      while (x < this.w) {
        const bw = (20 + rnd() * 50) * scale;
        const th = (base + rnd() * 70) * scale;
        const top = ch - th;
        g.lineTo(x, ch - base * 0.4 * scale);
        if (rnd() < 0.45) {
          // tower with a belfry and spire
          g.lineTo(x, top);
          g.lineTo(x + bw * 0.15, top);
          g.lineTo(x + bw * 0.15, top - 14 * scale);
          g.quadraticCurveTo(x + bw * 0.5, top - 22 * scale, x + bw * 0.85, top - 14 * scale);
          g.lineTo(x + bw * 0.85, top);
          g.lineTo(x + bw * 0.5, top - (30 + rnd() * 40) * scale);
          g.lineTo(x + bw * 0.15, top);
          g.lineTo(x + bw, top);
        } else {
          g.lineTo(x, ch - th * 0.5);
          g.lineTo(x + bw, ch - th * 0.5);
        }
        g.lineTo(x + bw, ch - base * 0.4 * scale);
        x += bw;
      }
      g.lineTo(this.w, ch);
      g.closePath();
      g.fill();
    };
    layer(40, 0.55, 0.8);
    layer(20, 0.92, 1);
    // lit windows
    for (let i = 0; i < this.w / 18; i++) {
      g.fillStyle = `rgba(255,190,110,${0.25 + rnd() * 0.5})`;
      g.fillRect(rnd() * this.w, ch - rnd() * 40 - 4, 1.6, 2.4);
    }
    return c;
  }

  private loop = (now: number): void => {
    const dt = Math.min(0.05, (now - this.last) / 1000 || 0);
    this.last = now;
    this.value += (this.target - this.value) * Math.min(1, dt * 2.2);
    this.draw(dt);
    if (!this.still) this.raf = requestAnimationFrame(this.loop);
  };

  private draw(dt: number): void {
    const { ctx: g, w, h } = this;
    const v = this.value;
    const pal = v < 0 ? DUSK.map((c, i) => mix(c, NIGHT[i], -v)) : DUSK.map((c, i) => mix(c, DAWN[i], v));
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, css(pal[0]));
    grad.addColorStop(0.58, css(pal[1]));
    grad.addColorStop(0.86, css(pal[2]));
    grad.addColorStop(1, css(mix(pal[2], [10, 6, 14], 0.6)));
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    const starA = Math.max(0, Math.min(1, 0.55 - v * 0.75));
    if (starA > 0.01) {
      const t = performance.now() / 1000;
      for (const s of this.stars) {
        const tw = this.still ? 0.8 : 0.6 + 0.4 * Math.sin(t * 1.3 + s.p);
        g.fillStyle = `rgba(255,244,226,${starA * tw * (1 - s.y / (h * 0.75))})`;
        g.beginPath();
        g.arc(s.x, s.y, s.r, 0, 6.283);
        g.fill();
      }
    }

    // The sun, held at the horizon for nine hundred years.
    const horizon = h * 0.86;
    const sy = horizon + 30 - v * h * 0.16;
    const sun = mix(hex('#ff7a3c'), hex('#ffe7b0'), Math.max(0, v));
    const halo = g.createRadialGradient(w * 0.5, sy, 0, w * 0.5, sy, h * 0.55);
    halo.addColorStop(0, css(sun, 0.5 + v * 0.2));
    halo.addColorStop(0.25, css(sun, 0.12));
    halo.addColorStop(1, css(sun, 0));
    g.fillStyle = halo;
    g.fillRect(0, 0, w, h);
    g.fillStyle = css(sun, 0.92);
    g.beginPath();
    g.arc(w * 0.5, sy, Math.min(w, h) * 0.05, 0, 6.283);
    g.fill();

    if (this.city) g.drawImage(this.city, 0, h - this.city.height / this.dpr, w, this.city.height / this.dpr);

    if (!this.still && dt > 0) {
      if (this.motes.length < 40 && Math.random() < dt * 8) {
        this.motes.push({ x: Math.random() * w, y: h * (0.6 + Math.random() * 0.4), vx: (Math.random() - 0.5) * 8, vy: -6 - Math.random() * 14, life: 1, r: Math.random() * 1.6 + 0.4 });
      }
      const moteColor = v >= 0 ? '255,236,200' : '255,150,90';
      for (const m of this.motes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.life -= dt * 0.12;
        g.fillStyle = `rgba(${moteColor},${Math.max(0, m.life) * 0.55})`;
        g.beginPath();
        g.arc(m.x, m.y, m.r, 0, 6.283);
        g.fill();
      }
      this.motes = this.motes.filter((m) => m.life > 0);
    }
    for (const r of this.ripples) {
      r.t += dt;
      const p = r.t / 1.6;
      g.strokeStyle = r.color.replace('ALPHA', String(Math.max(0, 0.5 * (1 - p))));
      g.lineWidth = 2;
      g.beginPath();
      g.arc(r.x, r.y, 40 + p * Math.max(w, h) * 0.5, 0, 6.283);
      g.stroke();
    }
    this.ripples = this.ripples.filter((r) => r.t < 1.6);
  }
}
