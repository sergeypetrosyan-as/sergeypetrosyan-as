import type { GameApi } from '../game/api.ts';
import { NODE, ROADS, STRIPS, WEIR } from '../world/layout.ts';
import type { Site } from '../world/layout.ts';
import { canvasFont, onLangChange, ownerName, siteName, t } from '../i18n.ts';
import { h, metres } from './dom.ts';

/**
 * The chart of the Shelf. Relief is sampled once; the sea is redrawn at today's level every
 * time the map is opened, so the shoreline on paper is the shoreline outside.
 */

const N = 256;
const CX = 40;
const CZ = -20;
const HALF = 700;
const SIZE = 720;

const MAJOR = new Set(['markethall', 'yardmarket', 'quaymarket', 'bank', 'hall', 'tavern', 'hulk', 'lighthouse', 'manor', 'saltworks', 'glassworks']);

export interface MapView {
  el: HTMLElement;
  refresh(): void;
}

export function createMap(api: GameApi): MapView {
  const canvas = h('canvas', { class: 'map-canvas', width: SIZE, height: SIZE });
  const tip = h('div', { class: 'map-tip' });
  const legend = h('div', { class: 'map-legend' });
  const el = h('div', { class: 'map-wrap' }, h('div', { class: 'map-frame' }, canvas, tip), legend);
  let heights: Float32Array | null = null;
  const base = document.createElement('canvas');
  base.width = N;
  base.height = N;

  const wx = (i: number): number => CX - HALF + ((i + 0.5) / N) * HALF * 2;
  const wz = (j: number): number => CZ - HALF + ((j + 0.5) / N) * HALF * 2;
  const px = (x: number): number => ((x - CX + HALF) / (HALF * 2)) * SIZE;
  const pz = (z: number): number => ((z - CZ + HALF) / (HALF * 2)) * SIZE;

  const sample = (): Float32Array => {
    const out = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) out[j * N + i] = api.heightAt(wx(i), wz(j));
    return out;
  };

  const paintBase = (level: number): void => {
    if (!heights) heights = sample();
    const g = base.getContext('2d');
    if (!g) return;
    const img = g.createImageData(N, N);
    const d = img.data;
    const at = (i: number, j: number): number => heights![Math.min(N - 1, Math.max(0, j)) * N + Math.min(N - 1, Math.max(0, i))];
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const e = at(i, j);
        // Hill-shade, lit from the north-west, on bleached paper.
        const shade = Math.max(-1, Math.min(1, ((at(i - 1, j) - at(i + 1, j)) + (at(i, j - 1) - at(i, j + 1))) * 0.09));
        let r = 226;
        let gr = 217;
        let b = 194;
        if (e > 4.6) {
          const up = Math.min(1, (e - 4.6) / 30);
          r = 214 - up * 26;
          gr = 208 - up * 30;
          b = 176 - up * 30;
        } else if (e > -4.6) {
          // Intertidal: ground the sea takes and gives back.
          r = 205;
          gr = 194;
          b = 168;
          if ((i + j) % 2 === 0) {
            r -= 10;
            gr -= 10;
            b -= 10;
          }
        }
        const k = 1 + shade * 0.22;
        r *= k;
        gr *= k;
        b *= k;
        // Contours every five metres above the tide's reach.
        if (e > 5 && Math.floor(e / 5) !== Math.floor(at(i + 1, j) / 5)) {
          r -= 26;
          gr -= 26;
          b -= 24;
        }
        if (e < level) {
          const depth = Math.min(1, (level - e) / 7);
          const a = 0.5 + depth * 0.4;
          r = r * (1 - a) + 46 * a;
          gr = gr * (1 - a) + (128 - depth * 40) * a;
          b = b * (1 - a) + (122 - depth * 30) * a;
        } else if (e - level < 0.25) {
          // The waterline itself.
          r -= 40;
          gr -= 30;
          b -= 26;
        }
        const o = (j * N + i) * 4;
        d[o] = r;
        d[o + 1] = gr;
        d[o + 2] = b;
        d[o + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
  };

  const label = (g: CanvasRenderingContext2D, text: string, x: number, y: number, bold = false): void => {
    g.font = canvasFont(`${bold ? 600 : 400} ${bold ? 13 : 11}px "Fraunces Variable", Georgia, serif`);
    // The chart is not mirrored in right-to-left languages; labels stay anchored to their left edge.
    g.direction = 'ltr';
    g.textAlign = 'left';
    g.lineWidth = 3;
    g.strokeStyle = 'rgba(233,226,208,0.9)';
    g.strokeText(text, x, y);
    g.fillStyle = '#221c16';
    g.fillText(text, x, y);
  };

  let sites: Site[] = [];

  const refresh = (): void => {
    const g = canvas.getContext('2d');
    if (!g) return;
    const sim = api.sim;
    const level = sim.level();
    paintBase(level);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.drawImage(base, 0, 0, SIZE, SIZE);

    // Roads and the causeway.
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (const road of ROADS) {
      g.beginPath();
      road.forEach((id, i) => {
        const n = NODE[id];
        if (!n) return;
        if (i) g.lineTo(px(n.x), pz(n.z));
        else g.moveTo(px(n.x), pz(n.z));
      });
      g.strokeStyle = 'rgba(34,28,22,0.55)';
      g.lineWidth = 1.4;
      g.setLineDash([]);
      g.stroke();
    }
    for (const [x0, z0, x1, z1, elev] of STRIPS) {
      g.beginPath();
      g.moveTo(px(x0), pz(z0));
      g.lineTo(px(x1), pz(z1));
      g.setLineDash([4, 4]);
      g.strokeStyle = level > elev - 0.1 ? 'rgba(156,54,32,0.85)' : 'rgba(34,28,22,0.6)';
      g.lineWidth = 1.6;
      g.stroke();
    }
    g.setLineDash([]);
    // The Weir.
    g.strokeStyle = '#221c16';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(px(WEIR.x0), pz(WEIR.z));
    g.lineTo(px(WEIR.x1), pz(WEIR.z));
    g.stroke();
    label(g, t('map.weir'), px((WEIR.x0 + WEIR.x1) / 2) - 22, pz(WEIR.z) + 16, true);

    // Sites.
    sites = api.sites();
    for (const s of sites) {
      const x = px(s.x);
      const y = pz(s.z);
      const major = MAJOR.has(s.kind);
      const plot = sim.plot(s.id);
      g.fillStyle = plot?.owner === 'player' ? '#17694f' : plot?.wet ? '#9c3620' : '#221c16';
      if (major) {
        g.fillRect(x - 4, y - 4, 8, 8);
        g.strokeStyle = '#e9e2d0';
        g.lineWidth = 1;
        g.strokeRect(x - 4, y - 4, 8, 8);
        label(g, siteName(s.id, s.label), x + 8, y + 4, true);
      } else g.fillRect(x - 2.5, y - 2.5, 5, 5);
    }
    label(g, t('map.lowRows'), px(-190), pz(-62));
    label(g, t('map.flats'), px(-260), pz(250));
    label(g, t('map.drycrown'), px(585), pz(-60));
    label(g, t('map.sluicegate'), px(150), pz(-232), true);

    // Marks.
    for (const m of api.mapMarks()) {
      const x = px(m.x);
      const y = pz(m.z);
      const color = m.kind === 'mission' ? '#9c3620' : m.kind === 'contract' ? '#8a6c33' : '#17694f';
      g.fillStyle = color;
      g.strokeStyle = '#e9e2d0';
      g.lineWidth = 1.5;
      g.beginPath();
      if (m.kind === 'mission') {
        g.moveTo(x, y - 8);
        g.lineTo(x + 6, y);
        g.lineTo(x, y + 8);
        g.lineTo(x - 6, y);
        g.closePath();
      } else g.arc(x, y, 5, 0, 7);
      g.fill();
      g.stroke();
      label(g, m.label, x + 9, y - 6);
    }

    // You.
    const p = api.player();
    g.save();
    g.translate(px(p.x), pz(p.z));
    g.rotate(-p.yaw);
    g.fillStyle = '#5fd0a8';
    g.strokeStyle = '#14110f';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(0, -10);
    g.lineTo(6.5, 8);
    g.lineTo(0, 4);
    g.lineTo(-6.5, 8);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();

    legend.textContent = '';
    legend.append(
      h('span', null, h('i', { class: 'lg sea' }), t('map.legend.sea', { level: metres(level) })),
      h('span', null, h('i', { class: 'lg tidal' }), t('map.legend.tidal')),
      h('span', null, h('i', { class: 'lg mine' }), t('map.legend.mine')),
      h('span', null, h('i', { class: 'lg wet' }), t('map.legend.wet')),
      h('span', null, h('i', { class: 'lg mark' }), t('map.legend.mark')),
      h('span', { class: 'muted', text: t('map.legend.north') }),
    );
  };

  canvas.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    const k = SIZE / r.width;
    const mx = (e.clientX - r.left) * k;
    const my = (e.clientY - r.top) * k;
    let best: Site | null = null;
    let bd = 16;
    for (const s of sites) {
      const dist = Math.hypot(px(s.x) - mx, pz(s.z) - my);
      if (dist < bd) {
        bd = dist;
        best = s;
      }
    }
    if (!best) {
      tip.classList.remove('on');
      return;
    }
    const plot = api.sim.plot(best.id);
    const name = siteName(best.id, best.label);
    tip.textContent = plot ? `${name} · ${t('map.sill', { sill: metres(plot.elev) })} · ${ownerName(api.sim, plot.owner)}` : name;
    tip.style.left = `${((e.clientX - r.left) / r.width) * 100}%`;
    tip.style.top = `${((e.clientY - r.top) / r.height) * 100}%`;
    tip.classList.add('on');
  });
  canvas.addEventListener('mouseleave', () => tip.classList.remove('on'));
  // Repaint labels and legend in the new language if the chart is showing.
  onLangChange(() => {
    if (el.isConnected) refresh();
  });

  return { el, refresh };
}
