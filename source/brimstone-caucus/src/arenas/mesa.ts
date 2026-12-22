// Blood Moon Mesa — open hardpan under an enormous red moon. Red rim light, cold blue fill, teal glyphs.
import * as THREE from 'three';
import type { Arena } from './types.ts';
import {
  Burst, Merger, Particles, Pendulum, TAU, Tracker, canvasTex, fbm, finishArena, glowMat, glowTex, hdr, horizonRing,
  makeKeyLight, makeRng, paintNoise, plankTex, rockify, skyDome, smooth, voronoiEdges,
} from './kit.ts';

const BONE = 0xf1ede7;
const FOG = 0x1c080c;

/** Flat inside the fight circle, rolling beyond it. */
function groundY(x: number, z: number): number {
  const r = Math.hypot(x, z);
  const m = smooth(12.5, 36, r);
  return m * (1.4 * Math.sin(x * 0.06 + 1.3) * Math.cos(z * 0.05 - 0.7) + 0.55 * Math.sin(x * 0.17 + z * 0.12) + 0.2 * Math.sin(z * 0.33 - x * 0.09) + 1.2 * smooth(40, 120, r));
}

export function createMesa(): Arena {
  const group = new THREE.Group();
  group.name = 'arena:mesa';
  const tr = new Tracker();
  const rng = makeRng(0xb100d);
  const rr = (a: number, b: number): number => a + (b - a) * rng();

  // ---- textures
  const earthTex = canvasTex(tr, 1024, 1024, (ctx, w) => {
    const big = voronoiEdges(w, 7, 41);
    const fine = voronoiEdges(w, 19, 43);
    const mul = new Float32Array(w * w);
    for (let i = 0; i < mul.length; i++) mul[i] = (0.18 + 0.82 * smooth(0.0, 0.055, big[i])) * (0.62 + 0.38 * smooth(0.0, 0.07, fine[i]));
    paintNoise(ctx, w, 40, 5, 5, [92, 50, 34], [176, 112, 74], 1, 1, mul);
  });
  const rockTex = canvasTex(tr, 256, 256, (ctx, w) => {
    paintNoise(ctx, w, 51, 6, 5, [84, 60, 54], [176, 140, 124], 1, 3);
  });
  const barkTex = plankTex(tr, { seed: 52, a: [58, 44, 38], b: [128, 104, 90], planks: 6, size: 256 });
  const cactusTex = canvasTex(tr, 64, 64, (ctx, w) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#1c3220');
    g.addColorStop(0.5, '#4f7a4a');
    g.addColorStop(1, '#1c3220');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, w);
    const r = makeRng(3);
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(230,226,200,${0.25 + r() * 0.4})`;
      ctx.fillRect(w / 2 - 1 + (r() - 0.5) * 6, r() * w, 2, 2);
    }
  });
  cactusTex.repeat.set(11, 3);
  const glyphTex = canvasTex(tr, 512, 256, (ctx) => {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, 512, 256);
    ctx.lineCap = 'round';
    for (let k = 0; k < 8; k++) {
      const ox = (k % 4) * 128;
      const oy = ((k / 4) | 0) * 128;
      for (const [lw, blur, col] of [[9, 12, 'rgba(120,255,225,0.35)'], [3.2, 4, '#eafff8']] as [number, number, string][]) {
        const rs = makeRng(700 + k);
        const nd = (): [number, number] => [ox + 40 + ((rs() * 3) | 0) * 24, oy + 14 + ((rs() * 5) | 0) * 25];
        ctx.strokeStyle = col;
        ctx.lineWidth = lw;
        ctx.shadowColor = '#6fffe0';
        ctx.shadowBlur = blur;
        ctx.beginPath();
        let p = nd();
        ctx.moveTo(p[0], p[1]);
        for (let s = 0; s < 5; s++) {
          p = nd();
          ctx.lineTo(p[0], p[1]);
        }
        ctx.stroke();
        ctx.beginPath();
        p = nd();
        ctx.arc(p[0], p[1], 7, 0, TAU);
        ctx.stroke();
      }
    }
  });
  glyphTex.wrapS = glyphTex.wrapT = THREE.ClampToEdgeWrapping;
  const moonTex = canvasTex(tr, 512, 512, (ctx, w) => {
    const f = fbm(w, 90, 4, 5);
    const f2 = fbm(w, 91, 12, 4);
    const img = ctx.createImageData(w, w);
    for (let y = 0; y < w; y++) {
      for (let x = 0; x < w; x++) {
        const d = Math.hypot(x - w / 2, y - w / 2) / (w / 2 - 2);
        const i = (y * w + x) * 4;
        const n = smooth(0.42, 0.7, f[i / 4] * 0.75 + f2[i / 4] * 0.25);
        const limb = 1 - 0.55 * d ** 3;
        img.data[i] = (255 - 70 * n) * limb;
        img.data[i + 1] = (104 - 84 * n) * limb;
        img.data[i + 2] = (58 - 40 * n) * limb;
        img.data[i + 3] = 255 * smooth(1.0, 0.975, d);
      }
    }
    ctx.putImageData(img, 0, 0);
  });
  const glow = glowTex(tr);

  // ---- sky: dome, stars, moon, far ranges
  const dome = skyDome(tr, 170, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#04050d');
    g.addColorStop(0.3, '#0b0a1d');
    g.addColorStop(0.44, '#24091a');
    g.addColorStop(0.5, '#3a0b14');
    g.addColorStop(0.52, '#1c080c');
    g.addColorStop(1, '#1c080c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (const ox of [0, -w, w]) {
      const mg = ctx.createRadialGradient(w * 0.75 + ox, h * 0.44, 10, w * 0.75 + ox, h * 0.44, 300);
      mg.addColorStop(0, 'rgba(227,0,22,0.6)');
      mg.addColorStop(0.4, 'rgba(160,10,24,0.28)');
      mg.addColorStop(1, 'rgba(120,0,20,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, w, h * 0.51);
    }
    const r = makeRng(12);
    for (let i = 0; i < 46; i++) {
      const y = h * (0.3 + r() * 0.19);
      ctx.fillStyle = r() < 0.5 ? `rgba(4,3,8,${0.2 + r() * 0.3})` : `rgba(140,20,30,${r() * 0.16})`;
      ctx.beginPath();
      ctx.ellipse(r() * w, y, 40 + r() * 150, 2 + r() * 7, 0, 0, TAU);
      ctx.fill();
    }
  });
  group.add(dome);

  const starPos: number[] = [];
  const starCol: number[] = [];
  for (let i = 0; i < 800; i++) {
    const a = rng() * TAU;
    const e = Math.asin(0.07 + rng() * 0.93);
    starPos.push(Math.cos(a) * Math.cos(e) * 164, Math.sin(e) * 164, Math.sin(a) * Math.cos(e) * 164);
    const b = 0.25 + rng() ** 3 * 1.4;
    starCol.push(b, b * rr(0.8, 1), b * rr(0.75, 1.1));
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.Float32BufferAttribute(starCol, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 1.8, sizeAttenuation: false, vertexColors: true, fog: false, depthWrite: false, transparent: true }));
  stars.frustumCulled = false;
  group.add(stars);

  const moonPos = new THREE.Vector3(-14, 30, -147);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(30, 56), new THREE.MeshBasicMaterial({ map: moonTex, color: hdr(0xffffff, 1.45), transparent: true, fog: false }));
  moon.position.copy(moonPos);
  moon.lookAt(0, 4, 0);
  const haloMat = glowMat(glow, hdr(0xe30016, 1), 0.55);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(190, 190), haloMat);
  halo.position.copy(moonPos).multiplyScalar(1.03);
  halo.lookAt(0, 4, 0);
  halo.renderOrder = -6;
  moon.renderOrder = -5;
  group.add(halo, moon);

  const range = new THREE.Mesh(horizonRing(140, 2, 17, 21, true), new THREE.MeshBasicMaterial({ color: 0x0c0407, side: THREE.DoubleSide }));
  group.add(range);

  // ---- ground
  const tg = new THREE.PlaneGeometry(300, 300, 120, 120);
  tg.rotateX(-Math.PI / 2);
  const tp = tg.attributes.position as THREE.BufferAttribute;
  const tuv = tg.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i);
    const z = tp.getZ(i);
    tp.setY(i, groundY(x, z));
    tuv.setXY(i, x * 0.15, z * 0.15);
  }
  tg.computeVertexNormals();
  const ground = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ map: earthTex, bumpMap: earthTex, bumpScale: 2.2, roughness: 0.93 }));
  ground.receiveShadow = true;
  group.add(ground);

  // ---- rock: buttes, standing stones, scattered rubble
  const rockMat = new THREE.MeshStandardMaterial({ map: rockTex, bumpMap: rockTex, bumpScale: 1.5, roughness: 0.95, vertexColors: true });
  const far = new Merger(0.06);
  for (let i = 0; i < 17; i++) {
    const a = (i / 17) * TAU + rr(-0.12, 0.12);
    const d = rr(58, 112);
    const behindMoon = Math.abs(Math.atan2(Math.sin(a + Math.PI / 2), Math.cos(a + Math.PI / 2))) < 0.42;
    const rad = rr(7, 19);
    const h = behindMoon ? rr(5, 9) : rr(11, 30);
    const spire = !behindMoon && rng() < 0.3;
    const R = spire ? rad * 0.35 : rad;
    const prof = [[R * 1.5, 0], [R * 1.12, h * 0.22], [R * 0.84, h * 0.3], [R * 0.78, h * 0.9], [R * 0.68, h], [0, h]].map(([x, y]) => new THREE.Vector2(x, y));
    const g = rockify(new THREE.LatheGeometry(prof, 9), R * 0.13, i);
    far.add(g, { p: [Math.cos(a) * d, groundY(Math.cos(a) * d, Math.sin(a) * d) - 1, Math.sin(a) * d], r: rr(0, 3), s: [1, 1, rr(0.6, 1.3)], c: rng() < 0.5 ? 0x8a5a50 : 0x6e4a48 });
  }
  group.add(far.build(rockMat, false, false));

  const rock = new Merger(0.45);
  const glyphs = new Merger(1);
  const N = 9;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * TAU + rr(-0.07, 0.07) + 0.25;
    const R = 13.7 + rr(0, 0.5);
    const h = rr(2.7, 4.4);
    const w = rr(0.52, 0.72);
    const x = Math.cos(a) * R;
    const z = Math.sin(a) * R;
    const th = Math.atan2(-Math.cos(a), -Math.sin(a));
    const g = rockify(new THREE.CylinderGeometry(w * 0.7, w, h, 6, 3), 0.16, 20 + i);
    rock.add(g, { p: [x, h / 2 - 0.2, z], r: [rr(-0.06, 0.06), th, rr(-0.08, 0.08)], s: [1, 1, 0.58], c: 0xb49a94 });
    const pg = new THREE.PlaneGeometry(0.62, 1.24);
    const uv = pg.attributes.uv as THREE.BufferAttribute;
    const k = i % 8;
    for (let j = 0; j < uv.count; j++) uv.setXY(j, ((k % 4) + uv.getX(j)) / 4, (1 - ((k / 4) | 0) + uv.getY(j)) / 2);
    const off = w * 0.58 + 0.07;
    glyphs.add(pg, { p: [x - Math.cos(a) * off, h * 0.52, z - Math.sin(a) * off], r: th, uv: 'keep' });
    for (let j = 0; j < 3; j++) {
      const s = rr(0.15, 0.4);
      rock.add(rockify(new THREE.DodecahedronGeometry(s), s * 0.3, i * 7 + j), { p: [x + rr(-1.1, 1.1), s * 0.3, z + rr(-1.1, 1.1)], r: [rr(0, 3), rr(0, 3), 0], c: 0xa08880 });
    }
  }
  // one stone long fallen, outside the ring
  rock.add(rockify(new THREE.CylinderGeometry(0.45, 0.62, 3.6, 6, 3), 0.16, 99), { p: [15.6, 0.3, 9.4], r: [Math.PI / 2 - 0.08, 0.7, 0], s: [1, 1, 0.58], c: 0xa89088 });
  for (let i = 0; i < 70; i++) {
    const a = rng() * TAU;
    const d = 8.3 + rng() ** 1.6 * 40;
    const s = d < 12.2 ? rr(0.06, 0.2) : rr(0.15, 1.3) * (rng() < 0.12 ? 2 : 1);
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    rock.add(rockify(new THREE.DodecahedronGeometry(s), s * 0.32, i), { p: [x, groundY(x, z) + s * 0.25, z], r: [rr(0, 3), rr(0, 3), 0], s: [1, rr(0.5, 0.9), 1], c: rng() < 0.5 ? 0xa48a80 : 0x8c6c62 });
  }
  group.add(rock.build(rockMat, true, true));
  const glyphBase = hdr(0x58ffd8, 1.1);
  const glyphMat = glowMat(glyphTex, glyphBase.clone(), 1);
  group.add(glyphs.build(glyphMat, false, false));

  // ---- saguaros
  const cact = new Merger(1);
  for (let i = 0; i < 17; i++) {
    const a = rng() * TAU;
    const d = i < 3 ? rr(14.6, 17) : rr(18, 58);
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    const s = rr(0.8, 1.3);
    const h = rr(3, 5.4) * s;
    const r = rr(0.26, 0.36) * s;
    cact.at([x, groundY(x, z) - 0.15, z], rng() * TAU, () => {
      cact.add(new THREE.CapsuleGeometry(r, h, 4, 11), { p: [0, h / 2, 0], uv: 'keep', r: [0, 0, rr(-0.04, 0.04)] });
      const arms = (rng() * 3.4) | 0;
      for (let k = 0; k < arms; k++) {
        const side = k % 2 ? 1 : -1;
        const ay = h * rr(0.32, 0.6);
        const out = rr(0.7, 1.1) * s;
        const up = rr(0.9, 2.2) * s;
        const ar = r * 0.7;
        cact.add(new THREE.CapsuleGeometry(ar, out, 3, 8), { p: [(side * out) / 2, ay, 0], r: [0, 0, Math.PI / 2], uv: 'keep' });
        cact.add(new THREE.CapsuleGeometry(ar, up, 3, 8), { p: [side * out, ay + up / 2, 0], uv: 'keep' });
      }
    });
  }
  group.add(cact.build(new THREE.MeshStandardMaterial({ map: cactusTex, bumpMap: cactusTex, bumpScale: 2, roughness: 0.8 }), true, true));

  // ---- dead hanging tree, grave boards, wagon wheel, shrubs
  const barkMat = new THREE.MeshStandardMaterial({ map: barkTex, bumpMap: barkTex, bumpScale: 1.5, roughness: 0.95, vertexColors: true });
  const bark = new Merger(1.2);
  const BARK = 0x8a7870;
  const branch = (a: THREE.Vector3, dir: THREE.Vector3, len: number, rad: number, depth: number): void => {
    const b = a.clone().addScaledVector(dir, len);
    bark.limb(a, b, rad, rad * 0.7, BARK, depth < 2 ? 7 : 5);
    if (depth >= 4) return;
    const n = depth === 0 ? 3 : 2;
    for (let k = 0; k < n; k++) {
      const d2 = dir.clone().add(new THREE.Vector3(rr(-0.85, 0.85), rr(-0.1, 0.5), rr(-0.85, 0.85))).normalize();
      branch(b, d2, len * rr(0.62, 0.8), rad * 0.68, depth + 1);
    }
  };
  const treeBase = new THREE.Vector3(-8.6, -0.2, -14.2);
  branch(treeBase, new THREE.Vector3(0.1, 1, 0.04).normalize(), 2.9, 0.36, 0);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * TAU + rr(0, 0.6);
    bark.limb(treeBase.clone().setY(0.5), [treeBase.x + Math.cos(a) * 1.1, -0.1, treeBase.z + Math.sin(a) * 1.1], 0.2, 0.07, BARK, 5);
  }
  const boughEnd = new THREE.Vector3(-5.3, 4.5, -13.2);
  bark.limb([treeBase.x + 0.2, 2.5, treeBase.z], [-7, 4.1, -13.7], 0.2, 0.14, BARK, 6).limb([-7, 4.1, -13.7], boughEnd, 0.14, 0.07, BARK, 6);
  bark.limb(boughEnd, [-4.5, 4.9, -12.7], 0.07, 0.02, BARK, 5);
  for (const [x, z, t] of [[17.5, -6.5, 0.12], [18.6, -5.2, -0.2], [19.4, -7.4, 0.06], [-16.5, 8.2, 0.15], [-17.8, 9.6, -0.1]]) {
    bark.at([x, groundY(x, z) - 0.2, z], [0.08, rr(0, 3), t], () => {
      bark.box(0.42, 1.25, 0.06, 0, 0, 0, 0x9a8a80).add(new THREE.CylinderGeometry(0.21, 0.21, 0.06, 10, 1, false, 0, Math.PI), { p: [0, 1.25, 0], r: [0, Math.PI / 2, Math.PI / 2], c: 0x9a8a80 });
    });
  }
  bark.at([14.9, 0.62, 10.6], [0.5, 0.9, 0.15], () => {
    bark.add(new THREE.TorusGeometry(0.62, 0.05, 5, 20), { c: 0x7a6a60 }).add(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 8), { r: [Math.PI / 2, 0, 0], c: 0x7a6a60 });
    for (let k = 0; k < 9; k++) if (k !== 3) bark.limb([0, 0, 0], [Math.cos((k / 9) * TAU) * 0.6, Math.sin((k / 9) * TAU) * 0.6, 0], 0.028, 0.022, 0x8a7a70, 4);
  });
  for (let i = 0; i < 34; i++) {
    const a = rng() * TAU;
    const d = 8.6 + rng() * 34;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    const s = d < 12 ? 0.36 : rr(0.5, 1.1);
    const y = groundY(x, z);
    for (let k = 0; k < 7; k++) {
      const b = rng() * TAU;
      const lean = rr(0.3, 0.9);
      const mid: [number, number, number] = [x + Math.cos(b) * lean * s * 0.5, y + s * 0.55, z + Math.sin(b) * lean * s * 0.5];
      bark.limb([x, y - 0.05, z], mid, 0.014, 0.009, 0x9a8468, 3);
      bark.limb(mid, [mid[0] + Math.cos(b + 0.8) * s * 0.4, y + s * rr(0.8, 1.1), mid[2] + Math.sin(b + 0.8) * s * 0.4], 0.009, 0.004, 0x9a8468, 3);
    }
  }
  group.add(bark.build(barkMat, true, true));

  // noose on the bough
  const noosePivot = new THREE.Group();
  noosePivot.position.copy(boughEnd).add(new THREE.Vector3(0, -0.05, 0));
  const rope = new Merger(1);
  rope.limb([0, 0, 0], [0, -1.5, 0], 0.022, 0.022, 0xb8a078, 5).cyl(0.045, 0.045, 0.3, 0, -1.6, 0, 0xa89068, 6);
  rope.add(new THREE.TorusGeometry(0.2, 0.022, 5, 14), { p: [0, -1.82, 0], s: [0.8, 1.15, 1], c: 0xb8a078 });
  noosePivot.add(rope.build(barkMat, true, false));
  group.add(noosePivot);
  const noose = new Pendulum(noosePivot, 2.1, 0.25, 0.07, 1.3, 1.6);

  // ---- bones
  const bone = new Merger(1);
  const cattleSkull = (x: number, z: number, ry: number, s: number): void => {
    bone.at([x, groundY(x, z) + 0.07 * s, z], [rr(-0.2, 0.1), ry, rr(-0.25, 0.25)], () => {
      bone.add(new THREE.SphereGeometry(0.12, 8, 6), { s: [1, 0.78, 1.15], c: BONE });
      bone.add(new THREE.CylinderGeometry(0.05, 0.1, 0.34, 6), { p: [0, -0.02, 0.26], r: [Math.PI / 2 - 0.12, 0, 0], s: [1, 1, 0.7], c: 0xe4dccf });
      for (const sd of [-1, 1]) {
        bone.add(new THREE.TorusGeometry(0.2, 0.024, 5, 9, Math.PI * 0.62), { p: [sd * 0.14, 0.05, -0.02], r: [0, sd > 0 ? 0 : Math.PI, sd * 0.5], c: 0xd8cdb8 });
        bone.add(new THREE.SphereGeometry(0.034, 6, 5), { p: [sd * 0.07, 0.03, 0.1], c: 0x0a0606 });
      }
    }, s);
  };
  ([[8.9, 3.2, 0.6, 1], [-9.6, -2.4, 2.2, 1.1], [3.4, -10.2, 4, 0.9], [-4.2, 9.9, 1.2, 1], [13.2, -4.6, 5, 1.4], [-14.8, 3.1, 0.3, 1.2], [6.5, 15.2, 2.7, 1.3]] as number[][]).forEach(([x, z, ry, s]) => cattleSkull(x, z, ry, s));
  // half-buried ribcage and scattered long bones
  bone.at([-9.4, 0, 5.6], 0.7, () => {
    for (let k = 0; k < 6; k++) bone.add(new THREE.TorusGeometry(0.3 - Math.abs(k - 2.5) * 0.03, 0.017, 4, 10, Math.PI), { p: [k * 0.16, -0.02, 0], r: [0, Math.PI / 2, 0], c: 0xe6dfd2 });
    bone.limb([-0.1, 0.03, 0], [1.0, 0.03, 0.02], 0.03, 0.02, 0xe6dfd2, 5);
  });
  for (let i = 0; i < 12; i++) {
    const a = rng() * TAU;
    const d = rr(8.4, 15);
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    const b = rng() * TAU;
    bone.limb([x, 0.03, z], [x + Math.cos(b) * 0.4, 0.04, z + Math.sin(b) * 0.4], 0.022, 0.018, 0xe6dfd2, 5);
  }
  group.add(bone.build(new THREE.MeshStandardMaterial({ roughness: 0.75, vertexColors: true }), true, true));

  // ---- tumbleweeds rolling past outside the ring
  const tw = new Merger(1);
  for (let k = 0; k < 16; k++) tw.add(new THREE.TorusGeometry(rr(0.3, 0.42), 0.007, 3, 14), { r: [rr(0, 3), rr(0, 3), rr(0, 3)], c: 0xa88a60 });
  const twGeo = tw.build(barkMat).geometry;
  const weeds = [{ z: 15.6, speed: 2.3, off: 0, s: 1 }, { z: -18.5, speed: 1.7, off: 31, s: 1.3 }, { z: 22, speed: 2.9, off: 55, s: 0.8 }].map((w) => {
    const m = new THREE.Mesh(twGeo, barkMat);
    m.scale.setScalar(w.s);
    group.add(m);
    return { ...w, mesh: m };
  });

  // ---- lights
  const keyOffset = new THREE.Vector3(-3.5, 8.5, -12);
  const keyLight = makeKeyLight(group, 0xff4634, 2.7, keyOffset);
  group.add(new THREE.HemisphereLight(0x22346a, 0x1a0806, 1.0));
  const fill = new THREE.DirectionalLight(0x4a68ff, 0.85);
  fill.position.set(5, 6, 11);
  group.add(fill);
  const glyphLights = [-1, 1].map((s) => {
    const l = new THREE.PointLight(0x58ffd8, 55, 26, 2);
    l.position.set(s * 12.4, 1.7, s * 1.5);
    group.add(l);
    return l;
  });

  // ---- ambience
  const dust = new Particles({ count: 620, seed: 4, box: [30, 5, 30], vel: [1.7, 0.04, 0.55], size: 0.075, color: 0xc49a84, opacity: 0.3, sway: 0.5, centreY: 2.4 });
  const embers = new Particles({ count: 260, seed: 5, box: [26, 7, 26], vel: [0.55, 0.6, 0.18], size: 0.065, color: 0xff5a1e, intensity: 3, opacity: 0.9, additive: true, sway: 0.6, twinkle: 0.75, twinkleSpeed: 4, centreY: 3.4 });
  const burst = new Burst({ max: 120, seed: 9, color: 0xc08a6a, size: 0.55, opacity: 0.3, gravity: 0.8, drag: 2, life: 1.4, grow: 2.6 });
  const sparks = new Burst({ max: 60, seed: 10, color: 0x58ffd8, intensity: 3, size: 0.07, opacity: 1, additive: true, gravity: -0.6, drag: 1, life: 1.1, grow: 0 });
  group.add(dust.points, embers.points, burst.points, sparks.points);

  let flash = 0;
  const rollWeeds = (time: number): void => {
    for (const w of weeds) {
      const x = ((time * w.speed + w.off) % 90) - 45;
      const hop = Math.abs(Math.sin(time * 2.2 + w.off)) * 0.35;
      w.mesh.position.set(x, groundY(x, w.z) + 0.38 * w.s + hop, w.z + Math.sin(time * 0.3 + w.off) * 1.2);
      w.mesh.rotation.set(time * 0.7, time * 0.3, -(time * w.speed) / (0.4 * w.s));
    }
  };
  rollWeeds(0);

  return finishArena({
    id: 'mesa',
    group,
    tracker: tr,
    background: new THREE.Color(FOG),
    fog: new THREE.FogExp2(FOG, 0.009),
    keyLight,
    keyOffset,
    look: { exposure: 1.1, bloomStrength: 0.85, bloomThreshold: 0.8, bloomRadius: 0.75, tint: new THREE.Color(1.06, 0.94, 0.96), vignette: 0.55 },
    update(dt, time, focus) {
      flash *= Math.exp(-2.6 * dt);
      const pulse = 0.55 + 0.25 * Math.sin(time * 0.9) + 0.1 * Math.sin(time * 2.3 + 1) + flash * 0.6;
      glyphMat.color.copy(glyphBase).multiplyScalar(pulse);
      for (const l of glyphLights) l.intensity = 55 * pulse;
      haloMat.opacity = 0.5 + 0.06 * Math.sin(time * 0.35);
      noose.update(dt, time);
      rollWeeds(time);
      dust.update(time, focus);
      embers.update(time, focus);
      burst.update(dt);
      sparks.update(dt);
    },
    impact(pos, power) {
      flash = Math.min(1, flash + power);
      noose.kick(pos, power);
      burst.emit(pos.clone().setY(0.1), (10 + power * 26) | 0, 1.4 + power * 2.4, 0.9);
      sparks.emit(pos.clone().setY(0.15), (4 + power * 12) | 0, 1.5, 1.6);
    },
  });
}
