/** Every texture is drawn here at start-up: planking, canvas, stone, foliage, foam and ripples. */
import * as THREE from 'three';
import { Rng, clamp } from '../sim/math.ts';

/** Value noise that tiles over `period` cells. */
function tileNoise(x: number, y: number, period: number, seed: number): number {
  const h = (i: number, j: number): number => {
    let n = Math.imul(((i % period) + period) % period, 374761393) + Math.imul(((j % period) + period) % period, 668265263) + seed;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = (x - xi) * (x - xi) * (3 - 2 * (x - xi));
  const v = (y - yi) * (y - yi) * (3 - 2 * (y - yi));
  const a = h(xi, yi) + (h(xi + 1, yi) - h(xi, yi)) * u;
  const b = h(xi, yi + 1) + (h(xi + 1, yi + 1) - h(xi, yi + 1)) * u;
  return a + (b - a) * v;
}

const tileFbm = (x: number, y: number, period: number, seed: number, octaves = 4): number => {
  let s = 0;
  let a = 0.5;
  let n = 0;
  for (let i = 0; i < octaves; i++) {
    s += tileNoise(x * (1 << i), y * (1 << i), period << i, seed + i * 101) * a;
    n += a;
    a *= 0.5;
  }
  return s / n;
};

function dataTexture(size: number, fill: (u: number, v: number, out: number[]) => void, srgb: boolean): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4);
  const out = [0, 0, 0, 255];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      out[3] = 255;
      fill(x / size, y / size, out);
      for (let c = 0; c < 4; c++) data[(y * size + x) * 4 + c] = clamp(out[c]!, 0, 255);
    }
  }
  const t = new THREE.DataTexture(data, size, size);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

function normalFromHeight(size: number, height: (u: number, v: number) => number, strength: number): THREE.DataTexture {
  const e = 1 / size;
  return dataTexture(size, (u, v, o) => {
    const dx = (height(u + e, v) - height(u - e, v)) * strength;
    const dy = (height(u, v + e) - height(u, v - e)) * strength;
    const l = Math.hypot(dx, dy, 1);
    o[0] = (-dx / l) * 127 + 128;
    o[1] = (-dy / l) * 127 + 128;
    o[2] = (1 / l) * 127 + 128;
  }, false);
}

export interface PbrMaps {
  map: THREE.Texture;
  normalMap: THREE.Texture;
  roughnessMap: THREE.Texture;
}

/** Horizontal strakes with butt joints, grain, tar seams, nail heads and salt weathering. */
export function planks(base: [number, number, number], seed: number, rows = 8): PbrMaps {
  const rng = new Rng(seed);
  const shade: number[] = [];
  const joint: number[] = [];
  for (let i = 0; i < rows; i++) {
    shade.push(rng.range(0.72, 1.18));
    joint.push(rng.next());
  }
  const sample = (u: number, v: number): { seam: number; row: number; grain: number; wear: number; nail: number } => {
    const fv = ((v % 1) + 1) % 1;
    const row = Math.floor(fv * rows) % rows;
    const inRow = fv * rows - row;
    const ju = (((u - joint[row]!) % 0.5) + 0.5) % 0.5;
    const seam = inRow < 0.07 || inRow > 0.95 || ju < 0.006 ? 1 : 0;
    const grain = tileFbm(u * 6 + tileNoise(u * 12, v * 48, 12, seed) * 0.8, v * 96, 6, seed + row, 3);
    const wear = tileFbm(u * 7, v * 7, 7, seed + 7, 4);
    const nail = Math.hypot((ju - 0.022) * 40, (Math.abs(inRow - 0.5) - 0.25) * 6) < 0.28 ? 1 : 0;
    return { seam, row, grain, wear, nail };
  };
  const map = dataTexture(512, (u, v, o) => {
    const s = sample(u, v);
    const k = shade[s.row]! * (0.66 + s.grain * 0.68) * (s.seam ? 0.3 : 1) * (s.nail ? 0.45 : 1);
    const salt = clamp((s.wear - 0.58) * 2.4, 0, 0.55);
    for (let c = 0; c < 3; c++) o[c] = base[c]! * k * (1 - salt) + 150 * salt;
  }, true);
  const height = (u: number, v: number): number => {
    const s = sample(u, v);
    return (s.seam ? 0 : 1) + s.grain * 0.45 + s.nail * 0.3;
  };
  const roughnessMap = dataTexture(256, (u, v, o) => {
    const s = sample(u, v);
    o[0] = o[1] = o[2] = 150 + s.wear * 100 - s.grain * 40;
  }, false);
  return { map, normalMap: normalFromHeight(512, height, 2.2), roughnessMap };
}

