// Mission 1, steps "compare" and "spot": a cell that morphs from healthy to cancerous, and a tissue sheet
// in which a handful of cells show the same changes more subtly (a simplified pathology exercise).
import * as THREE from 'three';
import { organicMaterial, type OrganicMaterial } from '../bio/common.ts';
import { CELL_COLORS } from '../bio/cells.ts';
import { Rng, TAU, clamp01, damp, lerp, smooth } from '../core/util.ts';

const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _e = new THREE.Euler(), _c = new THREE.Color();
const noPick = (): void => { /* interior detail: never picked */ };

// ───────────────────────────────────────────────────────────── morphing cell

const H_BODY = new THREE.Color(CELL_COLORS.healthy), C_BODY = new THREE.Color(CELL_COLORS.cancer);
const H_RIM = new THREE.Color(0xffd9cc), C_RIM = new THREE.Color(0xff5f9a), H_IN = new THREE.Color(0xff9a84), C_IN = new THREE.Color(0xff3a5a);
const H_NUC = new THREE.Color(0x5a4a9c), C_NUC = new THREE.Color(0x3a1c5c);

/** One cell whose every visible feature is a function of k: 0 healthy … 1 cancer. Radius ≈ `radius` world units. */
export class MorphCell {
  readonly group = new THREE.Group();
  readonly membrane: THREE.Mesh;
  readonly nucleus: THREE.Mesh;
  /** Hover/selection feedback, 0..1 each. */
  hiCell = 0; hiNucleus = 0;
  private k = 0; private shown = -1;
  private hc = 0; private hn = 0;
  private skin: OrganicMaterial; private nucMat: OrganicMaterial;
  private nucleoli: THREE.InstancedMesh;
  private spots: number[] = [];

  constructor(private readonly radius: number, seed = 3) {
    const rng = new Rng(seed);
    this.nucMat = organicMaterial({ color: H_NUC, rim: 0xb0a8d8, rimStrength: 0.4, inner: H_NUC, innerStrength: 0.12, wobble: 0.02, wobbleScale: 3, wobbleSpeed: 0.12, detail: 0.7, roughness: 0.6, clearcoat: 0.15, opacity: 0.88, transparent: true, depthWrite: false, seed: seed + 3 });
    this.nucleus = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), this.nucMat);
    this.nucleus.renderOrder = 1;

    const dotMat = organicMaterial({ color: 0x2a2158, rimStrength: 0.2, innerStrength: 0.05, roughness: 0.7 });
    this.nucleoli = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), dotMat, 4);
    this.nucleoli.raycast = noPick;
    for (let i = 0; i < 4; i++) this.spots.push(rng.range(-0.45, 0.45), rng.range(-0.35, 0.35), rng.range(-0.4, 0.4), rng.range(0.2, 0.28));

    const mitoMat = organicMaterial({ color: 0xd9774a, rim: 0xffc090, rimStrength: 0.35, innerStrength: 0.1, roughness: 0.55 });
    const mito = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.042, 0.13, 3, 8), mitoMat, 7);
    mito.raycast = noPick;
    for (let i = 0; i < 7; i++) {
      const a = rng.range(0, TAU), y = rng.range(-0.55, 0.55), r = Math.sqrt(1 - y * y) * rng.range(0.72, 0.84);
      _p.set(Math.cos(a) * r, y * 0.8, Math.sin(a) * r);
      _q.setFromEuler(_e.set(rng.range(0, TAU), rng.range(0, TAU), 0));
      mito.setMatrixAt(i, _m.compose(_p, _q, _s.setScalar(rng.range(0.9, 1.3))));
    }

    this.skin = organicMaterial({ color: H_BODY, rim: H_RIM, rimStrength: 0.55, rimPower: 2.4, inner: H_IN, innerStrength: 0.14, wobble: 0.035, wobbleScale: 1.6, wobbleSpeed: 0.2, detail: 0.25, roughness: 0.36, clearcoat: 0.5, opacity: 0.52, transparent: true, depthWrite: false, seed });
    this.membrane = new THREE.Mesh(new THREE.SphereGeometry(1, 56, 40), this.skin);
    this.membrane.renderOrder = 2;
    this.membrane.add(mito);
    this.group.add(this.nucleus, this.nucleoli, this.membrane);
    this.set(0);
  }

  get value(): number { return this.k; }
  set(k: number): void { this.k = clamp01(k); }

  update(dt: number, time: number): void {
    this.shown = this.shown < 0 ? this.k : damp(this.shown, this.k, 6, dt);
    this.hc = damp(this.hc, this.hiCell, 12, dt); this.hn = damp(this.hn, this.hiNucleus, 12, dt);
    const k = smooth(this.shown), r = this.radius, u = this.skin.organic, n = this.nucMat.organic;
    // Body: larger, lumpier, more saturated; the outline loses its regular shape.
    this.membrane.scale.set(r * lerp(1, 1.24, k), r * lerp(1, 1.02, k), r * lerp(1, 1.12, k));
    this.skin.color.copy(H_BODY).lerp(C_BODY, k);
    this.skin.opacity = lerp(0.52, 0.6, k);
    u.uRim.value.copy(H_RIM).lerp(C_RIM, k); u.uInner.value.copy(H_IN).lerp(C_IN, k);
    u.uRimStrength.value = lerp(0.55, 0.75, k) + this.hc * 0.8; u.uInnerStrength.value = lerp(0.14, 0.3, k) + this.hc * 0.15;
    u.uWobble.value = lerp(0.035, 0.12, k); u.uWobbleScale.value = lerp(1.6, 1.05, k); u.uDetail.value = lerp(0.25, 0.45, k);
    // Nucleus: from a third of the cell to well over half, darker and irregular.
    const nr = r * lerp(0.35, 0.6, k);
    this.nucleus.scale.set(nr * lerp(1, 1.2, k), nr * lerp(1, 0.86, k), nr);
    this.nucleus.rotation.y = time * 0.03;
    this.nucMat.color.copy(H_NUC).lerp(C_NUC, k);
    n.uWobble.value = lerp(0.02, 0.16, k); n.uWobbleScale.value = lerp(3, 1.9, k);
    n.uRimStrength.value = 0.4 + this.hn * 0.9; n.uInnerStrength.value = lerp(0.12, 0.22, k) + this.hn * 0.25;
    // Nucleoli: one small one becomes several prominent ones.
    for (let i = 0; i < 4; i++) {
      const j = i * 4, grow = i === 0 ? 1 : smooth(clamp01(k * 3 - (i - 1) * 0.8));
      _p.set(this.spots[j]! * nr * (i === 0 ? 0.3 : 1), this.spots[j + 1]! * nr, this.spots[j + 2]! * nr);
      this.nucleoli.setMatrixAt(i, _m.compose(_p, _q.identity(), _s.setScalar(nr * this.spots[j + 3]! * lerp(0.85, 1.25, k) * grow)));
    }
    this.nucleoli.instanceMatrix.needsUpdate = true;
  }
}

