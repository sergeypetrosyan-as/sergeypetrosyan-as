// Procedural environments: the inside of a blood vessel, sprouting capillaries, extracellular
// matrix, ambient plasma motes, the tissue-fog backdrop, the holographic human figure, a skin
// cross-section and light shafts. Simplified educational representations throughout.
import * as THREE from 'three';
import { organicMaterial, glowTexture } from './common.ts';
import { Rng, TAU, clamp01, lerp, smooth, span } from '../core/util.ts';
import { Kit, merge, staticGeo, softShader, makeGlowPoints, noRaycast, tint, trackViewport, GLSL_NOISE, FOG_FADE } from './mol-kit.ts';
import type { Prop } from './molecules.ts';

const Y = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _s = new THREE.Vector3();
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _col = new THREE.Color();

function tag<T extends Prop>(prop: T): T {
  prop.group.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.userData.prop = prop; });
  return prop;
}

/* ------------------------------------------------------------------ blood vessel */

export interface Vessel extends Prop {
  readonly curve: THREE.Curve<THREE.Vector3>;
  readonly radius: number;
  /** Point and tangent at fraction u (0..1). */
  at(u: number, pos: THREE.Vector3, tan?: THREE.Vector3): void;
  setFlow(speed: number): void;
  setPulse(bpm: number): void;
}

let endo: { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } | null = null;
/** Tileable endothelium: cobblestone cells stretched along the flow, darker junctions, raised nuclei. */
function endothelium(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  if (endo) return endo;
  const S = 384, NX = 4, NY = 8, n = NX * NY, rng = new Rng(4242);
  const px = new Float32Array(n), py = new Float32Array(n), tone = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    px[i] = ((i % NX) + 0.5 + rng.range(-0.38, 0.38)) / NX;
    py[i] = (Math.floor(i / NX) + 0.5 + rng.range(-0.38, 0.38)) / NY;
    tone[i] = rng.next();
  }
  const mk = (): [HTMLCanvasElement, CanvasRenderingContext2D, ImageData] => {
    const c = document.createElement('canvas'); c.width = c.height = S;
    const g = c.getContext('2d')!;
    return [c, g, g.createImageData(S, S)];
  };
  const [cc, cg, ci] = mk(), [bc, bg, bi] = mk();
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const fx = x / S, fy = y / S;
      let f1 = 9, f2 = 9, id = 0;
      for (let i = 0; i < n; i++) {
        let dx = Math.abs(fx - px[i]!), dy = Math.abs(fy - py[i]!);
        if (dx > 0.5) dx = 1 - dx;
        if (dy > 0.5) dy = 1 - dy;
        const d = dx * dx * 0.25 + dy * dy; // cells twice as long as wide
        if (d < f1) { f2 = f1; f1 = d; id = i; } else if (d < f2) f2 = d;
      }
      const d1 = Math.sqrt(f1), edge = Math.sqrt(f2) - d1;
      const junction = 1 - smooth(edge / 0.014), nucleus = Math.exp(-f1 / (0.024 * 0.024));
      const grain = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
      const body = 1 - junction;
      const h = body * (0.5 + 0.22 * clamp01(1 - d1 / 0.075) + 0.28 * nucleus);
      const t = tone[id]!, k = (0.56 + 0.44 * body) * (0.94 + 0.06 * Math.abs(grain));
      const o = (y * S + x) * 4;
      ci.data[o] = (148 + 26 * t + 26 * nucleus) * k;
      ci.data[o + 1] = (40 + 14 * t + 16 * nucleus) * k;
      ci.data[o + 2] = (46 + 12 * t + 14 * nucleus) * k;
      ci.data[o + 3] = 255;
      bi.data[o] = bi.data[o + 1] = bi.data[o + 2] = h * 255;
      bi.data[o + 3] = 255;
    }
  }
  cg.putImageData(ci, 0, 0); bg.putImageData(bi, 0, 0);
  const map = new THREE.CanvasTexture(cc), bump = new THREE.CanvasTexture(bc);
  map.colorSpace = THREE.SRGBColorSpace;
  for (const t of [map, bump]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; }
  endo = { map, bump };
  return endo;
}

/** Biconcave disc of unit radius (Evans–Fung red cell profile), axis along Y. */
const rbcGeo = (): THREE.BufferGeometry => staticGeo('rbc', () => {
  const half = (r: number): number => 0.5 * Math.sqrt(Math.max(0, 1 - r * r)) * (0.207 + 2.003 * r * r - 1.123 * r ** 4);
  const pts: THREE.Vector2[] = [], M = 9;
  for (let i = 0; i <= M; i++) { const r = Math.sin((i / M) * Math.PI * 0.5); pts.push(new THREE.Vector2(Math.max(r, 1e-4), -half(r))); }
  for (let i = M - 1; i >= 0; i--) { const r = Math.sin((i / M) * Math.PI * 0.5); pts.push(new THREE.Vector2(Math.max(r, 1e-4), half(r))); }
  return new THREE.LatheGeometry(pts, 18);
});

interface Flock { n: number; u: Float32Array; rho: Float32Array; th: Float32Array; sp: Float32Array; ax: Float32Array; spin: Float32Array; ph: Float32Array }
function makeFlock(n: number, rng: Rng, rhoMin: number, rhoMax: number): Flock {
  const f: Flock = {
    n, u: new Float32Array(n), rho: new Float32Array(n), th: new Float32Array(n), sp: new Float32Array(n),
    ax: new Float32Array(n * 3), spin: new Float32Array(n), ph: new Float32Array(n),
  };
  for (let i = 0; i < n; i++) {
    f.u[i] = rng.next();
    f.rho[i] = lerp(rhoMin, rhoMax, Math.sqrt(rng.next()));
    f.th[i] = rng.range(0, TAU);
    // Faster in the middle of the stream, slower near the wall.
    f.sp[i] = 1.25 * (1 - 0.6 * f.rho[i]! * f.rho[i]!) * rng.range(0.85, 1.15);
    _a.set(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1)).normalize();
    f.ax.set([_a.x, _a.y, _a.z], i * 3);
    f.spin[i] = rng.range(0.3, 1.4) * (rng.chance(0.5) ? 1 : -1);
    f.ph[i] = rng.range(0, TAU);
  }
  return f;
}

