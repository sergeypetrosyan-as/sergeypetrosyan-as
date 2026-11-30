import * as THREE from 'three';
import { Rng } from '../core/util.ts';

/**
 * Every surface on the Shelf is painted here, procedurally, onto canvases: tarred planks,
 * limewash, ashlar, slate, kelp thatch. No image files ship with the game.
 */

type Painter = (g: CanvasRenderingContext2D, size: number, rng: Rng) => void;

function canvasTexture(size: number, seed: number, paint: Painter, srgb = true): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  paint(g, size, new Rng(seed));
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const rgb = (r: number, g: number, b: number, a = 1): string => `rgba(${r | 0},${g | 0},${b | 0},${a})`;

function speckle(g: CanvasRenderingContext2D, size: number, rng: Rng, n: number, lo: number, hi: number, alpha: number): void {
  for (let i = 0; i < n; i++) {
    const v = rng.range(lo, hi);
    g.fillStyle = rgb(v, v, v, alpha);
    g.fillRect(rng.range(0, size), rng.range(0, size), rng.range(1, 3), rng.range(1, 3));
  }
}

/** Vertical boards with grain, knots and dark seams. `tone` is the base colour, `wear` adds pale scuffs. */
function planks(tone: [number, number, number], boards: number, wear: number): Painter {
  return (g, s, rng) => {
    const bw = s / boards;
    for (let i = 0; i < boards; i++) {
      const k = rng.range(0.82, 1.12);
      g.fillStyle = rgb(tone[0] * k, tone[1] * k, tone[2] * k);
      g.fillRect(i * bw, 0, bw, s);
      for (let j = 0; j < 46; j++) {
        const v = rng.range(-26, 22);
        g.strokeStyle = rgb(tone[0] + v, tone[1] + v, tone[2] + v, 0.35);
        g.lineWidth = rng.range(0.5, 1.6);
        const x = i * bw + rng.range(1, bw - 1);
        g.beginPath();
        g.moveTo(x, 0);
        g.bezierCurveTo(x + rng.range(-3, 3), s * 0.3, x + rng.range(-3, 3), s * 0.7, x + rng.range(-2, 2), s);
        g.stroke();
      }
      if (rng.chance(0.5)) {
        g.fillStyle = rgb(tone[0] * 0.45, tone[1] * 0.42, tone[2] * 0.4, 0.8);
        g.beginPath();
        g.ellipse(i * bw + rng.range(4, bw - 4), rng.range(0, s), rng.range(2, 4), rng.range(3, 7), 0, 0, 7);
        g.fill();
      }
      g.fillStyle = 'rgba(0,0,0,0.6)';
      g.fillRect(i * bw, 0, 1.5, s);
      // Butt joints and nail heads.
      const jy = rng.range(0, s);
      g.fillStyle = 'rgba(0,0,0,0.45)';
      g.fillRect(i * bw, jy, bw, 1.5);
      g.fillStyle = 'rgba(20,16,12,0.8)';
      g.fillRect(i * bw + 3, jy + 4, 2, 2);
      g.fillRect(i * bw + bw - 5, jy + 4, 2, 2);
    }
    speckle(g, s, rng, 900 * wear, 150, 215, 0.12);
  };
}

function plaster(tone: [number, number, number]): Painter {
  return (g, s, rng) => {
    g.fillStyle = rgb(...tone);
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 260; i++) {
      const v = rng.range(-22, 14);
      g.fillStyle = rgb(tone[0] + v, tone[1] + v, tone[2] + v, 0.1);
      g.beginPath();
      g.ellipse(rng.range(0, s), rng.range(0, s), rng.range(6, 44), rng.range(4, 22), rng.range(0, 3), 0, 7);
      g.fill();
    }
    // Rain streaks and salt bloom creeping up from the ground.
    for (let i = 0; i < 34; i++) {
      const x = rng.range(0, s);
      const grad = g.createLinearGradient(0, 0, 0, s);
      grad.addColorStop(0, 'rgba(60,66,60,0.12)');
      grad.addColorStop(1, 'rgba(60,66,60,0)');
      g.fillStyle = grad;
      g.fillRect(x, 0, rng.range(1, 5), rng.range(s * 0.2, s * 0.8));
    }
    speckle(g, s, rng, 2400, 90, 240, 0.06);
  };
}

