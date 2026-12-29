/**
 * The game cards. Each is a tarot card: numeral, an engraved night scene with
 * ONE main motion that loops seamlessly, and the game's real name.
 * Scenes draw in the art window's local coordinates (w × h) for t ∈ [0, 1).
 */
import {
  PALETTE as P, mix, rgba, TAU, ease, rng, sky, grain, disc, mesa, cactus, starfield, starGlyph,
  constellation, stampBorder, observatory, spacedText, fitFont, hatchClip, stampStar, roman,
} from '../../../design/19_mystical-western/primitives.mjs';
import { FONT, roundRectPath } from './lib.mjs';

export const CARD = { W: 360, H: 600, R: 16, art: [24, 62, 312, 400] };

/* ----------------------------------------------------------------- helpers */

function backdrop(g, w, h, { moon = [0.72, 0.24, 30], phase = 0.05, horizon = 0.72, seed = 1, stars = 50, mesaH = 50 } = {}) {
  sky(g, 0, 0, w, h);
  starfield(g, 0, 0, w, h * horizon, { seed: seed + 10, count: stars, alpha: 0.45, max: 1.3, color: P.ash });
  grain(g, 0, 0, w, h, { seed: seed + 3, density: 1.2, alpha: 0.07 });
  if (moon) disc(g, w * moon[0], h * moon[1], moon[2], { phase, glow: 0.14, shadow: P.night });
  mesa(g, -10, w + 10, h * horizon, { seed: seed + 5, height: mesaH, fill: mix(P.dusk, P.wine, 0.35), plateaus: 2, strataAlpha: 0.22, bottom: h });
}

function ground(g, w, h, y, { fill = P.umber, seed = 2 } = {}) {
  const gr = g.createLinearGradient(0, y, 0, h);
  gr.addColorStop(0, fill);
  gr.addColorStop(1, P.ink);
  g.fillStyle = gr;
  g.fillRect(0, y, w, h - y);
  hatchClip(g, (c) => c.rect(0, y, w, h - y), { angle: 0, gap: 5, color: P.wine, alpha: 0.4, bounds: [0, y, w, h - y] });
  grain(g, 0, y, w, h - y, { seed, density: 4, colors: [P.tan, P.saddle], alpha: 0.12 });
}

function figure(g, x, y, s, { fill = P.bone, hat = true, lantern = false, coat = false } = {}) {
  // a small engraved rider/wanderer: hat, coat, legs. (x, y) = feet.
  g.save();
  g.fillStyle = fill;
  g.beginPath();
  g.ellipse(x, y - s * 1.55, s * 0.22, s * 0.24, 0, 0, TAU); // head
  g.fill();
  if (hat) {
    g.fillRect(x - s * 0.42, y - s * 1.74, s * 0.84, s * 0.07);
    g.fillRect(x - s * 0.22, y - s * 1.95, s * 0.44, s * 0.23);
  }
  g.beginPath(); // torso / coat
  g.moveTo(x - s * 0.3, y - s * 1.3);
  g.lineTo(x + s * 0.3, y - s * 1.3);
  g.lineTo(x + (coat ? s * 0.42 : s * 0.24), y - (coat ? s * 0.35 : s * 0.62));
  g.lineTo(x - (coat ? s * 0.42 : s * 0.24), y - (coat ? s * 0.35 : s * 0.62));
  g.closePath();
  g.fill();
  g.fillRect(x - s * 0.22, y - s * 0.66, s * 0.15, s * 0.66);
  g.fillRect(x + s * 0.07, y - s * 0.66, s * 0.15, s * 0.66);
  if (lantern) {
    const lx = x + s * 0.55;
    const ly = y - s * 0.75;
    const halo = g.createRadialGradient(lx, ly, 0, lx, ly, s * 1.6);
    halo.addColorStop(0, rgba(P.rose, 0.55));
    halo.addColorStop(1, rgba(P.rose, 0));
    g.fillStyle = halo;
    g.beginPath();
    g.arc(lx, ly, s * 1.6, 0, TAU);
    g.fill();
    g.fillStyle = P.blush;
    g.fillRect(lx - s * 0.12, ly - s * 0.16, s * 0.24, s * 0.3);
  }
  g.restore();
}

/* ------------------------------------------------------------------ scenes */

