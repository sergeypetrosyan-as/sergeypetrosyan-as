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

/** A normal map from heights already laid out on a tiling grid. */
function normalFromGrid(size: number, h: Float32Array, strength: number): THREE.DataTexture {
  const at = (x: number, y: number): number => h[((y + size) % size) * size + ((x + size) % size)]!;
  return dataTexture(size, (u, v, o) => {
    const x = Math.round(u * size);
    const y = Math.round(v * size);
    const dx = (at(x + 1, y) - at(x - 1, y)) * strength * (size / 512);
    const dy = (at(x, y + 1) - at(x, y - 1)) * strength * (size / 512);
    const l = Math.hypot(dx, dy, 1);
    o[0] = (-dx / l) * 127 + 128;
    o[1] = (-dy / l) * 127 + 128;
    o[2] = (1 / l) * 127 + 128;
  }, false);
}

/**
 * Horizontal strakes with butt joints, grain, knots, checks, tar seams, nail heads and salt
 * weathering. Every plank is sampled once and the colour, relief and gloss are all cut from that.
 */
export function planks(base: [number, number, number], seed: number, rows = 8, size = 1024): PbrMaps {
  const rng = new Rng(seed);
  const shade: number[] = [];
  const joint: number[] = [];
  const knot: number[] = [];
  const warm: number[] = [];
  for (let i = 0; i < rows; i++) {
    shade.push(rng.range(0.72, 1.18));
    joint.push(rng.next());
    knot.push(rng.next());
    warm.push(rng.range(-0.06, 0.06));
  }
  const height = new Float32Array(size * size);
  const rough = new Float32Array(size * size);
  const map = dataTexture(size, (u, v, o) => {
    const fv = ((v % 1) + 1) % 1;
    const row = Math.floor(fv * rows) % rows;
    const inRow = fv * rows - row;
    const ju = (((u - joint[row]!) % 0.5) + 0.5) % 0.5;
    // Seams are caulked and tarred; plank edges are worn round, so the relief eases into them.
    const edge = Math.min(inRow, 1 - inRow);
    const seam = edge < 0.055 || ju < 0.005 ? 1 : 0;
    const round = clamp(edge / 0.16, 0, 1);
    // A knot bends the grain round itself and stands dark and proud.
    const ku = ((((u - knot[row]!) % 1) + 1.5) % 1) - 0.5;
    const kd = Math.hypot(ku * 26, (inRow - 0.5) * 2.4);
    const swirl = Math.exp(-kd * kd * 1.6);
    const grain = tileFbm(u * 6 + tileNoise(u * 12, v * 48, 12, seed) * 0.8, v * 96 + swirl * 5 * Math.sin(kd * 9), 6, seed + row, 3);
    const fine = tileNoise(u * 40, v * 512, 40, seed + 31);
    const wear = tileFbm(u * 7, v * 7, 7, seed + 7, 4);
    const nail = Math.hypot((ju - 0.022) * 40, (Math.abs(inRow - 0.5) - 0.25) * 6) < 0.28 ? 1 : 0;
    // Checks: short dark splits running with the grain, opening from the butt ends.
    const check = tileNoise(u * 9, v * rows * 5, 9, seed + 53) > 0.83 && fine > 0.55 ? 1 : 0;
    const k = shade[row]! * (0.62 + grain * 0.6 + fine * 0.14) * (seam ? 0.26 : 0.82 + round * 0.18) * (nail ? 0.4 : 1) * (1 - swirl * 0.5) * (check ? 0.6 : 1);
    const salt = seam ? 0 : clamp((wear - 0.58) * 2.4, 0, 0.55);
    const rust = nail ? 0 : clamp(1 - Math.hypot((ju - 0.022) * 22, (Math.abs(inRow - 0.5) - 0.32) * 5), 0, 1) * 0.3;
    o[0] = (base[0] * k * (1 + warm[row]!) + rust * 40) * (1 - salt) + 150 * salt;
    o[1] = base[1] * k * (1 - rust * 0.3) * (1 - salt) + 150 * salt;
    o[2] = base[2] * k * (1 - warm[row]!) * (1 - rust * 0.6) * (1 - salt) + 150 * salt;
    const i = Math.round(v * size) * size + Math.round(u * size);
    height[i] = (seam ? 0 : 0.7 + round * 0.3) + grain * 0.4 + fine * 0.12 + nail * 0.3 + swirl * 0.25 - check * 0.3;
    rough[i] = 150 + wear * 100 - grain * 40 - nail * 60 + (seam ? 30 : 0);
  }, true);
  const roughnessMap = dataTexture(size / 2, (u, v, o) => {
    o[0] = o[1] = o[2] = rough[Math.round(v * size) * size + Math.round(u * size)]!;
  }, false);
  return { map, normalMap: normalFromGrid(size, height, 2.2), roughnessMap };
}

