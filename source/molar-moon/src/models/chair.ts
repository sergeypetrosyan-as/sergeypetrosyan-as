import { BufferAttribute, BufferGeometry, Group, Mesh, MeshPhysicalMaterial, Quaternion, Vector3 } from 'three';
import { clamp, lerp, smoothstep } from '../core/math';
import { box, smax, smin, type Sdf } from '../core/sdf';
import { meshField } from '../core/surface-nets';
import { block, rod, spun } from './kit';

/** How the reclined patient sits in the room: head centre and the tilt of the whole body. */
export const HEAD_AT = new Vector3(0, 112, 0);
export const RECLINE = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -65 * (Math.PI / 180));

const paint = new MeshPhysicalMaterial({ color: '#f1ead9', roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15 });
const rim = new MeshPhysicalMaterial({ color: '#1f3f8f', roughness: 0.3, clearcoat: 0.8 });
const steel = new MeshPhysicalMaterial({ color: '#c4c9cb', metalness: 1, roughness: 0.28 });
const rubber = new MeshPhysicalMaterial({ color: '#22262a', roughness: 0.85 });

/** Chair: the upholstery is in patient space (it follows the body), the base stands on the floor. */
export function createChair(): { cushions: Group; base: Group; leather: MeshPhysicalMaterial } {
  const leather = new MeshPhysicalMaterial({ color: '#a83a2e', roughness: 0.44, clearcoat: 0.3, clearcoatRoughness: 0.4, sheen: 0.3 });
  const cushions = new Group(), base = new Group();

  // Centre line of the upholstery behind the body, from the headrest (y = 6) to the feet.
  const back = (y: number) => y > -66 ? lerp(-15.5, -17.5, smoothstep(-20, -60, y)) : lerp(-17.5, 9, clamp((-66 - y) / 88) ** 0.9);
  const pad: Sdf = (x, y, z) => {
    const d = z - back(y), wide = lerp(25, 17, smoothstep(-78, -120, y)) - 6 * smoothstep(-36, -16, y);
    let v = box(x, y + 86, d + 5.5 - 0.0028 * x * x * smoothstep(-70, -30, y), wide, 71, 5, 4.5);
    for (const s of [-30, -50, -72, -98, -124]) v = smax(v, 0.75 - Math.hypot((y - s) * 0.8, d + 0.2), 0.9);
    v = smax(v, 0.5 - Math.hypot(Math.abs(x) - wide + 5, d + 0.4), 0.7);
    return v;
  };
  const head: Sdf = (x, y, z) => smin(
    box(x, y - 1, z + 14.2 - 0.03 * x * x, 10.5, 8.5, 3.2, 3),
    box(x, y + 12.5, z + 15 - 0.02 * x * x, 6, 4, 2.4, 2.2), 1.5);
  const make = (f: Sdf, min: [number, number, number], max: [number, number, number], cell: number) => {
    const m = meshField(f, { min, max }, cell), g = new BufferGeometry();
    g.setIndex(new BufferAttribute(m.index, 1));
    g.setAttribute('position', new BufferAttribute(m.positions, 3));
    g.setAttribute('normal', new BufferAttribute(m.normals, 3));
    const o = new Mesh(g, leather);
    o.castShadow = o.receiveShadow = true;
    return o;
  };
  cushions.add(make(pad, [-27, -160, -32], [27, -12, 14], 1.3), make(head, [-14, -20, -22], [14, 13, -5], 0.7));

  // Shell and headrest bracket behind the pads.
  const shell = block(38, 66, 5, paint, 0, -44, -29, 2.4);
  const bracket = block(5, 26, 2.4, steel, 0, -9, -20, 1);
  cushions.add(shell, bracket, block(39, 1.6, 5.4, rim, 0, -12.5, -29, 0.7));
  for (const s of [-1, 1]) {
    cushions.add(block(8, 40, 4.2, leather, s * 25.8, -58, -3.5, 2), block(5, 34, 3, paint, s * 26.6, -58, -7, 1.4), rod(1.6, 20, steel, s * 27, -73, -16));
  }

  // Seat lift, foot plate and pedals.
  base.add(
    block(46, 10, 62, paint, 0, 57, 62, 4), block(47, 2, 63, rim, 0, 52.5, 62, 0.9),
    block(24, 40, 30, paint, 0, 34, 58, 5), spun([[0, 0], [38, 0], [40, 2], [39, 5], [18, 8], [14, 12]], paint, 0, 0, 58), spun([[39.4, 1.4], [40.8, 2], [39.6, 3.4]], rim, 0, 0, 58),
    rod(9, 40, steel, 0, 30, 58), block(26, 5, 14, rubber, 34, 3, 92, 2), rod(3, 2.4, steel, 28, 6.5, 92), rod(3, 2.4, steel, 40, 6.5, 92),
  );
  return { cushions, base, leather };
}
