import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Rng, TAU, lerp } from '../core/util.ts';
import { TIDE_PERIOD } from '../sim/tide.ts';
import type { Built } from './architecture.ts';
import type { HeightField } from './heightfield.ts';
import type { Materials } from './materials.ts';

function glowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,255,255,0.45)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/** Open skiff: a hull you can see into, two thwarts, a stub mast. */
function boatGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const L = 5.2;
  const pos: number[] = [];
  const n = 8;
  const half = (t: number): number => 0.95 * Math.pow(Math.sin(Math.PI * Math.min(0.96, Math.max(0.04, t))), 0.6);
  for (let i = 0; i < n; i++) {
    const t0 = i / n;
    const t1 = (i + 1) / n;
    for (const side of [-1, 1]) {
      const a = [side * half(t0), 0.62, -L / 2 + t0 * L];
      const b = [side * half(t1), 0.62, -L / 2 + t1 * L];
      const c = [0, 0, -L / 2 + t1 * L * 0.96 + 0.1];
      const d = [0, 0, -L / 2 + t0 * L * 0.96 + 0.1];
      for (const p of side > 0 ? [a, d, c, a, c, b] : [a, b, c, a, c, d]) pos.push(p[0], p[1], p[2]);
    }
  }
  const hull = new THREE.BufferGeometry();
  hull.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  hull.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  hull.computeVertexNormals();
  parts.push(hull);
  for (const z of [-0.9, 0.8]) {
    const thwart = new THREE.BoxGeometry(1.5, 0.06, 0.3).toNonIndexed();
    thwart.translate(0, 0.46, z);
    parts.push(thwart);
  }
  const mast = new THREE.CylinderGeometry(0.04, 0.05, 2.4, 5).toNonIndexed();
  mast.translate(0, 1.5, -0.3);
  parts.push(mast);
  return mergeGeometries(parts, false)!;
}

interface Boat {
  mesh: THREE.Mesh;
  x: number;
  z: number;
  ground: number;
  phase: number;
  list: number;
}

/**
 * Everything in the world that moves without being alive: boats that float and ground with the
 * tide, mill sails, the lighthouse beam, the Reeve's tide clock, lamp halos, chimney smoke, gulls.
 */
export class Dynamic {
  readonly group = new THREE.Group();
  private boats: Boat[] = [];
  private sails: THREE.Group[] = [];
  private beam = new THREE.Group();
  private hand = new THREE.Group();
  private halos: THREE.Points;
  private smoke: THREE.Points;
  private smokeSrc: THREE.Vector3[];
  private smokeAge: Float32Array;
  private gulls: THREE.InstancedMesh;
  private gullSeed: number[] = [];
  private galleryLights: THREE.PointLight[] = [];
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler();