/**
 * Sailcloth: cloths seamed with twin rows of stitches, tabling round the edges, reef bands with
 * their points hanging, patches, and the stains of a long commission.
 */
export function cloth(tint: [number, number, number], seed: number): THREE.Texture {
  const rng = new Rng(seed);
  const patches = Array.from({ length: 5 }, () => ({ u: rng.range(0.08, 0.8), v: rng.range(0.08, 0.8), w: rng.range(0.05, 0.11), h: rng.range(0.04, 0.09), k: rng.range(0.84, 1.12) }));
  const size = 1024;
  return dataTexture(size, (u, v, o) => {
    const weave = 0.93 + 0.07 * Math.sin(u * size * 1.2) * Math.sin(v * size * 1.2);
    // Twelve cloths across, each a slightly different bolt of canvas.
    const strip = Math.floor(u * 12);
    const inStrip = u * 12 - strip;
    const bolt = 0.94 + tileNoise(strip * 1.7, 3, 64, seed) * 0.12;
    const stitch = (d: number, along: number): number => (Math.abs(d) < 0.0016 && (along * 240) % 1 < 0.6 ? 0.62 : 1);
    const seam = (inStrip < 0.07 ? 0.9 : 1) * stitch((inStrip - 0.012) / 12, v) * stitch((inStrip - 0.058) / 12, v + 0.002);
    let reef = 1;
    for (const band of [0.46, 0.7]) {
      const d = v - band;
      if (Math.abs(d) < 0.011) reef *= 0.86 * stitch(Math.abs(d) - 0.009, u);
      // A reef point through every cloth, hanging below the band.
      if (d > -0.038 && d < 0.012 && Math.abs(inStrip - 0.5) < 0.035) reef *= 0.55;
    }
    const border = Math.min(u, 1 - u, v, 1 - v);
    const tabling = border < 0.022 ? 0.8 * stitch(border - 0.019, u + v) : 1;
    const rope = border < 0.006 ? 0.5 : 1;
    let patch = 1;
    for (const p of patches) {
      const du = Math.abs(u - p.u) / p.w;
      const dv = Math.abs(v - p.v) / p.h;
      if (du < 1 && dv < 1) patch = p.k * (du > 0.9 || dv > 0.88 ? stitch(0, (u + v) * 1.4) * 0.92 : 1);
    }
    const stain = 0.72 + tileFbm(u * 5, v * 5, 5, seed, 5) * 0.56;
    // Rain and rust run down from the head.
    const streak = 1 - clamp(tileNoise(u * 70, v * 2.5, 70, seed + 5) - 0.62, 0, 1) * 0.5 * (1 - v);
    const k = weave * bolt * seam * reef * tabling * rope * patch * stain * streak;
    o[0] = tint[0] * k;
    o[1] = tint[1] * k * (0.985 + streak * 0.015);
    o[2] = tint[2] * k * (0.95 + streak * 0.05);
  }, true);
}

/** Three-strand laid rope: `u` runs round the line and `v` along it. */
export function ropeTexture(): THREE.Texture {
  return dataTexture(64, (u, v, o) => {
    const lay = (((u + v) * 3) % 1 + 1) % 1;
    const strand = Math.sin(lay * Math.PI);
    const yarn = 0.9 + 0.1 * Math.sin((u - v * 2) * 6.2831853 * 8);
    o[0] = o[1] = o[2] = (70 + 185 * Math.pow(strand, 0.7)) * yarn;
  }, true);
}

/** Palm bark: the ringed scars of fallen fronds, cracked and fibrous. */
export function barkTexture(): { map: THREE.Texture; normalMap: THREE.Texture } {
  const h = (u: number, v: number): number => {
    const ring = (((v * 14 + tileNoise(u * 6, v * 3, 6, 61) * 0.7) % 1) + 1) % 1;
    return Math.pow(ring, 0.5) * 0.8 + tileFbm(u * 16, v * 48, 16, 67, 3) * 0.5;
  };
  const map = dataTexture(256, (u, v, o) => {
    const k = 0.45 + h(u, v) * 0.55;
    const moss = clamp(tileFbm(u * 4, v * 4, 4, 71, 3) - 0.55, 0, 1) * 1.2;
    o[0] = 150 * k * (1 - moss * 0.4);
    o[1] = 128 * k * (1 + moss * 0.15);
    o[2] = 98 * k * (1 - moss * 0.5);
  }, true);
  return { map, normalMap: normalFromHeight(256, h, 3) };
}

