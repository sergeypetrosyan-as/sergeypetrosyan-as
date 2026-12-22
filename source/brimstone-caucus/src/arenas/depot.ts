// Perdition Depot — a train station that should not be on any map. Rain, steam, cold steel blue,
// sodium lanterns and a firebox glow; far lightning.
import * as THREE from 'three';
import type { Arena } from './types.ts';
import {
  Burst, Merger, Particles, Pendulum, SLAB, TAU, Tracker, canvasTex, fbm, finishArena, fitText, glowMat, glowTex,
  groundQuads, hdr, horizonRing, makeKeyLight, makeRng, paintNoise, plankTex, rockify, shaftGeo, shaftTex, skyDome,
  smooth,
} from './kit.ts';
import type { V3 } from './kit.ts';

const PZ0 = -12.6; // track-side platform edge
const PZ1 = 16; // station facade
const PX = 36;
const TRACK_Z = -15.55;
const TRACK2_Z = -21.6;
const RAIL_Y = -0.95;
const BED_Y = -1.1;
const FOG = 0x0b1018;

const AX: V3 = [0, 0, Math.PI / 2]; // lay a cylinder along X
const AZ: V3 = [Math.PI / 2, 0, 0]; // lay a cylinder along Z
const BLK = 0x9a9aa6;
const BLK2 = 0x6c6c78;
const STEEL = 0xd8dcec;
const BRASS = 0xd8ac50;
const W_DARK = 0x7a6454;
const W_MID = 0xb89a80;
const BONE = 0xf1ede7;
const WINE = 0x72151d;
const LAMP = 0xffc46a;

