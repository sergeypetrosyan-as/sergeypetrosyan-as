// The Last Ballot Saloon — a grand cursed saloon hall at night. Warm amber key, deep wine shadows.
import * as THREE from 'three';
import type { Arena } from './types.ts';
import {
  Burst, Merger, Particles, Pendulum, SLAB, TAU, Tracker, canvasTex, finishArena, fitText, glowMat, hdr,
  makeKeyLight, makeRng, mergeRaw, paintNoise, plankTex, shaftGeo, shaftTex,
} from './kit.ts';
import type { Ctx } from './kit.ts';

const HX = 19;
const HZ = 16;
const H = 9.6;
const BY = 4.2; // balcony floor height

const W_DARK = 0x8f6a55;
const W_MID = 0xc9a283;
const W_LITE = 0xffe9cf;
const W_BLACK = 0x4a3830;
const BRASS = 0xe0b25a;
const IRON = 0x3c3531;
const BONE = 0xf1ede7;

function drawPoster(ctx: Ctx, x0: number, y0: number, kind: number): void {
  const r = makeRng(400 + kind);
  ctx.save();
  ctx.translate(x0, y0);
  ctx.scale(1, 512 / 660);
  ctx.fillStyle = ['#d9c9a0', '#cfbb8e', '#dccfae', '#c9b384'][kind];
  ctx.fillRect(0, 0, 512, 660);
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(60,36,14,${r() * 0.12})`;
    ctx.fillRect(r() * 512, r() * 660, 1 + r() * 3, 1 + r() * 3);
  }
  ctx.strokeStyle = '#1a120c';
  ctx.lineWidth = 8;
  ctx.strokeRect(16, 16, 480, 628);
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, 456, 604);
  const ink = '#1a120c';
  const red = '#9e1018';
  const heads = ['WANTED', 'VOTE EARLY', 'CAUCUS TONIGHT', 'REWARD'];
  const subs = ['THE INCUMBENT', 'VOTE ETERNAL', 'NO SURVIVORS · NO RECOUNTS', 'FOR ONE HONEST BALLOT'];
  const foots = ['DEAD OR RE-ELECTED', 'POLLS NEVER CLOSE', 'BALLOTS TAKEN IN BLOOD OR COIN', 'NONE HAS YET BEEN FOUND'];
  ctx.fillStyle = kind === 1 ? red : ink;
  fitText(ctx, heads[kind], 256, 92, 430, 104, SLAB);
  ctx.fillStyle = ink;
  ctx.fillRect(60, 150, 392, 4);
  // anonymous hatted silhouette, face lost in shadow
  ctx.save();
  ctx.translate(256, 330);
  ctx.fillStyle = kind === 2 ? red : ink;
  ctx.beginPath();
  ctx.moveTo(-130, 150);
  ctx.quadraticCurveTo(-120, 60, -40, 46);
  ctx.lineTo(40, 46);
  ctx.quadraticCurveTo(120, 60, 130, 150);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, -10, 52, 62, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, -58, 128, 20, 0, 0, TAU);
  ctx.fill();
  ctx.fillRect(-58, -128, 116, 72);
  ctx.fillStyle = ['#d9c9a0', '#cfbb8e', '#dccfae', '#c9b384'][kind];
  ctx.fillRect(-58, -74, 116, 6);
  fitText(ctx, kind === 3 ? '$' : '?', 0, 0, 60, 64, SLAB);
  ctx.restore();
  ctx.fillStyle = ink;
  ctx.fillRect(60, 500, 392, 4);
  fitText(ctx, subs[kind], 256, 546, 420, 50, SLAB);
  ctx.fillStyle = red;
  fitText(ctx, foots[kind], 256, 606, 420, 30, SLAB);
  // tears and stains
  for (let i = 0; i < 5; i++) {
    const g = ctx.createRadialGradient(r() * 512, r() * 660, 2, r() * 512, r() * 660, 90);
    g.addColorStop(0, 'rgba(70,40,10,0.22)');
    g.addColorStop(1, 'rgba(70,40,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 660);
  }
  ctx.restore();
}

export function createSaloon(): Arena {
  const group = new THREE.Group();
  group.name = 'arena:saloon';
  const tr = new Tracker();
  const rng = makeRng(0x5a1005);
  const rr = (a: number, b: number): number => a + (b - a) * rng();

  // ---- textures
  const floorTex = plankTex(tr, { seed: 11, a: [58, 34, 22], b: [150, 98, 60], planks: 8, size: 1024 });
  const woodTex = plankTex(tr, { seed: 12, a: [96, 62, 40], b: [188, 136, 92], planks: 4, size: 512 });
  const wallTex = canvasTex(tr, 512, 512, (ctx, w) => {
    paintNoise(ctx, w, 21, 6, 5, [52, 12, 18], [112, 28, 36]);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.14)' : 'rgba(255,190,120,0.035)';
      ctx.fillRect(i * 64, 0, 64, w);
    }
    ctx.strokeStyle = 'rgba(226,170,96,0.2)';
    ctx.fillStyle = 'rgba(226,170,96,0.13)';
    ctx.lineWidth = 2;
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 4; i++) {
        const cx = i * 128 + (j % 2 ? 64 : 0) + 32;
        const cy = j * 128 + 64;
        for (const ox of [0, -512, 512]) {
          ctx.beginPath();
          ctx.moveTo(cx + ox, cy - 44);
          ctx.quadraticCurveTo(cx + ox + 30, cy, cx + ox, cy + 44);
          ctx.quadraticCurveTo(cx + ox - 30, cy, cx + ox, cy - 44);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cx + ox, cy, 9, 0, TAU);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(cx + ox, cy - 58, 4, 0, TAU);
          ctx.fill();
        }
      }
    }
    const r = makeRng(77);
    for (let i = 0; i < 10; i++) {
      const x = r() * w;
      const g = ctx.createLinearGradient(0, 0, 0, w);
      g.addColorStop(0, 'rgba(0,0,0,0.3)');
      g.addColorStop(0.5 + r() * 0.4, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 6 + r() * 22, w);
    }
  });
  const posterTex = canvasTex(tr, 1024, 1024, (ctx) => {
    for (let k = 0; k < 4; k++) drawPoster(ctx, (k % 2) * 512, ((k / 2) | 0) * 512, k);
  });
  posterTex.wrapS = posterTex.wrapT = THREE.ClampToEdgeWrapping;
  const mirrorTex = canvasTex(tr, 1024, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#4c5a5e');
    g.addColorStop(1, '#1c2226');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (const [x, y, rad, a] of [[0.25, 0.3, 200, 0.5], [0.72, 0.26, 170, 0.42], [0.5, 0.18, 260, 0.3]]) {
      const rg = ctx.createRadialGradient(x * w, y * h, 4, x * w, y * h, rad);
      rg.addColorStop(0, `rgba(255,186,96,${a})`);
      rg.addColorStop(1, 'rgba(255,150,60,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
    }
    const r = makeRng(31);
    for (let i = 0; i < 260; i++) {
      const edge = r() < 0.5;
      const x = edge ? (r() < 0.5 ? r() * 90 : w - r() * 90) : r() * w;
      const y = edge ? r() * h : r() < 0.5 ? r() * 60 : h - r() * 60;
      ctx.fillStyle = `rgba(8,8,6,${0.2 + r() * 0.5})`;
      ctx.beginPath();
      ctx.arc(x, y, 1 + r() * 7, 0, TAU);
      ctx.fill();
    }
    // the crack: one bullet-hole star with rings
    const cx = w * 0.61;
    const cy = h * 0.44;
    for (let i = 0; i < 13; i++) {
      let a = (i / 13) * TAU + r() * 0.3;
      let x = cx;
      let y = cy;
      const len = 120 + r() * 420;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let d = 0; d < len; d += 26) {
        a += (r() - 0.5) * 0.35;
        x += Math.cos(a) * 26;
        y += Math.sin(a) * 26;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(0,0,0,0.75)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(236,244,255,0.8)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    for (const rad of [34, 78, 150]) {
      ctx.strokeStyle = 'rgba(230,240,255,0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, r() * 3, r() * 3 + 3.6);
      ctx.stroke();
    }
    ctx.fillStyle = '#050505';
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, TAU);
    ctx.fill();
  });
  const windowTex = canvasTex(tr, 128, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#9fb6dc');
    g.addColorStop(1, '#4a5f8c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const r = makeRng(9);
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(10,14,24,${r() * 0.35})`;
      ctx.fillRect(r() * w, r() * h, 4 + r() * 26, 4 + r() * 40);
    }
    ctx.fillStyle = '#120c0a';
    for (let i = 0; i <= 2; i++) ctx.fillRect(i * (w / 2) - 4, 0, 8, h);
    for (let j = 0; j <= 4; j++) ctx.fillRect(0, j * (h / 4) - 4, w, 8);
  });
  const signTex = canvasTex(tr, 1024, 128, (ctx, w, h) => {
    paintNoise(ctx, 128, 5, 4, 4, [30, 16, 10], [58, 32, 20]);
    ctx.drawImage(ctx.canvas, 0, 0, 128, 128, 0, 0, w, h);
    ctx.strokeStyle = '#d9a440';
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#e8b64c';
    ctx.shadowColor = '#000';
    ctx.shadowOffsetY = 4;
    ctx.shadowBlur = 2;
    fitText(ctx, '✦ THE LAST BALLOT ✦', w / 2, h / 2 + 4, w - 80, 84, SLAB);
  });
  const ringTex = canvasTex(tr, 512, 512, (ctx, w) => {
    ctx.clearRect(0, 0, w, w);
    const r = makeRng(5);
    const R = (7 / 9) * (w / 2);
    for (let i = 0; i < 2600; i++) {
      const a = r() * TAU;
      const d = R + (r() + r() + r() - 1.5) * 9;
      ctx.fillStyle = `rgba(226,200,150,${0.1 + r() * 0.3})`;
      ctx.fillRect(w / 2 + Math.cos(a) * d, w / 2 + Math.sin(a) * d, 1.5 + r() * 2, 1.5 + r() * 2);
    }
    for (let i = 0; i < 9; i++) {
      const a = r() * TAU;
      const d = r() * R * 0.9;
      const x = w / 2 + Math.cos(a) * d;
      const y = w / 2 + Math.sin(a) * d;
      const g = ctx.createRadialGradient(x, y, 1, x, y, 14 + r() * 34);
      g.addColorStop(0, 'rgba(70,6,12,0.55)');
      g.addColorStop(1, 'rgba(70,6,12,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, w);
    }
  });
  const shaft = shaftTex(tr);

  // ---- materials
  const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, bumpMap: floorTex, bumpScale: 1.6, roughness: 0.6, vertexColors: true });
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, bumpMap: woodTex, bumpScale: 1.1, roughness: 0.68, vertexColors: true });
  const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, bumpMap: wallTex, bumpScale: 0.4, roughness: 0.92, vertexColors: true });
  const metalMat = new THREE.MeshStandardMaterial({ roughness: 0.38, metalness: 0.45, vertexColors: true });

  // ---- shell: floor, walls, ceiling (never casts)
  const floor = new Merger(0.25);
  floor.box(2 * HX + 1, 0.3, 2 * HZ + 1, 0, -0.3, 0);
  group.add(floor.build(floorMat));

  const walls = new Merger(0.4);
  walls.box(2 * HX + 1, H, 0.5, 0, 0, -HZ - 0.25).box(2 * HX + 1, H, 0.5, 0, 0, HZ + 0.25);
  walls.box(0.5, H, 2 * HZ, -HX - 0.25, 0, 0).box(0.5, H, 2 * HZ, HX + 0.25, 0, 0);
  group.add(walls.build(wallMat));

  const shell = new Merger(0.5);
  shell.box(2 * HX + 1, 0.3, 2 * HZ + 1, 0, H, 0, W_BLACK);
  for (let z = -14; z <= 14; z += 4) shell.box(2 * HX, 0.36, 0.3, 0, H - 0.36, z, W_DARK);
  for (const x of [-6.5, 6.5]) shell.box(0.42, 0.5, 2 * HZ, x, H - 0.86, 0, W_BLACK);
  for (const s of [-1, 1]) {
    shell.box(2 * HX, 1.3, 0.1, 0, 0, s * (HZ - 0.05), W_DARK).box(2 * HX, 0.1, 0.18, 0, 1.3, s * (HZ - 0.09), W_MID);
    shell.box(0.1, 1.3, 2 * HZ, s * (HX - 0.05), 0, 0, W_DARK).box(0.18, 0.1, 2 * HZ, s * (HX - 0.09), 1.3, 0, W_MID);
    shell.box(2 * HX, 0.3, 0.22, 0, H - 0.3, s * (HZ - 0.11), W_BLACK).box(0.22, 0.3, 2 * HZ, s * (HX - 0.11), H - 0.3, 0, W_BLACK);
    for (let i = -4; i <= 4; i++) {
      if (s < 0 && Math.abs(i) >= 2) shell.box(0.42, H, 0.22, i * 4.75, 0, -HZ + 0.11, W_DARK);
      if (s > 0 && i !== 0) shell.box(0.42, H, 0.22, i * 4.75, 0, HZ - 0.11, W_DARK);
      shell.box(0.22, H, 0.42, s * (HX - 0.11), 0, i * 4, W_DARK);
    }
  }
  // clerestory window frames over the bar
  const winX = [-12, -6, 0, 6, 12];
  for (const x of winX) {
    shell.box(1.9, 0.16, 0.2, x, 6.0, -HZ + 0.1, W_BLACK).box(1.9, 0.16, 0.2, x, 8.5, -HZ + 0.1, W_BLACK);
    shell.box(0.16, 2.66, 0.2, x - 0.87, 6.0, -HZ + 0.1, W_BLACK).box(0.16, 2.66, 0.2, x + 0.87, 6.0, -HZ + 0.1, W_BLACK);
  }
  // doorway on the south wall
  shell.box(2.8, 3.1, 0.12, 0, 0, HZ - 0.06, 0x050404).box(0.3, 3.3, 0.3, -1.5, 0, HZ - 0.15, W_BLACK).box(0.3, 3.3, 0.3, 1.5, 0, HZ - 0.15, W_BLACK);
  shell.box(3.4, 0.3, 0.34, 0, 3.1, HZ - 0.17, W_BLACK);
  group.add(shell.build(woodMat));

  // ---- furniture & architecture (casts)
  const wood = new Merger(0.7);
  const metal = new Merger(1);
  const glow = new Merger(1);

  // bar counter
  wood.box(16, 1.05, 0.8, 0, 0, -13.45, W_DARK).box(16.5, 0.09, 1.1, 0, 1.05, -13.4, W_LITE).box(16.3, 0.14, 0.92, 0, 0, -13.42, W_BLACK);
  for (let i = 0; i < 16; i++) wood.box(0.76, 0.6, 0.05, -7.5 + i, 0.28, -13.03, W_MID);
  for (const s of [-1, 1]) wood.box(0.5, 1.08, 0.96, s * 8.2, 0, -13.45, W_BLACK);
  metal.limb([-8, 0.2, -12.88], [8, 0.2, -12.88], 0.032, 0.032, BRASS, 8);
  for (let x = -7.5; x <= 7.5; x += 2.5) metal.limb([x, 0.2, -12.88], [x, 0.26, -13.05], 0.02, 0.02, BRASS, 5);
  // stools
  for (let i = 0; i < 9; i++) {
    const x = -7.2 + i * 1.8 + rr(-0.15, 0.15);
    const fallen = i === 6;
    wood.at([x, fallen ? 0.19 : 0, -12.32 + (fallen ? 0.1 : 0)], fallen ? [Math.PI / 2, rr(0, 3), 0] : rr(0, 3), () => {
      wood.cyl(0.19, 0.17, 0.06, 0, 0.72, 0, W_MID, 12);
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * TAU;
        wood.limb([Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22], [Math.cos(a) * 0.1, 0.72, Math.sin(a) * 0.1], 0.022, 0.018, W_DARK, 5);
      }
      wood.add(new THREE.TorusGeometry(0.17, 0.012, 4, 12), { p: [0, 0.28, 0], r: [Math.PI / 2, 0, 0], c: W_DARK });
    });
  }
  // back bar
  wood.box(17, 1.1, 0.7, 0, 0, -15.6, W_DARK).box(17.3, 0.08, 0.8, 0, 1.1, -15.58, W_LITE);
  for (let i = 0; i < 11; i++) wood.box(1.3, 0.72, 0.04, -7.5 + i * 1.5, 0.2, -15.24, W_MID);
  for (const s of [-1, 1]) {
    for (let k = 0; k < 4; k++) wood.box(3.2, 0.06, 0.42, s * 6.6, 1.8 + k * 0.66, -15.74, W_MID);
    wood.box(0.16, 3.5, 0.46, s * 4.95, 1.18, -15.74, W_BLACK).box(0.16, 3.5, 0.46, s * 8.3, 1.18, -15.74, W_BLACK);
    wood.box(3.3, 3.5, 0.06, s * 6.6, 1.18, -15.93, W_BLACK);
  }
  wood.box(17.4, 0.28, 0.6, 0, 4.68, -15.68, W_BLACK).box(17.8, 0.12, 0.76, 0, 4.96, -15.62, W_DARK);
  wood.box(5.4, 0.72, 0.28, 0, 5.08, -15.78, W_DARK).box(2.2, 0.3, 0.28, 0, 5.8, -15.78, W_BLACK);
  for (const s of [-1, 1]) wood.limb([s * 2.7, 5.8, -15.66], [s * 1.1, 6.1, -15.66], 0.07, 0.05, W_BLACK, 6);
  // mirror + gilded frame
  const mirror = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 3.2), new THREE.MeshStandardMaterial({ map: mirrorTex, emissive: 0xffffff, emissiveMap: mirrorTex, emissiveIntensity: 0.45, roughness: 0.22, metalness: 0.25 }));
  mirror.position.set(0, 2.98, -15.7);
  group.add(mirror);
  metal.box(9.9, 0.16, 0.12, 0, 1.3, -15.68, BRASS).box(9.9, 0.16, 0.12, 0, 4.5, -15.68, BRASS);
  for (const s of [-1, 1]) metal.box(0.16, 3.36, 0.12, s * 4.83, 1.3, -15.68, BRASS).add(new THREE.SphereGeometry(0.14, 8, 6), { p: [s * 4.83, 4.66, -15.66], c: BRASS });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.62), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6, emissive: 0xffffff, emissiveMap: signTex, emissiveIntensity: 0.25 }));
  sign.position.set(0, 5.44, -15.63);
  group.add(sign);

  // tables and chairs out past the ring
  const chair = (x: number, z: number, ry: number, toppled: boolean): void => {
    wood.at([x, toppled ? 0.22 : 0, z], toppled ? [Math.PI / 2, ry, 0.2] : ry, () => {
      wood.box(0.42, 0.05, 0.42, 0, 0.44, 0, W_MID);
      for (const sx of [-1, 1]) {
        wood.limb([sx * 0.18, 0, 0.18], [sx * 0.17, 0.44, 0.17], 0.022, 0.02, W_DARK, 5);
        wood.limb([sx * 0.19, 0, -0.2], [sx * 0.17, 0.98, -0.2], 0.022, 0.02, W_DARK, 5);
      }
      wood.box(0.4, 0.09, 0.03, 0, 0.84, -0.2, W_MID).box(0.4, 0.06, 0.03, 0, 0.64, -0.2, W_MID);
    });
  };
  const table = (x: number, z: number, i: number): void => {
    wood.at([x, 0, z], rr(0, TAU), () => {
      wood.cyl(0.62, 0.62, 0.06, 0, 0.72, 0, W_MID, 18).cyl(0.57, 0.57, 0.05, 0, 0.68, 0, W_BLACK, 18);
      wood.cyl(0.07, 0.1, 0.62, 0, 0.06, 0, W_DARK, 8).cyl(0.3, 0.34, 0.06, 0, 0, 0, W_BLACK, 12);
      // cards, a bottle, glasses
      for (let k = 0; k < 6; k++) wood.box(0.06, 0.008, 0.09, rr(-0.35, 0.35), 0.78, rr(-0.35, 0.35), BONE, rr(0, 3));
      metal.cyl(0.02, 0.045, 0.26, rr(-0.3, 0.3), 0.78, rr(-0.3, 0.3), 0x2f5a2a, 7);
      for (let k = 0; k < 2; k++) metal.cyl(0.03, 0.025, 0.07, rr(-0.4, 0.4), 0.78, rr(-0.4, 0.4), 0xb8c4c0, 7);
    }, 1, metal);
    const n = 2 + (i % 3);
    for (let k = 0; k < n; k++) {
      const a = (k / n) * TAU + rr(-0.4, 0.4);
      const d = rr(0.85, 1.05);
      chair(x + Math.cos(a) * d, z + Math.sin(a) * d, Math.atan2(-Math.cos(a), -Math.sin(a)) + rr(-0.3, 0.3) + Math.PI, rng() < 0.28);
    }
  };
  ([[-14.6, -4.2], [-15.2, 4.6], [-12.6, 10.6], [14.8, -3.2], [15.2, 5.4], [11.8, 11.2], [-5.2, 14.2], [5.6, 14.3]] as [number, number][]).forEach(([x, z], i) => table(x, z, i));

  // upright piano against the east wall
  wood.at([17.9, 0, -8.2], -Math.PI / 2, () => {
    wood.box(1.7, 1.36, 0.62, 0, 0, 0, W_BLACK).box(1.76, 0.06, 0.7, 0, 1.36, 0, W_DARK);
    wood.box(1.6, 0.08, 0.36, 0, 0.72, 0.46, W_DARK).box(1.5, 0.03, 0.24, 0, 0.8, 0.5, BONE);
    for (let k = 0; k < 20; k++) wood.box(0.03, 0.035, 0.14, -0.7 + k * 0.074 + (k % 7 === 2 || k % 7 === 6 ? 0.037 : 0), 0.815, 0.46, 0x0a0808);
    for (const s of [-1, 1]) wood.box(0.1, 0.72, 0.1, s * 0.74, 0, 0.56, W_BLACK);
    wood.box(0.5, 0.34, 0.02, 0.1, 0.98, 0.33, BONE, 0).box(1.3, 0.46, 0.03, 0, 0.9, 0.32, W_DARK);
    wood.cyl(0.2, 0.2, 0.06, 0.1, 0.5, 1.2, W_MID, 12).cyl(0.04, 0.12, 0.5, 0.1, 0, 1.2, W_DARK, 8);
    for (const s of [-1, 1]) {
      metal.cyl(0.05, 0.03, 0.12, s * 0.62, 1.42, 0, BRASS, 7);
      wood.cyl(0.018, 0.02, 0.16, s * 0.62, 1.54, 0, BONE, 6);
      glow.add(new THREE.SphereGeometry(0.035, 6, 5), { p: [s * 0.62, 1.74, 0], s: [1, 1.8, 1] });
    }
  }, 1, metal, glow);

  // balcony: slabs, fascia, rails, posts
  for (const s of [-1, 1]) wood.box(3, 0.22, 26.5, s * 17.5, BY - 0.22, 2.75, W_DARK).box(0.12, 0.4, 26.5, s * 16, BY - 0.4, 2.75, W_BLACK);
  wood.box(32, 0.22, 3, 0, BY - 0.22, 14.5, W_DARK).box(32, 0.4, 0.12, 0, BY - 0.4, 13, W_BLACK);
  const rail = (ax: number, az: number, bx: number, bz: number): void => {
    wood.limb([ax, BY + 1.02, az], [bx, BY + 1.02, bz], 0.055, 0.055, W_MID, 6).limb([ax, BY + 0.12, az], [bx, BY + 0.12, bz], 0.04, 0.04, W_DARK, 5);
    const len = Math.hypot(bx - ax, bz - az);
    const n = Math.round(len / 0.42);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const big = i % 8 === 0;
      wood.cyl(big ? 0.07 : 0.03, big ? 0.07 : 0.04, big ? 1.14 : 0.9, ax + (bx - ax) * t, BY + (big ? 0 : 0.12), az + (bz - az) * t, big ? W_BLACK : W_MID, 5);
    }
  };
  rail(-16, -10.5, -16, 13);
  rail(16, -10.5, 16, 13);
  rail(-16, 13, 16, 13);
  const post = (x: number, z: number): void => {
    wood.box(0.28, BY - 0.4, 0.28, x, 0, z, W_DARK).box(0.4, 0.3, 0.4, x, 0, z, W_BLACK).box(0.42, 0.14, 0.42, x, BY - 0.54, z, W_BLACK);
    const dx = Math.abs(x) > 15.9 ? Math.sign(x) : 0;
    const dz = dx ? 0 : 1;
    wood.limb([x, BY - 1.5, z], [x + dx * 1.0, BY - 0.4, z + dz * 1.0], 0.06, 0.05, W_DARK, 5);
  };
  for (const z of [-10.3, -4.5, 1.3, 7.1]) {
    post(-16, z);
    post(16, z);
  }
  for (const x of [-16, -8, 0, 8, 16]) post(x, 13);
  // stairs up to the west balcony
  for (let i = 0; i < 14; i++) wood.box(1.6, 0.3 * (i + 1), 0.36, -17.9, 0, -15.5 + i * 0.36, i % 2 ? W_DARK : W_MID);
  wood.limb([-17.05, 1.1, -15.5], [-17.05, BY + 1.02, -10.6], 0.05, 0.05, W_MID, 6);
  for (let i = 0; i < 14; i += 2) wood.cyl(0.03, 0.03, 0.9, -17.05, 0.3 * (i + 1), -15.5 + i * 0.36, W_DARK, 5);
  // batwing doors
  for (const s of [-1, 1]) {
    wood.at([s * 1.3, 0.75, HZ - 0.3], s * 0.5, () => {
      wood.box(1.1, 0.1, 0.05, -s * 0.55, 0, 0, W_MID).box(1.1, 0.1, 0.05, -s * 0.55, 1.05, 0, W_MID);
      for (let k = 0; k < 6; k++) wood.box(0.15, 0.96, 0.03, -s * (0.1 + k * 0.18), 0.1, 0, W_DARK);
    });
  }
  // barrels in the corners
  const barrel = (x: number, z: number, lying: boolean): void => {
    const prof = [[0.3, 0], [0.37, 0.25], [0.4, 0.5], [0.37, 0.75], [0.3, 1]].map(([a, b]) => new THREE.Vector2(a, b));
    wood.at([x, lying ? 0.4 : 0, z], lying ? [Math.PI / 2, 0, rr(0, 3)] : rr(0, 3), () => {
      wood.add(new THREE.LatheGeometry(prof, 12), { c: W_MID });
      wood.cyl(0.29, 0.29, 0.02, 0, 0.96, 0, W_DARK, 12);
      for (const y of [0.14, 0.5, 0.86]) metal.add(new THREE.TorusGeometry(y === 0.5 ? 0.405 : 0.35, 0.014, 4, 14), { p: [0, y, 0], r: [Math.PI / 2, 0, 0], c: IRON });
    }, 1, metal);
  };
  ([[-11.6, -14.9, 0], [-12.5, -14.6, 0], [-12.0, -14.0, 1], [11.6, -14.8, 0], [12.6, -15.0, 0], [17.8, 14.8, 0], [17.0, 15.2, 0], [-17.9, 14.9, 0], [-17.4, 13.9, 1]] as [number, number, number][]).forEach(([x, z, l]) => barrel(x, z, !!l));

  // wall sconces under the balcony
  for (const s of [-1, 1]) {
    for (const z of [-12, -4, 4, 12]) {
      metal.limb([s * (HX - 0.2), 2.8, z], [s * (HX - 0.55), 2.95, z], 0.02, 0.02, BRASS, 5).cyl(0.07, 0.04, 0.08, s * (HX - 0.55), 2.95, z, BRASS, 7);
      glow.cyl(0.04, 0.055, 0.2, s * (HX - 0.55), 3.03, z, undefined, 7);
    }
  }

  group.add(wood.build(woodMat, true, true), metal.build(metalMat, true, false));
  const sconceMat = new THREE.MeshBasicMaterial({ color: hdr(0xffb45a, 2.4) });
  group.add(glow.build(sconceMat));

  // clerestory glass + moon shafts
  const glassParts: THREE.BufferGeometry[] = [];
  const shafts: THREE.BufferGeometry[] = [];
  for (const x of winX) {
    const g = new THREE.PlaneGeometry(1.6, 2.4);
    g.translate(x, 7.3, -HZ + 0.06);
    glassParts.push(g);
    shafts.push(shaftGeo(new THREE.Vector3(x, 7.3, -HZ + 0.2), new THREE.Vector3(x * 0.93, 3.5, -11.7), 1.5, 2.7));
  }
  group.add(new THREE.Mesh(mergeRaw(glassParts), new THREE.MeshBasicMaterial({ map: windowTex, color: hdr(0xffffff, 1.25) })));
  const shaftMat = glowMat(shaft, hdr(0x9fb8e6, 1), 0.2);
  group.add(new THREE.Mesh(mergeRaw(shafts), shaftMat));

  // posters
  const posters = new Merger(1);
  const poster = (x: number, y: number, z: number, ry: number): void => {
    const k = (rng() * 4) | 0;
    const g = new THREE.PlaneGeometry(1.05, 1.36);
    const uv = g.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, ((k % 2) + uv.getX(i)) / 2, (1 - ((k / 2) | 0) + uv.getY(i) - 1) / 2 + 0.5);
    posters.add(g, { p: [x, y + rr(-0.15, 0.15), z], r: [0, ry, rr(-0.07, 0.07)], uv: 'keep', c: rng() < 0.5 ? 0xffffff : 0xd8c8b0 });
  };
  for (const z of [-6.5, -1.6, 2.4, 9.2]) poster(-HX + 0.13, 2.5, z, Math.PI / 2);
  for (const z of [-2.2, 2.3, 6.4, 9.6]) poster(HX - 0.13, 2.5, z, -Math.PI / 2);
  for (const x of [-11.2, -16.5, 10.9, 16.4]) poster(x, 2.6, -HZ + 0.13, 0);
  for (const x of [-3.4, -6.6, 3.5, 7.0, 11.5, -11.4]) poster(x, 2.5, HZ - 0.13, Math.PI);
  group.add(posters.build(new THREE.MeshStandardMaterial({ map: posterTex, roughness: 0.95, vertexColors: true }), false, true));

  // sawdust ring + old stains on the boards
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshStandardMaterial({ map: ringTex, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.006;
  ring.receiveShadow = true;
  group.add(ring);

  // bottles (instanced so they can rattle)
  const bottleProf = [[0, 0], [0.045, 0], [0.048, 0.02], [0.048, 0.16], [0.02, 0.22], [0.018, 0.3], [0.023, 0.31], [0, 0.31]].map(([a, b]) => new THREE.Vector2(a, b));
  const spots: V3s[] = [];
  for (let i = 0; i < 54; i++) spots.push({ x: rr(-8.2, 8.2), y: 1.18, z: rr(-15.5, -15.32) });
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) for (let i = 0; i < 11; i++) if (rng() < 0.86) spots.push({ x: s * 6.6 + rr(-1.45, 1.45), y: 1.86 + k * 0.66, z: rr(-15.82, -15.66) });
  for (let i = 0; i < 12; i++) spots.push({ x: rr(-7.6, 7.6), y: 1.14, z: rr(-13.7, -13.15) });
  const bottles = new THREE.InstancedMesh(new THREE.LatheGeometry(bottleProf, 8), new THREE.MeshStandardMaterial({ roughness: 0.16, metalness: 0.1, emissive: 0x3a1c08, emissiveIntensity: 0.7 }), spots.length);
  const bottleTints = [0x9a5418, 0x2f6a30, 0x6a141c, 0xb4c4b4, 0x4a3214, 0xc98a2a];
  const bScale = spots.map(() => [rr(0.8, 1.15), rr(0.8, 1.35), rng() * TAU]);
  const bm = new THREE.Matrix4();
  const bq = new THREE.Quaternion();
  const be = new THREE.Euler();
  const bs = new THREE.Vector3();
  const bp = new THREE.Vector3();
  const tint = new THREE.Color();
  const writeBottles = (time: number, amt: number): void => {
    for (let i = 0; i < spots.length; i++) {
      const s = spots[i];
      const t = amt * 0.22 * Math.sin(time * 41 + i * 1.7);
      be.set(t, bScale[i][2], t * 0.6);
      bm.compose(bp.set(s.x, s.y + Math.abs(t) * 0.05, s.z), bq.setFromEuler(be), bs.set(bScale[i][0], bScale[i][1], bScale[i][0]));
      bottles.setMatrixAt(i, bm);
    }
    bottles.instanceMatrix.needsUpdate = true;
  };
  writeBottles(0, 0);
  spots.forEach((_, i) => bottles.setColorAt(i, tint.set(bottleTints[(rng() * bottleTints.length) | 0])));
  group.add(bottles);

  // ---- chandeliers
  const ironMat = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.35, vertexColors: true });
  const lampBase = hdr(0xffb04e, 2.8);
  const chandeliers: { pend: Pendulum; glow: THREE.MeshBasicMaterial; light: THREE.PointLight | null; base: number; phase: number }[] = [];
  const chandelier = (x: number, z: number, L: number, R: number, lit: number): void => {
    const pivot = new THREE.Group();
    pivot.position.set(x, H - 0.3, z);
    const iron = new Merger(1);
    const lamp = new Merger(1);
    const n = R > 1.4 ? 10 : 7;
    iron.limb([0, 0, 0], [0, -L + 1.2, 0], 0.03, 0.03, IRON, 5);
    iron.add(new THREE.TorusGeometry(R, 0.075, 6, 30), { p: [0, -L, 0], r: [Math.PI / 2, 0, 0], c: 0x5a3a26 });
    iron.add(new THREE.TorusGeometry(R * 0.42, 0.04, 5, 18), { p: [0, -L, 0], r: [Math.PI / 2, 0, 0], c: IRON });
    iron.cyl(0.13, 0.13, 0.34, 0, -L - 0.17, 0, 0x5a3a26, 8).add(new THREE.ConeGeometry(0.1, 0.3, 8), { p: [0, -L - 0.32, 0], r: [Math.PI, 0, 0], c: BRASS });
    for (let k = 0; k < n; k++) {
      const a = (k / n) * TAU;
      const px = Math.cos(a) * R;
      const pz = Math.sin(a) * R;
      iron.limb([0, -L, 0], [px, -L, pz], 0.035, 0.03, 0x5a3a26, 5);
      if (k % 2 === 0 || n === 7) iron.limb([0, -L + 1.2, 0], [px, -L + 0.05, pz], 0.014, 0.014, IRON, 4);
      iron.cyl(0.05, 0.075, 0.09, px, -L + 0.07, pz, BRASS, 7).cyl(0.02, 0.05, 0.05, px, -L + 0.36, pz, BRASS, 6);
      lamp.cyl(0.04, 0.062, 0.2, px, -L + 0.16, pz, undefined, 7);
    }
    const gm = new THREE.MeshBasicMaterial({ color: lampBase.clone() });
    const im = iron.build(ironMat, true, false);
    pivot.add(im, lamp.build(gm, false, false));
    let light: THREE.PointLight | null = null;
    if (lit > 0) {
      light = new THREE.PointLight(0xff9a48, lit, 30, 2);
      light.position.set(0, -L - 0.5, 0);
      pivot.add(light);
    }
    group.add(pivot);
    chandeliers.push({ pend: new Pendulum(pivot, 1.5, 0.45, 0.012, rng() * 6, 0.5), glow: gm, light, base: lit, phase: rng() * 20 });
  };
  chandelier(0, 0, 2.9, 1.75, 58);
  chandelier(-8.6, -6.4, 3.4, 1.2, 40);
  chandelier(8.6, -6.4, 3.4, 1.2, 40);
  chandelier(-8.6, 7, 3.5, 1.2, 0);
  chandelier(8.6, 7, 3.5, 1.2, 0);

  // ---- lights
  const keyOffset = new THREE.Vector3(5, 12.5, 6.5);
  const keyLight = makeKeyLight(group, 0xffb26a, 2.1, keyOffset);
  group.add(new THREE.HemisphereLight(0x5c1a24, 0x120607, 0.75));
  const rim = new THREE.SpotLight(0x8fa8e0, 520, 40, 0.62, 0.8, 2);
  rim.position.set(0, 8.4, -15);
  rim.target.position.set(0, 1, 0);
  group.add(rim, rim.target);
  const barGlow = new THREE.PointLight(0xe30016, 26, 13, 2);
  barGlow.position.set(0, 3.1, -13.9);
  group.add(barGlow);

  // ---- ambience
  const dust = new Particles({ count: 700, seed: 3, box: [26, 8, 26], vel: [0.05, -0.035, 0.03], size: 0.06, color: 0xffd9a0, opacity: 0.5, additive: true, sway: 0.5, twinkle: 0.6, twinkleSpeed: 1.2, centreY: 4.1 });
  const burst = new Burst({ max: 96, seed: 8, color: 0xe6c8a0, size: 0.5, opacity: 0.22, gravity: 0.6, drag: 2.2, life: 1.3, grow: 2.5 });
  group.add(dust.points, burst.points);

  let rattle = 0;
  let settled = true;
  let flash = 0;

  return finishArena({
    id: 'saloon',
    group,
    tracker: tr,
    background: new THREE.Color(0x0a0405),
    fog: new THREE.FogExp2(0x1c0a0c, 0.013),
    keyLight,
    keyOffset,
    look: { exposure: 1.05, bloomStrength: 0.7, bloomThreshold: 0.82, bloomRadius: 0.6, tint: new THREE.Color(1.05, 0.96, 0.9), vignette: 0.5 },
    update(dt, time, focus) {
      flash *= Math.exp(-5 * dt);
      for (const c of chandeliers) {
        c.pend.update(dt, time);
        const f = 0.86 + 0.09 * Math.sin(time * 9.3 + c.phase) + 0.05 * Math.sin(time * 23.7 + c.phase * 3) - flash * 0.35 * Math.sin(time * 60 + c.phase);
        c.glow.color.copy(lampBase).multiplyScalar(f);
        if (c.light) c.light.intensity = c.base * f;
      }
      sconceMat.color.copy(lampBase).multiplyScalar(0.8 + 0.06 * Math.sin(time * 7.1));
      shaftMat.opacity = 0.19 + 0.035 * Math.sin(time * 0.4);
      barGlow.intensity = 26 + 4 * Math.sin(time * 1.3);
      dust.update(time, focus);
      burst.update(dt);
      if (rattle > 0.004) {
        rattle *= Math.exp(-3.5 * dt);
        writeBottles(time, rattle);
        settled = false;
      } else if (!settled) {
        writeBottles(time, 0);
        settled = true;
      }
    },
    impact(pos, power) {
      for (const c of chandeliers) c.pend.kick(pos, power);
      rattle = Math.min(1, rattle + power * 0.9);
      flash = Math.min(1, flash + power);
      burst.emit(pos.clone().setY(0.1), (8 + power * 22) | 0, 1.2 + power * 2, 0.8);
    },
  });
}

interface V3s {
  x: number;
  y: number;
  z: number;
}