const scenes = {
  // XVII The Star — a red stamped formation sways above a bone cannon.
  'mystical-western-space-invaders'(g, w, h, t) {
    backdrop(g, w, h, { moon: null, seed: 3, horizon: 0.84, mesaH: 34, stars: 70 });
    ground(g, w, h, h * 0.86);
    const sway = Math.sin(TAU * t) * 22;
    const bob = (1 - Math.cos(TAU * 2 * t)) * 2;
    const glyph = (x, y, s, row) => {
      // a stamped longhorn skull: mask, horns, eye slots
      g.fillStyle = row === 0 ? P.rose : P.red;
      g.beginPath();
      g.moveTo(x - s, y - s * 0.55);
      g.quadraticCurveTo(x - s * 1.5, y - s * 1.1, x - s * 1.7, y - s * 0.4);
      g.quadraticCurveTo(x - s * 1.2, y - s * 0.6, x - s * 0.7, y - s * 0.2);
      g.lineTo(x - s * 0.45, y + s * 0.75);
      g.lineTo(x + s * 0.45, y + s * 0.75);
      g.lineTo(x + s * 0.7, y - s * 0.2);
      g.quadraticCurveTo(x + s * 1.2, y - s * 0.6, x + s * 1.7, y - s * 0.4);
      g.quadraticCurveTo(x + s * 1.5, y - s * 1.1, x + s, y - s * 0.55);
      g.closePath();
      g.fill();
      g.fillStyle = P.night;
      g.fillRect(x - s * 0.42, y - s * 0.05, s * 0.26, s * 0.2);
      g.fillRect(x + s * 0.16, y - s * 0.05, s * 0.26, s * 0.2);
    };
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) glyph(w * 0.2 + c * w * 0.2 + sway, h * 0.17 + r * 44 + bob, 10, r);
    // adobe bunkers
    for (const bx of [0.22, 0.5, 0.78]) {
      g.fillStyle = P.saddle;
      g.beginPath();
      g.moveTo(w * bx - 22, h * 0.8);
      g.lineTo(w * bx - 22, h * 0.76);
      g.quadraticCurveTo(w * bx, h * 0.72, w * bx + 22, h * 0.76);
      g.lineTo(w * bx + 22, h * 0.8);
      g.fill();
      hatchClip(g, (c) => c.rect(w * bx - 22, h * 0.73, 44, 30), { angle: 0, gap: 3, color: P.wine, alpha: 0.4, bounds: [w * bx - 22, h * 0.73, 44, 30] });
    }
    // the cannon and its standing shot
    const cx = w * 0.5;
    g.fillStyle = P.bone;
    g.fillRect(cx - 18, h * 0.86 - 10, 36, 10);
    g.fillRect(cx - 4, h * 0.86 - 22, 8, 14);
    g.fillStyle = P.rose;
    g.fillRect(cx - 1.5, h * 0.55, 3, 16);
  },

  // XVI The Tower — a frontier town at night; one car drives through.
  'mystical-western-vice'(g, w, h, t) {
    backdrop(g, w, h, { moon: [0.24, 0.17, 26], seed: 7, horizon: 0.6, mesaH: 40 });
    // false-front buildings
    const r = rng(17);
    let x = -6;
    while (x < w) {
      const bw = 44 + r() * 30;
      const bh = 80 + r() * 90;
      const top = h * 0.74 - bh;
      g.fillStyle = r() < 0.5 ? P.mesa : P.umber;
      g.fillRect(x, top, bw - 3, bh);
      g.fillRect(x - 3, top - 6, bw + 3, 6);
      hatchClip(g, (c) => c.rect(x, top, bw - 3, bh), { angle: 0, gap: 4, color: P.wine, alpha: 0.35, bounds: [x, top, bw, bh] });
      for (let wy = top + 12; wy < h * 0.7 - 10; wy += 22)
        for (let wx = x + 8; wx < x + bw - 14; wx += 16) {
          g.fillStyle = r() < 0.45 ? P.rose : P.night;
          g.globalAlpha = 0.85;
          g.fillRect(wx, wy, 7, 10);
          g.globalAlpha = 1;
        }
      x += bw;
    }
    // water tower
    g.fillStyle = P.ink;
    g.fillRect(w * 0.78, h * 0.18, 34, 28);
    g.beginPath();
    g.moveTo(w * 0.78 - 4, h * 0.18);
    g.lineTo(w * 0.78 + 17, h * 0.13);
    g.lineTo(w * 0.78 + 38, h * 0.18);
    g.fill();
    g.fillRect(w * 0.78 + 4, h * 0.18 + 28, 3, 60);
    g.fillRect(w * 0.78 + 27, h * 0.18 + 28, 3, 60);
    // street
    ground(g, w, h, h * 0.74, { fill: P.mesa });
    g.fillStyle = P.tan;
    g.globalAlpha = 0.35;
    for (let dx = 0; dx < w; dx += 40) g.fillRect(dx, h * 0.86, 22, 2);
    g.globalAlpha = 1;
    // the car — enters right, passes centre at t = 0, wraps while off-screen
    const range = w + 220;
    const cxp = w * 0.5 - (((t + 0.5) % 1) - 0.5) * range;
    const cy = h * 0.83;
    const beam = g.createLinearGradient(cxp - 40, 0, cxp - 150, 0);
    beam.addColorStop(0, rgba(P.blush, 0.5));
    beam.addColorStop(1, rgba(P.blush, 0));
    g.fillStyle = beam;
    g.beginPath();
    g.moveTo(cxp - 40, cy - 12);
    g.lineTo(cxp - 160, cy - 26);
    g.lineTo(cxp - 160, cy + 10);
    g.closePath();
    g.fill();
    g.fillStyle = P.bone;
    g.beginPath();
    g.moveTo(cxp - 44, cy);
    g.lineTo(cxp - 40, cy - 12);
    g.lineTo(cxp - 16, cy - 14);
    g.lineTo(cxp - 4, cy - 26);
    g.lineTo(cxp + 24, cy - 26);
    g.lineTo(cxp + 36, cy - 14);
    g.lineTo(cxp + 46, cy - 12);
    g.lineTo(cxp + 46, cy);
    g.closePath();
    g.fill();
    g.fillStyle = P.night;
    g.fillRect(cxp - 1, cy - 23, 11, 8);
    g.fillRect(cxp + 13, cy - 23, 11, 8);
    g.fillStyle = P.ink;
    for (const wx of [cxp - 26, cxp + 30]) { g.beginPath(); g.arc(wx, cy, 7, 0, TAU); g.fill(); }
    g.fillStyle = P.red;
    g.fillRect(cxp + 44, cy - 10, 3, 4);
  },

  // XII The Hanged Man — inside the lens, a fallen slab rises back into the bridge.
  unfall(g, w, h, t) {
    backdrop(g, w, h, { moon: [0.18, 0.15, 18], seed: 12, horizon: 0.5, mesaH: 46, stars: 60 });
    // chasm walls
    g.fillStyle = P.umber;
    g.fillRect(0, h * 0.5, w * 0.24, h * 0.5);
    g.fillRect(w * 0.76, h * 0.5, w * 0.24, h * 0.5);
    hatchClip(g, (c) => { c.rect(0, h * 0.5, w * 0.24, h * 0.5); c.rect(w * 0.76, h * 0.5, w * 0.24, h * 0.5); }, { angle: 0.9, gap: 5, color: P.wine, alpha: 0.5, bounds: [0, h * 0.5, w, h * 0.5] });
    // bridge planks
    const by = h * 0.5;
    const plank = (x, y, rot = 0) => {
      g.save();
      g.translate(x, y);
      g.rotate(rot);
      g.fillStyle = P.saddle;
      g.fillRect(-15, -5, 30, 10);
      g.strokeStyle = P.wine;
      g.strokeRect(-15, -5, 30, 10);
      g.restore();
    };
    for (let i = 0; i < 9; i++) if (i !== 4) plank(w * 0.12 + i * 31, by);
    // the lens: a carved ring around the missing plank; inside, time runs back
    const lx = w * 0.12 + 4 * 31;
    const back = ease(Math.abs(Math.sin(Math.PI * t))); // 0 in place → 1 fallen → 0
    const fall = back * h * 0.32;
    g.save();
    g.beginPath();
    g.arc(lx, by + 30, 64, 0, TAU);
    g.fillStyle = rgba(P.rose, 0.08);
    g.fill();
    g.restore();
    plank(lx, by + fall, back * 0.9);
    g.strokeStyle = P.rose;
    g.lineWidth = 2;
    g.beginPath();
    g.arc(lx, by + 30, 64, 0, TAU);
    g.stroke();
    g.setLineDash([2, 4]);
    g.lineWidth = 1;
    g.beginPath();
    g.arc(lx, by + 30, 56, 0, TAU);
    g.stroke();
    g.setLineDash([]);
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU;
      g.beginPath();
      g.moveTo(lx + Math.cos(a) * 64, by + 30 + Math.sin(a) * 64);
      g.lineTo(lx + Math.cos(a) * 70, by + 30 + Math.sin(a) * 70);
      g.stroke();
    }
    // Ilo with her lantern, walking toward the gap
    figure(g, w * 0.3, by - 5, 22, { fill: P.bone, hat: false, lantern: true, coat: true });
    // the lighthouse far right
    g.fillStyle = P.bone;
    g.beginPath();
    g.moveTo(w * 0.86, by - 5);
    g.lineTo(w * 0.875, by - 70);
    g.lineTo(w * 0.905, by - 70);
    g.lineTo(w * 0.92, by - 5);
    g.fill();
    stampStar(g, w * 0.89, by - 80, 7, { fill: P.rose, edge: P.bone });
  },

  // VII The Chariot — a tank on the ledge sweeps its turret across the depot.
  'mystical-western-tanks'(g, w, h, t) {
    backdrop(g, w, h, { moon: [0.78, 0.14, 22], seed: 21, horizon: 0.55, mesaH: 50 });
    ground(g, w, h, h * 0.62, { fill: P.mesa });
    // crates
    for (const [cx, cy, s] of [[0.12, 0.6, 26], [0.2, 0.6, 20], [0.86, 0.62, 30]]) {
      g.fillStyle = P.saddle;
      g.fillRect(w * cx - s / 2, h * cy - s, s, s);
      g.strokeStyle = P.wine;
      g.strokeRect(w * cx - s / 2, h * cy - s, s, s);
      g.beginPath();
      g.moveTo(w * cx - s / 2, h * cy - s);
      g.lineTo(w * cx + s / 2, h * cy);
      g.stroke();
    }
    // enemy tank, distant, red
    const ex = w * 0.72;
    const ey = h * 0.6;
    g.fillStyle = P.red;
    g.fillRect(ex - 18, ey - 8, 36, 8);
    g.fillRect(ex - 10, ey - 15, 18, 8);
    g.fillRect(ex - 24, ey - 13, 14, 3);
    // player tank
    const px = w * 0.38;
    const py = h * 0.84;
    g.fillStyle = P.ink;
    g.fillRect(px - 62, py - 10, 124, 18);
    for (let k = -54; k <= 54; k += 18) { g.fillStyle = P.smoke; g.beginPath(); g.arc(px + k, py, 7, 0, TAU); g.fill(); }
    g.fillStyle = P.bone;
    g.beginPath();
    g.moveTo(px - 66, py - 10);
    g.lineTo(px - 54, py - 34);
    g.lineTo(px + 56, py - 34);
    g.lineTo(px + 68, py - 10);
    g.closePath();
    g.fill();
    hatchClip(g, (c) => { c.moveTo(px - 66, py - 10); c.lineTo(px - 54, py - 34); c.lineTo(px + 56, py - 34); c.lineTo(px + 68, py - 10); c.closePath(); }, { angle: 0, gap: 3, color: P.saddle, alpha: 0.6, bounds: [px - 70, py - 36, 140, 28] });
    // turret sweeps — aimed at the enemy at t = 0
    const aim = Math.atan2(ey - 11 - (py - 44), ex - px);
    const ang = aim - (1 - Math.cos(TAU * t)) * 0.32;
    g.save();
    g.translate(px, py - 44);
    g.rotate(ang);
    g.fillStyle = P.bone;
    g.fillRect(0, -4, 84, 8);
    g.fillRect(80, -6, 10, 12);
    g.restore();
    g.fillStyle = P.bone;
    g.beginPath();
    g.ellipse(px, py - 40, 30, 14, 0, Math.PI, 0);
    g.fill();
    g.fillStyle = P.red;
    g.fillRect(px - 4, py - 50, 8, 4);
  },

  // 0 The Fool — Vee hops beneath a stamped star.
  'mystical-western-jump'(g, w, h, t) {
    backdrop(g, w, h, { moon: [0.2, 0.16, 22], seed: 30, horizon: 0.68, mesaH: 40 });
    cactus(g, w * 0.88, h * 0.7, 40, { fill: P.ink });
    // adobe platforms
    const plat = (x, y, pw) => {
      g.fillStyle = P.saddle;
      g.fillRect(x, y, pw, 18);
      g.fillStyle = P.wine;
      g.fillRect(x, y + 18, pw, 6);
      hatchClip(g, (c) => c.rect(x, y, pw, 18), { angle: 0, gap: 4, color: P.wine, alpha: 0.35, bounds: [x, y, pw, 18] });
    };
    plat(w * 0.08, h * 0.78, 110);
    plat(w * 0.56, h * 0.64, 100);
    ground(g, w, h, h * 0.9);
    // star at the apex
    const sx = w * 0.3;
    const sy = h * 0.34;
    const halo = g.createRadialGradient(sx, sy, 0, sx, sy, 36);
    halo.addColorStop(0, rgba(P.rose, 0.5));
    halo.addColorStop(1, rgba(P.rose, 0));
    g.fillStyle = halo;
    g.beginPath();
    g.arc(sx, sy, 36, 0, TAU);
    g.fill();
    stampStar(g, sx, sy, 15, { fill: P.rose, edge: P.bone });
    // Vee: apex at t = 0, lands at t = 0.5
    const u = (t + 0.5) % 1;
    const hop = Math.sin(Math.PI * u);
    const fy = h * 0.78 - hop * (h * 0.78 - sy - 46);
    const squash = 1 - (1 - hop) * 0.12;
    g.save();
    g.translate(sx, fy);
    g.scale(1 / squash, squash);
    figure(g, 0, 0, 22, { fill: P.bone, hat: true });
    g.restore();
  },

  // X Wheel of Fortune — the highway runs to the horizon; the Spine gate waits.
  'mystical-western-overdrive'(g, w, h, t) {
    const hz = h * 0.5;
    backdrop(g, w, h, { moon: [0.5, 0.3, 30], seed: 41, horizon: 0.5, mesaH: 38, stars: 60 });
    ground(g, w, h, hz, { fill: P.umber });
    const vx = w / 2;
    // road
    g.fillStyle = P.mesa;
    g.beginPath();
    g.moveTo(vx - 6, hz);
    g.lineTo(vx + 6, hz);
    g.lineTo(w + 40, h);
    g.lineTo(-40, h);
    g.closePath();
    g.fill();
    g.strokeStyle = P.tan;
    g.lineWidth = 2;
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(vx + s * 6, hz); g.lineTo(vx + s * (w / 2 + 40), h); g.stroke(); }
    // centre dashes: z-space scroll, seamless (one dash period per loop)
    g.fillStyle = P.bone;
    for (let k = 0; k < 10; k++) {
      const z0 = (k + t) / 10; // 0 near horizon → 1 near viewer
      const z1 = z0 + 0.035;
      const y0 = hz + (h - hz) * z0 * z0;
      const y1 = hz + (h - hz) * Math.min(1, z1 * z1);
      const w0 = 1 + z0 * 7;
      g.globalAlpha = 0.25 + 0.75 * z0;
      g.fillRect(vx - w0 / 2, y0, w0, Math.max(1, y1 - y0));
    }
    g.globalAlpha = 1;
    // Spine gate: stamped red arch on the horizon
    const gy = hz + 18;
    g.strokeStyle = P.red;
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(vx - 34, gy);
    g.lineTo(vx - 34, gy - 26);
    g.arc(vx, gy - 26, 34, Math.PI, 0);
    g.lineTo(vx + 34, gy);
    g.stroke();
    stampStar(g, vx, gy - 66, 6, { fill: P.rose, edge: P.bone });
    // the player's car from behind
    const cy = h * 0.88;
    g.fillStyle = P.bone;
    g.beginPath();
    g.moveTo(vx - 46, cy);
    g.lineTo(vx - 40, cy - 22);
    g.lineTo(vx - 26, cy - 40);
    g.lineTo(vx + 26, cy - 40);
    g.lineTo(vx + 40, cy - 22);
    g.lineTo(vx + 46, cy);
    g.closePath();
    g.fill();
    g.fillStyle = P.night;
    g.fillRect(vx - 22, cy - 36, 44, 12);
    g.fillStyle = P.red;
    g.fillRect(vx - 40, cy - 18, 18, 5);
    g.fillRect(vx + 22, cy - 18, 18, 5);
    g.fillStyle = P.ink;
    g.fillRect(vx - 44, cy, 16, 8);
    g.fillRect(vx + 28, cy, 16, 8);
    // two rival tail lights far ahead
    g.fillStyle = P.red;
    g.fillRect(vx - 22, hz + 40, 4, 2);
    g.fillRect(vx - 14, hz + 40, 4, 2);
    g.fillRect(vx + 12, hz + 26, 3, 2);
    g.fillRect(vx + 18, hz + 26, 3, 2);
  },

  // XXI The World — the room turns a quarter; walls become floors.
  'paradox-room'(g, w, h, t) {
    sky(g, 0, 0, w, h);
    starfield(g, 0, 0, w, h, { seed: 55, count: 70, alpha: 0.4, max: 1.2, color: P.ash });
    grain(g, 0, 0, w, h, { seed: 56, density: 1.2, alpha: 0.07 });
    const cx = w / 2;
    const cy = h * 0.5;
    const S = 92;
    const a = ease(t) * (Math.PI / 2) + Math.PI / 4; // quarter turn per loop
    const tilt = 0.42;
    const P3 = (x, y, z) => {
      const rx = x * Math.cos(a) - z * Math.sin(a);
      const rz = x * Math.sin(a) + z * Math.cos(a);
      return [cx + rx, cy + y * Math.cos(tilt) - rz * Math.sin(tilt) * 0.9, rz];
    };
    const V = [];
    for (const x of [-S, S]) for (const y of [-S, S]) for (const z of [-S, S]) V.push(P3(x, y, z));
    const faces = [
      [0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5],
    ];
    // Open room: the floor plus whichever walls face away from us. Shading follows
    // each wall's normal, so the quarter turn is continuous and seamless.
    const walls = [
      [[0, 1, 3, 2], [-1, 0]], [[4, 5, 7, 6], [1, 0]], [[0, 2, 6, 4], [0, -1]], [[1, 3, 7, 5], [0, 1]],
    ];
    const paint = (f, fill, angle) => {
      const path = (c2) => { c2.moveTo(V[f[0]][0], V[f[0]][1]); for (const i of f.slice(1)) c2.lineTo(V[i][0], V[i][1]); c2.closePath(); };
      g.fillStyle = fill;
      g.beginPath();
      path(g);
      g.fill();
      const xs = f.map((i) => V[i][0]);
      const ys = f.map((i) => V[i][1]);
      hatchClip(g, path, { angle, gap: 5, color: P.wine, alpha: 0.35, bounds: [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)] });
      const m = f.map((i) => V[i]);
      const mx = m.reduce((s2, p) => s2 + p[0], 0) / 4;
      const my = m.reduce((s2, p) => s2 + p[1], 0) / 4;
      g.fillStyle = P.night;
      g.beginPath();
      m.forEach((p, k) => (k ? g.lineTo : g.moveTo).call(g, mx + (p[0] - mx) * 0.28, my + (p[1] - my) * 0.28));
      g.closePath();
      g.fill();
    };
    paint([2, 3, 7, 6], P.saddle, Math.PI / 2);
    for (const [f, [nx, nz]] of walls) {
      const facing = nx * Math.sin(a) + nz * Math.cos(a);
      if (facing > 0.001) paint(f, mix(P.saddle, P.tan, Math.min(1, facing)), 0);
    }
    g.strokeStyle = P.bone;
    g.lineWidth = 1.5;
    for (const [i, j] of [[0, 1], [1, 3], [3, 2], [2, 0], [4, 5], [5, 7], [7, 6], [6, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) {
      g.beginPath();
      g.moveTo(V[i][0], V[i][1]);
      g.lineTo(V[j][0], V[j][1]);
      g.stroke();
    }
    // the lantern-bearer, steady at the centre of the turn
    figure(g, cx, cy + 34, 20, { fill: P.bone, hat: false, lantern: true });
    stampStar(g, cx, h * 0.1, 8, { fill: P.rose, edge: P.bone });
    stampStar(g, w * 0.1, h * 0.88, 6, { fill: P.rose, edge: P.bone });
  },

  // XVIII The Moon — rain over Kestrel Bay; a lamp and a wanted notice.
  'ghost-signal'(g, w, h, t) {
    backdrop(g, w, h, { moon: [0.74, 0.14, 24], phase: 0.62, seed: 61, horizon: 0.58, mesaH: 30, stars: 30 });
    // the bay
    g.fillStyle = P.dusk;
    g.fillRect(0, h * 0.58, w, h * 0.08);
    g.strokeStyle = P.saddle;
    g.globalAlpha = 0.35;
    for (let y = h * 0.59; y < h * 0.66; y += 5) { g.beginPath(); g.moveTo(w * 0.62, y); g.lineTo(w * 0.86, y); g.stroke(); }
    g.globalAlpha = 1;
    // building wall with a notice
    g.fillStyle = P.mesa;
    g.fillRect(0, h * 0.3, w * 0.44, h * 0.6);
    hatchClip(g, (c) => c.rect(0, h * 0.3, w * 0.44, h * 0.6), { angle: 0, gap: 6, color: P.wine, alpha: 0.5, bounds: [0, h * 0.3, w * 0.44, h * 0.6] });
    g.fillStyle = P.tan;
    g.fillRect(w * 0.1, h * 0.4, 70, 92);
    g.fillStyle = P.wine;
    g.font = `13px ${FONT.title}`;
    g.textAlign = 'center';
    g.fillText('WANTED', w * 0.1 + 35, h * 0.4 + 18);
    g.fillStyle = P.saddle;
    g.beginPath();
    g.arc(w * 0.1 + 35, h * 0.4 + 46, 14, 0, TAU);
    g.fill();
    for (let k = 0; k < 3; k++) g.fillRect(w * 0.1 + 12, h * 0.4 + 68 + k * 7, 46, 2);
    g.textAlign = 'left';
    ground(g, w, h, h * 0.9, { fill: P.mesa });
    // lamp post
    const lx = w * 0.62;
    g.fillStyle = P.ink;
    g.fillRect(lx - 3, h * 0.36, 6, h * 0.54);
    g.fillRect(lx - 16, h * 0.36, 32, 4);
    const halo = g.createRadialGradient(lx, h * 0.39, 0, lx, h * 0.39, 90);
    halo.addColorStop(0, rgba(P.rose, 0.45));
    halo.addColorStop(1, rgba(P.rose, 0));
    g.fillStyle = halo;
    g.beginPath();
    g.arc(lx, h * 0.39, 90, 0, TAU);
    g.fill();
    g.fillStyle = P.blush;
    g.fillRect(lx - 7, h * 0.37, 14, 16);
    // the detective in a long coat
    figure(g, w * 0.76, h * 0.9, 34, { fill: P.bone, coat: true });
    // rain: each drop advances exactly one period per loop
    const r = rng(77);
    g.strokeStyle = P.ash;
    g.lineWidth = 1;
    for (let k = 0; k < 90; k++) {
      const x0 = r() * (w + 40) - 20;
      const y0 = r() * h;
      const y = (y0 + t * h) % h;
      g.globalAlpha = 0.25 + r() * 0.35;
      g.beginPath();
      g.moveTo(x0 + y * 0.12, y);
      g.lineTo(x0 + y * 0.12 + 2, y + 12);
      g.stroke();
    }
    g.globalAlpha = 1;
  },

  // IX The Hermit — a guard's lantern sweeps; the operative waits in shadow.
  'blackout-protocol'(g, w, h, t) {
    sky(g, 0, 0, w, h, { deep: P.ink, top: P.night, bottom: P.night });
    grain(g, 0, 0, w, h, { seed: 70, density: 1.4, alpha: 0.07 });
    // floor plan, engraved, top-down
    g.strokeStyle = P.wine;
    g.lineWidth = 1;
    g.globalAlpha = 0.6;
    for (let x = 0; x < w; x += 26) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y < h; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.globalAlpha = 1;
    const wall = (x, y, ww, hh) => {
      g.fillStyle = P.mesa;
      g.fillRect(x, y, ww, hh);
      hatchClip(g, (c) => c.rect(x, y, ww, hh), { angle: 0.8, gap: 4, color: P.ember, alpha: 0.45, bounds: [x, y, ww, hh] });
    };
    wall(0, h * 0.1, w * 0.62, 14);
    wall(w * 0.62 - 14, h * 0.1, 14, h * 0.32);
    wall(w * 0.2, h * 0.62, w * 0.8, 14);
    wall(0, h * 0.84, w * 0.5, 14);
    // crates (cover)
    g.fillStyle = P.saddle;
    g.fillRect(w * 0.18, h * 0.42, 36, 36);
    g.strokeStyle = P.wine;
    g.strokeRect(w * 0.18, h * 0.42, 36, 36);
    // the lantern cone: points away from the crate at t = 0
    const gx = w * 0.72;
    const gy = h * 0.48;
    const dir = Math.PI * 0.15 + Math.sin(TAU * t) * 0.85;
    const cone = g.createRadialGradient(gx, gy, 6, gx, gy, 200);
    cone.addColorStop(0, rgba(P.red, 0.55));
    cone.addColorStop(1, rgba(P.red, 0));
    g.fillStyle = cone;
    g.beginPath();
    g.moveTo(gx, gy);
    g.arc(gx, gy, 200, dir - 0.38, dir + 0.38);
    g.closePath();
    g.fill();
    // guard (red) and operative (bone)
    g.fillStyle = P.red;
    g.beginPath(); g.arc(gx, gy, 11, 0, TAU); g.fill();
    g.fillStyle = P.blush;
    g.beginPath(); g.arc(gx + Math.cos(dir) * 12, gy + Math.sin(dir) * 12, 4, 0, TAU); g.fill();
    g.fillStyle = P.bone;
    g.beginPath(); g.arc(w * 0.12, h * 0.48, 9, 0, TAU); g.fill();
    g.strokeStyle = P.bone;
    g.globalAlpha = 0.5;
    g.setLineDash([2, 4]);
    g.beginPath(); g.arc(w * 0.12, h * 0.48, 16, 0, TAU); g.stroke();
    g.setLineDash([]);
    g.globalAlpha = 1;
    // hackable terminal and keycard: rose stamped markers
    stampStar(g, w * 0.44, h * 0.74, 9, { fill: P.rose, edge: P.bone, points: 4, inner: 0.4, rot: 0 });
    stampStar(g, w * 0.84, h * 0.24, 9, { fill: P.rose, edge: P.bone, points: 4, inner: 0.4, rot: 0 });
    // the hermit's moon, a quarter, in the corner
    disc(g, w * 0.88, h * 0.9, 16, { phase: 0.75, glow: 0.1, shadow: P.night });
  },

  // XIV Temperance — the Shelf at the turn of the tide: stilt houses over the wet mud,
  // a banded tide pole, the moon that pulls the water. The tide comes in over the mud and goes out again.
  tidewrit(g, w, h, t) {
    sky(g, 0, 0, w, h);
    starfield(g, 0, 0, w, h * 0.55, { seed: 141, count: 60, alpha: 0.45, max: 1.3, color: P.ash });
    grain(g, 0, 0, w, h, { seed: 143, density: 1.2, alpha: 0.07 });
    disc(g, w * 0.26, h * 0.2, 28, { phase: 0.05, glow: 0.16, shadow: P.night });
    // far headland and its light
    mesa(g, w * 0.55, w + 10, h * 0.5, { seed: 145, height: 34, fill: mix(P.dusk, P.wine, 0.35), plateaus: 1, strataAlpha: 0.22, bottom: h * 0.52 });
    g.fillStyle = P.bone;
    g.fillRect(w * 0.86, h * 0.5 - 52, 6, 20);
    g.fillStyle = rgba(P.bone, 0.18);
    g.beginPath();
    g.moveTo(w * 0.86 + 3, h * 0.5 - 46);
    g.lineTo(w * 0.36, h * 0.5 - 70);
    g.lineTo(w * 0.36, h * 0.5 - 40);
    g.fill();
    // the sea: flat water, then mud the ebb has left
    const sea = h * 0.52;
    const mud = h * 0.7;
    const sg = g.createLinearGradient(0, sea, 0, mud);
    sg.addColorStop(0, mix(P.dusk, P.night, 0.4));
    sg.addColorStop(1, mix(P.night, P.wine, 0.25));
    g.fillStyle = sg;
    g.fillRect(0, sea, w, mud - sea);
    g.strokeStyle = rgba(P.bone, 0.35);
    for (let i = 0; i < 9; i++) {
      const y = sea + 6 + i * ((mud - sea) / 9);
      const x0 = (i * 53) % w;
      g.beginPath();
      g.moveTo(x0, y);
      g.lineTo(Math.min(w, x0 + 30 + (i % 3) * 22), y);
      g.stroke();
    }
    ground(g, w, h, mud, { seed: 146 });
    const flood = ((1 - Math.cos(TAU * t)) / 2) * h * 0.135;
    if (flood > 0.5) {
      const edge = (x) => mud + flood + Math.sin(x * 0.045) * Math.min(3, flood * 0.2);
      g.fillStyle = mix(P.night, P.wine, 0.25);
      g.beginPath();
      g.moveTo(0, mud);
      for (let x = 0; x <= w; x += 6) g.lineTo(x, edge(x));
      g.lineTo(w, mud);
      g.fill();
      g.strokeStyle = rgba(P.bone, 0.55);
      g.lineWidth = 1.5;
      g.beginPath();
      for (let x = 0; x <= w; x += 6) (x ? g.lineTo(x, edge(x)) : g.moveTo(x, edge(x)));
      g.stroke();
      g.lineWidth = 1;
    }
    // moon road on the water
    g.fillStyle = rgba(P.bone, 0.25);
    for (let i = 0; i < 7; i++) g.fillRect(w * 0.26 - 14 + (i % 2) * 6, sea + 4 + i * 9, 28 - i * 2, 2);
    // the boardwalk and three stilt houses
    const deck = h * 0.62;
    g.fillStyle = P.ink;
    g.fillRect(0, deck, w, 4);
    for (let x = 6; x < w; x += 22) g.fillRect(x, deck, 3, mud - deck + 10);
    const houses = [[0.16, 46, 30], [0.5, 54, 36], [0.78, 40, 26]];
    for (const [fx, hw, hh] of houses) {
      const x = w * fx;
      const top = deck - 12 - hh;
      g.fillStyle = mix(P.ink, P.wine, 0.35);
      g.fillRect(x - hw / 2, top, hw, hh);
      g.fillStyle = P.ink;
      g.beginPath();
      g.moveTo(x - hw / 2 - 5, top);
      g.lineTo(x, top - hh * 0.55);
      g.lineTo(x + hw / 2 + 5, top);
      g.fill();
      for (const sx of [-hw / 2 + 3, 0, hw / 2 - 5]) g.fillRect(x + sx, deck - 12, 3, mud - deck + 22);
      g.fillRect(x - hw / 2 - 4, deck - 13, hw + 8, 3);
      g.fillStyle = P.rose;
      g.fillRect(x + hw * 0.12, top + hh * 0.35, 7, 9);
    }
    // the tide pole, banded by the metre
    const px = w * 0.66;
    for (let i = 0; i < 9; i++) {
      g.fillStyle = i % 2 ? P.red : P.bone;
      g.fillRect(px, h * 0.86 - i * 12, 5, 12);
    }
    stampStar(g, px + 2.5, h * 0.86 - 112, 6, { fill: P.rose, edge: P.bone });
    // pools the ebb left behind, reflecting the moon
    g.fillStyle = rgba(P.bone, 0.14);
    for (const [x, y, rx] of [[0.2, 0.8, 26], [0.42, 0.9, 34], [0.86, 0.84, 22]]) {
      g.beginPath();
      g.ellipse(w * x, h * y, rx, 3.5, 0, 0, TAU);
      g.fill();
    }
    // the wanderer with her lantern, on the mud
    figure(g, w * 0.34, h * 0.86, 22, { lantern: true, coat: true });
  },

  // XX Judgement — the stalled dusk over a bell tower whose dial holds the Hand at XII.
  skyhinge(g, w, h, t) {
    sky(g, 0, 0, w, h, { deep: P.ink, top: P.night, bottom: mix(P.dusk, P.ember, 0.35) });
    starfield(g, 0, 0, w, h * 0.5, { seed: 151, count: 55, alpha: 0.4, max: 1.3, color: P.ash });
    grain(g, 0, 0, w, h, { seed: 153, density: 1.1, alpha: 0.07 });
    // the sun, held half under the horizon for nine hundred years
    const hy = h * 0.74;
    const glow = g.createRadialGradient(w * 0.5, hy, 0, w * 0.5, hy, w * 0.6);
    glow.addColorStop(0, rgba(P.rose, 0.55));
    glow.addColorStop(1, rgba(P.rose, 0));
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
    g.fillStyle = P.rose;
    g.beginPath();
    g.arc(w * 0.5, hy, 34, Math.PI, TAU);
    g.fill();
    mesa(g, -10, w * 0.42, hy, { seed: 155, height: 30, fill: mix(P.dusk, P.wine, 0.4), plateaus: 1, strataAlpha: 0.2, bottom: hy + 4 });
    ground(g, w, h, hy, { seed: 156 });
    // the tower
    const tx = w * 0.62;
    const tw = 74;
    const top = h * 0.2;
    g.fillStyle = P.ink;
    g.fillRect(tx - tw / 2, top + 60, tw, hy - top - 60);
    g.beginPath();
    g.moveTo(tx - tw / 2 - 8, top + 62);
    g.lineTo(tx, top - 26);
    g.lineTo(tx + tw / 2 + 8, top + 62);
    g.fill();
    // the dial, the Hand on XII
    const dy = top + 104;
    g.fillStyle = P.bone;
    g.beginPath();
    g.arc(tx, dy, 27, 0, TAU);
    g.fill();
    g.strokeStyle = P.wine;
    g.lineWidth = 2;
    g.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      g.fillStyle = i === 0 ? P.red : P.wine;
      g.beginPath();
      g.arc(tx + Math.sin(a) * 20, dy - Math.cos(a) * 20, i === 0 ? 3.2 : 2, 0, TAU);
      g.fill();
    }
    g.strokeStyle = P.ink;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(tx, dy + 4);
    g.lineTo(tx, dy - 18);
    g.stroke();
    // the belfry and its bell, mid-swing
    g.fillStyle = mix(P.wine, P.ink, 0.3);
    g.fillRect(tx - 22, top + 18, 44, 36);
    g.save();
    g.translate(tx, top + 22);
    g.rotate(-0.28 * Math.cos(TAU * t));
    g.fillStyle = P.tan;
    g.beginPath();
    g.moveTo(-5, 0);
    g.quadraticCurveTo(-12, 6, -14, 26);
    g.lineTo(14, 26);
    g.quadraticCurveTo(12, 6, 5, 0);
    g.closePath();
    g.fill();
    g.fillStyle = P.ink;
    g.beginPath();
    g.arc(0, 28, 3, 0, TAU);
    g.fill();
    g.restore();
    // sound rings going out toward the dawn
    g.strokeStyle = rgba(P.bone, 0.08 + 0.32 * Math.cos(TAU * t) ** 2);
    g.lineWidth = 1.4;
    for (const r of [44, 62, 82]) {
      g.beginPath();
      g.arc(tx, top + 40, r, -0.9, 0.2);
      g.stroke();
    }
    stampStar(g, w * 0.18, h * 0.16, 7, { fill: P.rose, edge: P.bone });
    // the ringer on the rope
    figure(g, w * 0.3, hy + 2, 22, { coat: true });
  },

  // XIX The Sun — the swarm circles; the Bulwark Field holds.
  'void-survivor'(g, w, h, t) {
    sky(g, 0, 0, w, h, { deep: P.ink, top: P.night, bottom: P.night });
    starfield(g, 0, 0, w, h * 1.4, { seed: 81, count: 90, alpha: 0.35, max: 1.2, color: P.ash });
    const cx = w / 2;
    const cy = h * 0.52;
    // quiet chart rings
    g.strokeStyle = P.quiet;
    g.lineWidth = 1;
    for (const r of [60, 100, 140, 180]) { g.globalAlpha = 0.6; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); }
    g.globalAlpha = 1;
    constellation(g, [[w * 0.12, h * 0.12], [w * 0.22, h * 0.07], [w * 0.3, h * 0.15]], { color: P.quiet, node: P.ash, alpha: 0.7, nodeR: 1.6 });
    // swarm: each ring holds n evenly spaced marks and turns by 2π/n per loop
    const rings = [[150, 18, 1, 5], [118, 14, -1, 6], [196, 22, -1, 4]];
    for (const [r, n, d, s] of rings) {
      for (let k = 0; k < n; k++) {
        const a = (k / n) * TAU + d * t * (TAU / n);
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        g.fillStyle = k % 3 === 0 ? P.ember : P.red;
        g.beginPath();
        g.moveTo(x, y - s);
        g.lineTo(x + s, y);
        g.lineTo(x, y + s);
        g.lineTo(x - s, y);
        g.fill();
      }
    }
    // Bulwark Field: carved ring
    g.strokeStyle = P.rose;
    g.lineWidth = 3;
    g.beginPath(); g.arc(cx, cy, 70, 0, TAU); g.stroke();
    g.lineWidth = 1;
    g.setLineDash([3, 4]);
    g.beginPath(); g.arc(cx, cy, 62, 0, TAU); g.stroke();
    g.setLineDash([]);
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * TAU;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * 70, cy + Math.sin(a) * 70);
      g.lineTo(cx + Math.cos(a) * 78, cy + Math.sin(a) * 78);
      g.stroke();
    }
    // shards
    for (const [x, y] of [[0.2, 0.74], [0.82, 0.3], [0.74, 0.86], [0.16, 0.34]]) stampStar(g, w * x, h * y, 7, { fill: P.rose, edge: P.bone });
    // the survivor
    disc(g, cx, cy, 16, { face: P.bone, rim: P.ember, rings: 1, hatch: false, glow: 0.3 });
  },
  saltcrown(g, w, h, t) {
    backdrop(g, w, h, { moon: [0.74, 0.2, 34], horizon: 0.64, seed: 191, mesaH: 26 });
    const hy = h * 0.66;
    g.fillStyle = mix(P.night, P.ink, 0.4);
    g.fillRect(0, hy, w, h - hy);
    // the ship rides the swell, heeling as each sea passes under her
    const roll = 0.06 * Math.sin(TAU * t), lift = 5 * Math.sin(TAU * t + 1.4);
    g.save();
    g.translate(w * 0.48, hy + 6 + lift);
    g.rotate(roll);
    g.fillStyle = P.ink;
    g.strokeStyle = P.bone;
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(-92, -30); g.lineTo(-62, -30); g.lineTo(-58, -14); g.lineTo(78, -18); g.lineTo(100, -34);
    g.quadraticCurveTo(82, 22, 40, 26); g.lineTo(-58, 26); g.quadraticCurveTo(-86, 12, -92, -30);
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = P.red;
    g.fillRect(-72, -4, 144, 7);
    g.fillStyle = P.ember;
    for (let x = -56; x <= 56; x += 22) g.fillRect(x, -3, 6, 5);
    for (const [x, top, half] of [[-34, -170, 34], [30, -194, 42]]) {
      g.strokeStyle = P.tan;
      g.lineWidth = 3;
      g.beginPath(); g.moveTo(x, -16); g.lineTo(x, top); g.stroke();
      for (const [a, b, k] of [[top + 18, top + 74, 0.72], [top + 82, -38, 1]]) {
        g.fillStyle = mix(P.bone, P.tan, 0.25);
        g.beginPath();
        g.moveTo(x - half * k, a);
        g.lineTo(x + half * k, a);
        g.quadraticCurveTo(x + half * k + 14, (a + b) / 2, x + half * k + 4, b);
        g.quadraticCurveTo(x, b - 12, x - half * k + 4, b);
        g.quadraticCurveTo(x - half * k + 16, (a + b) / 2, x - half * k, a);
        g.fill();
      }
    }
    g.strokeStyle = P.tan;
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(82, -24); g.lineTo(142, -58); g.moveTo(30, -194); g.lineTo(142, -58); g.moveTo(-34, -170); g.lineTo(-92, -30); g.stroke();
    g.fillStyle = P.red;
    g.beginPath();
    g.moveTo(30, -196);
    g.quadraticCurveTo(10, -204 + 4 * Math.sin(TAU * t * 2), -12, -196);
    g.lineTo(-12, -180);
    g.quadraticCurveTo(10, -188 + 4 * Math.sin(TAU * t * 2), 30, -180);
    g.fill();
    stampStar(g, 9, -189, 5, { fill: P.rose, edge: P.bone });
    g.restore();
    // engraved seas, each band rolling one full wavelength per loop
    for (let i = 0; i < 9; i++) {
      const y = hy + 16 + i * i * 1.6 + i * 9;
      const len = 46 + i * 10;
      g.strokeStyle = rgba(i < 3 ? P.bone : P.ash, 0.55 - i * 0.04);
      g.lineWidth = 1.2 + i * 0.25;
      g.beginPath();
      for (let x = -4; x <= w + 4; x += 4) g.lineTo(x, y + Math.sin((x / len + t * (i % 2 ? 1 : -1) + i * 0.37) * TAU) * (2 + i * 0.6));
      g.stroke();
    }
  },
  'brimstone-caucus'(g, w, h, t) {
    sky(g, 0, 0, w, h, { deep: P.ink, top: P.night, bottom: mix(P.wine, P.red, 0.35) });
    starfield(g, 0, 0, w, h * 0.45, { seed: 171, count: 40, alpha: 0.4, max: 1.2, color: P.ash });
    grain(g, 0, 0, w, h, { seed: 173, density: 1.1, alpha: 0.07 });
    // the blood moon that counts the votes
    const hy = h * 0.76;
    const glow = g.createRadialGradient(w * 0.5, h * 0.36, 0, w * 0.5, h * 0.36, w * 0.62);
    glow.addColorStop(0, rgba(P.red, 0.5));
    glow.addColorStop(1, rgba(P.red, 0));
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
    disc(g, w * 0.5, h * 0.36, 74, { face: P.rose, rim: P.red, rings: 2, hatch: true, glow: 0.2, shadow: P.wine, phase: 0 });
    mesa(g, -10, w + 10, hy, { seed: 175, height: 34, fill: mix(P.dusk, P.wine, 0.5), plateaus: 2, strataAlpha: 0.2, bottom: hy + 4 });
    ground(g, w, h, hy, { seed: 176 });
    // the scales of the caucus: one pan holds a ballot, the other a fist of coin; they tip and tip back
    const tilt = 0.03 * Math.cos(TAU * t), ly = 0.2 + tilt, ry = 0.2 - tilt;
    g.strokeStyle = P.ink;
    g.fillStyle = P.ink;
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(w * 0.5, h * 0.1);
    g.lineTo(w * 0.5, h * 0.2);
    g.moveTo(w * 0.2, h * ly);
    g.lineTo(w * 0.8, h * ry);
    g.stroke();
    stampStar(g, w * 0.5, h * 0.2, 8, { fill: P.red, edge: P.bone });
    g.lineWidth = 1.5;
    for (const [px, py, drop] of [[0.2, ly, 0.2], [0.8, ry, 0.16]]) {
      const x = w * px, y = h * py, by = y + h * drop;
      g.beginPath();
      g.moveTo(x, y); g.lineTo(x - 22, by);
      g.moveTo(x, y); g.lineTo(x + 22, by);
      g.stroke();
      g.beginPath();
      g.ellipse(x, by, 26, 7, 0, 0, Math.PI);
      g.fill();
    }
    g.fillStyle = P.bone;
    g.fillRect(w * 0.2 - 9, h * (ly + 0.2) - 15, 18, 13);
    g.fillStyle = P.ember;
    for (const dx of [-8, 0, 8]) { g.beginPath(); g.arc(w * 0.8 + dx, h * (ry + 0.16) - 4, 4.5, 0, TAU); g.fill(); }
    // two candidates settle it the old way
    const fighter = (x, dir, hat) => {
      g.fillStyle = P.ink;
      g.strokeStyle = P.ink;
      g.lineCap = 'round';
      g.lineWidth = 9;
      g.beginPath();
      g.moveTo(x, hy - 62); g.lineTo(x - dir * 4, hy - 30);
      g.moveTo(x - dir * 4, hy - 30); g.lineTo(x - dir * 16, hy);
      g.moveTo(x - dir * 4, hy - 30); g.lineTo(x + dir * 12, hy);
      g.stroke();
      g.lineWidth = 6;
      g.beginPath();
      g.moveTo(x, hy - 58); g.lineTo(x + dir * 16, hy - 50); g.lineTo(x + dir * 28, hy - 62);
      g.moveTo(x, hy - 58); g.lineTo(x + dir * 10, hy - 42); g.lineTo(x + dir * 20, hy - 50);
      g.stroke();
      g.beginPath();
      g.arc(x + dir * 2, hy - 74, 9, 0, TAU);
      g.fill();
      if (hat === 'top') { g.fillRect(x + dir * 2 - 13, hy - 84, 26, 3); g.fillRect(x + dir * 2 - 8, hy - 104, 16, 20); }
      else { g.beginPath(); g.ellipse(x + dir * 2, hy - 82, 17, 3.5, 0, 0, TAU); g.fill(); g.fillRect(x + dir * 2 - 8, hy - 92, 16, 10); }
      g.lineCap = 'butt';
    };
    fighter(w * 0.32, 1, 'top');
    fighter(w * 0.68, -1, 'brim');
    stampStar(g, w * 0.5, hy - 58, 9, { fill: P.bone, edge: P.red });
  },
  // II The High Priestess — between two pillars of DNA, a lens holds one cell under a star.
  'cancer-cure-3d'(g, w, h, t) {
    sky(g, 0, 0, w, h, { deep: P.ink, top: P.night, bottom: mix(P.dusk, P.wine, 0.4) });
    starfield(g, 0, 0, w, h * 0.7, { seed: 211, count: 46, alpha: 0.4, max: 1.2, color: P.ash });
    grain(g, 0, 0, w, h, { seed: 213, density: 1.1, alpha: 0.07 });
    const hy = h * 0.86;
    const cx = w * 0.5, cy = h * 0.5, R = 62;
    mesa(g, -10, w + 10, hy, { seed: 215, height: 26, fill: mix(P.dusk, P.wine, 0.5), plateaus: 2, strataAlpha: 0.2, bottom: hy + 4 });
    ground(g, w, h, hy, { seed: 216 });
    // the two pillars: a double helix each, rungs engraved between the strands
    const helix = (x) => {
      const top = h * 0.1, bot = hy + 2, amp = 12, turns = 3.5;
      const at = (y, ph) => x + Math.sin(((y - top) / (bot - top)) * turns * TAU + ph) * amp;
      g.lineCap = 'round';
      g.strokeStyle = rgba(P.ash, 0.7);
      g.lineWidth = 1.4;
      for (let y = top + 5; y < bot; y += 9) {
        g.beginPath();
        g.moveTo(at(y, 0), y);
        g.lineTo(at(y, Math.PI), y);
        g.stroke();
      }
      for (const [ph, col] of [[Math.PI, P.ember], [0, P.bone]]) {
        g.strokeStyle = col;
        g.lineWidth = 3.4;
        g.beginPath();
        for (let y = top; y <= bot; y += 2) (y === top ? g.moveTo(at(y, ph), y) : g.lineTo(at(y, ph), y));
        g.stroke();
      }
      g.lineCap = 'butt';
    };
    helix(w * 0.07);
    helix(w * 0.93);
    // the star the lens is turned toward
    const glow = g.createRadialGradient(cx, h * 0.13, 0, cx, h * 0.13, 70);
    glow.addColorStop(0, rgba(P.bone, 0.38));
    glow.addColorStop(1, rgba(P.bone, 0));
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h * 0.4);
    stampStar(g, cx, h * 0.13, 20, { fill: P.bone, edge: P.ember, points: 8, inner: 0.42 });
    g.strokeStyle = rgba(P.bone, 0.5);
    g.lineWidth = 1;
    g.setLineDash([2, 5]);
    g.beginPath();
    g.moveTo(cx, h * 0.13 + 24);
    g.lineTo(cx, cy - R - 16);
    g.stroke();
    g.setLineDash([]);
    // the lens: a halo and a brass ring with graduations
    const halo = g.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.9);
    halo.addColorStop(0, rgba(P.rose, 0.3));
    halo.addColorStop(1, rgba(P.rose, 0));
    g.fillStyle = halo;
    g.fillRect(0, 0, w, h);
    g.fillStyle = rgba(P.ink, 0.55);
    g.beginPath();
    g.arc(cx, cy, R + 14, 0, TAU);
    g.fill();
    g.strokeStyle = P.ember;
    g.lineWidth = 3;
    g.beginPath();
    g.arc(cx, cy, R + 14, 0, TAU);
    g.stroke();
    g.lineWidth = 1;
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * TAU, r0 = R + 14, r1 = R + (i % 4 === 0 ? 22 : 18);
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      g.stroke();
    }
    // the cell: a pale body with an uneven edge
    const r = rng(219);
    const blob = (x, y, rad, wob, n, seedR) => {
      const k = Array.from({ length: n }, () => 1 + (seedR() - 0.5) * wob);
      g.beginPath();
      for (let i = 0; i <= n; i++) {
        const a0 = (i / n) * TAU, a1 = ((i + 0.5) / n) * TAU;
        const p = (a, m) => [x + Math.cos(a) * rad * m, y + Math.sin(a) * rad * m];
        const [mx, my] = p(a1, (k[i % n] + k[(i + 1) % n]) / 2);
        const [qx, qy] = p(a0, k[i % n]);
        if (i === 0) { const [sx, sy] = p(-0.5 / n * TAU, (k[n - 1] + k[0]) / 2); g.moveTo(sx, sy); }
        g.quadraticCurveTo(qx, qy, mx, my);
      }
      g.closePath();
    };
    blob(cx, cy, 48, 0.16, 14, r);
    g.fillStyle = P.rose;
    g.fill();
    hatchClip(g, (c) => c.arc(cx, cy, 54, 0, TAU), { angle: -0.5, gap: 5, color: P.wine, alpha: 0.3, bounds: [cx - 54, cy - 6, 108, 60] });
    blob(cx, cy, 48, 0.16, 14, rng(219));
    g.strokeStyle = P.bone;
    g.lineWidth = 2.2;
    g.stroke();
    // organelles
    g.fillStyle = rgba(P.wine, 0.55);
    for (const [dx, dy, s] of [[-29, -19, 3.5], [25, -26, 3], [32, 10, 4], [-32, 17, 3], [7, 34, 3.5], [-10, -35, 2.6]]) {
      g.beginPath();
      g.ellipse(cx + dx, cy + dy, s * 1.5, s, dx * 0.05, 0, TAU);
      g.fill();
    }
    // the dark, irregular nucleus
    blob(cx - 3, cy + 2, 21, 0.5, 9, rng(223));
    g.fillStyle = P.ink;
    g.fill();
    g.strokeStyle = P.red;
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = P.red;
    g.beginPath(); g.arc(cx - 8, cy - 2, 3.4, 0, TAU); g.fill();
    g.beginPath(); g.arc(cx + 4, cy + 8, 2.6, 0, TAU); g.fill();
    // the ring of small pale immune cells keeping watch
    for (let i = 0; i < 8; i++) {
      const a = ((i + t) / 8) * TAU + 0.39, d = R + 40;
      const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 1.12;
      g.strokeStyle = P.bone;
      g.lineWidth = 1.6;
      for (const da of [-0.5, 0, 0.5]) {
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x - Math.cos(a + da) * 15, y - Math.sin(a + da) * 15);
        g.stroke();
      }
      g.fillStyle = P.bone;
      g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill();
      g.strokeStyle = P.ember;
      g.lineWidth = 1.2;
      g.beginPath(); g.arc(x, y, 9, 0, TAU); g.stroke();
      g.fillStyle = mix(P.dusk, P.wine, 0.5);
      g.beginPath(); g.arc(x - Math.cos(a) * 1.5, y - Math.sin(a) * 1.5, 4.6, 0, TAU); g.fill();
    }
  },
  // VIII Strength — a lion holds its jaws open for a dentist's mirror under a carved moon.
  'molar-moon'(g, w, h, t) {
    sky(g, 0, 0, w, h, { deep: P.ink, top: P.night, bottom: mix(P.dusk, P.wine, 0.5) });
    starfield(g, 0, 0, w, h * 0.6, { seed: 231, count: 40, alpha: 0.45, max: 1.2, color: P.ash });
    grain(g, 0, 0, w, h, { seed: 233, density: 1.1, alpha: 0.07 });
    disc(g, w * 0.2, h * 0.15, 25, { phase: 0.05, glow: 0.8, hatch: true });
    const cx = w * 0.5, cy = h * 0.55;
    // mane: three rings of carved flames
    for (const [n, r0, r1, col] of [[26, 92, 142, P.wine], [22, 80, 122, P.red], [19, 66, 100, P.ember]]) {
      g.fillStyle = col;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + n, d = 0.5 * (TAU / n) * 1.35, l = r1 * (0.94 + 0.1 * Math.sin(i * 2.7));
        g.beginPath();
        g.moveTo(cx + Math.cos(a - d) * r0, cy + Math.sin(a - d) * r0);
        g.quadraticCurveTo(cx + Math.cos(a - d * 0.7) * l * 0.92, cy + Math.sin(a - d * 0.7) * l * 0.92, cx + Math.cos(a + 0.05) * l, cy + Math.sin(a + 0.05) * l);
        g.quadraticCurveTo(cx + Math.cos(a + d * 0.8) * l * 0.85, cy + Math.sin(a + d * 0.8) * l * 0.85, cx + Math.cos(a + d) * r0, cy + Math.sin(a + d) * r0);
        g.fill();
      }
    }
    const oval = (x, y, rx, ry, fill, rot = 0) => { g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); g.fill(); };
    // ears and face
    for (const s of [-1, 1]) { oval(cx + s * 57, cy - 62, 19, 21, P.ember, s * 0.5); oval(cx + s * 56, cy - 60, 10, 12, P.wine, s * 0.5); }
    oval(cx, cy - 4, 73, 84, mix(P.ember, P.bone, 0.32));
    oval(cx, cy + 58, 52, 40, mix(P.ember, P.bone, 0.32));
    // open jaws
    g.fillStyle = P.ink;
    g.beginPath();
    g.moveTo(cx - 45, cy + 6);
    g.quadraticCurveTo(cx, cy - 12, cx + 45, cy + 6);
    g.quadraticCurveTo(cx + 53, cy + 62, cx + 25, cy + 84);
    g.quadraticCurveTo(cx, cy + 93, cx - 25, cy + 84);
    g.quadraticCurveTo(cx - 53, cy + 62, cx - 45, cy + 6);
    g.fill();
    oval(cx, cy + 70, 23, 17, P.red);
    // teeth: small ones in a row, four great canines, one of them shining
    g.fillStyle = P.bone;
    const tooth = (x, y, tw, th, up) => { g.beginPath(); g.moveTo(x - tw, y); g.quadraticCurveTo(x - tw * 0.6, y + th * up * 0.8, x, y + th * up); g.quadraticCurveTo(x + tw * 0.6, y + th * up * 0.8, x + tw, y); g.fill(); };
    for (let i = -2; i <= 2; i++) { tooth(cx + i * 9, cy + 1 + Math.abs(i) * 0.8, 4.4, 9, 1); tooth(cx + i * 7.5, cy + 86 - Math.abs(i), 3.8, 8, -1); }
    for (const s of [-1, 1]) { tooth(cx + s * 31, cy + 2, 8, 33, 1); tooth(cx + s * 25, cy + 82, 6.5, 25, -1); }
    // muzzle, nose, brow and eyes
    for (const s of [-1, 1]) oval(cx + s * 21, cy - 10, 26, 16, mix(P.bone, P.ember, 0.18), s * 0.18);
    g.fillStyle = P.ink;
    g.beginPath(); g.moveTo(cx - 15, cy - 30); g.quadraticCurveTo(cx, cy - 36, cx + 15, cy - 30); g.quadraticCurveTo(cx + 8, cy - 15, cx, cy - 13); g.quadraticCurveTo(cx - 8, cy - 15, cx - 15, cy - 30); g.fill();
    for (const s of [-1, 1]) {
      oval(cx + s * 32, cy - 45, 12, 8, P.bone, s * -0.22); oval(cx + s * 30, cy - 45, 5.5, 6.5, P.ink);
      g.strokeStyle = P.wine; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + s * 16, cy - 60); g.quadraticCurveTo(cx + s * 33, cy - 69, cx + s * 47, cy - 56); g.stroke();
      g.fillStyle = P.wine; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(cx + s * (17 + k * 7), cy - 8 + (k % 2) * 5, 1.5, 0, TAU); g.fill(); }
    }
    // carving lines across the cheeks
    g.strokeStyle = rgba(P.wine, 0.55); g.lineWidth = 1.2;
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(cx + s * (54 - k), cy - 22 + k * 9); g.lineTo(cx + s * (68 - k * 2), cy - 25 + k * 9); g.stroke(); }
    // the mirror reaches in from the lower right
    const mx = cx + 13, my = cy + 42;
    const back = ((1 - Math.cos(TAU * t)) / 2) * 0.42;
    g.save();
    g.translate((w + 8 - mx - 14) * back, (h * 0.93 - my - 10) * back);
    g.strokeStyle = P.ink; g.lineWidth = 9; g.beginPath(); g.moveTo(mx + 14, my + 10); g.lineTo(w + 8, h * 0.93); g.stroke();
    g.strokeStyle = P.ash; g.lineWidth = 5; g.beginPath(); g.moveTo(mx + 14, my + 10); g.lineTo(w + 8, h * 0.93); g.stroke();
    g.strokeStyle = P.bone; g.lineWidth = 1.4; g.beginPath(); g.moveTo(mx + 16, my + 8); g.lineTo(w + 8, h * 0.922); g.stroke();
    oval(mx, my, 18, 15, P.ink, 0.5); oval(mx, my, 15.5, 12.5, P.ash, 0.5); oval(mx, my, 12.5, 9.8, P.night, 0.5);
    g.save(); g.beginPath(); g.ellipse(mx, my, 12.5, 9.8, 0.5, 0, TAU); g.clip(); g.fillStyle = P.bone; tooth(mx + 1, my - 10, 6, 15, 1); g.restore();
    g.restore();
    // infinity of Strength, stamped as the smile's gleam
    g.strokeStyle = P.bone; g.lineWidth = 3; g.beginPath();
    for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU, q = 1 + Math.sin(a) ** 2, x = cx + (28 * Math.cos(a)) / q, y = h * 0.1 + (28 * Math.sin(a) * Math.cos(a)) / q; if (i) g.lineTo(x, y); else g.moveTo(x, y); }
    g.stroke();
    stampStar(g, cx - 31, cy + 30, 9, { fill: P.bone, edge: P.red, points: 4, inner: 0.3 });
    g.lineCap = 'butt';
  },
  // V The Hierophant — a knock spreads through a salt nave where a bell walks on four long arms.
  antephon(g, w, h, t) {
    sky(g, 0, 0, w, h, { deep: P.ink, top: P.ink, bottom: mix(P.wine, P.night, 0.45) });
    grain(g, 0, 0, w, h, { seed: 253, density: 1.4, alpha: 0.08 });
    const cx = w * 0.5, floor = h * 0.8;
    // the far door, the only light the Brothers left burning
    const glow = g.createRadialGradient(cx, h * 0.5, 0, cx, h * 0.5, w * 0.55);
    glow.addColorStop(0, rgba(P.ember, 0.6));
    glow.addColorStop(1, rgba(P.ember, 0));
    g.fillStyle = glow;
    g.fillRect(0, 0, w, h);
    // receding arches of banded salt, each frame cut from the last
    const arch = (half, top, inset, fill, line) => {
      const shape = (c) => {
        c.rect(0, 0, w, floor + 2);
        c.moveTo(cx - half, floor + 2);
        c.lineTo(cx - half, top + half);
        c.quadraticCurveTo(cx - half * 0.9, top + half * 0.35, cx, top);
        c.quadraticCurveTo(cx + half * 0.9, top + half * 0.35, cx + half, top + half);
        c.lineTo(cx + half, floor + 2);
        c.closePath();
      };
      g.save();
      g.beginPath();
      shape(g);
      g.clip('evenodd');
      g.fillStyle = fill;
      g.fillRect(0, 0, w, floor + 2);
      g.strokeStyle = line;
      g.lineWidth = 1.2;
      for (let y = 8; y < floor; y += inset) {
        g.beginPath();
        for (let x = 0; x <= w; x += 8) (x ? g.lineTo(x, y + Math.sin(x * 0.05 + y) * 2) : g.moveTo(x, y));
        g.stroke();
      }
      g.restore();
    };
    arch(66, h * 0.2, 9, mix(P.wine, P.red, 0.18), rgba(P.rose, 0.22));
    arch(98, h * 0.115, 12, mix(P.wine, P.ink, 0.35), rgba(P.rose, 0.2));
    arch(130, h * 0.03, 15, mix(P.wine, P.ink, 0.68), rgba(P.rose, 0.16));
    ground(g, w, h, floor, { fill: P.mesa, seed: 256 });
    // the knock: rings leave the hammer, and each takes the next one's place
    const kx = w * 0.27, ky = h * 0.83;
    for (let k = 0; k < 6; k++) {
      const u = (k + t) / 6;
      g.strokeStyle = rgba(P.bone, 0.75 * Math.min(1, u * 8) * (1 - u));
      g.lineWidth = 2.4 - 1.6 * u;
      g.beginPath();
      g.arc(kx, ky, 8 + u * 270, 0, TAU);
      g.stroke();
    }
    // the bell that walks: four arms, too long, with hands on the salt
    const bx = w * 0.56, top = h * 0.3, lip = h * 0.57;
    g.strokeStyle = P.ink;
    g.fillStyle = P.ink;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (const [sx, ex, ey, hx, hy] of [[-30, -78, 0.36, -62, 0.815], [32, 84, 0.35, 72, 0.825], [-18, -46, 0.45, -26, 0.79], [20, 50, 0.44, 30, 0.795]]) {
      g.lineWidth = 9;
      g.beginPath();
      g.moveTo(bx + sx, h * 0.42);
      g.lineTo(bx + ex, h * ey);
      g.stroke();
      g.lineWidth = 6.5;
      g.beginPath();
      g.moveTo(bx + ex, h * ey);
      g.lineTo(bx + hx, h * hy);
      g.stroke();
      g.lineWidth = 2.6;
      for (const f of [-11, -5, 2, 9]) {
        g.beginPath();
        g.moveTo(bx + hx, h * hy - 3);
        g.lineTo(bx + hx + f, h * hy + 9 - Math.abs(f) * 0.25);
        g.stroke();
      }
    }
    const bell = (c) => {
      c.moveTo(bx - 9, top);
      c.quadraticCurveTo(bx - 38, top + 10, bx - 40, top + 58);
      c.quadraticCurveTo(bx - 42, lip - 20, bx - 58, lip);
      c.quadraticCurveTo(bx, lip + 13, bx + 58, lip);
      c.quadraticCurveTo(bx + 42, lip - 20, bx + 40, top + 58);
      c.quadraticCurveTo(bx + 38, top + 10, bx + 9, top);
      c.closePath();
    };
    g.beginPath();
    bell(g);
    g.fillStyle = mix(P.saddle, P.ink, 0.35);
    g.fill();
    hatchClip(g, bell, { angle: 0.5, gap: 4, color: P.ink, alpha: 0.55, bounds: [bx - 60, top, 120, lip - top + 14] });
    g.strokeStyle = P.ink;
    g.lineWidth = 3;
    g.beginPath();
    bell(g);
    g.stroke();
    // ribs cast into the bronze, and the dark of its mouth
    g.strokeStyle = rgba(P.tan, 0.75);
    g.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const y = top + 26 + i * 15, r = 27 + i * 2.6;
      for (const s of [-1, 1]) {
        g.beginPath();
        g.moveTo(bx + s * 4, y - 5);
        g.quadraticCurveTo(bx + s * r * 0.8, y - 6, bx + s * r, y + 8);
        g.stroke();
      }
    }
    g.fillStyle = P.ink;
    g.beginPath();
    g.ellipse(bx, lip + 1, 55, 8, 0, 0, TAU);
    g.fill();
    // the sounder with her lamp, hammer to the floor
    figure(g, w * 0.17, h * 0.88, 25, { fill: P.bone, hat: false, coat: true, lantern: true });
    g.lineCap = 'butt';
    g.lineJoin = 'miter';
  },
};

