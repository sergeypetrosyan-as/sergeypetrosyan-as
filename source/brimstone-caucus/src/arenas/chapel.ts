// Chapel of the Unquiet Charter — an abandoned gothic frontier church turned occult.
// Pale green / violet glow against warm candle banks.
import * as THREE from 'three';
import type { Arena } from './types.ts';
import {
  Burst, FlameField, Merger, Particles, Pendulum, SLAB, TAU, Tracker, archShape, canvasTex, fbm, finishArena, fitText,
  glowMat, glowTex, groundQuads, hdr, makeKeyLight, makeRng, mergeRaw, paintNoise, plankTex, rockify, shaftGeo, shaftTex,
  smooth, stoneTex,
} from './kit.ts';
import type { Ctx } from './kit.ts';

const HX = 14.6;
const ZA = -25; // altar wall
const ZE = 21; // entrance wall
const WH = 9;
const APEX = 14.6;
const COL_Z = [-21.75, -14.25, -6.75, 0.75, 8.25, 15.75];
const WIN_Z = [-18, -10.5, -3, 4.5, 12];

const S_LITE = 0xd8d4cc;
const S_MID = 0xa8a4a0;
const S_DARK = 0x74706e;
const W_DARK = 0x7a6050;
const W_MID = 0xb09078;
const W_BLACK = 0x40342e;
const BRASS = 0xd0a850;
const IRON = 0x34302e;
const BONE = 0xf1ede7;
const WINE = 0x72151d;

const GLASS: string[][] = [
  ['#6a2cff', '#a060ff', '#3a1890', '#38e890'],
  ['#1fae6a', '#58ffb0', '#0e6a48', '#b070ff'],
  ['#8a1626', '#e33a4a', '#5a2ad0', '#e0a040'],
  ['#4a2ad8', '#38d8a0', '#7a3cff', '#d8c060'],
];