  constructor(built: Built, mats: Materials, field: HeightField) {
    const rng = new Rng(555);
    // Boats, moored where people work.
    const geo = boatGeometry();
    const moorings: [number, number][] = [
      [-226, 62], [-210, 70], [-232, 80], [-200, 86], [-170, 58], [-120, 62], [-60, 64], [-30, 70], [-400, 100], [-520, 110], [360, -50], [366, -84],
      [380, -20], [400, 310], [436, 352], [300, 120], [-300, 60], [120, 80],
    ];
    for (const [x, z] of moorings) {
      const mesh = new THREE.Mesh(geo, rng.chance(0.5) ? mats.map.hull : mats.map.tar);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.rotation.y = rng.range(0, TAU);
      this.group.add(mesh);
      this.boats.push({ mesh, x, z, ground: field.at(x, z), phase: rng.range(0, TAU), list: rng.range(0.12, 0.3) * (rng.chance(0.5) ? 1 : -1) });
    }
    // Mill sails.
    for (const p of built.mills) {
      const g = new THREE.Group();
      for (let i = 0; i < 4; i++) {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 6.4, 0.12), mats.map.tar);
        arm.position.y = 3.2;
        const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 5), mats.map.cloth);
        cloth.position.set(0.85, 3.6, 0);
        const blade = new THREE.Group();
        blade.add(arm, cloth);
        blade.rotation.z = (i * Math.PI) / 2;
        g.add(blade);
      }
      g.position.copy(p);
      g.traverse((o) => (o.castShadow = true));
      this.sails.push(g);
      this.group.add(g);
    }
    // Lighthouse beam: two long additive cones.
    const cone = new THREE.ConeGeometry(9, 150, 14, 1, true);
    cone.translate(0, -75, 0);
    cone.rotateZ(-Math.PI / 2);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xfff1c8, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const b1 = new THREE.Mesh(cone, beamMat);
    const b2 = new THREE.Mesh(cone, beamMat);
    b2.rotation.y = Math.PI;
    this.beam.add(b1, b2);
    this.beam.position.copy(built.lightTop);
    this.group.add(this.beam);
    // The tide clock: one hand, one turn per tide. Up is high water.
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.07, 6, 28), mats.map.brass);
    const handMesh = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.5, 0.05), mats.map.iron);
    handMesh.position.y = 0.75;
    this.hand.add(handMesh);
    const dial = new THREE.Group();
    dial.add(ring, this.hand);
    for (let i = 0; i < 4; i++) {
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.05), i % 2 ? mats.map.iron : mats.map.red);
      tick.position.set(Math.sin((i * Math.PI) / 2) * 1.45, Math.cos((i * Math.PI) / 2) * 1.45, 0);
      tick.rotation.z = (-i * Math.PI) / 2;
      dial.add(tick);
    }
    dial.position.copy(built.clock).add(new THREE.Vector3(0, -1.9, 0));
    this.group.add(dial);
    // Lamp halos.
    const hp = new Float32Array(built.lamps.length * 3);
    built.lamps.forEach((p, i) => hp.set([p.x, p.y, p.z], i * 3));
    const hg = new THREE.BufferGeometry();
    hg.setAttribute('position', new THREE.BufferAttribute(hp, 3));
    this.halos = new THREE.Points(hg, new THREE.PointsMaterial({ map: glowTexture(), color: 0x8dffd6, size: 3.4, sizeAttenuation: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.halos.frustumCulled = false;
    this.group.add(this.halos);
    // Smoke.
    this.smokeSrc = built.smoke;
    const per = 18;
    this.smokeAge = new Float32Array(built.smoke.length * per);
    for (let i = 0; i < this.smokeAge.length; i++) this.smokeAge[i] = rng.next();
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.smokeAge.length * 3), 3));
    this.smoke = new THREE.Points(sg, new THREE.PointsMaterial({ map: glowTexture(), color: 0x8a8782, size: 5, sizeAttenuation: true, transparent: true, opacity: 0.2, depthWrite: false }));
    this.smoke.frustumCulled = false;
    this.group.add(this.smoke);
    // Gulls: a bent wing pair, instanced, circling over the shoreline.
    const wing = new THREE.BufferGeometry();
    wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.14, 0, 0, -0.14, 0.7, 0.16, 0, 0, 0, -0.14, 0, 0, 0.14, -0.7, 0.16, 0], 3));
    wing.computeVertexNormals();
    this.gulls = new THREE.InstancedMesh(wing, new THREE.MeshBasicMaterial({ color: 0xe8e8e2, side: THREE.DoubleSide }), 22);
    this.gulls.frustumCulled = false;
    for (let i = 0; i < 22; i++) this.gullSeed.push(rng.range(0, 100), rng.range(-420, 360), rng.range(10, 130), rng.range(18, 60), rng.range(9, 26));
    this.group.add(this.gulls);
    for (const p of built.galleryLights.filter((_, i) => i % 2 === 0)) {
      const l = new THREE.PointLight(0x8dffd6, 9, 22, 1.6);
      l.position.copy(p);
      this.galleryLights.push(l);
      this.group.add(l);
    }
  }

  update(dt: number, time: number, simT: number, sea: number, wind: number, night: number): void {
    for (const b of this.boats) {
      const afloat = sea - 0.12 > b.ground + 0.1;
      const y = afloat ? sea - 0.12 + Math.sin(time * 1.3 + b.phase) * 0.05 * (0.4 + wind) : b.ground + 0.04;
      b.mesh.position.set(b.x, lerp(b.mesh.position.y || y, y, Math.min(1, dt * 3)), b.z);
      const target = afloat ? Math.sin(time * 0.9 + b.phase) * 0.05 * (0.5 + wind) : b.list;
      b.mesh.rotation.z = lerp(b.mesh.rotation.z, target, Math.min(1, dt * 1.5));
      b.mesh.rotation.x = afloat ? Math.sin(time * 1.1 + b.phase * 2) * 0.03 : 0;
    }
    for (const s of this.sails) s.rotation.z -= dt * (0.25 + wind * 1.6);
    this.beam.rotation.y = time * 0.55;
    this.beam.visible = night > 0.25;
    this.hand.rotation.z = -(((simT - 2) % TIDE_PERIOD) / TIDE_PERIOD) * TAU;
    (this.halos.material as THREE.PointsMaterial).opacity = night * 0.85;
    this.halos.visible = night > 0.03;
    for (const l of this.galleryLights) l.intensity = 7 + Math.sin(time * 9 + l.position.x) * 0.5;
    // Smoke rises, leans with the wind, and fades by simply leaving.
    const sp = this.smoke.geometry.attributes.position as THREE.BufferAttribute;
    const per = this.smokeAge.length / Math.max(1, this.smokeSrc.length);
    for (let i = 0; i < this.smokeAge.length; i++) {
      const src = this.smokeSrc[Math.floor(i / per)];
      const age = (this.smokeAge[i] = (this.smokeAge[i] + dt * 0.11) % 1);
      sp.setXYZ(i, src.x + age * age * (8 + wind * 46) + Math.sin(i * 12.9 + age * 6) * age * 1.4, src.y + age * 13, src.z + Math.cos(i * 7.3 + age * 5) * age * 1.4 + age * wind * 10);
    }
    sp.needsUpdate = true;
    // Gulls keep away at night.
    this.gulls.visible = night < 0.7;
    if (this.gulls.visible) {
      for (let i = 0; i < 22; i++) {
        const [ph, cx, cz, r, h] = this.gullSeed.slice(i * 5, i * 5 + 5);
        const a = time * (0.22 + (i % 5) * 0.03) + ph;
        const flap = Math.sin(time * (5 + (i % 3)) + ph) * 0.5;
        this.e.set(0, -a, 0.3 + flap * 0.25);
        this.q.setFromEuler(this.e);
        this.m.compose(new THREE.Vector3(cx + Math.cos(a) * r, h + Math.sin(a * 0.7 + ph) * 3, cz + Math.sin(a) * r), this.q, new THREE.Vector3(1.4, 1 + flap, 1.4));
        this.gulls.setMatrixAt(i, this.m);
      }
      this.gulls.instanceMatrix.needsUpdate = true;
    }
  }
}