/**
 * Blood vessel interior you can fly through: endothelial wall seen from inside, pulsing with the
 * heartbeat, with red cells, a few white cells, platelets and plasma motes streaming along and wrapping.
 */
export function makeVessel(o: { curve?: THREE.Curve<THREE.Vector3>; radius?: number; cells?: number; seed?: number; exterior?: boolean; segments?: number } = {}): Vessel {
  const seed = o.seed ?? 1, radius = o.radius ?? 3, nCells = o.cells ?? 250, kit = new Kit(), rng = new Rng(seed * 911 + 29);
  const curve = o.curve ?? new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) =>
    new THREE.Vector3(i === 0 ? 0 : rng.range(-5, 5), i === 0 ? 0 : rng.range(-4, 4), -i * 20)), false, 'catmullrom', 0.5);
  const len = curve.getLength(), segments = o.segments ?? Math.max(48, Math.round(len / (radius * 0.35)));

  // Wall
  const tex = endothelium(), around = 3, along = Math.max(1, Math.round(len / ((TAU * radius) / around)));
  const map = kit.own(tex.map.clone()), bump = kit.own(tex.bump.clone());
  for (const t of [map, bump]) { t.repeat.set(along, around); t.needsUpdate = true; }
  const wall = organicMaterial({
    color: 0xffffff, rim: 0xd9483a, rimStrength: o.exterior ? 0.45 : 0.2, rimPower: 2.2, inner: 0x5a1016, innerStrength: 0.3,
    wobble: radius * 0.045, wobbleScale: 0.55 / radius, wobbleSpeed: 0.2, detail: 0.35, roughness: 0.36, clearcoat: 0.7,
    side: o.exterior ? THREE.DoubleSide : THREE.BackSide, opacity: o.exterior ? 0.42 : 1, transparent: !!o.exterior, depthWrite: !o.exterior, seed,
  });
  kit.own(wall);
  wall.map = map; wall.bumpMap = bump; wall.bumpScale = 1.4;
  const uPulse = { value: 0 }, uPulsePhase = { value: 0 }, uPulseK = { value: len / (radius * 9) };
  const organicCompile = wall.onBeforeCompile;
  wall.onBeforeCompile = (shader, renderer) => {
    organicCompile.call(wall, shader, renderer);
    Object.assign(shader.uniforms, { uPulse, uPulsePhase, uPulseK });
    // Pressure wave: the wall swells as each heartbeat travels down the vessel.
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uPulse; uniform float uPulsePhase; uniform float uPulseK;')
      .replace('#include <project_vertex>', /* glsl */ `{
          float pw = 0.5 + 0.5 * sin(uv.x * uPulseK * 6.2831853 - uPulsePhase);
          transformed += normalize(normal) * uPulse * pw * pw;
        }
        #include <project_vertex>`);
  };
  wall.customProgramCacheKey = () => 'organic-vessel';
  const tube = new THREE.Mesh(kit.own(new THREE.TubeGeometry(curve, segments, radius, 40, false)), wall);
  tube.frustumCulled = false;
  kit.group.add(tube);

  // Precomputed frames along the curve
  const K = Math.max(64, Math.min(1200, Math.round(len * 2)));
  const frames = curve.computeFrenetFrames(K, false), spaced = curve.getSpacedPoints(K);
  const P = new Float32Array((K + 1) * 3), Nn = new Float32Array((K + 1) * 3), Bn = new Float32Array((K + 1) * 3);
  for (let i = 0; i <= K; i++) { spaced[i]!.toArray(P, i * 3); frames.normals[i]!.toArray(Nn, i * 3); frames.binormals[i]!.toArray(Bn, i * 3); }
  const place = (f: Flock, i: number, out: THREE.Vector3): void => {
    const x = f.u[i]! * K, k = Math.min(K - 1, Math.floor(x)), t = x - k, a = k * 3, b = a + 3;
    const r = f.rho[i]! * radius, c = Math.cos(f.th[i]!) * r, s = Math.sin(f.th[i]!) * r;
    out.set(
      lerp(P[a]!, P[b]!, t) + lerp(Nn[a]!, Nn[b]!, t) * c + lerp(Bn[a]!, Bn[b]!, t) * s,
      lerp(P[a + 1]!, P[b + 1]!, t) + lerp(Nn[a + 1]!, Nn[b + 1]!, t) * c + lerp(Bn[a + 1]!, Bn[b + 1]!, t) * s,
      lerp(P[a + 2]!, P[b + 2]!, t) + lerp(Nn[a + 2]!, Nn[b + 2]!, t) * c + lerp(Bn[a + 2]!, Bn[b + 2]!, t) * s,
    );
  };

  // Blood: red cells, white cells (rolling near the wall), platelets, plasma motes
  const groups: Array<{ mesh: THREE.InstancedMesh; f: Flock; size: Float32Array; flat: number }> = [];
  const addCells = (n: number, geo: THREE.BufferGeometry, mat: THREE.Material, rhoMin: number, rhoMax: number, size: number, vary: number, flat: number, slow = 1): void => {
    if (n <= 0) return;
    const mesh = kit.own(new THREE.InstancedMesh(geo, kit.own(mat), n)), f = makeFlock(n, rng, rhoMin, rhoMax);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    const sizes = new Float32Array(n);
    for (let i = 0; i < n; i++) { sizes[i] = size * rng.range(1 - vary, 1 + vary); f.sp[i] = f.sp[i]! * slow; }
    kit.group.add(mesh);
    groups.push({ mesh, f, size: sizes, flat });
  };
  addCells(nCells, rbcGeo(), organicMaterial({
    color: 0x9a1c20, rim: 0xff6f5c, rimStrength: 0.55, rimPower: 2.4, inner: 0x6b0f12, innerStrength: 0.22, roughness: 0.34, clearcoat: 0.6,
  }), 0, 0.8, radius * 0.13, 0.08, 1);
  addCells(Math.max(1, Math.round(nCells / 45)), staticGeo('wbc', () => new THREE.IcosahedronGeometry(1, 4)), organicMaterial({
    color: 0xd6d2e4, rim: 0xffffff, rimStrength: 0.5, inner: 0x9a8fc0, innerStrength: 0.2, wobble: 0.09, wobbleScale: 3.2, wobbleSpeed: 0.5, detail: 0.7, roughness: 0.55,
  }), 0.62, 0.74, radius * 0.2, 0.1, 1, 0.35);
  addCells(Math.round(nCells / 6), staticGeo('platelet', () => new THREE.IcosahedronGeometry(1, 1)), organicMaterial({
    color: 0xd8c79c, rim: 0xfff0c8, rimStrength: 0.4, innerStrength: 0.15, roughness: 0.5,
  }), 0.1, 0.9, radius * 0.035, 0.25, 0.4);
  const NM = Math.round(nCells * 1.1), motes = makeGlowPoints(kit, NM), mf = makeFlock(NM, rng, 0, 0.92);
  for (let i = 0; i < NM; i++) {
    motes.col.set([1, 0.82 + rng.range(-0.08, 0.08), 0.7, rng.range(0.12, 0.4)], i * 4);
    motes.size[i] = radius * rng.range(0.012, 0.035);
  }
  kit.group.add(motes.points);

  let flow = 3, bpm = 68, beat = 0;
  return tag<Vessel>({
    group: kit.group, curve, radius,
    at: (u: number, pos: THREE.Vector3, tan?: THREE.Vector3) => {
      const c = clamp01(u);
      curve.getPointAt(c, pos);
      if (tan) curve.getTangentAt(c, tan);
    },
    setFlow: (speed: number) => { flow = speed; },
    setPulse: (b: number) => { bpm = Math.max(0, b); },
    update: (dt: number, time: number) => {
      beat += (dt * bpm) / 60;
      const frac = beat % 1, sys = bpm > 0 ? (frac < 0.12 ? smooth(frac / 0.12) : Math.exp(-(frac - 0.12) * 5)) : 0;
      uPulse.value = radius * 0.04 * sys;
      uPulsePhase.value = beat * TAU;
      const du = ((flow * (0.8 + 0.5 * sys)) / len) * dt;
      for (const g of groups) {
        const f = g.f;
        for (let i = 0; i < f.n; i++) {
          f.u[i] = (((f.u[i]! + du * f.sp[i]!) % 1) + 1) % 1;
          f.th[i] = f.th[i]! + dt * 0.08 * f.spin[i]!;
          place(f, i, _a);
          _b.fromArray(f.ax, i * 3);
          _q.setFromAxisAngle(_b, f.ph[i]! + time * f.spin[i]!);
          // Cells slip in and out of existence at the hidden ends of the tube.
          const s = g.size[i]! * smooth(Math.min(f.u[i]!, 1 - f.u[i]!) / 0.015);
          g.mesh.setMatrixAt(i, _m.compose(_a, _q, _s.set(s, s * g.flat, s)));
        }
        g.mesh.instanceMatrix.needsUpdate = true;
      }
      for (let i = 0; i < NM; i++) {
        mf.u[i] = (((mf.u[i]! + du * mf.sp[i]! * 1.1) % 1) + 1) % 1;
        place(mf, i, _a);
        _a.toArray(motes.pos, i * 3);
      }
      (motes.points.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    },
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ capillaries */

export interface Capillaries extends Prop { setGrowth(k: number): void; readonly tips: THREE.Vector3[] }

/**
 * Thin branching capillaries grown from a root toward a target (angiogenesis). Geometry is built in the
 * coordinates of `from`/`toward` (the group stays at the origin). chaotic = tortuous, uneven tumour vasculature.
 */
export function makeCapillaries(o: { from: THREE.Vector3; toward: THREE.Vector3; branches?: number; length?: number; radius?: number; chaotic?: boolean; seed?: number }): Capillaries {
  const seed = o.seed ?? 1, rng = new Rng(seed * 733 + 5), chaotic = o.chaotic ?? false, kit = new Kit();
  const heading = o.toward.clone().sub(o.from), len = o.length ?? (heading.length() || 1), r = o.radius ?? 0.08, nb = o.branches ?? 5;
  const tort = chaotic ? 0.55 : 0.16, pull = chaotic ? 0.12 : 0.3, RAD = 6;
  interface Path { pts: THREE.Vector3[]; t0: number; t1: number; r: number }
  const paths: Path[] = [];
  const rv = (k: number): THREE.Vector3 => new THREE.Vector3(rng.range(-k, k), rng.range(-k, k), rng.range(-k, k));
  const walk = (start: THREE.Vector3, dir: THREE.Vector3, length: number, steps: number, t0: number, rad: number): Path => {
    const pts = [start.clone()], d = dir.clone().normalize(), p = start.clone();
    for (let s = 0; s < steps; s++) {
      d.add(rv(tort)).addScaledVector(_a.copy(o.toward).sub(p).normalize(), pull).normalize();
      p.addScaledVector(d, length / steps);
      pts.push(p.clone());
    }
    const path = { pts, t0, t1: t0 + length / len, r: rad };
    paths.push(path);
    return path;
  };
  const STEPS = 14, trunk = walk(o.from, heading.lengthSq() > 0 ? heading : new THREE.Vector3(0, 1, 0), len, STEPS, 0, r);
  for (let b = 0; b < nb; b++) {
    const f = lerp(0.15, 0.92, (b + rng.next()) / nb), ip = Math.min(STEPS - 1, Math.floor(f * STEPS));
    const tan = trunk.pts[ip + 1]!.clone().sub(trunk.pts[ip]!).normalize();
    const child = walk(trunk.pts[ip]!, tan.clone().add(rv(1).normalize().multiplyScalar(rng.range(0.8, 1.5))), len * rng.range(0.28, 0.5), 7, f, r * 0.68);
    if (rng.chance(chaotic ? 0.7 : 0.25)) {
      const j = rng.int(2, 5), t = child.pts[j + 1]!.clone().sub(child.pts[j]!).normalize();
      walk(child.pts[j]!, t.add(rv(1).normalize().multiplyScalar(rng.range(0.8, 1.4))), len * rng.range(0.14, 0.26), 5, child.t0 + (j / 7) * (child.t1 - child.t0), r * 0.48);
    }
  }
  const tmax = Math.max(...paths.map((p) => p.t1));
  const entries: Array<{ t: number; start: number }> = [], parts: THREE.BufferGeometry[] = [];
  let indexOffset = 0;
  for (const p of paths) {
    const c = new THREE.CatmullRomCurve3(p.pts, false, 'catmullrom', 0.5), tub = (p.pts.length - 1) * 4;
    const g = new THREE.TubeGeometry(c, tub, p.r, RAD, false), pos = g.getAttribute('position') as THREE.BufferAttribute, phase = rng.range(0, TAU);
    for (let i = 0; i <= tub; i++) {
      c.getPointAt(i / tub, _a);
      // Taper to a closed sprout tip; tumour vessels also bulge and pinch irregularly.
      let s = i === tub ? 0.04 : lerp(1, 0.5, i / tub);
      if (chaotic && i < tub) s *= 1 + 0.4 * Math.sin(i * 1.3 + phase) + 0.2 * Math.sin(i * 0.47 + phase * 2);
      for (let j = 0; j <= RAD; j++) {
        const v = i * (RAD + 1) + j;
        _b.fromBufferAttribute(pos, v).sub(_a).multiplyScalar(s).add(_a);
        pos.setXYZ(v, _b.x, _b.y, _b.z);
      }
    }
    for (let j = 0; j < tub; j++) entries.push({ t: (p.t0 + ((j + 1) / tub) * (p.t1 - p.t0)) / tmax, start: indexOffset + j * RAD * 6 });
    indexOffset += g.index!.count;
    parts.push(g);
  }
  const geo = kit.own(merge(parts)), index = geo.index!, src = (index.array as Uint16Array | Uint32Array).slice(), dst = index.array as Uint16Array | Uint32Array;
  // Reorder triangles by the moment they sprout so a draw range animates every branch growing at once.
  entries.sort((x, y) => x.t - y.t);
  const times = new Float32Array(entries.length), SEG = RAD * 6;
  entries.forEach((e, i) => { times[i] = e.t; dst.set(src.subarray(e.start, e.start + SEG), i * SEG); });
  index.needsUpdate = true;
  const mat = kit.own(organicMaterial({
    color: chaotic ? 0x8a2630 : 0x9a2b30, rim: 0xff7a66, rimStrength: 0.5, inner: 0x5a1016, innerStrength: 0.2,
    wobble: r * 0.22, wobbleScale: 0.3 / r, wobbleSpeed: 0.3, roughness: 0.4, clearcoat: 0.55, seed,
  }));
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  kit.group.add(mesh);
  const setGrowth = (k: number): void => {
    const g = clamp01(k);
    let lo = 0, hi = times.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (times[mid]! <= g) lo = mid + 1; else hi = mid; }
    geo.setDrawRange(0, lo * SEG);
  };
  setGrowth(1);
  return tag<Capillaries>({
    group: kit.group, tips: paths.map((p) => p.pts[p.pts.length - 1]!.clone()), setGrowth,
    update: () => { /* surface motion is driven by the shared bioTime uniform */ },
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ extracellular matrix */

/** A gently curved fibre of unit length along X; instances scale it uniformly. */
const fibreGeo = (): THREE.BufferGeometry => staticGeo('fibre', () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
  new THREE.Vector3(-0.5, 0, 0), new THREE.Vector3(-0.18, 0.05, 0.02), new THREE.Vector3(0.16, -0.045, -0.03), new THREE.Vector3(0.5, 0, 0.01),
]), 14, 0.0085, 5, false));

const fibreMaterial = (color: THREE.ColorRepresentation, seed: number): THREE.Material => organicMaterial({
  color: 0xffffff, rim: tint(color, 0xffffff, 0.5), rimStrength: 0.35, rimPower: 2, inner: color, innerStrength: 0.1, roughness: 0.6, clearcoat: 0.2, seed,
});

/** Extracellular matrix: a loose 3D web of collagen fibres (instanced curved strands) filling a sphere. */
export function makeMatrixFibers(o: { radius?: number; count?: number; color?: THREE.ColorRepresentation; seed?: number } = {}): Prop {
  const R = o.radius ?? 10, n = o.count ?? 220, seed = o.seed ?? 1, color = new THREE.Color(o.color ?? 0xa9b7c6);
  const kit = new Kit(), rng = new Rng(seed * 577 + 11);
  const mesh = kit.own(new THREE.InstancedMesh(fibreGeo(), kit.own(fibreMaterial(color, seed)), n));
  for (let i = 0; i < n; i++) {
    do _a.set(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1)); while (_a.lengthSq() > 1);
    _a.multiplyScalar(R);
    _b.set(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1)).normalize();
    _q.setFromAxisAngle(_b, rng.range(0, TAU));
    const s = Math.min(R, 6.5) * rng.range(0.25, 0.75); // uniform scale also sets thickness, so cap it
    mesh.setMatrixAt(i, _m.compose(_a, _q, _s.setScalar(s)));
    mesh.setColorAt(i, _col.copy(color).multiplyScalar(rng.range(0.6, 1.1)));
  }
  kit.group.add(mesh);
  return tag({ group: kit.group, update: () => { /* static web; shading is alive through bioTime */ }, dispose: () => kit.dispose() });
}