// ───────────────────────────────────────────────────────────── spot-the-difference tissue

export type SpotResult = 'right' | 'wrong' | 'repeat' | null;

export class SpotField {
  readonly group = new THREE.Group();
  readonly total: number;
  found = 0;
  mistakes = 0;
  private bodies: THREE.InstancedMesh; private nuclei: THREE.InstancedMesh; private rings: THREE.InstancedMesh;
  private pos: THREE.Vector3[] = [];
  private abnormal: boolean[] = [];
  /** 0 untouched, 1 correctly flagged, 2 wrongly flagged (fades). */
  private flag: number[] = [];
  private flagAge: number[] = [];
  private size: number[] = [];
  private baseColor: THREE.Color[] = [];
  private hintIndex = -1; private hintTime = 0;

  constructor(abnormalCount: number, seed = 11) {
    const rng = new Rng(seed), spacing = 1.95, reach = 7.6;
    for (let row = -6; row <= 6; row++) for (let col = -6; col <= 6; col++) {
      const x = (col + (row & 1) * 0.5) * spacing, z = row * spacing * 0.866;
      if (Math.hypot(x, z) > reach) continue;
      this.pos.push(new THREE.Vector3(x + rng.range(-0.16, 0.16), rng.range(-0.08, 0.08), z + rng.range(-0.16, 0.16)));
    }
    const n = this.pos.length;
    // Abnormal cells: spread out, never two side by side, none at the very edge.
    const chosen: number[] = [];
    for (let tries = 0; tries < 4000 && chosen.length < abnormalCount; tries++) {
      const i = rng.int(0, n - 1), p = this.pos[i]!;
      if (Math.hypot(p.x, p.z) > reach - 1.2) continue;
      if (chosen.some((j) => this.pos[j]!.distanceTo(p) < spacing * 1.6)) continue;
      chosen.push(i);
    }
    this.total = chosen.length;

    const skin = organicMaterial({ color: CELL_COLORS.healthy, rim: 0xffd9cc, rimStrength: 0.55, rimPower: 2.4, inner: 0xff9a84, innerStrength: 0.07, wobble: 0.04, wobbleScale: 1.5, wobbleSpeed: 0.2, detail: 0.3, roughness: 0.36, clearcoat: 0.5, opacity: 0.44, transparent: true, depthWrite: false, seed });
    this.bodies = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 28, 20), skin, n);
    this.bodies.renderOrder = 2;
    const nucMat = organicMaterial({ color: 0xffffff, rim: 0x8078c0, rimStrength: 0.16, inner: 0x000000, innerStrength: 0, wobble: 0.05, wobbleScale: 2.6, wobbleSpeed: 0.1, detail: 0.6, roughness: 0.6, clearcoat: 0.15, seed: seed + 1 });
    this.nuclei = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 18, 12), nucMat, n);
    this.nuclei.raycast = noPick;
    const ring = new THREE.TorusGeometry(1, 0.035, 8, 48); ring.rotateX(Math.PI / 2);
    this.rings = new THREE.InstancedMesh(ring, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthTest: false }), n);
    this.rings.raycast = noPick; this.rings.renderOrder = 5; this.rings.frustumCulled = false;

    for (let i = 0; i < n; i++) {
      const bad = chosen.includes(i), p = this.pos[i]!;
      this.abnormal.push(bad); this.flag.push(0); this.flagAge.push(0);
      // A few healthy cells are simply a little larger or darker: natural variation, not a warning sign.
      const big = !bad && rng.chance(0.1), dark = !bad && rng.chance(0.1);
      const s = bad ? rng.range(0.98, 1.08) : big ? rng.range(0.98, 1.03) : rng.range(0.86, 0.95);
      this.size.push(s);
      _q.setFromEuler(_e.set(0, rng.range(0, TAU), 0));
      if (bad) _s.set(s * rng.range(1.08, 1.18), s * 0.86, s * rng.range(0.86, 0.96)); else _s.set(s * rng.range(0.97, 1.03), s * 0.9, s * rng.range(0.97, 1.03));
      this.bodies.setMatrixAt(i, _m.compose(p, _q, _s));
      const tone = bad ? new THREE.Color(0.96, 0.8, 0.86) : new THREE.Color(1, 1, 1).multiplyScalar(rng.range(0.94, 1.05));
      this.baseColor.push(tone);
      this.bodies.setColorAt(i, tone);
      const nr = bad ? s * rng.range(0.5, 0.58) : s * rng.range(0.31, 0.36);
      _q.setFromEuler(_e.set(rng.range(0, TAU), rng.range(0, TAU), 0));
      if (bad) _s.set(nr * rng.range(1.15, 1.3), nr * rng.range(0.74, 0.86), nr); else _s.setScalar(nr);
      _p.copy(p); if (bad) { _p.x += rng.range(-0.1, 0.1); _p.z += rng.range(-0.1, 0.1); }
      this.nuclei.setMatrixAt(i, _m.compose(_p, _q, _s));
      this.nuclei.setColorAt(i, _c.set(bad ? 0x22103a : dark ? 0x3f3384 : 0x54459c));
      this.rings.setMatrixAt(i, _m.makeScale(0, 0, 0));
      this.rings.setColorAt(i, _c.set(0xffffff));
    }
    this.group.add(this.nuclei, this.bodies, this.rings);
  }

  /** Flags the cell under the ray. */
  pick(raycaster: THREE.Raycaster): SpotResult {
    const hit = raycaster.intersectObject(this.bodies, false)[0];
    const i = hit?.instanceId;
    if (i === undefined) return null;
    if (this.flag[i] === 1) return 'repeat';
    if (this.abnormal[i]) {
      this.flag[i] = 1; this.flagAge[i] = 0; this.found++;
      this.rings.setColorAt(i, _c.set(0x58e6a4));
      if (this.hintIndex === i) this.hintIndex = -1;
    } else {
      if (this.flag[i] === 2) return 'repeat';
      this.flag[i] = 2; this.flagAge[i] = 0; this.mistakes++;
      this.rings.setColorAt(i, _c.set(0xff6a5a));
    }
    this.rings.instanceColor!.needsUpdate = true;
    return this.abnormal[i] ? 'right' : 'wrong';
  }

  /** Makes one of the remaining abnormal cells pulse for a few seconds. Returns its world position. */
  hint(out: THREE.Vector3): boolean {
    const i = this.abnormal.findIndex((bad, j) => bad && this.flag[j] !== 1);
    if (i < 0) return false;
    this.clearHint();
    this.hintIndex = i; this.hintTime = 5;
    this.group.localToWorld(out.copy(this.pos[i]!));
    return true;
  }

  private clearHint(): void {
    if (this.hintIndex >= 0) { this.bodies.setColorAt(this.hintIndex, this.baseColor[this.hintIndex]!); this.bodies.instanceColor!.needsUpdate = true; }
    this.hintIndex = -1;
  }

  update(dt: number, time: number): void {
    let dirty = false;
    for (let i = 0; i < this.flag.length; i++) {
      const f = this.flag[i]!;
      if (f === 0) continue;
      const age = (this.flagAge[i] = this.flagAge[i]! + dt);
      if (f === 1 && age > 0.6) continue;
      // Correct flags pop in and stay; wrong ones show briefly and fade.
      let s = this.size[i]! * 1.22 * (0.6 + 0.4 * smooth(clamp01(age / 0.35)));
      if (f === 2) { s *= 1 - smooth(clamp01((age - 1.1) / 0.5)); if (age > 1.7) { this.flag[i] = 0; s = 0; } }
      this.rings.setMatrixAt(i, _m.compose(this.pos[i]!, _q.identity(), _s.setScalar(s)));
      dirty = true;
    }
    if (dirty) this.rings.instanceMatrix.needsUpdate = true;
    if (this.hintIndex >= 0) {
      this.hintTime -= dt;
      if (this.hintTime <= 0) this.clearHint();
      else { this.bodies.setColorAt(this.hintIndex, _c.copy(this.baseColor[this.hintIndex]!).multiplyScalar(1.25 + 0.45 * Math.sin(time * 6))); this.bodies.instanceColor!.needsUpdate = true; }
    }
  }
}
