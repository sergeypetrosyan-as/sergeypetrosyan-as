import { BufferAttribute, BufferGeometry, Color, DoubleSide, Group, Mesh, MeshPhysicalMaterial, PlaneGeometry } from 'three';
import { fbm3, lerp, smoothstep } from '../core/math';
import { cone, ellipsoid, smax, smin, sphere, type Sdf } from '../core/sdf';
import { meshField } from '../core/surface-nets';
import type { Look } from './look';
import { NOISE_GLSL } from './shader-chunks';

const part = (field: Sdf, min: [number, number, number], max: [number, number, number], cell: number, mat: MeshPhysicalMaterial): Mesh => {
  const mesh = meshField(field, { min, max }, cell);
  const g = new BufferGeometry();
  g.setIndex(new BufferAttribute(mesh.index, 1));
  g.setAttribute('position', new BufferAttribute(mesh.positions, 3));
  g.setAttribute('normal', new BufferAttribute(mesh.normals, 3));
  const m = new Mesh(g, mat);
  m.castShadow = m.receiveShadow = true;
  return m;
};

function cloth(color: string, weave: number): MeshPhysicalMaterial {
  const m = new MeshPhysicalMaterial({ color, roughness: 0.92, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new Color(color).lerp(new Color('#fff'), 0.4), envMapIntensity: 0.4 });
  const u = { uWeave: { value: weave } };
  m.customProgramCacheKey = () => 'mm-cloth';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vRest; uniform float uWeave; ${NOISE_GLSL}`)
      .replace('#include <color_fragment>', `
        float fold = mmFbm(vRest * vec3(.16, .10, .16));
        float knit = sin(vRest.x * uWeave) * sin(vRest.y * uWeave * .8);
        diffuseColor.rgb *= .80 + .30 * fold + .05 * knit;`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = mmBump(normal, -vViewPosition, fold * 1.1 + knit * .035);');
  };
  return m;
}

/** The reclining body in patient space (head at the origin, feet towards -Y, belly towards +Z). */
export class Body {
  readonly group = new Group();
  private readonly hands: Mesh[] = [];

  constructor(look: Look) {
    const f = look.girth;
    const top = cloth(look.top, 5), trousers = cloth(look.trousers, 9);
    const skin = new MeshPhysicalMaterial({ color: look.skin, roughness: 0.55, envMapIntensity: 0.5 });
    const shoe = new MeshPhysicalMaterial({ color: '#3a2620', roughness: 0.45, clearcoat: 0.3 });

    const torso: Sdf = (x, y, z) => {
      let d = ellipsoid(x, y + 34, z + 5, 17 * lerp(1, f, 0.5), 17, 10.5 * lerp(1, f, 0.5));
      d = smin(d, ellipsoid(x, y + 53, z + 4, 15.5 * f, 16, 10.5 * f), 5);
      d = smin(d, cone(Math.abs(x), y, z, 4, -19.5, -5.5, 17, -24, -5.5, 5.2, 6), 4);
      d = smin(d, smax(Math.hypot(x, z + 4.8) - 7.1, Math.abs(y + 18.4) - 1.6, 1.2), 1.4);
      const ax = Math.abs(x);
      const arm = Math.min(
        cone(ax, y, z, 18, -24, -5.5, 25.5, -47, -4, 5.6, 4.6),
        cone(ax, y, z, 25.5, -47, -4, 25.5, -66, 2, 4.6, 3.6),
      );
      return smin(d, arm, 2.2) + (fbm3(x * 0.12 + look.seed, y * 0.1, z * 0.12) - 0.5) * 1.6;
    };
    this.group.add(part(torso, [-34, -74, -19], [34, -11, 13], 1.25, top));

    const legs: Sdf = (x, y, z) => {
      const ax = Math.abs(x);
      let d = ellipsoid(x, y + 69, z + 4, 17 * lerp(1, f, 0.7), 11, 11);
      d = smin(d, cone(ax, y, z, 8.5, -72, -3, 9.5, -110, 9, 8.6, 6.6), 3);
      d = smin(d, cone(ax, y, z, 9.5, -110, 9, 9, -146, 17, 6.2, 4.9), 2);
      return d + (fbm3(x * 0.14, y * 0.12 + look.seed, z * 0.14) - 0.5) * 1.6;
    };
    this.group.add(part(legs, [-28, -151, -19], [28, -56, 27], 1.35, trousers));

    const shoes: Sdf = (x, y, z) => {
      const ax = Math.abs(x);
      return smax(smin(sphere(ax - 9, y + 152, z - 18, 4.8), cone(ax, y, z, 9.2, -154, 19, 11, -156, 32, 4.4, 3.8), 2), -(y + 159), 0.8);
    };
    this.group.add(part(shoes, [-17, -160, 10], [17, -145, 38], 0.9, shoe));

    // Hands curled over the ends of the armrests.
    for (const side of [-1, 1]) {
      const hand: Sdf = (px, y, z) => {
        const x = px * side;
        let d = ellipsoid(x, y + 3.5, z - 0.4, 3.9, 4.6, 1.9);
        for (let i = 0; i < 4; i++) {
          const fx = -2.7 + i * 1.8;
          d = smin(d, Math.min(cone(x, y, z, fx, -6.8, 0.8, fx * 1.05, -10, 0.4, 1.0, 0.92), cone(x, y, z, fx * 1.05, -10, 0.4, fx, -10.8, -2.6, 0.92, 0.8)), 0.45);
        }
        d = smin(d, cone(x, y, z, -3, -2, 0.4, -5, -6.2, -0.6, 1.25, 0.95), 0.8);
        return smin(d, cone(x, y, z, 0, 2.5, 0.2, 0, -1, 0.3, 2.7, 2.6), 1);
      };
      const m = part(hand, [-7, -13, -5], [7, 5.5, 4.5], 0.42, skin);
      m.position.set(side * 25.5, -68, 3);
      this.group.add(m);
      this.hands.push(m);
    }
    this.group.add(this.bib(torso));
  }

  /** Paper bib draped over the chest, clipped on with a ball chain. */
  private bib(torso: Sdf): Mesh {
    const g = new PlaneGeometry(27, 33, 34, 40);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i) - 37;
      let z = 14;
      for (let k = 0; k < 60 && torso(x, y, z) > 0.55; k++) z -= Math.max(0.12, (torso(x, y, z) - 0.5) * 0.6);
      const sag = smoothstep(9, 14, Math.abs(x)) * 0.5;
      p.setXYZ(i, x, y, z + 0.25 + sag + 0.18 * Math.sin(x * 1.1 + y * 0.35));
    }
    g.computeVertexNormals();
    const m = new Mesh(g, new MeshPhysicalMaterial({ color: '#bcd9e6', roughness: 0.85, side: DoubleSide, sheen: 0.3 }));
    m.castShadow = m.receiveShadow = true;
    return m;
  }

  /** Tightens the grip on the armrests when the patient is in pain. */
  pose(tension: number, breath: number): void {
    this.hands.forEach((h, i) => { h.rotation.x = tension * 0.16; h.rotation.z = (i ? -1 : 1) * tension * 0.08; h.position.z = 3 - tension * 0.5; });
    this.group.children[0].scale.z = 1 + breath * 0.012;
  }

  dispose(): void {
    this.group.traverse((o) => { if (o instanceof Mesh) { o.geometry.dispose(); (o.material as MeshPhysicalMaterial).dispose(); } });
  }
}