/* ------------------------------------------------------------------ ambient motes */

/** Floating plasma specks that wrap around a moving focus so the volume never runs out. Fog-aware. */
export function makeAmbientMotes(o: { count?: number; radius?: number; color?: THREE.ColorRepresentation; size?: number; seed?: number } = {}): Prop & { follow(p: THREE.Vector3): void } {
  const n = o.count ?? 400, R = o.radius ?? 14, kit = new Kit(), rng = new Rng((o.seed ?? 1) * 419 + 3);
  const pos = new Float32Array(n * 3), ph = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos.set([rng.next(), rng.next(), rng.next()], i * 3); ph[i] = rng.next(); }
  const geo = kit.own(new THREE.BufferGeometry());
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(ph, 1));
  const uniforms = {
    uFocus: { value: new THREE.Vector3() }, uRadius: { value: R }, uTime: { value: 0 }, uSize: { value: o.size ?? 0.09 },
    uViewH: { value: 400 }, uColor: { value: new THREE.Color(o.color ?? 0x9fd0e0) },
  };
  const mat = kit.own(softShader({
    uniforms,
    vertex: /* glsl */ `
      attribute float aPhase; uniform vec3 uFocus; uniform float uRadius; uniform float uTime; uniform float uSize; uniform float uViewH;
      varying float vA;
      #include <fog_pars_vertex>
      void main() {
        vec3 drift = vec3(sin(uTime * 0.11 + aPhase * 6.28), cos(uTime * 0.09 + aPhase * 4.1), sin(uTime * 0.07 + aPhase * 9.4)) * 0.7
                   + vec3(0.02, 0.035, 0.0) * uTime;
        vec3 p = position * 2.0 * uRadius + drift;
        p = mod(p - uFocus + uRadius, 2.0 * uRadius) - uRadius + uFocus;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        float d = length(p - uFocus) / uRadius;
        float twinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase) + aPhase * 40.0);
        // Fade at the edge of the volume (hides the wrap) and right in front of the lens.
        vA = (1.0 - smoothstep(0.65, 1.0, d)) * twinkle * smoothstep(0.25, 1.6, -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = min(96.0, uSize * (0.5 + aPhase) * uViewH * projectionMatrix[1][1] / max(0.001, -mvPosition.z));
        #include <fog_vertex>
      }`,
    fragment: /* glsl */ `
      uniform vec3 uColor; varying float vA;
      #include <fog_pars_fragment>
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = pow(max(0.0, 1.0 - d), 2.0) * vA * 0.55;
        if (a < 0.003) discard;
        gl_FragColor = vec4(uColor, a);
        ${FOG_FADE}
      }`,
  }));
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false; points.raycast = noRaycast;
  trackViewport(points, uniforms.uViewH);
  kit.group.add(points);
  return {
    group: kit.group,
    follow: (p: THREE.Vector3) => { kit.group.worldToLocal(uniforms.uFocus.value.copy(p)); },
    update: (_dt: number, time: number) => { uniforms.uTime.value = time; },
    dispose: () => kit.dispose(),
  };
}

