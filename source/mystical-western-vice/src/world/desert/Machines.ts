import * as THREE from 'three';
import { windUniform } from '../Uniforms';
import { PartBuilder, SURFACE, TONE, type Site } from './Kit';

interface Spinner {
  fan: THREE.Object3D;
  rate: number;
}

interface Rocker {
  beam: THREE.Object3D;
  phase: number;
}

interface Swinger {
  board: THREE.Object3D;
  phase: number;
}

/** Moving set dressing: windmill fans, pumpjack beams and hanging signs. */
export class Machines {
  private readonly spinners: Spinner[] = [];
  private readonly rockers: Rocker[] = [];
  private readonly swingers: Swinger[] = [];

  /** Lattice windmill, 7.4 m to the hub; the fan faces `yaw`. */
  windmill(site: Site, x: number, z: number, yaw: number): void {
    for (const [ox, oz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) site.box(x + ox, 0, z + oz, 0.12, 7, 0.12, TONE.woodDark, SURFACE.wood);
    for (const y of [1.6, 3.6, 5.6]) {
      site.box(x, y, z - 0.8, 1.7, 0.08, 0.08, TONE.wood, SURFACE.wood);
      site.box(x, y, z + 0.8, 1.7, 0.08, 0.08, TONE.wood, SURFACE.wood);
      site.box(x - 0.8, y, z, 0.08, 0.08, 1.7, TONE.wood, SURFACE.wood);
      site.box(x + 0.8, y, z, 0.08, 0.08, 1.7, TONE.wood, SURFACE.wood);
    }
    site.box(x, 7, z, 1.9, 0.12, 1.9, TONE.woodDark, SURFACE.wood);
    site.box(x, 7.12, z, 0.3, 0.5, 0.3, TONE.iron);
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    site.box(x - fx * 1.3, 7.2, z - fz * 1.3, 0.05, 0.7, 1.5, TONE.rust, SURFACE.metal, { rotY: yaw });
    site.collider(x, z, 1.8, 1.8, 7);

    const fan = new PartBuilder();
    fan.cyl(0, 0, 0, 0.18, 0.3, TONE.iron, SURFACE.plain, Math.PI / 2);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      fan.box(Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0, 0.34, 1.3, 0.03, i % 2 ? TONE.metal : TONE.bone, SURFACE.metal, 0, 0, a - Math.PI / 2);
    }
    const mesh = fan.build();
    mesh.position.set(x + fx * 0.55, 7.4, z + fz * 0.55);
    mesh.rotation.y = yaw;
    site.add(mesh);
    this.spinners.push({ fan: mesh, rate: 0.8 + (this.spinners.length % 3) * 0.25 });
  }

  /** Nodding-donkey pump. The well head sits 1 m north of (x, z); the skid runs north from there. */
  pumpjack(site: Site, x: number, z: number): void {
    const baseZ = z - 3.2;
    site.box(x, 0, baseZ, 1.6, 0.3, 4, TONE.iron, SURFACE.metal);
    site.box(x - 0.45, 0.3, z - 3, 0.2, 3.3, 0.2, TONE.rust, SURFACE.metal, { rotZ: -0.12 });
    site.box(x + 0.45, 0.3, z - 3, 0.2, 3.3, 0.2, TONE.rust, SURFACE.metal, { rotZ: 0.12 });
    site.box(x, 0.3, z - 4.6, 1.2, 1.0, 1.0, TONE.rust, SURFACE.metal);
    site.cyl(x, 0.5, z - 3.9, 0.55, 0.55, 0.18, TONE.iron, SURFACE.plain, { rotZ: Math.PI / 2, seg: 12 });
    site.cyl(x, 0, z - 1, 0.14, 0.18, 1.0, TONE.iron, SURFACE.metal);
    site.cyl(x, 1.0, z - 1, 0.03, 0.03, 1.8, TONE.metal);
    site.collider(x, baseZ, 1.6, 4, 1.3);

    const beam = new PartBuilder()
      .box(0, 0, 0.3, 0.3, 0.35, 4.6, TONE.rust, SURFACE.metal)
      .box(0, -0.4, 2.3, 0.34, 1.15, 0.6, TONE.ember, SURFACE.metal)
      .box(0, -0.3, -1.9, 0.7, 0.9, 0.7, TONE.iron, SURFACE.metal)
      .build();
    beam.position.set(x, 3.7, z - 3);
    site.add(beam);
    this.rockers.push({ beam, phase: this.rockers.length * 1.9 });
  }

  /** Small shingle hanging from a bracket, swaying with the wind. Faces ±`yaw`. */
  hangingSign(site: Site, x: number, y: number, z: number, yaw: number, color: number): void {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);
    pivot.rotation.y = yaw;
    const board = new PartBuilder()
      .box(0, -0.5, 0, 1.3, 0.6, 0.05, color, SURFACE.wood)
      .box(-0.5, -0.1, 0, 0.03, 0.2, 0.03, TONE.iron)
      .box(0.5, -0.1, 0, 0.03, 0.2, 0.03, TONE.iron)
      .box(0, -0.5, 0.03, 0.9, 0.12, 0.01, TONE.bone)
      .box(0, -0.5, -0.03, 0.9, 0.12, 0.01, TONE.bone)
      .build();
    pivot.add(board);
    site.add(pivot);
    this.swingers.push({ board, phase: this.swingers.length * 2.3 });
  }

  update(time: number, dt: number): void {
    const wind = windUniform.value.y;
    for (const s of this.spinners) s.fan.rotation.z -= dt * s.rate * (0.6 + wind * 7);
    for (const r of this.rockers) r.beam.rotation.x = Math.sin(time * 1.1 + r.phase) * 0.2;
    for (const s of this.swingers) s.board.rotation.x = Math.sin(time * (1.4 + wind) + s.phase) * (0.05 + wind * 0.3);
  }
}