/** Same order as the hub catalogue (site/src/data/games.ts). */
export const CARDS = [
  { id: 'unfall', title: 'UNFALL', n: 12, arcana: 'The Hanged Man' },
  { id: 'mystical-western-tanks', title: 'MYSTICAL WESTERN TANKS: OVERDRIVE', n: 7, arcana: 'The Chariot' },
  { id: 'mystical-western-vice', title: 'MYSTICAL WESTERN VICE', n: 16, arcana: 'The Tower' },
  { id: 'mystical-western-space-invaders', title: 'MYSTICAL WESTERN SPACE INVADERS', n: 17, arcana: 'The Star' },
  { id: 'mystical-western-overdrive', title: 'MYSTICAL WESTERN OVERDRIVE', n: 10, arcana: 'Wheel of Fortune' },
  { id: 'paradox-room', title: 'PARADOX ROOM', n: 21, arcana: 'The World' },
  { id: 'ghost-signal', title: 'GHOST SIGNAL', n: 18, arcana: 'The Moon' },
  { id: 'blackout-protocol', title: 'BLACKOUT PROTOCOL', n: 9, arcana: 'The Hermit' },
  { id: 'void-survivor', title: 'VOID SURVIVOR', n: 19, arcana: 'The Sun' },
  { id: 'mystical-western-jump', title: 'MYSTICAL WESTERN JUMP: CYBERWORLD', n: 0, arcana: 'The Fool' },
  // From here on the loops are shown in the README only; the hub shows the still.
  { id: 'tidewrit', title: 'TIDEWRIT', n: 14, arcana: 'Temperance' },
  { id: 'skyhinge', title: 'SKYHINGE', n: 20, arcana: 'Judgement' },
  { id: 'brimstone-caucus', title: 'BRIMSTONE CAUCUS', n: 11, arcana: 'Justice' },
  { id: 'cancer-cure-3d', title: 'CANCER CURE 3D', n: 2, arcana: 'The High Priestess' },
  { id: 'molar-moon', title: 'MOLAR MOON', n: 8, arcana: 'Strength' },
  { id: 'saltcrown', title: 'SALTCROWN', n: 4, arcana: 'The Emperor' },
  // Not on the hub yet.
  { id: 'antephon', title: 'ANTEPHON', n: 5, arcana: 'The Hierophant' },
];

