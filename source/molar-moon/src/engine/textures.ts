import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';
import { rng } from '../core/math';

type Paint = (g: CanvasRenderingContext2D, w: number, h: number, r: () => number) => void;

function texture(w: number, h: number, paint: Paint, repeat: [number, number] = [1, 1], color = true, seed = 7): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  paint(c.getContext('2d') as CanvasRenderingContext2D, w, h, rng(seed));
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(...repeat);
  t.anisotropy = 8;
  if (color) t.colorSpace = SRGBColorSpace;
  return t;
}

/** Terrazzo: marble chips in warm cement. */
export const terrazzo = (repeat: [number, number]) => texture(1024, 1024, (g, w, h, r) => {
  g.fillStyle = '#cfc3ae'; g.fillRect(0, 0, w, h);
  const chips = ['#efe7d8', '#a8553f', '#2f5d62', '#8d8069', '#f6f1e6', '#c98b5a', '#4a4a48'];
  for (let i = 0; i < 2600; i++) {
    const x = r() * w, y = r() * h, s = 2 + r() ** 3 * 17, a = r() * 6.28, n = 5 + Math.floor(r() * 3);
    g.fillStyle = chips[Math.floor(r() * chips.length)];
    for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) {
      g.beginPath();
      for (let k = 0; k < n; k++) { const q = a + (k / n) * 6.28, l = s * (0.6 + 0.5 * Math.abs(Math.sin(i * 7 + k * 3))); g.lineTo(x + ox + Math.cos(q) * l, y + oy + Math.sin(q) * l); }
      g.fill();
    }
  }
}, repeat);

const TILE = { cols: 4, rows: 8 };
/** Glazed wall tiles with hand-made variation. */
export const tiles = (repeat: [number, number]) => texture(512, 512, (g, w, h, r) => {
  g.fillStyle = '#17383a'; g.fillRect(0, 0, w, h);
  const tw = w / TILE.cols, th = h / TILE.rows;
  for (let j = 0; j < TILE.rows; j++) for (let i = 0; i < TILE.cols; i++) {
    const x = i * tw + (j % 2 ? tw / 2 : 0), l = 23 + r() * 8;
    for (const ox of [0, -w]) {
      const q = g.createLinearGradient(x + ox, j * th, x + ox + tw, j * th + th);
      q.addColorStop(0, `hsl(${172 + r() * 10} 38% ${l + 5}%)`); q.addColorStop(1, `hsl(${176 + r() * 8} 42% ${l - 3}%)`);
      g.fillStyle = q;
      g.beginPath(); g.roundRect(x + ox + 2.5, j * th + 2.5, tw - 5, th - 5, 5); g.fill();
    }
  }
}, repeat);
export const tilesBump = (repeat: [number, number]) => texture(512, 512, (g, w, h) => {
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  const tw = w / TILE.cols, th = h / TILE.rows;
  g.filter = 'blur(2px)';
  g.fillStyle = '#fff';
  for (let j = 0; j < TILE.rows; j++) for (let i = -1; i < TILE.cols + 1; i++) { g.beginPath(); g.roundRect(i * tw + (j % 2 ? tw / 2 : 0) + 4, j * th + 4, tw - 8, th - 8, 6); g.fill(); }
}, repeat, false);

export const wood = (repeat: [number, number], base = '#8a5a34') => texture(512, 512, (g, w, h, r) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const y = r() * h, d = r();
    g.strokeStyle = d > 0.5 ? `rgba(40,18,6,${0.04 + r() * 0.16})` : `rgba(255,214,160,${0.03 + r() * 0.08})`;
    g.lineWidth = 0.6 + r() * 2.4;
    g.beginPath();
    const p = r() * 6;
    for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin((x / w) * 6.283 + p) * (3 + d * 6));
    g.stroke();
  }
}, repeat);

export const plaster = (repeat: [number, number]) => texture(512, 512, (g, w, h, r) => {
  g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3800; i++) { const v = 100 + r() * 60; g.fillStyle = `rgba(${v},${v},${v},.2)`; g.beginPath(); g.ellipse(r() * w, r() * h, 2 + r() * 12, 1 + r() * 4, r() * 3, 0, 7); g.fill(); }
}, repeat, false);

/** Enamel sign with a cobalt border. */
export const sign = (w: number, h: number, paint: Paint) => texture(w, h, (g, cw, ch, r) => {
  g.fillStyle = '#f4efe2'; g.fillRect(0, 0, cw, ch);
  g.strokeStyle = '#1f3f8f'; g.lineWidth = ch * 0.045;
  g.strokeRect(ch * 0.05, ch * 0.05, cw - ch * 0.1, ch - ch * 0.1);
  paint(g, cw, ch, r);
});

/** Panoramic radiograph drawn for the wall monitor and light boxes. */
export const radiograph = () => texture(1024, 512, (g, w, h) => {
  g.fillStyle = '#04080c'; g.fillRect(0, 0, w, h);
  const glow = g.createRadialGradient(w / 2, h * 0.55, 20, w / 2, h * 0.55, w * 0.48);
  glow.addColorStop(0, '#3f5e6c'); glow.addColorStop(0.7, '#1c2f39'); glow.addColorStop(1, '#04080c');
  g.fillStyle = glow; g.fillRect(0, 0, w, h);
  g.filter = 'blur(1.6px)';
  for (const up of [1, -1]) for (let i = -7; i <= 7; i++) {
    const x = w / 2 + i * 54, bend = i * i * 1.8, y = h * 0.52 - bend + (up > 0 ? -10 : 10), s = Math.abs(i) > 4 ? 24 : 17;
    const q = g.createLinearGradient(0, y, 0, y - up * 130);
    q.addColorStop(0, '#eaf7ff'); q.addColorStop(0.35, '#b5d2de'); q.addColorStop(1, 'rgba(90,130,150,.15)');
    g.fillStyle = q;
    g.beginPath(); g.moveTo(x - s, y); g.quadraticCurveTo(x - s * 1.15, y - up * 40, x - s * 0.7, y - up * 60); g.lineTo(x - s * 0.25, y - up * 132); g.lineTo(x + s * 0.25, y - up * 132); g.lineTo(x + s * 0.7, y - up * 60); g.quadraticCurveTo(x + s * 1.15, y - up * 40, x + s, y); g.closePath(); g.fill();
    g.fillStyle = 'rgba(8,20,28,.55)'; g.fillRect(x - 3, y - up * 25 - (up > 0 ? 80 : 0), 6, 80);
  }
});