/** Courses of clay pantiles, each a little differently fired, with lichen in the shade of the laps. */
export function roofTiles(): { map: THREE.Texture; normalMap: THREE.Texture } {
  const h = (u: number, v: number): number => {
    const row = Math.floor(v * 10);
    const fu = (((u * 9 + (row % 2) * 0.5) % 1) + 1) % 1;
    const fv = v * 10 - row;
    return Math.sin(fu * Math.PI) * 0.7 + fv * 0.6 + tileNoise(u * 60, v * 60, 60, 43) * 0.12;
  };
  const map = dataTexture(256, (u, v, o) => {
    const row = Math.floor(v * 10);
    const col = Math.floor(u * 9 + (row % 2) * 0.5);
    const fired = 0.78 + tileNoise(col * 1.3 + 0.5, row * 1.7 + 0.5, 32, 47) * 0.44;
    const lap = v * 10 - row < 0.14 ? 0.5 : 1;
    const lichen = clamp(tileFbm(u * 6, v * 6, 6, 59, 4) - 0.6, 0, 1) * 1.6;
    const k = fired * lap * (0.75 + h(u, v) * 0.25);
    o[0] = 255 * k * (1 - lichen * 0.35);
    o[1] = 255 * k * (1 - lichen * 0.1);
    o[2] = 255 * k * (1 - lichen * 0.4);
  }, true);
  return { map, normalMap: normalFromHeight(256, h, 2.4) };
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
  const t = dataTexture(512, (U, V, o) => {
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
  const [c, g] = canvas(512, 256);
  const rng = new Rng(3);
  // Each leaflet is a tapered blade off the midrib; some are split, browned or missing.
  for (let x = 14; x < 500; x += 7) {
    const len = 124 * Math.pow(Math.sin((x / 512) * Math.PI * 0.9 + 0.2), 0.8);
    for (const s of [-1, 1]) {
      if (rng.chance(0.06)) continue;
      const dry = rng.chance(0.1);
      const tipX = x + rng.range(40, 72);
      const tipY = 128 + s * len * rng.range(0.82, 1.05);
      const w = rng.range(4, 7);
      const fill = g.createLinearGradient(x, 128, tipX, tipY);
      const hue = dry ? rng.range(38, 56) : rng.range(74, 112);
      fill.addColorStop(0, `hsl(${hue}, ${rng.range(34, 52)}%, ${rng.range(13, 20)}%)`);
      fill.addColorStop(1, `hsl(${hue - 8}, ${rng.range(36, 56)}%, ${dry ? 34 : rng.range(24, 36)}%)`);
      g.fillStyle = fill;
      g.beginPath();
      g.moveTo(x - w, 128);
      g.quadraticCurveTo(x + 22, 128 + s * len * 0.5 - s * w, tipX, tipY);
      g.quadraticCurveTo(x + 30, 128 + s * len * 0.42 + s * w, x + w, 128);
      g.fill();
    }
  }
  g.strokeStyle = '#6b6130';
  g.lineWidth = 7;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(4, 128);
  g.lineTo(500, 128);
  g.stroke();
  g.strokeStyle = '#8a8046';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(4, 126.5);
  g.lineTo(500, 126.5);
  g.stroke();
  return toTexture(c);
}

/** A spray of broad leaves: pointed blades with a midrib, thinning to open air at the edge of the card. */
export function leafTexture(): THREE.Texture {
  const [c, g] = canvas(512, 512);
  const rng = new Rng(17);
  for (let i = 0; i < 420; i++) {
    const a = rng.range(0, 7);
    const r = Math.pow(rng.next(), 0.75) * 232;
    const x = 256 + Math.cos(a) * r;
    const y = 256 + Math.sin(a) * r;
    const len = rng.range(22, 46) * (1 - r / 520);
    const wide = len * rng.range(0.28, 0.42);
    const turn = a + rng.range(-1.1, 1.1);
    // Leaves deep in the spray are in shade; those at the surface catch the sun.
    const light = 12 + (i / 420) * 20 + rng.range(-4, 6);
    g.save();
    g.translate(x, y);
    g.rotate(turn);
    g.fillStyle = `hsl(${rng.range(76, 124)}, ${rng.range(30, 54)}%, ${light}%)`;
    g.beginPath();
    g.moveTo(-len, 0);
    g.quadraticCurveTo(0, -wide * 1.5, len, 0);
    g.quadraticCurveTo(0, wide * 1.5, -len, 0);
    g.fill();
    g.strokeStyle = `hsla(${rng.range(70, 100)}, 40%, ${light + 12}%, 0.7)`;
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(-len * 0.9, 0);
    g.lineTo(len * 0.9, 0);
    g.stroke();
    g.restore();
  }
  return toTexture(c);
}

/** Living rock: bedded, jointed, pitted, with lichen on its weather side. */
export function rockTexture(seed: number): { map: THREE.Texture; normalMap: THREE.Texture } {
  const h = (u: number, v: number): number => {
    const warp = tileFbm(u * 3, v * 3, 3, seed + 1, 3);
    const beds = 1 - Math.abs(tileFbm(u * 4 + warp * 0.6, v * 14 + warp * 2.2, 4, seed, 4) * 2 - 1);
    const joint = Math.abs(tileFbm(u * 5 + 0.3, v * 5, 5, seed + 9, 3) * 2 - 1);
    return beds * 0.7 + tileFbm(u * 24, v * 24, 24, seed + 3, 3) * 0.45 - Math.pow(clamp(1 - joint * 9, 0, 1), 2) * 0.9;
  };
  const map = dataTexture(512, (u, v, o) => {
    const k = 0.5 + h(u, v) * 0.42 + (tileNoise(u * 128, v * 128, 128, seed + 5) - 0.5) * 0.12;
    const lichen = clamp(tileFbm(u * 6, v * 6, 6, seed + 13, 4) - 0.58, 0, 1) * 2.2;
    const rust = clamp(tileFbm(u * 3, v * 9, 3, seed + 17, 3) - 0.6, 0, 1) * 1.5;
    o[0] = 150 * k * (1 - lichen * 0.25 + rust * 0.25) + lichen * 30;
    o[1] = 142 * k * (1 + lichen * 0.05 - rust * 0.05) + lichen * 34;
    o[2] = 130 * k * (1 - lichen * 0.45 - rust * 0.3);
  }, true);
  return { map, normalMap: normalFromHeight(512, h, 3.2) };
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

/** A tuft of grass blades on a clear ground. */
export function grassTexture(): THREE.Texture {
  const [c, g] = canvas(128, 128);
  const rng = new Rng(29);
  g.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = rng.range(14, 114);
    const lean = rng.range(-30, 30);
    const tall = rng.range(50, 122);
    g.strokeStyle = `hsl(${rng.range(58, 104)}, ${rng.range(28, 52)}%, ${rng.range(20, 44)}%)`;
    g.lineWidth = rng.range(2, 4.5);
    g.beginPath();
    g.moveTo(x, 128);
    g.quadraticCurveTo(x + lean * 0.2, 128 - tall * 0.6, x + lean, 128 - tall);
    g.stroke();
  }
  return toTexture(c);
}

/** A hanging curtain of vines and aerial roots. */
export function vineTexture(): THREE.Texture {
  const [c, g] = canvas(128, 256);
  const rng = new Rng(37);
  g.lineCap = 'round';
  for (let i = 0; i < 11; i++) {
    let x = rng.range(10, 118);
    const len = rng.range(110, 250);
    g.strokeStyle = `hsl(${rng.range(70, 100)}, 30%, ${rng.range(14, 24)}%)`;
    g.lineWidth = rng.range(1.5, 3);
    g.beginPath();
    g.moveTo(x, 0);
    for (let y = 0; y < len; y += 12) {
      x += rng.range(-4, 4);
      g.lineTo(x, y);
      if (rng.chance(0.75)) {
        g.save();
        g.fillStyle = `hsl(${rng.range(80, 122)}, ${rng.range(34, 52)}%, ${rng.range(18, 36)}%)`;
        g.beginPath();
        g.ellipse(x + rng.range(-7, 7), y, rng.range(4, 8), rng.range(2.5, 4), rng.range(0, 3.1), 0, 7);
        g.fill();
        g.restore();
      }
    }
    g.stroke();
  }
  return toTexture(c);
}

/** Knotted fishing net, open between the meshes. */
export function netTexture(): THREE.Texture {
  const [c, g] = canvas(128, 128);
  g.strokeStyle = '#9b8a66';
  g.lineWidth = 2.2;
  for (let i = -128; i < 256; i += 16) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i + 128, 128);
    g.moveTo(i + 128, 0);
    g.lineTo(i, 128);
    g.stroke();
  }
  g.fillStyle = '#5d5138';
  for (let x = 0; x <= 128; x += 8) for (let y = (x / 8) % 2 ? 8 : 0; y <= 128; y += 16) g.fillRect(x - 2, y - 2, 4, 4);
  const t = toTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