function drawGlass(ctx: Ctx, ox: number, k: number): void {
  const r = makeRng(900 + k);
  const pal = GLASS[k];
  ctx.save();
  ctx.translate(ox, 0);
  ctx.beginPath();
  ctx.rect(0, 0, 256, 512);
  ctx.clip();
  ctx.fillStyle = '#060506';
  ctx.fillRect(0, 0, 256, 512);
  const cw = 32;
  const ch = 46;
  for (let j = -1; j < 13; j++) {
    for (let i = -1; i < 9; i++) {
      const cx = i * cw + (j % 2 ? cw / 2 : 0) + cw / 2;
      const cy = j * (ch / 2) + ch / 2;
      ctx.fillStyle = pal[(r() * 3) | 0];
      ctx.globalAlpha = 0.45 + r() * 0.55;
      ctx.beginPath();
      ctx.moveTo(cx, cy - ch / 2 + 2);
      ctx.lineTo(cx + cw / 2 - 2, cy);
      ctx.lineTo(cx, cy + ch / 2 - 2);
      ctx.lineTo(cx - cw / 2 + 2, cy);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  // medallion
  const my = 210;
  ctx.fillStyle = '#060506';
  ctx.beginPath();
  ctx.arc(128, my, 86, 0, TAU);
  ctx.fill();
  ctx.fillStyle = pal[3];
  ctx.beginPath();
  ctx.arc(128, my, 78, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#060506';
  ctx.strokeStyle = '#060506';
  ctx.lineWidth = 7;
  if (k === 0) {
    ctx.beginPath();
    ctx.ellipse(128, my, 58, 30, 0, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(128, my, 16, 0, TAU);
    ctx.fill();
  } else if (k === 1) {
    ctx.beginPath();
    ctx.moveTo(84, my - 54);
    ctx.lineTo(172, my - 54);
    ctx.lineTo(84, my + 54);
    ctx.lineTo(172, my + 54);
    ctx.closePath();
    ctx.stroke();
  } else if (k === 2) {
    ctx.beginPath();
    for (let i = 0; i < 7; i++) {
      const a = ((i * 3) / 7) * TAU - Math.PI / 2;
      ctx.lineTo(128 + Math.cos(a) * 62, my + Math.sin(a) * 62);
    }
    ctx.closePath();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(128, my - 8, 40, 0, TAU);
    ctx.fill();
    ctx.fillRect(106, my + 20, 44, 30);
    ctx.fillStyle = pal[3];
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(128 + s * 16, my - 8, 10, 0, TAU);
      ctx.fill();
    }
  }
  // moonlight falloff + grime
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, 'rgba(255,255,255,0.16)');
  g.addColorStop(0.45, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.62)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.3 + r() * 0.5})`;
    ctx.fillRect(r() * 256, r() * 512, 10 + r() * 24, 14 + r() * 30);
  }
  ctx.restore();
}

export function createChapel(): Arena {
  const group = new THREE.Group();
  group.name = 'arena:chapel';
  const tr = new Tracker();
  const rng = makeRng(0xc4a9e1);
  const rr = (a: number, b: number): number => a + (b - a) * rng();

  // ---- textures
  const floorTex = stoneTex(tr, { seed: 61, a: [50, 56, 54], b: [132, 138, 128], rows: 4, cols: 4, size: 1024 });
  const wallTex = stoneTex(tr, { seed: 62, a: [62, 60, 66], b: [136, 132, 140], rows: 8, cols: 4 });
  const woodTex = plankTex(tr, { seed: 63, a: [84, 62, 46], b: [168, 132, 100], planks: 4 });
  const glassTex = canvasTex(tr, 1024, 512, (ctx) => {
    for (let k = 0; k < 4; k++) drawGlass(ctx, k * 256, k);
  });
  glassTex.wrapS = glassTex.wrapT = THREE.ClampToEdgeWrapping;
  const roseTex = canvasTex(tr, 512, 512, (ctx, w) => {
    const r = makeRng(71);
    ctx.fillStyle = '#060506';
    ctx.fillRect(0, 0, w, w);
    const cols = ['#7a3cff', '#38e890', '#8a1626', '#b070ff', '#1fae6a', '#e0a040'];
    for (const [r0, r1, n] of [[236, 150, 16], [140, 84, 8]]) {
      for (let i = 0; i < n; i++) {
        const a0 = (i / n) * TAU + 0.03;
        const a1 = ((i + 1) / n) * TAU - 0.03;
        ctx.fillStyle = cols[(i + (n === 8 ? 3 : 0)) % cols.length];
        ctx.globalAlpha = 0.6 + r() * 0.4;
        ctx.beginPath();
        ctx.arc(256, 256, r0, a0, a1);
        ctx.arc(256, 256, r1, a1, a0, true);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#d8ffe8';
    ctx.beginPath();
    ctx.arc(256, 256, 72, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#060506';
    ctx.fillStyle = '#060506';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(256, 256, 52, 26, 0, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 256, 13, 0, TAU);
    ctx.fill();
  });
  const sigilTex = canvasTex(tr, 1024, 1024, (ctx, w) => {
    const r = makeRng(72);
    const c = w / 2;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, w);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const [lw, blur, col] of [[16, 26, 'rgba(255,255,255,0.22)'], [4.5, 8, '#ffffff']] as [number, number, string][]) {
      const rs = makeRng(73);
      ctx.strokeStyle = col;
      ctx.fillStyle = col;
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = blur;
      ctx.lineWidth = lw;
      for (const rad of [484, 426, 250, 96]) {
        ctx.beginPath();
        ctx.arc(c, c, rad, 0, TAU);
        ctx.stroke();
      }
      ctx.beginPath();
      for (let i = 0; i <= 7; i++) {
        const a = ((i * 3) / 7) * TAU - Math.PI / 2;
        ctx.lineTo(c + Math.cos(a) * 426, c + Math.sin(a) * 426);
      }
      ctx.stroke();
      ctx.beginPath();
      for (let i = 0; i <= 3; i++) {
        const a = (i / 3) * TAU + Math.PI / 2;
        ctx.lineTo(c + Math.cos(a) * 250, c + Math.sin(a) * 250);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(c, c, 66, 32, 0, 0, TAU);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(c, c, 14, 0, TAU);
      ctx.fill();
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * TAU - Math.PI / 2;
        ctx.beginPath();
        ctx.arc(c + Math.cos(a) * 338, c + Math.sin(a) * 338, 22, 0, TAU);
        ctx.stroke();
      }
      // rune band
      ctx.lineWidth = lw * 0.7;
      for (let i = 0; i < 30; i++) {
        const a = (i / 30) * TAU;
        ctx.save();
        ctx.translate(c + Math.cos(a) * 455, c + Math.sin(a) * 455);
        ctx.rotate(a + Math.PI / 2);
        ctx.beginPath();
        let x = (((rs() * 3) | 0) - 1) * 9;
        let y = -18;
        ctx.moveTo(x, y);
        for (let s = 0; s < 3; s++) {
          x = (((rs() * 3) | 0) - 1) * 9;
          y += 12;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }
    }
    // wear: bites out of the lines
    ctx.shadowBlur = 0;
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = `rgba(0,0,0,${0.3 + r() * 0.6})`;
      ctx.beginPath();
      ctx.arc(r() * w, r() * w, 3 + r() * 14, 0, TAU);
      ctx.fill();
    }
  });
  sigilTex.wrapS = sigilTex.wrapT = THREE.ClampToEdgeWrapping;
  const mistTex = canvasTex(tr, 256, 256, (ctx, w) => {
    const f = fbm(w, 74, 3, 5);
    const img = ctx.createImageData(w, w);
    for (let i = 0; i < f.length; i++) {
      const v = 255 * smooth(0.38, 0.85, f[i]);
      img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  });
  const bannerTex = canvasTex(tr, 256, 512, (ctx, w, h) => {
    paintNoise(ctx, 256, 75, 6, 5, [64, 10, 16], [128, 26, 36], 6, 1);
    ctx.drawImage(ctx.canvas, 0, 0, 256, 256, 0, 256, 256, 256);
    ctx.strokeStyle = '#d0a850';
    ctx.fillStyle = '#d0a850';
    ctx.lineWidth = 5;
    ctx.strokeRect(14, 14, w - 28, h - 60);
    ctx.beginPath();
    ctx.arc(128, 150, 70, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i <= 7; i++) {
      const a = ((i * 3) / 7) * TAU - Math.PI / 2;
      ctx.lineTo(128 + Math.cos(a) * 66, 150 + Math.sin(a) * 66);
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(128, 150, 22, 11, 0, 0, TAU);
    ctx.fill();
    fitText(ctx, 'THE CHARTER', 128, 280, 200, 34, SLAB);
    fitText(ctx, 'ENDURES', 128, 326, 200, 40, SLAB);
    fitText(ctx, 'SIGNED · SEALED', 128, 388, 190, 20, SLAB);
    fitText(ctx, 'UNBURIED', 128, 416, 190, 20, SLAB);
    // tattered hem
    ctx.globalCompositeOperation = 'destination-out';
    const r = makeRng(76);
    for (let x = 0; x < w; ) {
      const tw = 14 + r() * 30;
      ctx.beginPath();
      ctx.moveTo(x, h);
      ctx.lineTo(x + tw / 2, h - 20 - r() * 60);
      ctx.lineTo(x + tw, h);
      ctx.fill();
      x += tw;
    }
    ctx.globalCompositeOperation = 'source-over';
  });
  bannerTex.wrapS = bannerTex.wrapT = THREE.ClampToEdgeWrapping;
  const glow = glowTex(tr);
  const shaft = shaftTex(tr);

  // ---- materials
  const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, bumpMap: floorTex, bumpScale: 2, roughness: 0.72, vertexColors: true });
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, bumpMap: wallTex, bumpScale: 1.6, roughness: 0.93, vertexColors: true });
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, bumpMap: woodTex, bumpScale: 1.1, roughness: 0.8, vertexColors: true });
  const metalMat = new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.45, vertexColors: true });

  // ---- floor
  const floor = new Merger(0.25);
  floor.box(2 * HX + 2, 0.3, ZE - ZA + 2, 0, -0.3, (ZA + ZE) / 2);
  group.add(floor.build(floorMat));

  // ---- stone shell: walls, gables, columns, window tracery, dais, altar, statues, rubble
  const stone = new Merger(0.25);
  const len = ZE - ZA;
  const zc = (ZA + ZE) / 2;
  for (const s of [-1, 1]) stone.box(0.8, WH, len + 1.6, s * (HX + 0.4), 0, zc, S_MID);
  for (const z of [ZA - 0.4, ZE + 0.4]) {
    stone.box(2 * HX + 1.6, WH, 0.8, 0, 0, z, S_MID);
    const tri = new THREE.Shape();
    tri.moveTo(-HX - 0.8, 0);
    tri.lineTo(HX + 0.8, 0);
    tri.lineTo(0, APEX - WH + 0.4);
    tri.closePath();
    stone.add(new THREE.ExtrudeGeometry(tri, { depth: 0.8, bevelEnabled: false }), { p: [0, WH, z - 0.4], c: S_MID });
  }
  for (const s of [-1, 1]) {
    for (const z of COL_Z) {
      const x = s * (HX - 0.45);
      stone.cyl(0.4, 0.46, WH - 1.3, x, 0.7, z, S_LITE, 10).box(1.1, 0.7, 1.1, x, 0, z, S_DARK).box(0.92, 0.16, 0.92, x, 0.7, z, S_LITE);
      stone.box(1.0, 0.24, 1.0, x, WH - 0.84, z, S_LITE).box(1.24, 0.6, 1.24, x, WH - 0.6, z, S_DARK);
    }
    // window tracery
    for (const z of WIN_Z) {
      const outer = archShape(2.9, 3.7, 1.9);
      outer.holes.push(archShape(2.2, 3.55, 1.6));
      stone.at([s * HX, 2.2, z], (-s * Math.PI) / 2, () => {
        stone.add(new THREE.ExtrudeGeometry(outer, { depth: 0.34, bevelEnabled: false, curveSegments: 8 }), { p: [0, -0.18, 0], c: S_LITE });
        stone.box(0.12, 4.6, 0.16, 0, 0, 0.1, S_DARK).box(2.3, 0.12, 0.16, 0, 3.4, 0.1, S_DARK).box(3.3, 0.24, 0.5, 0, -0.4, 0.1, S_DARK);
      });
    }
  }
  // dais + altar
  stone.box(13, 0.22, 12, 0, 0, -19, S_DARK).box(11, 0.22, 10.6, 0, 0.22, -19.7, S_MID).box(9, 0.22, 9.2, 0, 0.44, -20.4, S_LITE);
  stone.box(3.6, 1.05, 1.3, 0, 0.66, -20, S_MID).box(4.0, 0.12, 1.6, 0, 1.71, -20, S_LITE).box(3.8, 0.14, 1.46, 0, 0.66, -20, S_DARK);
  for (const s of [-1, 1]) stone.box(0.3, 0.9, 1.34, s * 1.5, 0.8, -20, S_DARK);
  // headless statues in the apse corners
  const robe = [[0.44, 0], [0.38, 0.5], [0.3, 1.2], [0.36, 1.48], [0.2, 1.62], [0.09, 1.67], [0, 1.67]].map(([a, b]) => new THREE.Vector2(a, b));
  for (const s of [-1, 1]) {
    stone.box(1.1, 1.2, 1.1, s * 10.4, 0, -22.6, S_DARK).box(1.3, 0.14, 1.3, s * 10.4, 1.2, -22.6, S_LITE);
    stone.add(new THREE.LatheGeometry(robe, 10), { p: [s * 10.4, 1.34, -22.6], s: [1, 1.25, 0.8], c: S_LITE });
    stone.limb([s * 10.4 - s * 0.3, 2.9, -22.5], [s * 10.4 - s * 0.75, 3.5, -22.1], 0.09, 0.06, S_LITE, 6);
  }
  // rubble
  for (const [x, z, n] of [[-12.4, -1.6, 6], [12.8, -9.2, 7], [11.9, 17.6, 6], [-12.2, 19.4, 8], [-9.5, -15.6, 4], [12.6, 5.6, 4]]) {
    for (let i = 0; i < n; i++) {
      const sz = rr(0.2, 0.6);
      stone.add(rockify(new THREE.BoxGeometry(sz * 1.4, sz, sz * 1.1, 2, 2, 2), sz * 0.22, i + x), { p: [x + rr(-1, 1), sz * 0.4, z + rr(-1.1, 1.1)], r: [rr(-0.3, 0.3), rr(0, 3), rr(-0.3, 0.3)], c: rng() < 0.5 ? S_MID : S_DARK });
    }
  }
  // a broken column drum toppled by the door
  stone.add(new THREE.CylinderGeometry(0.42, 0.42, 1.7, 10), { p: [-11.6, 0.42, 16.6], r: [Math.PI / 2, 0, 0.5], c: S_LITE });
  // door arch on the entrance wall + rose rings
  const doorArch = archShape(4.4, 3.6, 2.0);
  doorArch.holes.push(archShape(3.3, 3.5, 1.5));
  stone.add(new THREE.ExtrudeGeometry(doorArch, { depth: 0.4, bevelEnabled: false, curveSegments: 8 }), { p: [0, 0, ZE], r: Math.PI, c: S_LITE });
  stone.add(new THREE.TorusGeometry(2.56, 0.22, 6, 32), { p: [0, 9.7, ZA + 0.08], c: S_LITE });
  stone.add(new THREE.TorusGeometry(1.36, 0.16, 6, 24), { p: [0, 10.2, ZE - 0.08], c: S_LITE });
  group.add(stone.build(wallMat, false, true));

  // ---- timber: roof, trusses (never cast) and pews, doors (cast)
  const roof = new Merger(0.5);
  const th = Math.atan2(APEX - WH, HX + 0.8);
  const rl = Math.hypot(APEX - WH, HX + 0.8);
  for (const s of [-1, 1]) {
    roof.add(new THREE.BoxGeometry(rl + 0.6, 0.25, len + 1.6), { p: [(s * (HX + 0.8)) / 2, (WH + APEX) / 2 + 0.25, zc], r: [0, 0, -s * th], c: W_BLACK });
    for (const t of [0.25, 0.5, 0.75]) roof.box(0.26, 0.3, len, s * (HX + 0.8) * (1 - t), WH + (APEX - WH) * t - 0.25, zc, W_DARK);
  }
  roof.box(0.34, 0.4, len, 0, APEX - 0.55, zc, W_DARK);
  for (const z of COL_Z) {
    roof.box(2 * HX, 0.4, 0.4, 0, WH - 0.2, z, W_DARK).box(0.32, APEX - WH - 0.6, 0.32, 0, WH + 0.2, z, W_DARK);
    for (const s of [-1, 1]) {
      roof.limb([s * (HX - 0.2), WH + 0.1, z], [0, APEX - 0.5, z], 0.2, 0.2, W_MID, 4);
      roof.limb([s * 6.5, WH + 0.2, z], [0, WH + 3.2, z], 0.13, 0.13, W_DARK, 4);
      roof.limb([s * (HX - 0.6), 6.6, z], [s * 10.6, WH - 0.2, z], 0.14, 0.14, W_DARK, 4);
    }
  }
  group.add(roof.build(woodMat, false, false));

  const wood = new Merger(0.8);
  const metal = new Merger(1);
  const pew = (x: number, y: number, z: number, L: number, rot: number | [number, number, number]): void => {
    wood.at([x, y, z], rot, () => {
      wood.box(L, 0.06, 0.5, 0, 0.45, 0, W_MID).box(L, 0.8, 0.06, 0, 0.3, -0.27, W_DARK).box(L, 0.1, 0.1, 0, 1.1, -0.27, W_MID).box(L, 0.28, 0.04, 0, 0, 0.2, W_DARK);
      for (const s of [-1, 1]) {
        wood.box(0.07, 1.16, 0.64, (s * L) / 2, 0, -0.03, W_BLACK);
        wood.add(new THREE.ConeGeometry(0.09, 0.26, 4), { p: [(s * L) / 2, 1.29, -0.27], c: W_BLACK });
      }
    });
  };
  const rows = [13.0, 14.7, 16.4, 18.1];
  rows.forEach((z, i) => {
    for (const s of [-1, 1]) {
      const k = (i * 2 + (s > 0 ? 1 : 0)) % 8;
      if (k === 1 || k === 6) pew(s * 5.6 + rr(-0.4, 0.4), 0.33, z + 0.3, 6.4, [-Math.PI / 2 + 0.06, rr(-0.25, 0.25), 0]);
      else if (k === 3) pew(s * 6.2, 0, z, 6.4, rr(0.25, 0.45));
      else if (k === 4) pew(s * 5.9, 0.5, z, 6.4, [0.5, rr(-0.2, 0.2), 0.14]);
      else pew(s * 5.6, 0, z, 6.4, rr(-0.04, 0.04));
    }
  });
  pew(-10.9, 0.34, -13.6, 3.6, [1.45, 0.8, 0.1]);
  pew(10.6, 0.5, -13.4, 3.6, [0.3, -0.9, 0.7]);
  pew(-13.1, 0, 4.4, 3.0, Math.PI / 2);
  pew(13.1, 0, -3.2, 3.0, -Math.PI / 2 + 0.12);
  // entrance doors: one leaf ajar
  wood.box(1.62, 4.3, 0.12, 0.85, 0, ZE - 0.12, W_DARK);
  wood.at([-1.65, 0, ZE - 0.12], 0.62, () => {
    wood.box(1.62, 4.3, 0.12, 0.81, 0, 0, W_DARK);
    for (const y of [0.9, 2.2, 3.5]) metal.box(1.4, 0.09, 0.03, 0.75, y, -0.08, IRON);
  }, 1, metal);
  for (const y of [0.9, 2.2, 3.5]) metal.box(1.4, 0.09, 0.03, 0.9, y, ZE - 0.2, IRON);
  // reliquary ballot box, lectern book
  wood.box(0.74, 0.5, 0.46, 0, 1.83, -20.36, W_BLACK).box(0.3, 0.012, 0.05, 0, 2.33, -20.36, 0x050404);
  for (const s of [-1, 1]) metal.box(0.05, 0.52, 0.48, s * 0.26, 1.83, -20.36, BRASS);
  wood.add(new THREE.BoxGeometry(0.34, 0.03, 0.44), { p: [-0.17, 1.87, -19.62], r: [0, 0, 0.14], c: BONE }).add(new THREE.BoxGeometry(0.34, 0.03, 0.44), { p: [0.17, 1.87, -19.62], r: [0, 0, -0.14], c: BONE });
  // altar cloth
  wood.box(1.5, 0.02, 1.64, 0, 1.83, -20, WINE).box(1.5, 1.0, 0.02, 0, 0.84, -19.18, WINE).box(1.5, 0.06, 0.03, 0, 0.84, -19.17, BRASS);

  // ---- candles everywhere
  const candles: { x: number; y: number; z: number; h: number }[] = [];
  const pools: { x: number; z: number; r: number; y?: number }[] = [];
  for (let i = 0; i < 40; i++) {
    const x = rr(0.55, 1.9) * (i % 2 ? 1 : -1);
    candles.push({ x, y: 1.83, z: rr(-20.68, -19.34), h: rr(0.1, 0.46) });
  }
  for (const [z, y, x1, n] of [[-13.25, 0.22, 6.2, 15], [-14.65, 0.44, 5.2, 13], [-16.05, 0.66, 4.2, 10]]) {
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) candles.push({ x: s * rr(1.3, x1), y, z: z + rr(-0.14, 0.1), h: rr(0.08, 0.36) });
  }
  for (let i = 0; i < 34; i++) {
    const a = rng() * TAU;
    const d = rr(2.3, 3.6);
    candles.push({ x: Math.cos(a) * d * 1.1, y: 0.66, z: -20 + Math.sin(a) * d * 0.7, h: rr(0.1, 0.5) });
  }
  pools.push({ x: 0, z: -17.4, r: 6.5, y: 0.7 }, { x: 0, z: -13.6, r: 5, y: 0.25 });
  // candelabra flanking the altar
  for (const s of [-1, 1]) {
    const cx = s * 3.0;
    const cz = -18.5;
    metal.cyl(0.03, 0.05, 1.7, cx, 0.66, cz, IRON, 6).cyl(0.2, 0.26, 0.06, cx, 0.66, cz, IRON, 8);
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * TAU;
      const tx = cx + Math.cos(a) * 0.36;
      const tz = cz + Math.sin(a) * 0.36;
      const ty = 2.36 + (k % 2) * 0.16;
      metal.limb([cx, 2.2, cz], [tx, ty, tz], 0.014, 0.012, IRON, 4).cyl(0.045, 0.02, 0.03, tx, ty, tz, BRASS, 6);
      candles.push({ x: tx, y: ty + 0.03, z: tz, h: rr(0.14, 0.26) });
    }
  }
  // clusters at every column foot
  for (const s of [-1, 1]) {
    for (const z of COL_Z) {
      const cx = s * (HX - 1.5);
      for (let i = 0; i < 7; i++) candles.push({ x: cx + rr(-0.35, 0.4), y: 0, z: z + rr(-0.7, 0.7), h: rr(0.1, 0.5) });
      pools.push({ x: cx, z, r: 1.9 });
    }
  }
  // low candles ringing the sigil (all under half a metre)
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * TAU - Math.PI / 2;
    const cx = Math.cos(a) * 8.5;
    const cz = Math.sin(a) * 8.5;
    for (let i = 0; i < 8; i++) candles.push({ x: cx + rr(-0.4, 0.4), y: 0, z: cz + rr(-0.4, 0.4), h: rr(0.07, 0.3) });
    pools.push({ x: cx, z: cz, r: 1.5 });
  }
  // iron stands between the columns
  for (const [x, z] of [[-12.6, -9.4], [12.6, 7.4], [-12.4, 10.6], [12.5, -17.5]]) {
    metal.cyl(0.025, 0.04, 1.5, x, 0, z, IRON, 6).cyl(0.26, 0.26, 0.03, x, 1.5, z, IRON, 10);
    for (let k = 0; k < 3; k++) metal.limb([x, 0.5, z], [x + Math.cos(k * 2.1) * 0.3, 0, z + Math.sin(k * 2.1) * 0.3], 0.02, 0.02, IRON, 4);
    for (let i = 0; i < 6; i++) candles.push({ x: x + rr(-0.2, 0.2), y: 1.53, z: z + rr(-0.2, 0.2), h: rr(0.1, 0.3) });
    pools.push({ x, z, r: 1.6 });
  }
  group.add(wood.build(woodMat, true, true), metal.build(metalMat, true, false));

  const candleGeo = new THREE.CylinderGeometry(0.026, 0.034, 1, 6);
  candleGeo.translate(0, 0.5, 0);
  const candleMesh = new THREE.InstancedMesh(candleGeo, new THREE.MeshStandardMaterial({ roughness: 0.55, emissive: 0x6a3a14, emissiveIntensity: 0.55 }), candles.length);
  const cm = new THREE.Matrix4();
  const cc = new THREE.Color();
  candles.forEach((c, i) => {
    const w = rr(0.8, 1.5);
    candleMesh.setMatrixAt(i, cm.makeScale(w, c.h, w).setPosition(c.x, c.y, c.z));
    candleMesh.setColorAt(i, cc.set(rng() < 0.14 ? 0x8a1a22 : rng() < 0.5 ? 0xf1ede7 : 0xe2cf9c));
  });
  group.add(candleMesh);
  const flames = new FlameField(candles.map((c) => ({ x: c.x, y: c.y + c.h + 0.004, z: c.z, s: rr(0.08, 0.12) })), 0xfff2b8, 0xff8a22, 3.2, 81);
  group.add(flames.mesh);
  const poolMat = glowMat(glow, hdr(0xff8a30, 1), 0.2);
  const poolMesh = new THREE.Mesh(groundQuads(pools), poolMat);
  poolMesh.renderOrder = 1;
  group.add(poolMesh);

  // ---- stained glass, rose windows, shafts
  const glass = new Merger(1);
  const shaftsV: THREE.BufferGeometry[] = [];
  const shaftsG: THREE.BufferGeometry[] = [];
  WIN_Z.forEach((z, wi) => {
    for (const s of [-1, 1]) {
      const k = (wi + (s > 0 ? 2 : 0)) % 4;
      const g = new THREE.ShapeGeometry(archShape(2.3, 3.55, 1.62), 8);
      const p = g.attributes.position as THREE.BufferAttribute;
      const uv = g.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, (k + p.getX(i) / 2.3 + 0.5) / 4, p.getY(i) / 5.17);
      glass.add(g, { p: [s * (HX - 0.05), 2.2, z], r: (-s * Math.PI) / 2, uv: 'keep' });
      const t = Math.min(8.2, (HX - 0.3 - Math.sqrt(Math.max(0, 11.9 * 11.9 - z * z))) / 0.78);
      const from = new THREE.Vector3(s * (HX - 0.3), 5.3, z);
      const to = new THREE.Vector3(s * (HX - 0.3 - t * 0.78), 5.3 - t * 0.61, z + 0.4);
      (k % 2 ? shaftsG : shaftsV).push(shaftGeo(from, to, 2.0, 3.2));
    }
  });
  const glassMat = new THREE.MeshBasicMaterial({ map: glassTex, color: hdr(0xffffff, 1.7) });
  group.add(glass.build(glassMat, false, false));
  const roseMat = new THREE.MeshBasicMaterial({ map: roseTex, color: hdr(0xffffff, 1.6) });
  const rose = new THREE.Mesh(new THREE.CircleGeometry(2.5, 40), roseMat);
  rose.position.set(0, 9.7, ZA + 0.06);
  const oculus = new THREE.Mesh(new THREE.CircleGeometry(1.32, 32), roseMat);
  oculus.position.set(0, 10.2, ZE - 0.06);
  oculus.rotation.y = Math.PI;
  group.add(rose, oculus);
  const shaftMatV = glowMat(shaft, hdr(0x9a62ff, 1), 0.22);
  const shaftMatG = glowMat(shaft, hdr(0x58f0a0, 1), 0.18);
  group.add(new THREE.Mesh(mergeRaw(shaftsV), shaftMatV), new THREE.Mesh(mergeRaw(shaftsG), shaftMatG));
  // rose window beam down onto the altar, and the cold crack of the door
  const altarBeam = new THREE.Mesh(shaftGeo(new THREE.Vector3(0, 9.7, ZA + 0.4), new THREE.Vector3(0, 1.6, -17), 4.4, 5.6), shaftMatV);
  const doorGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 4.4), new THREE.MeshBasicMaterial({ color: hdr(0x9fc0ff, 1.5), fog: false }));
  doorGlow.position.set(0, 2.2, ZE - 0.02);
  doorGlow.rotation.y = Math.PI;
  const doorBeam = new THREE.Mesh(shaftGeo(new THREE.Vector3(-0.9, 2.1, ZE - 0.3), new THREE.Vector3(-2.6, 0.2, 14.2), 1.0, 2.6), glowMat(shaft, hdr(0x9fc0ff, 1), 0.2));
  group.add(altarBeam, doorGlow, doorBeam);

  // banners
  const bannerMat = new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.95, side: THREE.DoubleSide, alphaTest: 0.5 });
  const banners = new Merger(1);
  banners.add(new THREE.PlaneGeometry(2.7, 5.4), { p: [0, 4.3, ZA + 0.12], uv: 'keep' });
  for (const s of [-1, 1]) banners.add(new THREE.PlaneGeometry(1.9, 3.8), { p: [s * 5.4, 5.6, ZA + 0.12], r: [0, 0, s * 0.03], uv: 'keep' });
  for (const s of [-1, 1]) banners.add(new THREE.PlaneGeometry(1.6, 3.2), { p: [s * 6.2, 6.6, ZE - 0.12], r: [0, Math.PI, s * 0.05], uv: 'keep' });
  group.add(banners.build(bannerMat, false, true));

  // ---- the sigil
  const sigilBase = hdr(0x58ff9c, 1.15);
  const sigilMat = glowMat(sigilTex, sigilBase.clone(), 1);
  const sigil = new THREE.Mesh(new THREE.PlaneGeometry(13.4, 13.4), sigilMat);
  sigil.rotation.x = -Math.PI / 2;
  sigil.position.y = 0.02;
  group.add(sigil);

  // ---- ground mist
  const mists = [{ y: 0.12, c: 0x2f6f4c, sx: 0.011, sz: 0.004 }, { y: 0.27, c: 0x4a3a80, sx: -0.007, sz: 0.009 }, { y: 0.42, c: 0x2c5a4a, sx: 0.004, sz: -0.012 }].map((m, i) => {
    const t = tr.add(mistTex.clone());
    t.needsUpdate = true;
    t.repeat.set(2 + i * 0.5, 3 + i * 0.7);
    const mat = glowMat(t, hdr(m.c, 1), 0.55);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2 * HX, len), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(0, m.y, zc);
    mesh.renderOrder = 2;
    group.add(mesh);
    return { ...m, tex: t };
  });

  // ---- hanging censers
  const brassMat = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.5, vertexColors: true });
  const censers: { pend: Pendulum; mat: THREE.MeshBasicMaterial; base: THREE.Color; light: THREE.PointLight | null; phase: number }[] = [];
  const bowl = [[0, -0.28], [0.12, -0.24], [0.2, -0.1], [0.21, 0], [0.15, 0.1], [0.06, 0.2], [0.03, 0.3], [0, 0.32]].map(([a, b]) => new THREE.Vector2(a, b));
  const censer = (x: number, z: number, L: number, color: number, lit: number): void => {
    const pivot = new THREE.Group();
    pivot.position.set(x, WH - 0.2, z);
    const b = new Merger(1);
    const g = new Merger(1);
    b.limb([0, 0, 0], [0, -L + 0.75, 0], 0.012, 0.012, IRON, 4);
    for (let k = 0; k < 3; k++) b.limb([0, -L + 0.75, 0], [Math.cos(k * 2.1) * 0.2, -L + 0.02, Math.sin(k * 2.1) * 0.2], 0.008, 0.008, IRON, 4);
    b.add(new THREE.LatheGeometry(bowl, 12), { p: [0, -L, 0], c: BRASS });
    b.add(new THREE.TorusGeometry(0.215, 0.018, 5, 16), { p: [0, -L + 0.03, 0], r: [Math.PI / 2, 0, 0], c: BRASS });
    g.cyl(0.218, 0.214, 0.05, 0, -L - 0.06, 0, undefined, 12).add(new THREE.SphereGeometry(0.06, 8, 6), { p: [0, -L + 0.36, 0] });
    const base = hdr(color, 2.6);
    const mat = new THREE.MeshBasicMaterial({ color: base.clone() });
    pivot.add(b.build(brassMat, true, false), g.build(mat, false, false));
    let light: THREE.PointLight | null = null;
    if (lit > 0) {
      light = new THREE.PointLight(color, lit, 22, 2);
      light.position.set(0, -L - 0.2, 0);
      pivot.add(light);
    }
    group.add(pivot);
    censers.push({ pend: new Pendulum(pivot, 1.55, 0.35, 0.03, rng() * 6, 0.7), mat, base, light, phase: rng() * 9 });
  };
  censer(-5.2, COL_Z[2], 3.3, 0x58ff9c, 36);
  censer(5.2, COL_Z[2], 3.2, 0xa060ff, 0);
  censer(-5.2, COL_Z[4], 3.2, 0xa060ff, 36);
  censer(5.2, COL_Z[4], 3.35, 0x58ff9c, 0);

  // ---- lights
  const keyOffset = new THREE.Vector3(4, 13, 7);
  const keyLight = makeKeyLight(group, 0xb4d8c8, 1.55, keyOffset);
  group.add(new THREE.HemisphereLight(0x44326a, 0x0b120c, 0.8));
  const altarLight = new THREE.PointLight(0xff9040, 300, 46, 2);
  altarLight.position.set(0, 3.2, -17.2);
  const under = new THREE.DirectionalLight(0x58ff9c, 0.32);
  under.position.set(0, -10, 0);
  const violet = new THREE.SpotLight(0xa060ff, 420, 40, 0.7, 0.85, 2);
  violet.position.set(-13.6, 6.2, -3);
  violet.target.position.set(0, 1, 0);
  const green = new THREE.SpotLight(0x58ffa0, 260, 40, 0.7, 0.85, 2);
  green.position.set(13.6, 6.2, 4.5);
  green.target.position.set(0, 1, 0);
  group.add(altarLight, under, violet, violet.target, green, green.target);

  // ---- ambience
  const ash = new Particles({ count: 620, seed: 6, box: [26, 9, 26], vel: [0.08, -0.24, 0.05], size: 0.055, color: 0xd4d6cc, opacity: 0.5, sway: 0.4, centreY: 4.5 });
  const motes = new Particles({ count: 170, seed: 7, box: [13, 4.2, 13], vel: [0, 0.34, 0], size: 0.05, color: 0x7dffa8, intensity: 2.6, opacity: 0.9, additive: true, sway: 0.25, twinkle: 0.6, plume: true, centreY: 2.1, anchor: [0, 2.1, 0] });
  const burst = new Burst({ max: 110, seed: 11, color: 0x7dffa8, intensity: 2.6, size: 0.08, opacity: 1, additive: true, gravity: -0.5, drag: 1.2, life: 1.3, grow: 0 });
  const puff = new Burst({ max: 60, seed: 12, color: 0xb8c0b4, size: 0.5, opacity: 0.2, gravity: 0.4, drag: 2.2, life: 1.3, grow: 2.4 });
  group.add(ash.points, motes.points, burst.points, puff.points);

  let flash = 0;

  return finishArena({
    id: 'chapel',
    group,
    tracker: tr,
    background: new THREE.Color(0x06080a),
    fog: new THREE.FogExp2(0x0c1412, 0.017),
    keyLight,
    keyOffset,
    look: { exposure: 1.12, bloomStrength: 0.9, bloomThreshold: 0.8, bloomRadius: 0.7, tint: new THREE.Color(0.95, 1.03, 1.0), vignette: 0.6 },
    update(dt, time, focus) {
      flash *= Math.exp(-2.8 * dt);
      const pulse = 0.6 + 0.16 * Math.sin(time * 1.1) + 0.06 * Math.sin(time * 3.7) + flash * 0.4;
      sigilMat.color.copy(sigilBase).multiplyScalar(pulse);
      under.intensity = 0.32 * pulse * 1.3;
      flames.gust = Math.max(flames.gust, flash * 0.5);
      flames.update(dt, time);
      const fl = 0.9 + 0.06 * Math.sin(time * 8.3) + 0.04 * Math.sin(time * 19.1);
      altarLight.intensity = 300 * fl;
      poolMat.opacity = 0.2 * fl;
      for (const c of censers) {
        c.pend.update(dt, time);
        const f = 0.8 + 0.2 * Math.sin(time * 1.7 + c.phase) + flash;
        c.mat.color.copy(c.base).multiplyScalar(f);
        if (c.light) c.light.intensity = 36 * f;
      }
      for (const m of mists) m.tex.offset.set(time * m.sx, time * m.sz);
      shaftMatV.opacity = 0.2 + 0.04 * Math.sin(time * 0.5);
      shaftMatG.opacity = 0.17 + 0.04 * Math.sin(time * 0.43 + 2);
      glassMat.color.setScalar(1.6 + 0.12 * Math.sin(time * 0.6));
      ash.update(time, focus);
      motes.update(time, focus);
      burst.update(dt);
      puff.update(dt);
    },
    impact(pos, power) {
      flash = Math.min(1, flash + power);
      for (const c of censers) c.pend.kick(pos, power);
      burst.emit(pos.clone().setY(0.1), (8 + power * 26) | 0, 1.8 + power * 2, 1.8);
      puff.emit(pos.clone().setY(0.1), (5 + power * 12) | 0, 1.2 + power * 1.5, 0.6);
    },
  });
}