export function cloth(tint: [number, number, number], seed: number): THREE.Texture {
  return dataTexture(512, (u, v, o) => {
    const weave = 0.94 + 0.06 * Math.sin(u * 900) * Math.sin(v * 900);
    const panel = (u * 9) % 1 < 0.03 ? 0.72 : 1;
    const reefBand = Math.abs(v - 0.7) < 0.006 || Math.abs(v - 0.46) < 0.006 ? 0.75 : 1;
    const stain = 0.72 + tileFbm(u * 5, v * 5, 5, seed, 5) * 0.56;
    const edge = u < 0.02 || u > 0.98 || v < 0.02 || v > 0.98 ? 0.65 : 1;
    const k = weave * panel * reefBand * stain * edge;
    o[0] = tint[0] * k;
    o[1] = tint[1] * k;
    o[2] = tint[2] * k;
  }, true);
}

export function stone(seed: number): PbrMaps {
  const h = (u: number, v: number): number => {
    const row = Math.floor(((v % 1) + 1) % 1 * 10);
    const fu = (((u * 6 + (row % 2) * 0.5) % 1) + 1) % 1;
    const fv = (((v * 10) % 1) + 1) % 1;
    const mortar = fu < 0.05 || fv < 0.08 ? 0 : 1;
    return mortar + tileFbm(u * 12, v * 12, 12, seed) * 0.8;
  };
  const map = dataTexture(256, (u, v, o) => {
    const k = 0.45 + h(u, v) * 0.34 + tileFbm(u * 4, v * 4, 4, seed + 3) * 0.3;
    o[0] = 122 * k;
    o[1] = 112 * k;
    o[2] = 98 * k;
  }, true);
  const rough = dataTexture(4, (_u, _v, o) => {
    o[0] = o[1] = o[2] = 235;
  }, false);
  return { map, normalMap: normalFromHeight(256, h, 1.6), roughnessMap: rough };
}

/** Grain for terrain: multiplies vertex colour, with a matching normal map. */
export function ground(seed: number): { map: THREE.Texture; normalMap: THREE.Texture } {
  const h = (u: number, v: number): number => tileFbm(u * 10, v * 10, 10, seed, 5);
  const map = dataTexture(512, (u, v, o) => {
    const k = 0.62 + h(u, v) * 0.6 + (tileNoise(u * 128, v * 128, 128, seed + 9) - 0.5) * 0.3;
    o[0] = o[1] = o[2] = 215 * k;
  }, true);
  return { map, normalMap: normalFromHeight(512, h, 9) };
}

export const rippleNormals = (): THREE.DataTexture => normalFromHeight(512, (u, v) => tileFbm(u * 8, v * 8, 8, 5, 5) + 0.35 * tileFbm(u * 24, v * 24, 24, 9, 3), 6);

/** Lacy foam: thin bright filaments around dark cells. */
export const foamTexture = (): THREE.DataTexture => dataTexture(512, (u, v, o) => {
  const a = 1 - Math.abs(tileFbm(u * 9, v * 9, 9, 21, 4) * 2 - 1);
  const b = 1 - Math.abs(tileFbm(u * 23, v * 23, 23, 33, 3) * 2 - 1);
  o[0] = o[1] = o[2] = Math.pow(a, 5) * 190 + Math.pow(b, 6) * 120 + tileNoise(u * 180, v * 180, 180, 4) * 30;
}, false);

/**
 * Four sprites in one sheet, clockwise from bottom-left: a soft billow, a torn wisp, a burst of
 * droplets, and a tongue of flame. Colour holds the shading, alpha the shape.
 */