/* ------------------------------------------------------------------ backdrop */

/**
 * Soft tissue-fog backdrop: gradient + drifting cloudy noise on a camera-centred shell. Drawn first,
 * no depth test/write; scene fog does not apply (it is the thing fog fades into).
 */
export function makeBackdrop(o: { top?: THREE.ColorRepresentation; bottom?: THREE.ColorRepresentation; glow?: THREE.ColorRepresentation; radius?: number } = {}): Prop & {
  setColors(top: THREE.ColorRepresentation, bottom: THREE.ColorRepresentation, glow?: THREE.ColorRepresentation): void;
} {
  const kit = new Kit();
  const uniforms = {
    uTop: { value: new THREE.Color(o.top ?? 0x0b2a3a) }, uBottom: { value: new THREE.Color(o.bottom ?? 0x02070d) },
    uGlow: { value: new THREE.Color(o.glow ?? 0x1c5a6a) }, uTime: { value: 0 },
  };
  const mat = kit.own(new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        // Rotation only: the shell is always centred on the camera and sits on the far plane.
        vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * mat3(modelMatrix) * vDir, 1.0);
        gl_Position = vec4(p.xy, p.w * 0.9999, p.w);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uGlow; uniform float uTime; varying vec3 vDir;
      ${GLSL_NOISE}
      void main() {
        vec3 d = normalize(vDir);
        float t = uTime * 0.015;
        float cloud = kFbm(d * 2.6 + vec3(t, -t * 0.6, t * 0.4));
        float wisp = kFbm(d * 5.5 - vec3(t * 1.3, t, 0.0) + cloud * 1.2);
        vec3 col = mix(uBottom, uTop, smoothstep(-0.7, 0.8, d.y + (cloud - 0.5) * 0.5));
        col *= 0.72 + 0.6 * cloud;
        float halo = pow(max(0.0, dot(d, normalize(vec3(0.25, 0.3, -1.0)))), 2.5);
        col += uGlow * (0.55 * halo * (0.5 + wisp) + 0.18 * smoothstep(0.45, 0.8, wisp));
        col += (kHash(vec3(gl_FragCoord.xy, 1.0)) - 0.5) / 255.0; // dither against banding
        gl_FragColor = vec4(max(col, 0.0), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  const mesh = new THREE.Mesh(staticGeo('backdrop', () => new THREE.IcosahedronGeometry(1, 4)), mat);
  mesh.scale.setScalar(o.radius ?? 400);
  mesh.frustumCulled = false; mesh.renderOrder = -1000; mesh.raycast = noRaycast;
  kit.group.add(mesh);
  return {
    group: kit.group,
    setColors: (top, bottom, glow) => {
      uniforms.uTop.value.set(top); uniforms.uBottom.value.set(bottom);
      if (glow !== undefined) uniforms.uGlow.value.set(glow);
    },
    update: (_dt: number, time: number) => { uniforms.uTime.value = time; },
    dispose: () => kit.dispose(),
  };
}

/* ------------------------------------------------------------------ human figure */

export interface HumanFigure extends Prop { readonly target: THREE.Object3D; readonly heart: THREE.Object3D; setScan(k: number): void; setOpacity(k: number): void }

/** Smooth lathe body part from `a` to `b` with the given radii along it and rounded ends. */
function limb(a: THREE.Vector3, b: THREE.Vector3, radii: number[], seg = 20): THREE.BufferGeometry {
  const L = a.distanceTo(b), r0 = radii[0]!, rn = radii[radii.length - 1]!;
  const pts = [new THREE.Vector2(0.0005, -r0 * 0.9), new THREE.Vector2(r0 * 0.72, -r0 * 0.55)];
  radii.forEach((r, i) => pts.push(new THREE.Vector2(r, (L * i) / (radii.length - 1))));
  pts.push(new THREE.Vector2(rn * 0.72, L + rn * 0.55), new THREE.Vector2(0.0005, L + rn * 0.9));
  const prof = new THREE.SplineCurve(pts).getPoints(pts.length * 4);
  for (const p of prof) p.x = Math.max(0.0005, p.x);
  const g = new THREE.LatheGeometry(prof, seg);
  _q.setFromUnitVectors(Y, _a.copy(b).sub(a).normalize());
  return g.applyMatrix4(_m.compose(a, _q, _s.set(1, 1, 1)));
}

function bodyGeometry(): THREE.BufferGeometry {
  const V = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);
  const parts: THREE.BufferGeometry[] = [];
  // Torso: hips, waist, ribcage, shoulders. Lathed round, then flattened front-to-back.
  const torso = [[0.0005, 0.83], [0.07, 0.84], [0.135, 0.88], [0.166, 0.95], [0.163, 1.02], [0.142, 1.1], [0.14, 1.17], [0.156, 1.26],
    [0.172, 1.35], [0.176, 1.41], [0.158, 1.455], [0.1, 1.485], [0.05, 1.5], [0.0005, 1.505]].map(([r, y]) => new THREE.Vector2(r!, y!));
  const prof = new THREE.SplineCurve(torso).getPoints(64);
  for (const p of prof) p.x = Math.max(0.0005, p.x);
  parts.push(new THREE.LatheGeometry(prof, 28).applyMatrix4(new THREE.Matrix4().makeScale(1, 1, 0.6)));
  parts.push(limb(V(0, 1.46, -0.005), V(0, 1.58, 0.005), [0.052, 0.047, 0.049]));
  // Head: cranium plus jaw
  parts.push(new THREE.SphereGeometry(1, 24, 18).applyMatrix4(new THREE.Matrix4().compose(V(0, 1.642, 0), new THREE.Quaternion(), V(0.076, 0.108, 0.092))));
  parts.push(new THREE.SphereGeometry(1, 20, 14).applyMatrix4(new THREE.Matrix4().compose(V(0, 1.578, 0.018), new THREE.Quaternion(), V(0.058, 0.062, 0.066))));
  for (const s of [1, -1]) {
    parts.push(new THREE.SphereGeometry(0.058, 16, 12).translate(s * 0.186, 1.428, 0));
    parts.push(limb(V(s * 0.19, 1.425, 0), V(s * 0.255, 1.14, -0.005), [0.05, 0.052, 0.045, 0.038]));
    parts.push(limb(V(s * 0.255, 1.14, -0.005), V(s * 0.315, 0.885, 0.03), [0.038, 0.042, 0.034, 0.026]));
    parts.push(limb(V(s * 0.315, 0.885, 0.03), V(s * 0.338, 0.77, 0.045), [0.024, 0.036, 0.03, 0.014]));
    parts.push(limb(V(s * 0.092, 0.94, 0), V(s * 0.1, 0.5, 0.005), [0.082, 0.086, 0.07, 0.055]));
    parts.push(limb(V(s * 0.1, 0.5, 0.005), V(s * 0.095, 0.08, -0.01), [0.052, 0.06, 0.048, 0.034, 0.03]));
    parts.push(limb(V(s * 0.095, 0.038, -0.03), V(s * 0.105, 0.028, 0.15), [0.034, 0.04, 0.037, 0.022], 14));
  }
  return merge(parts);
}

function vascularGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const red = new THREE.Color(0xff4a3a), blue = new THREE.Color(0x3a84ff);
  const tube = (pts: number[][], r: number, c: THREE.Color): void => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, 'catmullrom', 0.5);
    const g = new THREE.TubeGeometry(curve, pts.length * 7, r, 5, false), n = g.getAttribute('position').count, col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    parts.push(g);
  };
  // Arteries (patient's left is +X; the figure faces +Z)
  tube([[0.02, 1.33, 0.03], [0.0, 1.4, 0.03], [0.03, 1.435, 0.0], [0.025, 1.3, -0.03], [0.012, 1.1, -0.02], [0, 0.98, -0.01]], 0.0085, red);
  tube([[0.012, 1.12, -0.02], [0.07, 1.13, -0.03]], 0.003, red); tube([[0.012, 1.12, -0.02], [-0.06, 1.125, -0.03]], 0.003, red);
  // Veins
  tube([[-0.02, 1.44, 0.01], [-0.022, 1.34, 0.02], [-0.026, 1.15, -0.02], [-0.012, 0.97, -0.015]], 0.0085, blue);
  for (const s of [1, -1]) {
    tube([[0, 0.98, -0.01], [s * 0.07, 0.9, 0.01], [s * 0.096, 0.7, 0.02], [s * 0.1, 0.5, -0.01], [s * 0.098, 0.3, -0.012], [s * 0.095, 0.08, 0], [s * 0.1, 0.03, 0.09]], 0.005, red);
    tube([[0.03, 1.435, 0], [s * 0.03, 1.5, 0.01], [s * 0.04, 1.58, 0.01], [s * 0.046, 1.68, 0]], 0.0035, red);
    tube([[0.03, 1.435, 0], [s * 0.1, 1.455, 0], [s * 0.188, 1.43, 0], [s * 0.225, 1.28, 0], [s * 0.255, 1.14, -0.003], [s * 0.29, 1.0, 0.015], [s * 0.315, 0.885, 0.03], [s * 0.332, 0.8, 0.042]], 0.0035, red);
    tube([[0.02, 1.34, 0.03], [s * 0.05, 1.37, 0.025], [s * 0.095, 1.36, 0.02]], 0.0035, s > 0 ? red : blue);
    tube([[0.02, 1.33, 0.02], [s * 0.05, 1.31, 0.02], [s * 0.1, 1.29, 0.015]], 0.003, s > 0 ? blue : red);
    tube([[-0.012, 0.97, -0.015], [s * 0.078, 0.9, -0.005], [s * 0.084, 0.5, -0.022], [s * 0.084, 0.1, -0.018]], 0.0045, blue);
    tube([[-0.02, 1.44, 0.01], [s * 0.047, 1.5, 0.02], [s * 0.056, 1.6, 0.015]], 0.0035, blue);
    tube([[-0.02, 1.44, 0.01], [s * 0.12, 1.45, -0.01], [s * 0.2, 1.4, -0.012], [s * 0.265, 1.13, -0.018], [s * 0.325, 0.87, 0.012]], 0.0032, blue);
  }
  return merge(parts);
}