function blocks(tone: [number, number, number], rows: number, mortar: string): Painter {
  return (g, s, rng) => {
    g.fillStyle = mortar;
    g.fillRect(0, 0, s, s);
    const rh = s / rows;
    for (let r = 0; r < rows; r++) {
      let x = r % 2 ? -rh * 0.8 : 0;
      while (x < s) {
        const w = rh * rng.range(1.3, 2.4);
        const k = rng.range(0.78, 1.14);
        g.fillStyle = rgb(tone[0] * k, tone[1] * k, tone[2] * k);
        g.fillRect(x + 1.5, r * rh + 1.5, w - 3, rh - 3);
        g.fillStyle = 'rgba(255,255,255,0.07)';
        g.fillRect(x + 1.5, r * rh + 1.5, w - 3, 2);
        g.fillStyle = 'rgba(0,0,0,0.16)';
        g.fillRect(x + 1.5, r * rh + rh - 4, w - 3, 2.5);
        x += w;
      }
    }
    speckle(g, s, rng, 2600, 40, 220, 0.07);
  };
}

/** Overlapping courses: slates, shingles or thatch depending on the parameters. */
function courses(tone: [number, number, number], rows: number, cols: number, ragged: number): Painter {
  return (g, s, rng) => {
    g.fillStyle = rgb(tone[0] * 0.5, tone[1] * 0.5, tone[2] * 0.5);
    g.fillRect(0, 0, s, s);
    const rh = s / rows;
    const cw = s / cols;
    for (let r = 0; r < rows; r++) {
      for (let c = -1; c < cols + 1; c++) {
        const k = rng.range(0.72, 1.16);
        const x = c * cw + (r % 2 ? cw / 2 : 0);
        const drop = rng.range(0, ragged) * rh;
        const grad = g.createLinearGradient(0, r * rh, 0, (r + 1) * rh + drop);
        grad.addColorStop(0, rgb(tone[0] * k * 0.7, tone[1] * k * 0.7, tone[2] * k * 0.7));
        grad.addColorStop(1, rgb(tone[0] * k, tone[1] * k, tone[2] * k));
        g.fillStyle = grad;
        g.fillRect(x + 0.8, r * rh, cw - 1.6, rh + drop);
        g.fillStyle = 'rgba(0,0,0,0.35)';
        g.fillRect(x + 0.8, (r + 1) * rh + drop - 1.5, cw - 1.6, 1.5);
      }
    }
    speckle(g, s, rng, 1400, 60, 200, 0.08);
  };
}

function grain(tone: [number, number, number], variance: number): Painter {
  return (g, s, rng) => {
    g.fillStyle = rgb(...tone);
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 5000; i++) {
      const v = rng.range(-variance, variance);
      g.fillStyle = rgb(tone[0] + v, tone[1] + v, tone[2] + v, 0.5);
      g.fillRect(rng.range(0, s), rng.range(0, s), rng.range(1, 4), rng.range(1, 4));
    }
  };
}

export type MatKey =
  | 'tar' | 'drift' | 'deck' | 'plaster' | 'plasterWarm' | 'stone' | 'stoneDark' | 'barnacle' | 'slate' | 'shingle' | 'thatch' | 'brick' | 'copper' | 'brass'
  | 'red' | 'ochre' | 'teal' | 'window' | 'lamp' | 'salt' | 'brine' | 'cloth' | 'iron' | 'kiln' | 'dark' | 'sack' | 'kelp' | 'road' | 'hull' | 'paper';

export class Materials {
  readonly map = {} as Record<MatKey, THREE.MeshStandardMaterial>;
  /** Metres of surface covered by one repeat of each material's texture. */
  readonly scale = {} as Record<MatKey, number>;