export function createDepot(): Arena {
  const group = new THREE.Group();
  group.name = 'arena:depot';
  const tr = new Tracker();
  const rng = makeRng(0xd3907);
  const rr = (a: number, b: number): number => a + (b - a) * rng();

  // ---- textures
  const boardTex = plankTex(tr, { seed: 81, a: [34, 38, 46], b: [112, 114, 120], planks: 8, size: 1024 });
  const wetTex = canvasTex(tr, 512, 512, (ctx, w) => {
    const f = fbm(w, 82, 4, 5);
    const g = fbm(w, 83, 24, 3);
    const img = ctx.createImageData(w, w);
    for (let i = 0; i < f.length; i++) {
      const puddle = smooth(0.52, 0.64, f[i]);
      const v = 255 * ((0.5 + 0.2 * g[i]) * (1 - puddle) + 0.05 * puddle);
      img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }, false);
  wetTex.repeat.set(0.36, 0.36);
  const ironTex = canvasTex(tr, 256, 256, (ctx, w) => {
    paintNoise(ctx, w, 84, 8, 5, [24, 24, 28], [78, 78, 86], 1, 2);
    const r = makeRng(85);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(150,150,165,${0.25 + r() * 0.3})`;
      ctx.beginPath();
      ctx.arc(((i % 10) + 0.5) * 25.6, (((i / 10) | 0) + 0.5) * 28.4, 1.6, 0, TAU);
      ctx.fill();
    }
  });
  const gravelTex = canvasTex(tr, 512, 512, (ctx, w) => {
    paintNoise(ctx, w, 86, 48, 3, [22, 22, 24], [92, 88, 84]);
  });
  const clapTex = plankTex(tr, { seed: 87, a: [44, 58, 60], b: [112, 132, 128], planks: 8 });
  const woodTex = plankTex(tr, { seed: 88, a: [70, 52, 40], b: [150, 116, 86], planks: 4 });
  const winTex = canvasTex(tr, 128, 192, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#ffe0a0');
    g.addColorStop(1, '#d8843a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(90,30,14,0.55)';
    for (const s of [0, 1]) {
      ctx.beginPath();
      ctx.moveTo(s * w, 0);
      ctx.lineTo(s ? w - 46 : 46, 0);
      ctx.quadraticCurveTo(s ? w - 30 : 30, h * 0.5, s * w, h * 0.78);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#0a0808';
    ctx.fillRect(w / 2 - 3, 0, 6, h);
    ctx.fillRect(0, h * 0.45, w, 6);
    ctx.strokeStyle = '#0a0808';
    ctx.lineWidth = 8;
    ctx.strokeRect(0, 0, w, h);
  });
  const signTex = canvasTex(tr, 1024, 160, (ctx, w, h) => {
    paintNoise(ctx, 128, 89, 4, 4, [16, 18, 20], [38, 42, 44], 1, 4);
    ctx.drawImage(ctx.canvas, 0, 0, 128, 128, 0, 0, w, h);
    ctx.strokeStyle = '#f1ede7';
    ctx.lineWidth = 5;
    ctx.strokeRect(9, 9, w - 18, h - 18);
    ctx.fillStyle = '#f1ede7';
    fitText(ctx, 'PERDITION', w / 2, 66, 560, 92, SLAB);
    ctx.fillStyle = '#e30016';
    fitText(ctx, 'ALL DEPARTURES FINAL', w / 2, 128, 520, 30, SLAB);
    ctx.fillStyle = '#f1ede7';
    fitText(ctx, 'EST. NEVER', 128, 80, 190, 30, SLAB);
    fitText(ctx, 'ELEV. 0 FT', w - 128, 80, 190, 30, SLAB);
  });
  const boardSign = canvasTex(tr, 256, 256, (ctx, w) => {
    ctx.fillStyle = '#0c0e0e';
    ctx.fillRect(0, 0, w, w);
    ctx.strokeStyle = '#8a7a5a';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, w - 8);
    ctx.fillStyle = '#e8e4d8';
    fitText(ctx, 'DEPARTURES', w / 2, 34, 210, 30, SLAB);
    const rows = [['ASH FORK', 'NEVER'], ['LAST BALLOT', 'LATE'], ['SALVATION', 'CANCELLED'], ['PERDITION', 'NOW'], ['RECOUNT', 'PENDING']];
    rows.forEach(([a, b], i) => {
      const y = 78 + i * 36;
      ctx.fillStyle = 'rgba(232,228,216,0.85)';
      ctx.font = `bold 19px ${SLAB}`;
      ctx.textAlign = 'left';
      ctx.fillText(a, 20, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = i === 3 ? '#e30016' : 'rgba(232,228,216,0.85)';
      ctx.fillText(b, w - 20, y);
      ctx.fillStyle = 'rgba(232,228,216,0.25)';
      ctx.fillRect(20, y + 12, w - 40, 1.5);
    });
  });
  const clockTex = canvasTex(tr, 256, 256, (ctx, w) => {
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, w, w);
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 120);
    g.addColorStop(0, '#fff6dc');
    g.addColorStop(1, '#d8c89a');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(128, 128, 118, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#141210';
    ctx.lineWidth = 7;
    ctx.stroke();
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU;
      const r0 = i % 5 === 0 ? 92 : 104;
      ctx.lineWidth = i % 5 === 0 ? 6 : 2;
      ctx.beginPath();
      ctx.moveTo(128 + Math.cos(a) * r0, 128 + Math.sin(a) * r0);
      ctx.lineTo(128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110);
      ctx.stroke();
    }
    ctx.fillStyle = '#141210';
    fitText(ctx, 'XIII', 128, 48, 60, 26, SLAB);
  });
  for (const t of [signTex, boardSign, clockTex, winTex]) t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  const glow = glowTex(tr);
  const shaft = shaftTex(tr);

  // ---- materials
  const platMat = new THREE.MeshStandardMaterial({ map: boardTex, bumpMap: boardTex, bumpScale: 1.8, roughness: 1, roughnessMap: wetTex, vertexColors: true });
  const ironMat = new THREE.MeshStandardMaterial({ map: ironTex, bumpMap: ironTex, bumpScale: 0.6, roughness: 0.36, metalness: 0.35, vertexColors: true });
  const gravelMat = new THREE.MeshStandardMaterial({ map: gravelTex, bumpMap: gravelTex, bumpScale: 2.5, roughness: 0.8, vertexColors: true });
  const clapMat = new THREE.MeshStandardMaterial({ map: clapTex, bumpMap: clapTex, bumpScale: 1.6, roughness: 0.6, vertexColors: true });
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, bumpMap: woodTex, bumpScale: 1.2, roughness: 0.55, vertexColors: true });
  const plainMat = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.2, vertexColors: true });

  // ---- sky, horizon
  const dome = skyDome(tr, 150, (ctx, w, h) => {
    const f = fbm(512, 90, 3, 6);
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) {
      const v = y / (h / 2);
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (v >= 1) {
          img.data[i] = 11;
          img.data[i + 1] = 16;
          img.data[i + 2] = 24;
        } else {
          const n = f[((y * 2) % 512) * 512 + (x % 512)];
          const c = smooth(0.35, 0.8, n) * (0.35 + 0.65 * v);
          const hz = smooth(0.8, 1.0, v);
          img.data[i] = (8 + 34 * c) * (1 - hz) + 11 * hz;
          img.data[i + 1] = (11 + 44 * c) * (1 - hz) + 16 * hz;
          img.data[i + 2] = (18 + 64 * c) * (1 - hz) + 24 * hz;
        }
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  });
  group.add(dome);
  group.add(new THREE.Mesh(horizonRing(118, 3, 15, 31, false), new THREE.MeshBasicMaterial({ color: 0x04060a, side: THREE.DoubleSide })));

  // ---- ground: gravel bed, platform
  const gravel = new Merger(0.3);
  gravel.box(260, 0.5, 260, 0, BED_Y - 0.5, 0, 0xb0b0b0);
  for (const z of [TRACK_Z, TRACK2_Z]) gravel.add(new THREE.BoxGeometry(170, 0.16, 3.2), { p: [0, BED_Y + 0.05, z], c: 0xd8d4d0 });
  group.add(gravel.build(gravelMat, false, true));

  const plat = new Merger(0.25);
  plat.box(2 * PX, 1.15, PZ1 - PZ0, 0, -1.15, (PZ0 + PZ1) / 2);
  group.add(plat.build(platMat, false, true));

  const iron = new Merger(0.5);
  const metal = new Merger(1);
  const wood = new Merger(0.7);
  const plain = new Merger(1);
  const fire = new Merger(1);
  const lampGlow = new Merger(1);
  const winGlow = new Merger(1);
  const signal = new Merger(1);

  // painted platform edge, kerb timbers
  plain.box(2 * PX, 0.012, 0.3, 0, 0, PZ0 + 0.22, 0xb8b4a4);
  wood.box(2 * PX, 0.3, 0.2, 0, -0.3, PZ0 - 0.1, W_DARK);
  for (let x = -PX + 1; x < PX; x += 3) wood.box(0.3, 1.1, 0.3, x, BED_Y, PZ0 - 0.16, W_DARK);

  // rails + sleepers
  for (const z of [TRACK_Z, TRACK2_Z]) {
    for (const s of [-1, 1]) iron.box(170, 0.15, 0.09, 0, RAIL_Y - 0.15, z + s * 0.975, STEEL).box(170, 0.03, 0.2, 0, RAIL_Y - 0.17, z + s * 0.975, BLK2);
    for (let x = -84; x <= 84; x += 0.95) wood.box(0.26, 0.13, 2.7, x + rr(-0.05, 0.05), BED_Y + 0.06, z, rng() < 0.5 ? W_DARK : 0x5a4a40, rr(-0.03, 0.03));
  }

  // ---- the locomotive
  const loco = (m: Merger, fn: () => void): void => {
    m.at([-7, RAIL_Y, TRACK_Z], 0, fn, 1.25);
  };
  const cyl = (r0: number, r1: number, len: number, seg = 18): THREE.CylinderGeometry => new THREE.CylinderGeometry(r0, r1, len, seg);
  loco(iron, () => {
    iron.box(11.2, 0.32, 1.6, 0.6, 0.95, 0, BLK2);
    iron.add(cyl(1.05, 1.05, 7, 24), { p: [1.4, 2.5, 0], r: AX, c: BLK });
    iron.add(cyl(1.1, 1.1, 0.72, 24), { p: [5.2, 2.5, 0], r: AX, c: BLK2 });
    iron.add(cyl(0.84, 0.94, 0.16, 20), { p: [5.63, 2.5, 0], r: AX, c: BLK });
    iron.limb([5.73, 2.5, -0.6], [5.73, 2.5, 0.6], 0.035, 0.035, STEEL, 5).limb([5.73, 1.9, 0], [5.73, 3.1, 0], 0.035, 0.035, STEEL, 5);
    iron.box(1.7, 1.2, 1.7, -1.6, 1.3, 0, BLK2); // firebox casing
    // balloon stack
    iron.cyl(0.3, 0.36, 0.9, 4.9, 3.45, 0, BLK2, 14).cyl(0.66, 0.3, 0.8, 4.9, 4.3, 0, BLK, 14).cyl(0.5, 0.66, 0.24, 4.9, 5.1, 0, BLK2, 14);
    iron.add(new THREE.TorusGeometry(0.5, 0.05, 5, 16), { p: [4.9, 5.34, 0], r: AZ, c: BLK });
    // sand dome, headlamp housing
    iron.cyl(0.4, 0.44, 0.34, 0.9, 3.45, 0, BLK2, 12).add(new THREE.SphereGeometry(0.4, 12, 6, 0, TAU, 0, Math.PI / 2), { p: [0.9, 3.79, 0], c: BLK2 });
    iron.box(0.6, 0.64, 0.6, 5.33, 3.6, 0, BLK2).box(0.7, 0.07, 0.7, 5.33, 4.24, 0, BLK).box(0.3, 0.3, 0.9, 5.3, 3.3, 0, BLK2);
    // cab
    iron.box(2.5, 2.5, 2.4, -3.5, 1.27, 0, BLK).box(3.1, 0.14, 2.9, -3.5, 3.77, 0, BLK2).box(2.6, 0.12, 2.0, -3.5, 3.91, 0, BLK2);
    for (const s of [-1, 1]) {
      iron.box(1.1, 0.07, 0.05, -3.7, 2.42, s * 1.22, STEEL).box(1.1, 0.07, 0.05, -3.7, 3.3, s * 1.22, STEEL).box(0.06, 0.9, 0.05, -3.7, 2.45, s * 1.22, STEEL);
      // drivers, pilot wheels
      for (const x of [-1.7, 0.2, 2.1]) {
        iron.add(cyl(0.86, 0.86, 0.14, 22), { p: [x, 0.86, s * 0.82], r: AZ, c: 0xb04048 });
        iron.add(new THREE.TorusGeometry(0.84, 0.06, 5, 22), { p: [x, 0.86, s * 0.9], c: STEEL });
        iron.add(cyl(0.2, 0.2, 0.26, 10), { p: [x, 0.86, s * 0.9], r: AZ, c: BLK2 });
        for (let k = 0; k < 6; k++) iron.limb([x, 0.86, s * 0.91], [x + Math.cos(k * 1.047) * 0.8, 0.86 + Math.sin(k * 1.047) * 0.8, s * 0.91], 0.05, 0.035, 0xb04048, 4);
      }
      for (const x of [3.7, 4.7]) iron.add(cyl(0.42, 0.42, 0.12, 14), { p: [x, 0.42, s * 0.82], r: AZ, c: 0xb04048 }).add(new THREE.TorusGeometry(0.41, 0.04, 4, 14), { p: [x, 0.42, s * 0.89], c: STEEL });
      iron.box(4.3, 0.11, 0.06, 0.2, 0.52, s * 1.02, STEEL).limb([2.1, 0.86, s * 1.08], [3.9, 0.98, s * 1.08], 0.045, 0.045, STEEL, 5);
      iron.add(cyl(0.35, 0.35, 1.15, 12), { p: [4.2, 0.98, s * 1.04], r: AX, c: BLK });
      iron.box(7.4, 0.07, 0.38, 1.3, 1.52, s * 1.2, BLK2);
      // tender bogies
      for (const x of [-9.2, -8.2, -7.0, -6.0]) iron.add(cyl(0.45, 0.45, 0.12, 14), { p: [x, 0.45, s * 0.82], r: AZ, c: 0xb04048 }).add(new THREE.TorusGeometry(0.44, 0.04, 4, 14), { p: [x, 0.45, s * 0.89], c: STEEL });
    }
    // cowcatcher
    iron.box(0.22, 0.42, 2.1, 5.95, 0.72, 0, BLK2);
    for (let i = -4; i <= 4; i++) iron.limb([6.0, 0.95, i * 0.24], [7.0, 0.1, i * 0.1], 0.036, 0.03, BLK, 4);
    iron.limb([6.0, 0.95, -0.98], [7.0, 0.1, -0.42], 0.05, 0.05, BLK, 4).limb([6.0, 0.95, 0.98], [7.0, 0.1, 0.42], 0.05, 0.05, BLK, 4).limb([7.0, 0.1, -0.44], [7.0, 0.1, 0.44], 0.05, 0.05, BLK, 4);
    // tender + coal
    iron.box(4.4, 1.7, 2.3, -7.6, 1.05, 0, BLK).box(4.56, 0.12, 2.42, -7.6, 2.75, 0, BLK2).box(4.5, 0.3, 1.5, -7.6, 0.75, 0, BLK2).box(0.9, 0.12, 0.22, -5.1, 1.0, 0, STEEL);
    iron.add(rockify(new THREE.SphereGeometry(1, 9, 6), 0.3, 4), { p: [-7.6, 2.72, 0], s: [1.95, 0.5, 0.98], c: 0x4a4a52 });
  });
  loco(metal, () => {
    for (const x of [-1.6, -0.2, 1.2, 2.6, 4.0]) metal.add(new THREE.TorusGeometry(1.062, 0.034, 5, 28), { p: [x, 2.5, 0], r: [0, Math.PI / 2, 0], c: BRASS });
    metal.cyl(0.42, 0.46, 0.34, 2.7, 3.45, 0, BRASS, 12).add(new THREE.SphereGeometry(0.42, 12, 6, 0, TAU, 0, Math.PI / 2), { p: [2.7, 3.79, 0], s: [1, 1.15, 1], c: BRASS });
    metal.cyl(0.07, 0.2, 0.3, 3.85, 3.72, 0, BRASS, 10).limb([3.85, 3.5, -0.26], [3.85, 4.06, -0.26], 0.02, 0.02, BRASS, 4).limb([3.85, 3.5, 0.26], [3.85, 4.06, 0.26], 0.02, 0.02, BRASS, 4).limb([3.85, 4.06, -0.26], [3.85, 4.06, 0.26], 0.02, 0.02, BRASS, 4);
    metal.cyl(0.04, 0.05, 0.4, 2.0, 3.5, 0.3, BRASS, 6);
    for (const s of [-1, 1]) metal.limb([-2.1, 3.0, s * 1.03], [4.8, 3.0, s * 1.03], 0.022, 0.022, BRASS, 5);
  });
  loco(fire, () => {
    for (const s of [-1, 1]) {
      fire.add(new THREE.PlaneGeometry(1.0, 0.8), { p: [-3.7, 2.9, s * 1.215], r: s > 0 ? 0 : Math.PI });
      fire.add(new THREE.PlaneGeometry(1.5, 0.5), { p: [-1.6, 1.0, s * 0.86], r: s > 0 ? 0 : Math.PI });
    }
    fire.add(new THREE.PlaneGeometry(0.9, 0.9), { p: [-4.76, 2.2, 0], r: -Math.PI / 2 });
  });
  loco(lampGlow, () => {
    lampGlow.add(new THREE.CircleGeometry(0.25, 18), { p: [5.64, 3.92, 0], r: Math.PI / 2 });
  });
  const headPos = new THREE.Vector3(-7 + 5.7 * 1.25, RAIL_Y + 3.92 * 1.25, TRACK_Z);
  const stackTop: V3 = [-7 + 4.9 * 1.25, RAIL_Y + 5.4 * 1.25, TRACK_Z];

  // passenger cars behind the tender, freight on the far track
  for (const x of [-27, -39.6]) {
    iron.box(11.6, 2.7, 2.9, x, RAIL_Y + 1.0, TRACK_Z, 0x7a9488).box(12, 0.2, 3.2, x, RAIL_Y + 3.7, TRACK_Z, BLK2).box(9.6, 0.36, 1.5, x, RAIL_Y + 3.9, TRACK_Z, BLK2).box(11.2, 0.4, 2.2, x, RAIL_Y + 0.6, TRACK_Z, BLK2);
    for (const bx of [-4, -3, 3, 4]) for (const s of [-1, 1]) iron.add(cyl(0.5, 0.5, 0.14, 14), { p: [x + bx, RAIL_Y + 0.5, TRACK_Z + s * 1.0], r: AZ, c: BLK2 });
    for (let i = 0; i < 8; i++) {
      const lit = rng() < 0.6 ? rr(0.35, 0.8) : 0.04;
      winGlow.add(new THREE.PlaneGeometry(0.8, 0.95), { p: [x - 4.55 + i * 1.3, RAIL_Y + 2.6, TRACK_Z + 1.46], uv: 'keep', c: new THREE.Color(lit, lit * 0.9, lit * 0.7) });
    }
  }
  for (const [x, c] of [[9.5, 0xa06a58], [21, 0x8a8a7a], [32.5, 0xa06a58], [-14, 0x8a8a7a]]) {
    iron.box(10.4, 3.0, 2.8, x, RAIL_Y + 0.9, TRACK2_Z, c).box(10.8, 0.18, 3.1, x, RAIL_Y + 3.9, TRACK2_Z, BLK2).box(2.3, 2.6, 0.1, x + 0.6, RAIL_Y + 1.1, TRACK2_Z + 1.44, BLK2);
    for (const bx of [-3.8, -2.8, 2.8, 3.8]) iron.add(cyl(0.48, 0.48, 0.14, 12), { p: [x + bx, RAIL_Y + 0.48, TRACK2_Z + 1.0], r: AZ, c: BLK2 });
    for (let k = 0; k < 9; k++) iron.box(0.06, 3.0, 0.05, x - 4.8 + k * 1.2, RAIL_Y + 0.9, TRACK2_Z + 1.42, BLK2);
  }

  // ---- station building
  const clap = new Merger(0.5);
  const TRIM = 0xe8ece4;
  const SLATE = 0x5a6468;
  clap.box(2 * PX + 4, 7.2, 0.5, 0, 0, PZ1 + 0.25, 0xd0d8d4);
  clap.box(2 * PX + 4, 0.26, 0.62, 0, 4.5, PZ1 + 0.2, TRIM).box(2 * PX + 4.4, 0.34, 0.8, 0, 7.2, PZ1 + 0.2, TRIM).box(2 * PX + 4, 0.5, 0.58, 0, 0, PZ1 + 0.22, SLATE);
  clap.add(new THREE.BoxGeometry(2 * PX + 5, 0.26, 7.4), { p: [0, 8.75, PZ1 + 3.3], r: [-0.4, 0, 0], c: SLATE });
  clap.box(7.4, 2.7, 0.5, 0, 7.2, PZ1 + 0.1, 0xd0d8d4);
  const ped = new THREE.Shape();
  ped.moveTo(-4.1, 0);
  ped.lineTo(4.1, 0);
  ped.lineTo(0, 2.0);
  ped.closePath();
  clap.add(new THREE.ExtrudeGeometry(ped, { depth: 0.7, bevelEnabled: false }), { p: [0, 9.9, PZ1 - 0.2], c: SLATE });
  clap.box(8, 0.22, 0.8, 0, 9.75, PZ1 + 0.05, TRIM);
  for (const x of [-22, 15]) clap.box(1.1, 2.6, 1.1, x, 9.2, PZ1 + 4.6, 0x8a6a60).box(1.3, 0.2, 1.3, x, 11.8, PZ1 + 4.6, SLATE);
  const lowWin = [-27.5, -21.5, -15.5, -9.5, -4.6, 4.6, 9.5, 15.5, 21.5, 27.5];
  lowWin.forEach((x, i) => {
    const lit = i === 2 || i === 8 ? 0.05 : rr(0.55, 1);
    winGlow.add(new THREE.PlaneGeometry(1.5, 2.1), { p: [x, 2.3, PZ1 - 0.03], r: Math.PI, uv: 'keep', c: new THREE.Color(lit, lit, lit) });
    clap.box(1.86, 0.16, 0.16, x, 1.1, PZ1 - 0.04, TRIM).box(1.86, 0.2, 0.2, x, 3.36, PZ1 - 0.04, TRIM).box(0.16, 2.26, 0.14, x - 0.84, 1.2, PZ1 - 0.04, TRIM).box(0.16, 2.26, 0.14, x + 0.84, 1.2, PZ1 - 0.04, TRIM);
  });
  for (const x of [-27.5, -20.5, -13.5, -6.5, 6.5, 13.5, 20.5, 27.5]) {
    const lit = x === 13.5 ? 0.5 : x === -20.5 ? 0.25 : 0.03;
    winGlow.add(new THREE.PlaneGeometry(1.1, 1.4), { p: [x, 5.9, PZ1 - 0.03], r: Math.PI, uv: 'keep', c: new THREE.Color(lit, lit * 0.95, lit * 0.85) });
    clap.box(1.4, 0.14, 0.14, x, 5.08, PZ1 - 0.04, TRIM).box(1.4, 0.16, 0.16, x, 6.6, PZ1 - 0.04, TRIM);
  }
  // door + transom
  wood.box(2.3, 3.0, 0.12, 0, 0, PZ1 - 0.06, W_DARK).box(0.06, 3.0, 0.14, 0, 0, PZ1 - 0.08, 0x3a2e28);
  for (const s of [-1, 1]) for (const y of [0.3, 1.6]) wood.box(0.84, 1.1, 0.03, s * 0.57, y, PZ1 - 0.14, W_MID);
  clap.box(2.7, 0.2, 0.2, 0, 3.0, PZ1 - 0.04, TRIM).box(0.2, 3.9, 0.16, -1.25, 0, PZ1 - 0.04, TRIM).box(0.2, 3.9, 0.16, 1.25, 0, PZ1 - 0.04, TRIM);
  winGlow.add(new THREE.PlaneGeometry(2.3, 0.6), { p: [0, 3.5, PZ1 - 0.03], r: Math.PI, uv: 'keep', c: new THREE.Color(0.8, 0.8, 0.8) });
  // canopy, valance, posts
  clap.add(new THREE.BoxGeometry(64, 0.12, 4.3), { p: [0, 4.14, 14.0], r: [-0.1, 0, 0], c: SLATE });
  clap.box(64, 0.34, 0.07, 0, 3.6, 11.9, TRIM);
  for (let x = -31.9; x < 32; x += 0.55) clap.add(new THREE.ConeGeometry(0.22, 0.26, 4), { p: [x, 3.48, 11.9], r: [Math.PI, Math.PI / 4, 0], s: [1, 1, 0.16], c: TRIM });
  for (let x = -30; x <= 30; x += 6) {
    wood.box(0.2, 3.94, 0.2, x, 0, 12.3, W_MID).box(0.34, 0.5, 0.34, x, 0, 12.3, W_DARK).box(0.3, 0.1, 0.3, x, 3.2, 12.3, W_DARK);
    for (const s of [-1, 1]) wood.limb([x, 3.2, 12.3], [x + s * 0.8, 3.9, 12.3], 0.045, 0.04, W_DARK, 4);
    wood.limb([x, 3.3, 12.3], [x, 4.1, 13.3], 0.045, 0.04, W_DARK, 4).box(0.12, 0.16, 3.8, x, 4.0, 12.3 + 1.9, W_DARK);
  }
  group.add(clap.build(clapMat, false, true));

  // station sign, departures board, clock
  const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.03), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.5, emissive: 0xffffff, emissiveMap: signTex, emissiveIntensity: 0.3, side: THREE.DoubleSide }));
  signMesh.position.set(0, 2.94, 11.86);
  signMesh.rotation.y = Math.PI;
  for (const s of [-1, 1]) metal.limb([s * 3, 3.44, 11.86], [s * 3, 3.62, 11.88], 0.014, 0.014, BLK2, 4);
  const boardMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshStandardMaterial({ map: boardSign, roughness: 0.7, emissive: 0xffffff, emissiveMap: boardSign, emissiveIntensity: 0.35 }));
  boardMesh.position.set(2.6, 2.3, PZ1 - 0.05);
  boardMesh.rotation.y = Math.PI;
  const clockMat = new THREE.MeshBasicMaterial({ map: clockTex, color: hdr(0xffffff, 1.25) });
  const clock = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), clockMat);
  clock.position.set(0, 8.5, PZ1 - 0.2);
  clock.rotation.y = Math.PI;
  const handMat = new THREE.MeshBasicMaterial({ color: 0x0a0808 });
  const hourGeo = new THREE.BoxGeometry(0.07, 0.48, 0.02).translate(0, 0.2, 0);
  const minGeo = new THREE.BoxGeometry(0.045, 0.74, 0.02).translate(0, 0.32, 0);
  const hour = new THREE.Mesh(hourGeo, handMat);
  const minute = new THREE.Mesh(minGeo, handMat);
  hour.position.set(0, 0, 0.012);
  minute.position.set(0, 0, 0.02);
  hour.rotation.z = -(11.97 / 12) * TAU;
  clock.add(hour, minute);
  group.add(signMesh, boardMesh, clock);

  // ---- lanterns (hanging, swinging) and lamp posts
  const lanternIron = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.4, vertexColors: true });
  const lampBase = hdr(LAMP, 2.7);
  const lampMat = new THREE.MeshBasicMaterial({ color: lampBase.clone() });
  const lanterns: { pend: Pendulum; light: THREE.PointLight | null; base: number; phase: number }[] = [];
  const pools: { x: number; z: number; r: number; y?: number }[] = [];
  const lantern = (x: number, y: number, z: number, L: number, lit: number): void => {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);
    const b = new Merger(1);
    const g = new Merger(1);
    b.limb([0, 0, 0], [0, -L, 0], 0.012, 0.012, 0x4a4a50, 4);
    b.add(new THREE.ConeGeometry(0.17, 0.14, 6), { p: [0, -L - 0.05, 0], c: 0x4a4a50 }).cyl(0.13, 0.15, 0.05, 0, -L - 0.44, 0, 0x4a4a50, 6);
    for (let k = 0; k < 4; k++) b.limb([Math.cos(k * 1.571 + 0.78) * 0.12, -L - 0.12, Math.sin(k * 1.571 + 0.78) * 0.12], [Math.cos(k * 1.571 + 0.78) * 0.13, -L - 0.4, Math.sin(k * 1.571 + 0.78) * 0.13], 0.01, 0.01, 0x4a4a50, 3);
    g.cyl(0.07, 0.09, 0.26, 0, -L - 0.39, 0, undefined, 6);
    pivot.add(b.build(lanternIron, true, false), g.build(lampMat, false, false));
    let light: THREE.PointLight | null = null;
    if (lit > 0) {
      light = new THREE.PointLight(LAMP, lit, 24, 2);
      light.position.set(0, -L - 0.3, 0);
      pivot.add(light);
    }
    group.add(pivot);
    lanterns.push({ pend: new Pendulum(pivot, 2.6, 0.4, 0.05, rng() * 6, 1.2), light, base: lit, phase: rng() * 20 });
    pools.push({ x, z, r: 3.4 });
  };
  for (const x of [-18, -6, 6, 18]) lantern(x, 3.62, 12.1, 0.3, Math.abs(x) < 7 ? 46 : 0);
  for (const x of [-30, 30]) lantern(x, 3.62, 12.1, 0.3, 0);
  for (const [x, lit] of [[-9.6, 0], [9.6, 110], [-25, 0], [25, 0]]) {
    iron.cyl(0.06, 0.1, 3.7, x, 0, PZ0 + 0.6, BLK, 8).cyl(0.16, 0.2, 0.5, x, 0, PZ0 + 0.6, BLK2, 8).cyl(0.09, 0.09, 0.1, x, 2.2, PZ0 + 0.6, BLK2, 8);
    iron.limb([x, 3.7, PZ0 + 0.6], [x, 4.05, PZ0 + 0.9], 0.035, 0.03, BLK, 5).limb([x, 4.05, PZ0 + 0.9], [x, 3.95, PZ0 + 1.25], 0.03, 0.022, BLK, 5);
    lantern(x, 3.95, PZ0 + 1.25, 0.25, lit);
  }
  const poolMat = glowMat(glow, hdr(LAMP, 1), 0.2);
  const poolMesh = new THREE.Mesh(groundQuads(pools), poolMat);
  poolMesh.renderOrder = 1;
  group.add(poolMesh);

  // ---- platform clutter (all beyond 12 m, except flat litter)
  const crate = (x: number, y: number, z: number, s: number, ry: number): void => {
    wood.at([x, y, z], ry, () => {
      wood.box(s, s, s, 0, 0, 0, W_MID);
      for (const a of [-1, 1]) for (const b of [-1, 1]) wood.box(0.07 * s, s * 1.02, 0.07 * s, a * s * 0.47, 0, b * s * 0.47, W_DARK);
      for (const a of [-1, 1]) wood.box(s * 1.02, 0.07 * s, s * 1.02, 0, a > 0 ? s * 0.93 : 0, 0, W_DARK);
    });
  };
  ([[14.6, 0, -6.8, 1.1, 0.2], [15.9, 0, -6.2, 0.9, -0.3], [14.9, 1.1, -6.7, 0.8, 0.6], [15.2, 0, -4.9, 0.7, 0.1], [17.2, 0, -7.6, 1.2, 0.05], [17.1, 1.2, -7.5, 0.7, 0.5], [-20.5, 0, 9.5, 1.0, 0.3], [-21.6, 0, 8.6, 0.8, -0.2], [22, 0, 9, 1.1, 0.4], [-14.2, 0, -9.6, 0.8, 0.25]] as number[][]).forEach(([x, y, z, s, ry]) => crate(x, y, z, s, ry));
  const trunk = (x: number, y: number, z: number, w: number, h: number, d: number, ry: number, c: number): void => {
    plain.at([x, y, z], ry, () => {
      plain.box(w, h, d, 0, 0, 0, c).box(w * 1.02, h * 0.08, d * 1.02, 0, h * 0.62, 0, 0x2a2420);
      for (const s of [-1, 1]) plain.box(0.05, h * 1.02, d * 1.03, s * w * 0.3, 0, 0, 0x8a6a40).box(0.05, 0.05, 0.03, s * w * 0.3, h * 0.5, d * 0.52, BRASS);
    });
  };
  trunk(-13.6, 0, 8.6, 1.1, 0.6, 0.6, 0.3, WINE);
  trunk(-13.4, 0.6, 8.5, 0.8, 0.4, 0.5, 0.1, 0x6a5a3a);
  trunk(-14.9, 0, 9.4, 0.9, 0.7, 0.55, -0.5, 0x2e4a40);
  trunk(-12.9, 0, 9.9, 0.7, 0.45, 0.45, 1.1, 0x5a4030);
  trunk(13.2, 0, 10.2, 1.0, 0.55, 0.6, -0.2, 0x3a3a4a);
  trunk(9.4, 0, 5.4, 0.8, 0.26, 0.5, 0.8, 0x6a5a3a); // a case dropped just outside the ring
  const barrelProf = [[0.3, 0], [0.37, 0.25], [0.4, 0.5], [0.37, 0.75], [0.3, 1]].map(([a, b]) => new THREE.Vector2(a, b));
  for (const [x, z] of [[13.4, 8.4], [14.3, 8.9], [13.9, 9.7], [-17.6, -8.4], [-18.5, -8.0]]) {
    wood.add(new THREE.LatheGeometry(barrelProf, 12), { p: [x, 0, z], r: rr(0, 3), c: W_MID });
    for (const y of [0.14, 0.5, 0.86]) metal.add(new THREE.TorusGeometry(y === 0.5 ? 0.405 : 0.35, 0.014, 4, 14), { p: [x, y, z], r: AZ, c: BLK2 });
  }
  // baggage cart
  wood.at([-15.6, 0, -4.8], 0.35, () => {
    wood.box(2.4, 0.09, 1.2, 0, 0.56, 0, W_MID).box(0.08, 0.9, 1.2, -1.16, 0.6, 0, W_DARK);
    wood.limb([1.2, 0.56, 0], [2.3, 0.9, 0], 0.03, 0.03, W_DARK, 5).limb([2.3, 0.9, -0.3], [2.3, 0.9, 0.3], 0.025, 0.025, W_DARK, 5);
    for (const sx of [-0.8, 0.8]) for (const s of [-1, 1]) {
      wood.add(new THREE.TorusGeometry(0.28, 0.03, 4, 14), { p: [sx, 0.3, s * 0.66], c: W_DARK });
      for (let k = 0; k < 4; k++) wood.limb([sx - Math.cos(k * 0.785) * 0.27, 0.3 - Math.sin(k * 0.785) * 0.27, s * 0.66], [sx + Math.cos(k * 0.785) * 0.27, 0.3 + Math.sin(k * 0.785) * 0.27, s * 0.66], 0.014, 0.014, W_DARK, 3);
    }
  });
  trunk(-15.9, 0.65, -4.9, 0.9, 0.5, 0.6, 0.45, 0x5a4030);
  trunk(-15.0, 0.65, -4.5, 0.6, 0.36, 0.4, 0.1, WINE);
  // a pine box on trestles, lid ajar
  const coffin = new THREE.Shape();
  coffin.moveTo(-0.22, 0);
  coffin.lineTo(0.22, 0);
  coffin.lineTo(0.36, 0.55);
  coffin.lineTo(0.2, 2.0);
  coffin.lineTo(-0.2, 2.0);
  coffin.lineTo(-0.36, 0.55);
  coffin.closePath();
  wood.at([-17.2, 0, 10.4], 0.5, () => {
    wood.add(new THREE.ExtrudeGeometry(coffin, { depth: 0.4, bevelEnabled: false }), { p: [0, 0.62, -1], r: [Math.PI / 2, 0, 0], c: W_MID });
    wood.add(new THREE.ExtrudeGeometry(coffin, { depth: 0.04, bevelEnabled: false }), { p: [0.12, 0.68, -1], r: [Math.PI / 2, 0.14, 0], c: 0xd0b090 });
    for (const z of [-0.6, 0.6]) wood.box(0.9, 0.06, 0.1, 0, 0.18, z, W_DARK).limb([-0.4, 0, z], [-0.3, 0.2, z], 0.03, 0.03, W_DARK, 4).limb([0.4, 0, z], [0.3, 0.2, z], 0.03, 0.03, W_DARK, 4);
  });
  // benches against the facade
  for (const x of [-7.1, 7.1, -18.5, 18.5]) {
    wood.box(2.2, 0.06, 0.5, x, 0.46, PZ1 - 0.5, W_MID).box(2.2, 0.5, 0.05, x, 0.6, PZ1 - 0.26, W_MID);
    for (const s of [-1, 1]) iron.box(0.06, 0.46, 0.5, x + s * 0.95, 0, PZ1 - 0.5, BLK2).box(0.06, 0.7, 0.06, x + s * 0.95, 0.46, PZ1 - 0.27, BLK2);
  }
  // scattered ballots on the boards
  for (let i = 0; i < 46; i++) {
    const a = rng() * TAU;
    const d = rr(7.6, 14);
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (z < PZ0 + 0.5 || z > 11.5) continue;
    plain.box(0.16, 0.012, 0.24, x, i * 0.0002, z, rng() < 0.85 ? BONE : 0xc8bfa0, rr(0, 3));
  }

  // ---- far set dressing: water tower, signals, telegraph line
  wood.at([45, BED_Y, 5], 0.3, () => {
    for (let k = 0; k < 4; k++) {
      const a = k * 1.571 + 0.78;
      wood.limb([Math.cos(a) * 3.1, 0, Math.sin(a) * 3.1], [Math.cos(a) * 2.5, 7, Math.sin(a) * 2.5], 0.16, 0.14, W_DARK, 5);
      wood.limb([Math.cos(a) * 3.0, 1, Math.sin(a) * 3.0], [Math.cos(a + 1.571) * 2.6, 6, Math.sin(a + 1.571) * 2.6], 0.07, 0.07, W_DARK, 4);
    }
    wood.cyl(3.1, 3.1, 0.2, 0, 7, 0, W_DARK, 16).cyl(2.9, 3.0, 4.2, 0, 7.2, 0, W_MID, 18).add(new THREE.ConeGeometry(3.3, 1.5, 18), { p: [0, 12.15, 0], c: W_DARK });
    wood.limb([-2.6, 8, 0], [-5.4, 6.4, 0], 0.16, 0.12, W_DARK, 6);
  });
  for (const [x, c] of [[-27, 0xff2010], [29, 0x30ff70]] as [number, number][]) {
    iron.cyl(0.07, 0.1, 6.4, x, BED_Y, PZ0 - 1.0, BLK, 6).add(new THREE.BoxGeometry(1.5, 0.26, 0.05), { p: [x + 0.6, 5.0, PZ0 - 1.0], r: [0, 0, c === 0xff2010 ? 0 : -0.7], c: 0xc04038 });
    iron.box(0.3, 0.36, 0.3, x, 4.2, PZ0 - 1.0, BLK2);
    signal.add(new THREE.SphereGeometry(0.11, 8, 6), { p: [x, 4.4 + BED_Y + 1.1, PZ0 - 0.82], c });
  }
  let prev: THREE.Vector3[] | null = null;
  for (let x = -84; x <= 84; x += 14) {
    const z = -27 + Math.sin(x * 0.05) * 0.8;
    wood.limb([x, BED_Y, z], [x + rr(-0.2, 0.2), 8, z], 0.13, 0.09, 0x5a4a40, 5).box(0.12, 0.12, 2.4, x, 7.3, z, 0x5a4a40).box(0.1, 0.1, 1.6, x, 6.6, z, 0x5a4a40);
    const tips = [-1.1, 0, 1.1].map((o) => new THREE.Vector3(x, 7.45, z + o));
    if (prev) tips.forEach((t, i) => wood.limb((prev as THREE.Vector3[])[i], t, 0.012, 0.012, 0x1a1a1e, 3));
    prev = tips;
  }

  group.add(iron.build(ironMat, true, true), metal.build(plainMat, true, false), wood.build(woodMat, true, true), plain.build(plainMat, true, true));
  const fireBase = hdr(0xff5a14, 3);
  const fireMat = new THREE.MeshBasicMaterial({ color: fireBase.clone(), side: THREE.DoubleSide });
  group.add(fire.build(fireMat, false, false));
  const headMat = new THREE.MeshBasicMaterial({ color: hdr(0xfff0c8, 4) });
  group.add(lampGlow.build(headMat, false, false));
  group.add(winGlow.build(new THREE.MeshBasicMaterial({ map: winTex, vertexColors: true, color: hdr(0xffffff, 1.7) }), false, false));
  group.add(signal.build(new THREE.MeshBasicMaterial({ vertexColors: true, color: hdr(0xffffff, 2.6) }), false, false));
  const beamMat = glowMat(shaft, hdr(0xfff0c8, 1), 0.2);
  group.add(new THREE.Mesh(shaftGeo(headPos, new THREE.Vector3(17, 2.2, TRACK_Z + 0.5), 0.5, 5.5), beamMat));

  // ---- lights
  const keyOffset = new THREE.Vector3(5, 12, 7);
  const keyLight = makeKeyLight(group, 0x90a8dc, 1.7, keyOffset);
  group.add(new THREE.HemisphereLight(0x2c3d60, 0x0a0806, 0.75));
  const bolt = new THREE.PointLight(0xbcd0ff, 0, 0, 0);
  bolt.position.set(-40, 70, -90);
  const fireLight = new THREE.PointLight(0xff5a1a, 150, 26, 2);
  fireLight.position.set(-10.4, 1.3, -13.3);
  const head = new THREE.SpotLight(0xfff0c8, 900, 46, 0.5, 0.7, 2);
  head.position.copy(headPos);
  head.target.position.set(11, 0, -9.5);
  group.add(bolt, fireLight, head, head.target);

  // ---- weather
  const rain = new Particles({ count: 1400, seed: 13, box: [24, 11, 24], vel: [-1.4, -17, -0.7], size: 0.6, color: 0xa8bcd8, opacity: 0.34, additive: true, streak: 16, centreY: 5.5 });
  const splash = new Particles({ count: 260, seed: 14, box: [22, 0.04, 22], vel: [0, 0, 0], size: 0.09, color: 0xb8c8e0, opacity: 0.4, additive: true, twinkle: 1, twinkleSpeed: 14, centreY: 0.05 });
  const steam = new Particles({ count: 70, seed: 15, box: [2.4, 7.5, 2.4], vel: [0.25, 1.5, 0.1], size: 1.7, grow: 2.4, plume: true, color: 0x8f9bb4, opacity: 0.15, sway: 0.3, centreY: 0, anchor: [stackTop[0] + 0.7, stackTop[1] + 3.4, stackTop[2]] });
  const hiss = new Particles({ count: 34, seed: 16, box: [3.4, 1.7, 3], vel: [0.2, 0.45, 0.8], size: 1.0, grow: 1.6, plume: true, color: 0x9aa6bc, opacity: 0.11, sway: 0.2, centreY: 0, anchor: [-1.6, 0.55, -13.3] });
  const spray = new Burst({ max: 110, seed: 17, color: 0xb8c8e8, intensity: 1.6, size: 0.07, opacity: 0.9, additive: true, gravity: 7, drag: 0.6, life: 0.7, grow: 0 });
  group.add(rain.points, splash.points, steam.points, hiss.points, spray.points);

  const fog = new THREE.FogExp2(FOG, 0.02);
  const fogBase = new THREE.Color(FOG);
  const fogFlash = new THREE.Color(0x4a5a7c);
  let nextBolt = 4;
  let boltAt = -10;
  let flick = 0;

  return finishArena({
    id: 'depot',
    group,
    tracker: tr,
    background: new THREE.Color(FOG),
    fog,
    keyLight,
    keyOffset,
    look: { exposure: 1.15, bloomStrength: 0.8, bloomThreshold: 0.82, bloomRadius: 0.65, tint: new THREE.Color(0.94, 0.99, 1.06), vignette: 0.55 },
    update(dt, time, focus) {
      // lightning: a double strike every 7–17 s
      if (time > nextBolt) {
        boltAt = time;
        nextBolt = time + 7 + rng() * 10;
      }
      const e = time - boltAt;
      const f = e < 0 || e > 0.9 ? 0 : e < 0.07 ? 1 : e < 0.15 ? 0.15 : e < 0.24 ? 0.8 : Math.max(0, 1 - (e - 0.24) / 0.6) * 0.45;
      bolt.intensity = 4.5 * f;
      dome.material.color.setScalar(1 + 7 * f);
      fog.color.copy(fogBase).lerp(fogFlash, f * 0.5);

      flick *= Math.exp(-4 * dt);
      const fl = 0.85 + 0.1 * Math.sin(time * 7.7) + 0.05 * Math.sin(time * 21.3);
      fireMat.color.copy(fireBase).multiplyScalar(fl);
      fireLight.intensity = 150 * fl;
      let lampAvg = 0;
      for (const l of lanterns) {
        l.pend.update(dt, time);
        const lf = 0.9 + 0.07 * Math.sin(time * 11.3 + l.phase) - flick * 0.4 * (0.5 + 0.5 * Math.sin(time * 50 + l.phase));
        if (l.light) l.light.intensity = l.base * lf;
        lampAvg += lf;
      }
      lampAvg /= lanterns.length;
      lampMat.color.copy(lampBase).multiplyScalar(lampAvg);
      poolMat.opacity = 0.2 * lampAvg;
      beamMat.opacity = 0.18 + 0.03 * Math.sin(time * 3.1);
      minute.rotation.z = -(58 / 60) * TAU - (Math.floor(time) % 2) * 0.03;

      rain.update(time, focus);
      splash.update(time, focus);
      steam.update(time, focus);
      hiss.update(time, focus);
      spray.update(dt);
    },
    impact(pos, power) {
      for (const l of lanterns) l.pend.kick(pos, power);
      flick = Math.min(1, flick + power);
      spray.emit(pos.clone().setY(0.08), (10 + power * 30) | 0, 1.6 + power * 2.5, 2.6);
    },
  });
}