/* ------------------------------------------------------------- card frame */

export function drawCard(card) {
  const { W, H, R, art } = CARD;
  const scene = scenes[card.id];
  return (g, t) => {
    // paper body, rounded; outside stays transparent
    roundRectPath(g, 0, 0, W, H, R);
    g.save();
    g.clip();
    g.fillStyle = P.bone;
    g.fillRect(0, 0, W, H);
    const vig = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.7);
    vig.addColorStop(0, rgba(P.tan, 0));
    vig.addColorStop(1, rgba(P.tan, 0.75));
    g.fillStyle = vig;
    g.fillRect(0, 0, W, H);
    grain(g, 0, 0, W, H, { seed: card.n + 100, density: 5, colors: [P.saddle, P.wine], alpha: 0.12 });
    g.restore();
    stampBorder(g, 0, 0, W, H, { radius: R, color: P.wine, stitch: P.saddle, inset: 8, corner: 5, stitchAlpha: 0.7 });
    // numeral
    g.fillStyle = P.wine;
    g.font = `700 22px ${FONT.slab}`;
    g.textBaseline = 'alphabetic';
    spacedText(g, roman(card.n), W / 2, 46, 3, 'center');
    starGlyph(g, W / 2 - 46, 39, 5, P.red);
    starGlyph(g, W / 2 + 46, 39, 5, P.red);
    // art window
    const [ax, ay, aw, ah] = art;
    g.save();
    g.beginPath();
    g.rect(ax, ay, aw, ah);
    g.clip();
    g.translate(ax, ay);
    scene(g, aw, ah, t);
    g.restore();
    g.strokeStyle = P.wine;
    g.lineWidth = 3;
    g.strokeRect(ax, ay, aw, ah);
    g.lineWidth = 1;
    g.strokeRect(ax - 5, ay - 5, aw + 10, ah + 10);
    // title
    g.fillStyle = P.paperInk ?? P.ink;
    g.fillStyle = mix(P.ink, P.wine, 0.3);
    const size = fitFont(g, card.title, FONT.title, 34, W - 64, 1);
    g.font = `${size}px ${FONT.title}`;
    spacedText(g, card.title, W / 2, ay + ah + 50, 1, 'center');
    g.fillStyle = P.red;
    g.font = `500 18px ${FONT.italic}`;
    spacedText(g, card.arcana, W / 2, ay + ah + 78, 0.5, 'center');
    // engraved rule with diamonds
    const y = ay + ah + 96;
    g.strokeStyle = P.saddle;
    g.beginPath();
    g.moveTo(W / 2 - 70, y);
    g.lineTo(W / 2 + 70, y);
    g.stroke();
    g.fillStyle = P.wine;
    for (const ex of [W / 2 - 70, W / 2, W / 2 + 70]) {
      g.beginPath();
      g.moveTo(ex, y - 4);
      g.lineTo(ex + 4, y);
      g.lineTo(ex, y + 4);
      g.lineTo(ex - 4, y);
      g.fill();
    }
  };
}

/** App icon: a carved crescent moon and a stamped star on night. */
export function drawIcon(g, s) {
  disc(g, s * 0.46, s * 0.54, s * 0.3, { phase: 0.78, glow: 0, shadow: P.night, rings: 1, hatch: true });
  stampStar(g, s * 0.74, s * 0.28, s * 0.11, { fill: P.red, edge: P.bone });
}