export function particleAtlas(): THREE.DataTexture {
  const t = dataTexture(256, (U, V, o) => {
    const tile = (U < 0.5 ? 0 : 1) + (V < 0.5 ? 0 : 2);
    const u = (U * 2) % 1;
    const v = (V * 2) % 1;
    const d = Math.hypot(u - 0.5, v - 0.5) * 2;
    const n = tileFbm(u * 6, v * 6, 6, 77 + tile * 13, 4);
    let a: number;
    if (tile === 0) a = Math.pow(clamp(1 - d * (0.75 + n * 0.75), 0, 1), 1.25) * 1.3;
    else if (tile === 1) {
      const ridge = 1 - Math.abs(tileFbm(u * 5, v * 5, 5, 131, 4) * 2 - 1);
      a = Math.pow(clamp(1 - d * 1.05, 0, 1), 0.8) * clamp(ridge * 1.9 - 0.75 + n * 0.5, 0, 1) * 1.25;
    } else if (tile === 2) {
      const drops = tileFbm(u * 22, v * 22, 22, 211, 2);
      a = Math.pow(clamp(1 - d * 1.08, 0, 1), 1.1) * (0.22 + clamp((drops - 0.42) * 5, 0, 1) * 0.95 + n * 0.25);
    } else {
      // Wide at the foot, licking up to a ragged point.
      const width = (0.16 + 0.34 * Math.pow(1 - v, 0.7)) * (0.75 + n * 0.5);
      const lick = Math.abs(u - 0.5 + (tileNoise(v * 5, 3, 5, 9) - 0.5) * 0.22 * v);
      a = clamp(1 - lick / width, 0, 1) * clamp(v * 9, 0, 1) * clamp((1 - v) * 3, 0, 1) * (0.6 + n * 0.8);
    }
    o[0] = o[1] = o[2] = 150 + n * 105;
    o[3] = a * 255;
  }, false);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

const toTexture = (c: HTMLCanvasElement): THREE.CanvasTexture => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

export function frondTexture(): THREE.Texture {
  const [c, g] = canvas(256, 128);
  const rng = new Rng(3);
  g.lineCap = 'round';
  for (let x = 8; x < 250; x += 5) {
    const len = 62 * Math.sin((x / 256) * Math.PI * 0.92 + 0.15);
    for (const s of [-1, 1]) {
      g.strokeStyle = `hsl(${rng.range(78, 112)}, ${rng.range(32, 52)}%, ${rng.range(15, 30)}%)`;
      g.lineWidth = rng.range(2.5, 5);
      g.beginPath();
      g.moveTo(x, 64);
      g.quadraticCurveTo(x + 18, 64 + s * len * 0.45, x + rng.range(22, 38), 64 + s * len);
      g.stroke();
    }
  }
  g.strokeStyle = '#5a5326';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(0, 64);
  g.lineTo(250, 64);
  g.stroke();
  return toTexture(c);
}

export function leafTexture(): THREE.Texture {
  const [c, g] = canvas(256, 256);
  const rng = new Rng(17);
  for (let i = 0; i < 620; i++) {
    const a = rng.range(0, 7);
    const r = Math.sqrt(rng.next()) * 112;
    g.fillStyle = `hsl(${rng.range(74, 125)}, ${rng.range(28, 50)}%, ${rng.range(13, 36)}%)`;
    g.beginPath();
    g.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, rng.range(8, 16), rng.range(4, 7), rng.range(0, 3.2), 0, 7);
    g.fill();
  }
  return toTexture(c);
}

export type FlagKind = 'player' | 'crown' | 'ledger' | 'choir';

export function flagTexture(kind: FlagKind): THREE.Texture {
  const [c, g] = canvas(256, 160);
  const field = { player: '#4d0d10', crown: '#14233f', ledger: '#1d3b2a', choir: '#0c0b0d' }[kind];
  const ink = { player: '#d9b15e', crown: '#e8e2d0', ledger: '#d8c690', choir: '#cfc9bb' }[kind];
  g.fillStyle = field;
  g.fillRect(0, 0, 256, 160);
  g.strokeStyle = g.fillStyle = ink;
  g.lineWidth = 9;
  g.lineCap = g.lineJoin = 'round';
  g.beginPath();
  if (kind === 'player') {
    g.moveTo(84, 96);
    for (const [x, y] of [[76, 46], [104, 72], [128, 34], [152, 72], [180, 46], [172, 96]] as const) g.lineTo(x, y);
    g.closePath();
    g.fill();
    g.beginPath();
    for (let x = 62; x <= 194; x += 4) g.lineTo(x, 122 + Math.sin(x / 11) * 7);
    g.stroke();
  } else if (kind === 'choir') {
    g.moveTo(92, 112);
    g.quadraticCurveTo(98, 34, 128, 34);
    g.quadraticCurveTo(158, 34, 164, 112);
    g.closePath();
    g.fill();
    g.fillRect(80, 110, 96, 11);
    g.beginPath();
    g.arc(128, 134, 9, 0, 7);
    g.fill();
  } else if (kind === 'crown') {
    g.fillRect(112, 0, 32, 160);
    g.fillRect(0, 64, 256, 32);
  } else {
    g.moveTo(68, 50);
    g.lineTo(188, 50);
    g.moveTo(128, 34);
    g.lineTo(128, 126);
    g.stroke();
    for (const x of [72, 184]) {
      g.beginPath();
      g.arc(x, 84, 24, 0, Math.PI);
      g.fill();
    }
  }
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(0,0,0,${(i % 7) / 40})`;
    g.fillRect((i * 97) % 256, (i * 57) % 160, 3, 3);
  }
  return toTexture(c);
}
