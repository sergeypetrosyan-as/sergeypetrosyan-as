// Mission 6, step "plan": the body cross-section, its live dose wash and the three beams.
// Everything lies in the XY plane around the origin and faces +Z (camera at about (0.6, 0.5, 17.5)).
// Styled like a planning display on purpose: flat tiles, colour-washed by dose.
import * as THREE from 'three';
import { PLAN, buildGrid, evaluatePlan, sourceDir, type BeamSetting, type PlanScore } from './m6-plan.ts';
import { clamp01, damp } from '../core/util.ts';

const BASE = [new THREE.Color(0.1, 0.14, 0.19), new THREE.Color(0.36, 0.1, 0.22), new THREE.Color(0.3, 0.27, 0.08)];
// Dose wash: nothing → blue → magenta → orange → near white at 60 units and above.
const RAMP: readonly [number, number, number, number][] = [[0, 0, 0, 0], [0.22, 0.04, 0.13, 0.5], [0.5, 0.5, 0.1, 0.55], [0.78, 0.9, 0.36, 0.08], [1, 1.0, 0.82, 0.35]];
const BEAM_COLORS = [0x7fd4ff, 0x8ff0c0, 0xc8a8ff];
const HEAD_DIST = 6.7;

export interface PlanView {
  readonly group: THREE.Group;
  readonly beams: BeamSetting[];
  readonly score: PlanScore;
  /** Pick targets for the inspectables. */
  readonly targetPick: THREE.Object3D; readonly oarPick: THREE.Object3D; readonly heads: THREE.Group;
  selected: number;
  /** 0..1 hover/selection glow for the outlines and the machine heads. */
  highlight: { target: number; oar: number; heads: number };
  /** Recomputes the dose and recolours the tiles: call after changing `beams`. */
  refresh(): void;
  /** Starts the delivery flash; `done` fires when it ends. */
  deliver(done: () => void): void;
  readonly delivering: boolean;
  headPosition(i: number, out: THREE.Vector3): THREE.Vector3;
  update(dt: number, time: number): void;
  dispose(): void;
}