  constructor() {
    const tex = (seed: number, paint: Painter, size = 256): THREE.CanvasTexture => canvasTexture(size, seed, paint);
    const add = (key: MatKey, scale: number, opts: THREE.MeshStandardMaterialParameters, map?: THREE.Texture, bump = 0.6): void => {
      const m = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...opts });
      if (map) {
        m.map = map;
        m.bumpMap = map;
        m.bumpScale = bump;
      }
      m.name = key;
      this.map[key] = m;
      this.scale[key] = scale;
    };
    add('tar', 2.4, { roughness: 0.82 }, tex(11, planks([52, 44, 38], 8, 0.4)), 0.9);
    add('drift', 2.4, { roughness: 0.95 }, tex(12, planks([138, 132, 122], 8, 1.2)), 0.8);
    add('deck', 2.0, { roughness: 0.9 }, tex(13, planks([112, 98, 80], 6, 1)), 1);
    add('plaster', 4, { roughness: 0.96 }, tex(14, plaster([214, 208, 192])), 0.25);
    add('plasterWarm', 4, { roughness: 0.96 }, tex(15, plaster([198, 172, 138])), 0.25);
    add('stone', 3, { roughness: 0.92 }, tex(16, blocks([128, 126, 118], 6, '#4a4944')), 1.1);
    add('stoneDark', 3, { roughness: 0.9 }, tex(17, blocks([78, 80, 82], 6, '#2c2d2e')), 1.1);
    add('barnacle', 3, { roughness: 1 }, tex(18, blocks([92, 104, 92], 5, '#39443c')), 1.4);
    add('slate', 3, { roughness: 0.7 }, tex(19, courses([84, 96, 110], 8, 10, 0.1)), 0.9);
    add('shingle', 3, { roughness: 0.95 }, tex(20, courses([126, 118, 104], 9, 12, 0.3)), 1);
    add('thatch', 3.4, { roughness: 1 }, tex(21, courses([92, 96, 58], 12, 40, 0.8)), 1.3);
    add('brick', 2.6, { roughness: 0.94 }, tex(22, blocks([142, 82, 62], 10, '#5a4a40')), 0.8);
    add('copper', 3, { color: 0x4f9c86, roughness: 0.55, metalness: 0.6 }, tex(23, grain([150, 190, 176], 30)), 0.2);
    add('brass', 1, { color: 0xb08a3c, roughness: 0.4, metalness: 0.85 });
    add('red', 2, { roughness: 0.8 }, tex(24, planks([140, 52, 40], 5, 1.4)), 0.5);
    add('ochre', 2, { roughness: 0.8 }, tex(25, planks([176, 132, 54], 5, 1.4)), 0.5);
    add('teal', 2, { roughness: 0.8 }, tex(26, planks([52, 112, 108], 5, 1.4)), 0.5);
    add('window', 1, { color: 0x24403a, roughness: 0.2, metalness: 0.3, emissive: 0xffc27a, emissiveIntensity: 0 });
    add('lamp', 1, { color: 0x3a6a5c, roughness: 0.3, emissive: 0x7dffd0, emissiveIntensity: 0 });
    add('salt', 2, { roughness: 0.75 }, tex(27, grain([232, 230, 222], 14)), 0.5);
    add('brine', 1, { color: 0x9db9b2, roughness: 0.08, metalness: 0.1 });
    add('cloth', 2, { roughness: 1, side: THREE.DoubleSide }, tex(28, grain([150, 62, 44], 20)), 0.3);
    add('iron', 1, { color: 0x3a3836, roughness: 0.6, metalness: 0.7 });
    add('kiln', 1, { color: 0x30140a, emissive: 0xff6a1c, emissiveIntensity: 2.2 });
    add('dark', 1, { color: 0x0b0d0e, roughness: 1 });
    add('sack', 1.2, { roughness: 1 }, tex(29, grain([158, 140, 106], 18)), 0.6);
    add('kelp', 1.5, { roughness: 0.6 }, tex(30, grain([60, 84, 44], 22)), 0.5);
    add('road', 3, { roughness: 1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, tex(31, grain([124, 112, 94], 26)), 0.8);
    add('hull', 2.6, { roughness: 0.9, side: THREE.DoubleSide }, tex(32, planks([70, 58, 48], 7, 1.6)), 1.1);
    add('paper', 1, { color: 0xe9e2cf, roughness: 0.9, emissive: 0xe9e2cf, emissiveIntensity: 0.08 });
  }

  /** Night glow: windows warm, lamps brineglass green. `night` is 0 (day) to 1 (deep night). */
  setNight(night: number): void {
    this.map.window.emissiveIntensity = night * 1.6;
    this.map.lamp.emissiveIntensity = 0.15 + night * 3.2;
  }
}
