import { canvasFont } from '../../../../i18n/src';
import type { Vec2 } from '../game/Types';
import { BOUNDS, PLACES, type Place } from '../world/WorldMap';
import type { MapBlock } from '../world/WorldLayout';
import { paintBlip, paintPlayer, paintWorld, type WorldView } from './MapPainter';
import type { MapState } from './UiApi';

const VIEW: WorldView = { minX: BOUNDS.minX - 14, maxX: 152, minZ: BOUNDS.minZ - 12, maxZ: BOUNDS.maxZ + 12 };
const EMPTY: MapState = { x: 0, z: 0, yaw: 0, discovered: [], markers: [], waypoint: null };
const LABELLED = new Set(['objective', 'quest', 'safehouse', 'shop', 'garage', 'activity']);

/** North-up map of the whole world for the pause menu: labels, markers, waypoint picking. */
export class MapView {
  private readonly g: CanvasRenderingContext2D;
  private blocks: readonly MapBlock[] = [];
  private state: MapState = EMPTY;
  private scale = 1;
  private ox = 0;
  private oz = 0;
  private w = 0;
  private h = 0;
  private hovered: Place | null = null;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly onWaypoint: (pos: Vec2 | null) => void,
    private readonly onHover: (place: Place | null, known: boolean) => void,
  ) {
    this.g = canvas.getContext('2d')!;
    canvas.addEventListener('click', (e) => {
      const p = this.toWorld(e);
      const wp = this.state.waypoint;
      if (wp && Math.hypot(wp.x - p.x, wp.z - p.z) * this.scale < 14) this.setWaypoint(null);
      else this.setWaypoint({ x: clamp(p.x, BOUNDS.minX, BOUNDS.maxX), z: clamp(p.z, BOUNDS.minZ, BOUNDS.maxZ) });
    });
    canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      if (this.state.waypoint) this.setWaypoint(null);
    });
    canvas.addEventListener('mousemove', (e) => {
      const p = this.toWorld(e);
      let best: Place | null = null;
      let bestD = Infinity;
      for (const place of PLACES) {
        const d = Math.hypot(place.x - p.x, place.z - p.z) / Math.max(place.radius, 16);
        if (d < 1 && d < bestD) { bestD = d; best = place; }
      }
      if (best !== this.hovered) {
        this.hovered = best;
        this.onHover(best, best ? this.isKnown(best) : false);
      }
    });
    canvas.addEventListener('mouseleave', () => {
      if (this.hovered) { this.hovered = null; this.onHover(null, false); }
    });
    if ('ResizeObserver' in window) new ResizeObserver(() => this.draw()).observe(canvas);
  }

  get waypoint(): Vec2 | null {
    return this.state.waypoint;
  }

  setBlocks(blocks: readonly MapBlock[]): void {
    this.blocks = blocks;
  }

  setState(state: MapState): void {
    this.state = state;
    this.draw();
  }

  setWaypoint(pos: Vec2 | null): void {
    this.state = { ...this.state, waypoint: pos };
    this.onWaypoint(pos);
    this.draw();
  }

  private isKnown(p: Place): boolean {
    return p.known === true || this.state.discovered.includes(p.id);
  }

  private toWorld(e: MouseEvent): Vec2 {
    const r = this.canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left - this.ox) / this.scale, z: (e.clientY - r.top - this.oz) / this.scale };
  }

  draw(): void {
    const cw = this.canvas.clientWidth, ch = this.canvas.clientHeight;
    if (cw < 8 || ch < 8) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (this.w !== cw || this.h !== ch) {
      this.w = cw;
      this.h = ch;
      this.canvas.width = Math.round(cw * dpr);
      this.canvas.height = Math.round(ch * dpr);
    }
    const spanX = VIEW.maxX - VIEW.minX, spanZ = VIEW.maxZ - VIEW.minZ;
    this.scale = Math.min(cw / spanX, ch / spanZ);
    this.ox = (cw - spanX * this.scale) / 2 - VIEW.minX * this.scale;
    this.oz = (ch - spanZ * this.scale) / 2 - VIEW.minZ * this.scale;
    const g = this.g, s = this.scale;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, cw, ch);
    g.save();
    g.translate(this.ox, this.oz);
    g.scale(s, s);
    paintWorld(g, this.blocks, VIEW);
    g.restore();

    const sx = (x: number) => this.ox + x * s;
    const sz = (z: number) => this.oz + z * s;

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    for (const p of PLACES) {
      const known = this.isKnown(p);
      const x = sx(p.x), y = sz(p.z) - Math.min(18, p.radius * s * 0.5) - 6;
      g.font = canvasFont(`${p.kind === 'town' ? 700 : 600} ${p.kind === 'town' ? 13 : 11}px "Zilla Slab", Georgia, serif`);
      const label = known ? p.name.toUpperCase() : '?';
      g.lineWidth = 3.5;
      g.strokeStyle = 'rgba(21, 6, 7, 0.92)';
      g.strokeText(label, x, y);
      g.fillStyle = known ? (p === this.hovered ? '#FFFFFF' : '#F1EDE7') : '#AF7D7E';
      g.fillText(label, x, y);
    }

    g.font = canvasFont('600 10px "Zilla Slab", Georgia, serif');
    g.textAlign = 'left';
    for (const m of this.state.markers) {
      const x = sx(m.x), y = sz(m.z);
      paintBlip(g, m.kind, x, y, 1.15);
      if (m.label && LABELLED.has(m.kind)) {
        g.lineWidth = 3;
        g.strokeStyle = 'rgba(21, 6, 7, 0.92)';
        g.strokeText(m.label, x + 10, y + 1);
        g.fillStyle = '#D3B9B7';
        g.fillText(m.label, x + 10, y + 1);
      }
    }
    const wp = this.state.waypoint;
    if (wp) {
      g.strokeStyle = 'rgba(241, 237, 231, 0.55)';
      g.lineWidth = 1.5;
      g.setLineDash([5, 5]);
      g.beginPath();
      g.moveTo(sx(this.state.x), sz(this.state.z));
      g.lineTo(sx(wp.x), sz(wp.z));
      g.stroke();
      g.setLineDash([]);
      paintBlip(g, 'waypoint', sx(wp.x), sz(wp.z), 1.3);
    }
    // The camera looks along (-sin yaw, -cos yaw); screen-up is north (-z).
    paintPlayer(g, sx(this.state.x), sz(this.state.z), -this.state.yaw, 1.15);
  }
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}