export function makePlanView(low: boolean): PlanView {
  const group = new THREE.Group();
  const grid = buildGrid(low ? 0.27 : 0.2), spacing = low ? 0.27 : 0.2;
  const beams: BeamSetting[] = [{ angle: 90, intensity: 20 }, { angle: 270, intensity: 0 }, { angle: 180, intensity: 0 }];
  const score: PlanScore = { tumour: 0, oar: 0, healthyPeak: 0, healthyMean: 0, ok: false };
  const owned: { dispose(): void }[] = [];
  const own = <T extends { dispose(): void }>(x: T): T => { owned.push(x); return x; };

  // Tiles
  const tileGeo = own(new THREE.CircleGeometry(spacing * 0.56, 6));
  const tileMat = own(new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const tiles = new THREE.InstancedMesh(tileGeo, tileMat, grid.n);
  const m = new THREE.Matrix4(), c = new THREE.Color();
  for (let i = 0; i < grid.n; i++) { tiles.setMatrixAt(i, m.makeRotationZ(Math.PI / 6).setPosition(grid.x[i]!, grid.y[i]!, 0)); tiles.setColorAt(i, BASE[0]!); }
  tiles.instanceMatrix.needsUpdate = true;
  tiles.raycast = () => undefined;
  group.add(tiles);

  // Outlines: body, target volume (tumour + margin), organ at risk.
  const ring = (r: number, color: number, tube: number): { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial } => {
    const mat = own(new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 }));
    const mesh = new THREE.Mesh(own(new THREE.TorusGeometry(r, tube, 6, 64)), mat);
    mesh.raycast = () => undefined;
    return { mesh, mat };
  };
  const bodyPts = new THREE.EllipseCurve(0, 0, PLAN.bodyRx + 0.08, PLAN.bodyRy + 0.08, 0, Math.PI * 2).getPoints(96).map((p) => new THREE.Vector3(p.x, p.y, 0.02));
  const body = new THREE.LineLoop(own(new THREE.BufferGeometry().setFromPoints(bodyPts)), own(new THREE.LineBasicMaterial({ color: 0x8fb4c8, transparent: true, opacity: 0.7 })));
  body.raycast = () => undefined;
  const targetRing = ring(PLAN.tumour.r + PLAN.margin, 0xff7aa8, 0.022), oarRing = ring(PLAN.oar.r + 0.06, 0xffd060, 0.022);
  targetRing.mesh.position.set(PLAN.tumour.x, PLAN.tumour.y, 0.04); oarRing.mesh.position.set(PLAN.oar.x, PLAN.oar.y, 0.04);
  const pickMat = own(new THREE.MeshBasicMaterial({ visible: false }));
  const targetPick = new THREE.Mesh(own(new THREE.CircleGeometry(PLAN.tumour.r + PLAN.margin, 24)), pickMat);
  const oarPick = new THREE.Mesh(own(new THREE.CircleGeometry(PLAN.oar.r + 0.1, 20)), pickMat);
  targetPick.position.set(PLAN.tumour.x, PLAN.tumour.y, 0.06); oarPick.position.set(PLAN.oar.x, PLAN.oar.y, 0.06);
  group.add(body, targetRing.mesh, oarRing.mesh, targetPick, oarPick);

  // Beams: a translucent band through the isocentre and a machine head at the source end.
  const bandGeo = own(new THREE.PlaneGeometry(PLAN.edge * 2, 13.6));
  const headMat = own(new THREE.MeshStandardMaterial({ color: 0x9aa6b4, roughness: 0.35, metalness: 0.7, emissive: 0x7fd4ff, emissiveIntensity: 0.15 }));
  const headGeo = own(new THREE.BoxGeometry(1.5, 0.5, 0.7)), noseGeo = own(new THREE.CylinderGeometry(0.5, 0.32, 0.4, 16));
  const heads = new THREE.Group();
  const bands = beams.map((_, i) => {
    const mat = own(new THREE.MeshBasicMaterial({ color: BEAM_COLORS[i]!, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    const pivot = new THREE.Group(), band = new THREE.Mesh(bandGeo, mat), head = new THREE.Group();
    band.raycast = () => undefined;
    band.position.z = 0.08 + i * 0.01;
    head.add(new THREE.Mesh(headGeo, headMat), new THREE.Mesh(noseGeo, headMat));
    head.children[1]!.position.y = -0.42;
    heads.add(head);
    pivot.position.set(PLAN.tumour.x, PLAN.tumour.y, 0);
    pivot.add(band);
    group.add(pivot);
    return { pivot, mat, head, on: 0 };
  });
  group.add(heads);

  let flash = 0, flashing = false, onDone: (() => void) | null = null;
  const view: PlanView = {
    group, beams, score, targetPick, oarPick, heads, selected: 0,
    highlight: { target: 0, oar: 0, heads: 0 },
    get delivering() { return flashing; },
    headPosition: (i, out) => { const s = sourceDir(beams[i]!.angle); return out.set(PLAN.tumour.x + s.x * HEAD_DIST, PLAN.tumour.y + s.y * HEAD_DIST, 0); },
    refresh: () => {
      Object.assign(score, evaluatePlan(grid, beams));
      for (let i = 0; i < grid.n; i++) {
        const k = clamp01(grid.dose[i]! / 60);
        let j = 1;
        while (j < RAMP.length - 1 && RAMP[j]![0] < k) j++;
        const a = RAMP[j - 1]!, b = RAMP[j]!, t = (k - a[0]) / Math.max(1e-6, b[0] - a[0]);
        const base = BASE[grid.kind[i]!]!, keep = 1 - 0.55 * k;
        tiles.setColorAt(i, c.setRGB(base.r * keep + a[1] + (b[1] - a[1]) * t, base.g * keep + a[2] + (b[2] - a[2]) * t, base.b * keep + a[3] + (b[3] - a[3]) * t));
      }
      if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;
      beams.forEach((b, i) => {
        const rot = -(b.angle * Math.PI) / 180, w = bands[i]!;
        w.pivot.rotation.z = rot;
        view.headPosition(i, w.head.position);
        w.head.rotation.z = rot;
      });
    },
    deliver: (done) => { if (flashing) return; flashing = true; flash = 0; onDone = done; },
    update: (dt, time) => {
      if (flashing) {
        flash += dt / 1.7;
        if (flash >= 1) { flashing = false; const f = onDone; onDone = null; f?.(); }
      }
      const pulse = flashing ? 1 + 2.2 * Math.sin(Math.min(1, flash) * Math.PI) * (0.8 + 0.2 * Math.sin(time * 40)) : 1;
      beams.forEach((b, i) => {
        const w = bands[i]!, k = b.intensity / PLAN.maxIntensity;
        w.on = damp(w.on, b.intensity > 0 ? 1 : 0, 10, dt);
        w.mat.opacity = Math.min(0.5, (0.02 + 0.06 * k + (i === view.selected ? 0.03 : 0)) * w.on * pulse);
        w.head.scale.setScalar(Math.max(0.001, w.on) * (i === view.selected ? 1.1 : 1));
      });
      headMat.emissiveIntensity = 0.15 + 0.9 * view.highlight.heads + (flashing ? 0.8 : 0);
      targetRing.mat.opacity = 0.75 + 0.25 * Math.sin(time * 2.4); targetRing.mesh.scale.setScalar(1 + 0.08 * view.highlight.target);
      oarRing.mat.opacity = 0.8; oarRing.mesh.scale.setScalar(1 + 0.12 * view.highlight.oar);
    },
    dispose: () => { group.removeFromParent(); tiles.dispose(); for (const o of owned) o.dispose(); },
  };
  view.refresh();
  return view;
}