/**
 * Translucent human figure, 1.75 units tall, feet at y=0, facing +Z: a holographic medical-scan shell with
 * a faint vascular tree and a pulsing heart. The shell is additive and ignores scene fog (intro use).
 */
export function makeHumanFigure(): HumanFigure {
  const kit = new Kit();
  const body = kit.shared('human:body', bodyGeometry);
  // Depth-only pass: hides the overlapping interior surfaces so the shell reads as one clean silhouette.
  const prepass = new THREE.Mesh(body, kit.own(new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide, transparent: true })));
  prepass.renderOrder = 2;
  const uniforms = {
    uColor: { value: new THREE.Color(0x4fd8e8) }, uScanColor: { value: new THREE.Color(0xbdf6ff) }, uScanY: { value: -1 }, uOpacity: { value: 1 }, uTime: { value: 0 },
  };
  const shellMat = kit.own(new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main() {
        vY = position.y;
        vN = normalMatrix * normal;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform vec3 uScanColor; uniform float uScanY; uniform float uOpacity; uniform float uTime;
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main() {
        float facing = abs(dot(normalize(vN), normalize(vV)));
        float fres = pow(1.0 - facing, 2.2);
        vec3 col = uColor * (0.05 + 1.15 * fres);
        // Fine tomographic slices drifting upward
        float slice = smoothstep(0.9, 1.0, sin((vY - uTime * 0.02) * 420.0));
        col += uColor * slice * (0.035 + 0.12 * fres);
        // Scan line with a fading wake of freshly imaged body beneath it
        float dy = vY - uScanY;
        float line = exp(-dy * dy / 0.00012);
        float wake = dy < 0.0 ? exp(dy / 0.16) * 0.35 : 0.0;
        col += uScanColor * (line * (0.9 + 1.2 * fres) + wake * (0.15 + fres));
        gl_FragColor = vec4(col * uOpacity, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  const shell = new THREE.Mesh(body, shellMat);
  shell.renderOrder = 3;
  const vesselMat = kit.own(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  const vessels = new THREE.Mesh(kit.shared('human:vessels', vascularGeometry), vesselMat);
  vessels.renderOrder = 1; vessels.raycast = noRaycast; prepass.raycast = noRaycast;
  const heart = new THREE.Object3D(), target = new THREE.Object3D();
  heart.position.set(0.022, 1.325, 0.03);
  target.position.set(-0.085, 1.345, 0.015); // right lung (patient's right is −X)
  const heartMat = kit.own(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xff5040, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  const heartGlow = new THREE.Sprite(heartMat);
  heartGlow.renderOrder = 1; heartGlow.raycast = noRaycast;
  heart.add(heartGlow);
  kit.group.add(vessels, prepass, shell, heart, target);
  let opacity = 1;
  return tag<HumanFigure>({
    group: kit.group, target, heart,
    setScan: (k: number) => { uniforms.uScanY.value = k <= 0 || k >= 1 ? -1 : k * 1.76; },
    setOpacity: (k: number) => { opacity = clamp01(k); kit.group.visible = opacity > 0.002; },
    update: (_dt: number, time: number) => {
      // Lub-dub at ~72 bpm
      const ph = (time * 1.2) % 1, beat = Math.exp(-ph * 9) + (ph > 0.28 ? 0.6 * Math.exp(-(ph - 0.28) * 12) : 0);
      uniforms.uTime.value = time; uniforms.uOpacity.value = opacity;
      vesselMat.opacity = opacity * (0.5 + 0.3 * beat);
      heartMat.opacity = opacity * (0.55 + 0.45 * beat);
      heartGlow.scale.setScalar(0.085 + 0.035 * beat);
    },
    dispose: () => kit.dispose(),
  });
}

/* ------------------------------------------------------------------ skin */

/**
 * Cross-section of skin the camera passes through. The slab is ~6×6 units in XY with the surface at z=0
 * facing +Z and deeper layers toward −Z (travel along −Z): four sheets of flattened epidermal cells, then
 * dermis with collagen and a capillary loop. setPass(0..1) opens each layer in turn around the Z axis.
 */
export function makeSkinLayers(): Prop & { setPass(k: number): void } {
  const kit = new Kit(), rng = new Rng(90731), HALF = 3;
  const sheets = [
    { z: 0, flat: 0.3, color: 0xd9b99a }, { z: -0.17, flat: 0.42, color: 0xd4a58c },
    { z: -0.37, flat: 0.6, color: 0xcf9080 }, { z: -0.62, flat: 0.85, color: 0xc47672 },
  ];
  const pitch = 0.43, row = pitch * 0.866, nx = Math.ceil((HALF * 2) / pitch), ny = Math.ceil((HALF * 2) / row), per = nx * ny, nCells = per * sheets.length;
  const cellMat = kit.own(organicMaterial({ color: 0xffffff, rim: 0xffe0c8, rimStrength: 0.35, inner: 0xc47a6a, innerStrength: 0.12, roughness: 0.6, clearcoat: 0.25 }));
  const cells = kit.own(new THREE.InstancedMesh(staticGeo('skin-cell', () => new THREE.IcosahedronGeometry(1, 2)), cellMat, nCells));
  cells.instanceMatrix.setUsage(THREE.DynamicDrawUsage); cells.frustumCulled = false;
  const cx = new Float32Array(nCells), cy = new Float32Array(nCells), cz = new Float32Array(nCells), cs = new Float32Array(nCells), cr = new Float32Array(nCells);
  for (let i = 0; i < nCells; i++) {
    const L = Math.floor(i / per), j = i % per, ix = j % nx, iy = Math.floor(j / nx), sh = sheets[L]!;
    cx[i] = (ix + (iy % 2 ? 0.5 : 0) + L * 0.31 + rng.range(-0.12, 0.12)) * pitch - HALF;
    cy[i] = (iy + rng.range(-0.12, 0.12)) * row - HALF;
    cz[i] = sh.z + rng.range(-0.025, 0.025);
    cs[i] = pitch * 0.56 * rng.range(0.92, 1.08);
    cr[i] = rng.range(0, TAU);
    cells.setColorAt(i, _col.set(sh.color).multiplyScalar(rng.range(0.85, 1.08)));
  }

  const NF = 150, fibres = kit.own(new THREE.InstancedMesh(fibreGeo(), kit.own(fibreMaterial(0xe6cfc4, 7)), NF));
  fibres.instanceMatrix.setUsage(THREE.DynamicDrawUsage); fibres.frustumCulled = false;
  const fp = new Float32Array(NF * 3), fq = new Float32Array(NF * 4), fs = new Float32Array(NF);
  for (let i = 0; i < NF; i++) {
    fp.set([rng.range(-HALF, HALF), rng.range(-HALF, HALF), rng.range(-2.8, -0.9)], i * 3);
    // Collagen bundles run mostly parallel to the surface.
    _q.setFromAxisAngle(_a.set(0, 0, 1), rng.range(0, TAU)).multiply(_q2.setFromAxisAngle(Y, rng.range(-0.45, 0.45)));
    _q.toArray(fq, i * 4);
    fs[i] = rng.range(1.6, 3.6);
    fibres.setColorAt(i, _col.set(0xe6cfc4).multiplyScalar(rng.range(0.6, 1.05)));
  }

  // A papillary capillary loop rising toward the epidermis, off the camera's path.
  const loop = new THREE.CatmullRomCurve3([[1.0, -3, -2.5], [1.1, -1.2, -2.0], [1.22, -0.1, -1.25], [1.37, 0.18, -0.9], [1.52, -0.1, -1.25], [1.62, -1.2, -2.05], [1.78, -3, -2.6]]
    .map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, 'catmullrom', 0.5);
  const loopMat = kit.own(organicMaterial({ color: 0x9a2b30, rim: 0xff7a66, rimStrength: 0.5, inner: 0x5a1016, innerStrength: 0.2, wobble: 0.012, wobbleScale: 5, roughness: 0.4, clearcoat: 0.55 }));
  const loopMesh = new THREE.Mesh(kit.own(new THREE.TubeGeometry(loop, 64, 0.07, 8, false)), loopMat);
  kit.group.add(cells, fibres, loopMesh);

  const hole = (d: number, R: number): number => (R < 0.001 ? 1 : smooth(span(d, R * 0.75, R * 1.15)));
  const setPass = (k: number): void => {
    const p = clamp01(k);
    for (let i = 0; i < nCells; i++) {
      const L = Math.floor(i / per), R = smooth(span(p, L * 0.13, L * 0.13 + 0.42)) * 5.2;
      const d = Math.hypot(cx[i]!, cy[i]!), s = cs[i]! * hole(d, R), push = 1 + (R * 0.22) / (d + 0.6);
      _q.setFromAxisAngle(_a.set(0, 0, 1), cr[i]!);
      cells.setMatrixAt(i, _m.compose(_a.set(cx[i]! * push, cy[i]! * push, cz[i]!), _q, _s.set(s, s, s * sheets[L]!.flat)));
    }
    const R = smooth(span(p, 0.45, 1)) * 5.2;
    for (let i = 0; i < NF; i++) {
      const x = fp[i * 3]!, y = fp[i * 3 + 1]!, d = Math.hypot(x, y), push = 1 + (R * 0.2) / (d + 0.6);
      fibres.setMatrixAt(i, _m.compose(_a.set(x * push, y * push, fp[i * 3 + 2]!), _q.fromArray(fq, i * 4), _s.setScalar(fs[i]! * hole(d, R))));
    }
    cells.instanceMatrix.needsUpdate = true; fibres.instanceMatrix.needsUpdate = true;
  };
  setPass(0);
  return tag({ group: kit.group, setPass, update: () => { /* driven by setPass; surfaces breathe through bioTime */ }, dispose: () => kit.dispose() });
}

/* ------------------------------------------------------------------ light shafts */

/**
 * "God rays": a few additive translucent cones fanning from the group origin toward −Y (rotate the group
 * to aim them). Fog-aware (fades with distance).
 */
export function makeLightShafts(o: { color?: THREE.ColorRepresentation; length?: number; count?: number } = {}): Prop {
  const length = o.length ?? 30, count = Math.max(1, o.count ?? 5), kit = new Kit(), rng = new Rng(count * 53 + 7);
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i++) {
    const g = new THREE.ConeGeometry(length * rng.range(0.07, 0.16), length, 24, 6, true).translate(0, -length / 2, 0);
    const pos = g.getAttribute('position'), n = pos.count, aT = new Float32Array(n), aSeed = new Float32Array(n).fill(rng.next());
    for (let v = 0; v < n; v++) aT[v] = -pos.getY(v) / length;
    g.setAttribute('aT', new THREE.BufferAttribute(aT, 1)); g.setAttribute('aSeed', new THREE.BufferAttribute(aSeed, 1));
    g.rotateZ(rng.range(-0.38, 0.38)).rotateX(rng.range(-0.3, 0.3));
    parts.push(g);
  }
  const uniforms = { uColor: { value: new THREE.Color(o.color ?? 0x9fd8e8) }, uTime: { value: 0 } };
  const mat = kit.own(softShader({
    uniforms, side: THREE.DoubleSide,
    vertex: /* glsl */ `
      attribute float aT; attribute float aSeed; varying vec3 vN; varying vec3 vV; varying float vT; varying float vSeed;
      #include <fog_pars_vertex>
      void main() {
        vT = aT; vSeed = aSeed;
        vN = normalMatrix * normal;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vV = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragment: /* glsl */ `
      uniform vec3 uColor; uniform float uTime; varying vec3 vN; varying vec3 vV; varying float vT; varying float vSeed;
      #include <fog_pars_fragment>
      void main() {
        float facing = abs(dot(normalize(vN), normalize(vV)));
        float shimmer = 0.62 + 0.38 * sin(uTime * (0.25 + vSeed * 0.4) + vSeed * 40.0);
        float a = pow(facing, 1.6) * pow(1.0 - vT, 1.3) * smoothstep(0.0, 0.04, vT) * shimmer * 0.16;
        gl_FragColor = vec4(uColor, a);
        ${FOG_FADE}
      }`,
  }));
  const mesh = new THREE.Mesh(kit.own(merge(parts)), mat);
  mesh.raycast = noRaycast; mesh.frustumCulled = false;
  kit.group.add(mesh);
  return {
    group: kit.group,
    update: (_dt: number, time: number) => { uniforms.uTime.value = time; },
    dispose: () => kit.dispose(),
  };
}
