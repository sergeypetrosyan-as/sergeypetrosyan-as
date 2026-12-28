import * as THREE from 'three';
import { Kit, M } from '../render/kit';
import type { Mat } from '../render/kit';
import { makeMaterial } from '../render/materials';
import { congregant } from '../render/sculpt';
import { FELT, LIGHTS, sp, ZONES } from './layout';
import { sign } from './text';
import type { World } from './world';
import { PLATES, NICHES } from '../game/story';

/** Everything that was carried down here by someone. */
export async function dress(w: World, onProgress: (k: number) => void) {
  const kits = new Map<string, Kit>(ZONES.map((z) => [z.id, new Kit()])); kits.set('dead', new Kit());
  const K = (id: string) => kits.get(id)!;
  const signs: { tex: THREE.Texture; g: THREE.BufferGeometry }[] = [];
  const plane = (tex: THREE.Texture, x: number, y: number, z: number, W: number, H: number, ry: number, rx = 0, mat: Mat = M.enamel) => {
    const k = new Kit(), g = new THREE.PlaneGeometry(W, H, 3, 3), uv = g.attributes.uv!; k.add(g, { ...mat, c: 0xffffff }, x, y, z, rx, ry); const b = k.build(); b.setAttribute('uv', uv.clone()); signs.push({ tex, g: b });
  };
  const plate = (k: Kit, tex: THREE.Texture, x: number, y: number, z: number, W: number, H: number, ry: number) => { k.box(x, y, z, W + 0.06, H + 0.06, 0.03, M.brass, ry); plane(tex, x + Math.sin(ry) * 0.022, y, z + Math.cos(ry) * 0.022, W, H, ry); };

  // ---- lanterns: a lump of rose salt with a flame inside, someone keeps them lit
  for (const l of LIGHTS) {
    if (l.kind === 'none') continue; const z = zoneId(l.p[0], l.p[2]), k = K(z), s = l.i > 2.2 ? 1.25 : 0.95, m = l.c[1] > 0.45 ? M.amber : M.rose, [x, y, zz] = l.p, fl = w.floor(x, y, zz);
    k.at(x, y, zz, x * 1.7 + zz, () => {
      const g = new THREE.IcosahedronGeometry(0.115 * s, 1), p = g.attributes.position!; for (let i = 0; i < p.count; i++) { const q = 0.8 + 0.42 * Math.abs(Math.sin(p.getX(i) * 43 + p.getY(i) * 71 + p.getZ(i) * 57)); p.setXYZ(i, p.getX(i) * q, p.getY(i) * q * 1.25, p.getZ(i) * q); } g.computeVertexNormals(); k.add(g, m);
      k.cyl(0, -0.16 * s, 0, 0.1 * s, 0.13 * s, 0.04, M.brass, 10); for (let i = 0; i < 3; i++) { const a = i * 2.09; k.cyl(Math.cos(a) * 0.125 * s, 0, Math.sin(a) * 0.125 * s, 0.006, 0.006, 0.36 * s, M.brass, 5); }
      if (y - fl < 1.0) k.cyl(0, (fl - y - 0.18) / 2, 0, 0.035, 0.03, y - fl - 0.18, M.oakDark, 7); else if (y - fl > 2.05) { k.cyl(0, 0.55, 0, 0.008, 0.008, 0.8, M.iron, 5); k.cyl(0, 0.18 * s, 0, 0.12 * s, 0.03, 0.05, M.brass, 10); } else k.lathe([[0.12, 0], [0.05, 0.05], [0.028, 0.2], [0.03, y - fl - 0.4], [0.09, y - fl - 0.2]], M.brass, 0, fl - y, 0, 0, 0, 0, 10);
    });
  }
  for (const f of FELT) { const k = K(zoneId((f[0] + f[1]) / 2, (f[2] + f[3]) / 2)); k.box((f[0] + f[1]) / 2, f[4] + 0.008, (f[2] + f[3]) / 2, f[1] - f[0], 0.02, f[3] - f[2], M.felt); for (const e of [0, 1]) { const long = f[3] - f[2] > f[1] - f[0]; if (long) k.box(f[e]! + (e ? -0.05 : 0.05), f[4] + 0.02, (f[2] + f[3]) / 2, 0.03, 0.008, f[3] - f[2], M.brass); else k.box((f[0] + f[1]) / 2, f[4] + 0.02, f[2 + e]! + (e ? -0.05 : 0.05), f[1] - f[0], 0.008, 0.03, M.brass); } }

  // ---- Landing
  { const k = K('landing');
    k.at(-3.6, 0, -8.4, Math.PI / 2 - 0.02, () => { k.box(0, 0.52, 0, 2.6, 1.04, 0.62, M.oak); k.box(0, 1.07, 0, 2.8, 0.07, 0.78, M.oakDark); for (let i = -2; i <= 2; i++) k.box(i * 0.5, 0.5, 0.32, 0.4, 0.74, 0.03, M.oakDark); k.box(0.7, 1.13, 0, 0.52, 0.05, 0.38, M.leather, 0.12); k.box(0.7, 1.16, 0, 0.48, 0.03, 0.34, M.paper, 0.12); k.lathe([[0.001, 0.1], [0.05, 0.09], [0.075, 0.03], [0.08, 0]], M.brassBright, -0.2, 1.1, 0.1); });
    w.addBox(-3.6, -8.4, 1.4, 0.4, Math.PI / 2);
    // Rows of hooks with coats still on them. The coats are all one size.
    k.box(4.72, 1.8, -7.6, 0.06, 0.2, 4.4, M.oakDark);
    for (let i = 0; i < 11; i++) { const z = -9.6 + i * 0.4; k.cyl(4.66, 1.8, z, 0.012, 0.012, 0.12, M.brass, 6, 0, Math.PI / 2); if (i !== 6) k.at(4.56, 0, z, 0, () => { k.lathe([[0.02, 1.78], [0.09, 1.7], [0.13, 1.45], [0.14, 1.0], [0.18, 0.62], [0.17, 0.6], [0.12, 1.0]], M.wool, 0, 0, 0, 0, i, 0, 9); }); }
    for (const z of [-1.2, 1.2]) { k.at(4.1, 0, z, 0, () => { k.box(0, 0.44, 0, 0.42, 0.06, 1.7, M.oak); for (const q of [-0.7, 0.7]) k.box(0, 0.2, q, 0.36, 0.42, 0.07, M.oakDark); k.box(0.19, 0.85, 0, 0.05, 0.5, 1.7, M.oak, 0, 0, -0.08); }); w.addBox(4.1, z, 0.25, 0.88); }
    plate(k, sign(PLATES.rules, 640, 860, { border: true, size: 34 }), -2.7, 1.85, -10.42, 0.86, 1.16, 0);
    plate(k, sign([{ t: 'THE REVERBERATORY', s: 54 }, { t: 'AT LOW QUILL', s: 34 }, { t: 'What is given to the salt is kept', s: 28, i: true }], 1024, 256, { bg: '#4a1016', fg: '#dcbf86', border: true }), 0, 3.42, -10.38, 2.7, 0.62, 0);
    plate(k, sign(PLATES.horn, 512, 220, { size: 27, border: true }), 3.08, 1.38, -10.42, 0.78, 0.335, 0);
    // Lift gate frame and cable
    for (const x of [-1.6, 1.6]) k.box(x, 1.5, 3.3, 0.16, 3.1, 0.2, M.iron); k.box(0, 3.0, 3.3, 3.4, 0.22, 0.24, M.iron);
    // Cloak room: shoes, in pairs, facing the wall
    for (let i = 0; i < 9; i++) for (const s of [-0.06, 0.06]) { const x = -8.4 - i * 0.42; k.at(x + s, 0, -1.72, 0.06 * Math.sin(i * 7), () => { k.box(0, 0.05, 0, 0.085, 0.09, 0.26, M.leather); k.box(0, 0.11, 0.08, 0.08, 0.1, 0.1, M.leather); }); }
    plate(k, sign(PLATES.shoes, 512, 200, { size: 30, border: true }), -10, 1.55, -1.5, 0.7, 0.27, Math.PI);
    k.box(-12.3, 0.45, -4, 0.7, 0.9, 1.6, M.oak); k.box(-12.3, 0.92, -4, 0.8, 0.05, 1.7, M.oakDark); w.addBox(-12.3, -4, 0.4, 0.85);
    k.lathe([[0.16, 0], [0.16, 0.05], [0.03, 0.07], [0.03, 0.16]], M.brass, -12.25, 0.95, -4.3); k.cyl(-12.25, 1.2, -4.3, 0.05, 0.05, 0.17, M.wax, 12, 0, Math.PI / 2); k.lathe([[0.012, 0], [0.02, 0.18], [0.07, 0.34], [0.17, 0.42]], M.brassBright, -12.25, 1.22, -4.2, 0.9);
  }
  // ---- Listening Gallery: ear trumpets grown along the walls, all listening
  { const k = K('gallery');
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { if (s > 0 && i === 8) continue; const z = -14.3 - i * 2.85, y = 1.35 + 0.35 * Math.sin(i * 2.3 + s); k.at(s * 1.72, y, z, s > 0 ? -Math.PI / 2 : Math.PI / 2, () => k.lathe([[0.02, -0.2], [0.03, 0], [0.05, 0.14], [0.1, 0.24], [0.2 + 0.05 * Math.sin(i * 5), 0.31], [0.19, 0.31], [0.09, 0.22], [0.02, 0.02]], M.brass, 0, 0, 0, Math.PI / 2, 0, 0, 18)); }
    // The grille by the end. You will see it from both sides.
    for (let i = 0; i < 6; i++) k.cyl(2.35, 0.98, -36.65 + i * 0.26, 0.022, 0.022, 2.2, M.iron, 7); for (const y of [0.25, 1.1, 1.85]) k.box(2.35, y, -36, 0.05, 0.05, 1.6, M.iron); w.addBox(2.35, -36, 0.08, 0.95);
  }
  // ---- Galleries of Last Words
  { const k = K('words');
    plate(k, sign([{ t: 'GALLERIES OF LAST WORDS', s: 44 }, { t: 'Knock once at the niche and be still', s: 28, i: true }], 900, 200, { bg: '#4a1016', fg: '#dcbf86', border: true }), -1.85, 2.0, -47.85, 1.3, 0.3, 0);
    for (const n of NICHES) { const [x, , z] = n.pos; k.at(x, 0, z, n.ry, () => {
      k.box(0, 1.0, 0.02, 0.95, 0.08, 0.34, M.salt); k.box(-0.5, 1.45, 0.02, 0.09, 0.98, 0.3, M.salt); k.box(0.5, 1.45, 0.02, 0.09, 0.98, 0.3, M.salt); k.box(0, 1.97, 0.02, 1.12, 0.1, 0.36, M.salt);
      k.lathe([[0.02, -0.12], [0.05, 0], [0.12, 0.08], [0.2, 0.12], [0.19, 0.12], [0.03, 0]], M.brass, 0, 1.55, -0.06, Math.PI / 2, 0, 0, 18);
      k.box(0.34, 1.08, 0.08, 0.05, 0.1, 0.05, M.wax); k.box(-0.34, 1.07, 0.1, 0.05, 0.07, 0.05, M.wax); });
      const s = Math.sin(n.ry), c = Math.cos(n.ry); plate(k, sign([{ t: n.name, s: 40 }, { t: n.dates, s: 28, i: true }], 560, 150, { border: true, size: 30 }), x + s * 0.2, 0.84, z + c * 0.2, 0.62, 0.166, n.ry); }
    // Felt booths, for people who had to stop hearing it
    for (const [x, z] of [[-9.4, -53], [4.8, -67]] as const) { for (let i = 0; i < 22; i++) { const a = (i / 22) * 6.283, hx = x < 0 ? 1.45 : 1.62, px = Math.max(-1, Math.min(1, Math.cos(a) * 1.4)) * hx, pz = Math.max(-1, Math.min(1, Math.sin(a) * 1.4)) * 2.0; const door = x < 0 ? px < -hx * 0.9 && Math.abs(pz) < 1.0 : px < -hx * 0.9 && Math.abs(pz) < 1.0; if (door) continue; k.lathe([[0.17, 0.02], [0.13, 1.2], [0.15, 2.3], [0.02, 2.36]], M.felt, x + px, 0, z + pz, 0, i, 0, 7); } k.box(x + 0.5, 0.42, z, 0.5, 0.08, 1.3, M.feltDark); k.box(x + 0.5, 0.2, z, 0.4, 0.38, 1.1, M.oakDark); w.addBox(x + 0.5, z, 0.25, 0.65); }
    // Attendant's cell: a desk, a bed made with hospital corners
    k.at(9.5, 0, -54.3, 0, () => { k.box(0, 0.74, 0, 1.3, 0.06, 0.6, M.oak); for (const q of [-0.58, 0.58]) k.box(q, 0.36, 0, 0.07, 0.74, 0.5, M.oakDark); k.box(0.2, 0.785, 0, 0.3, 0.02, 0.22, M.paper, 0.2); }); w.addBox(9.5, -54.3, 0.65, 0.3);
    k.at(9.0, 0, -51.4, 0, () => { k.box(0, 0.36, 0, 1.9, 0.14, 0.8, M.cloth); k.box(0, 0.24, 0, 2.0, 0.08, 0.86, M.iron); k.box(-0.75, 0.47, 0, 0.32, 0.1, 0.55, M.paper); for (const a of [-0.95, 0.95]) k.box(a, 0.4, 0, 0.05, 0.8, 0.86, M.iron); }); w.addBox(9, -51.4, 1, 0.42);
    // Reed vault
    for (let i = 0; i < 3; i++) { k.box(19.95, 0.7 + i * 0.5, -66.6, 0.42, 0.05, 2.6, M.oak); for (let j = 0; j < 7; j++) if ((i * 7 + j) % 4) k.cyl(19.95, 0.86 + i * 0.5, -65.6 - j * 0.34, 0.035, 0.05, 0.26, M.brass, 9); } w.addBox(20, -66.6, 0.3, 1.35);
    // Broken benches along the north corridor
    for (const [x, z, r] of [[-3.5, -72.9, 0.05], [10.2, -72.8, -0.08], [-12.6, -47.1, 0.1], [6.5, -44.8, 0]] as const) { k.at(x, 0, z, r, () => { k.box(0, 0.44, 0, 1.7, 0.06, 0.38, M.oak); for (const q of [-0.7, 0.7]) k.box(q, 0.2, 0, 0.07, 0.42, 0.34, M.oakDark); }); w.addBox(x, z, 0.85, 0.2, r); }
    plate(k, sign(PLATES.unison, 640, 250, { size: 30, border: true }), 2.35, 1.6, -75.42, 0.8, 0.31, 0);
    plate(k, sign(PLATES.nave, 640, 250, { size: 31, border: true, bg: '#4a1016', fg: '#dcbf86' }), -2.35, 1.6, -75.42, 0.8, 0.31, 0);
    // Tally marks in the walled-up cell
    plane(sign([{ t: 'II', s: 170, c: '#c8703a' }, { t: 'she knows two', s: 40, i: true, c: '#c8703a' }], 512, 420, { bg: '#2c1b1a', stain: false }), -18.6, 1.35, -58.52, 1.1, 0.9, Math.PI + Math.PI, 0, M.salt);
  }
  // ---- Nave
  { const k = K('nave');
    // Organ: a wall of throats
    for (let i = -11; i <= 11; i++) { const h = 9.5 - Math.abs(i) * 0.42 + (i % 2 ? 0.7 : 0), r = 0.15 - Math.abs(i) * 0.004; k.at(i * 0.36, 0.6, -119.05, 0, () => { k.cyl(0, 1.3 + h / 2, 0, r * 0.9, r, h, i % 3 ? M.brass : M.bone, 12); k.cyl(0, 0.9, 0, 0.03, r * 0.9, 0.85, M.brass, 10); k.box(0, 1.75, r * 0.86, r * 1.1, 0.16, 0.05, M.ink); k.lathe([[r, 0], [r * 1.7, 0.18], [r * 1.6, 0.18], [r * 0.7, -0.05]], M.brass, 0, 1.3 + h, 0, 0, 0, 0, 12); }); }
    k.box(0, 1.15, -118.3, 2.6, 1.1, 0.8, M.oak); k.box(0, 1.74, -118.05, 2.8, 0.08, 1.1, M.oakDark); for (let i = 0; i < 28; i++) k.box(-0.95 + i * 0.07, 1.8, -117.72, 0.06, 0.03, 0.3, i % 7 && i % 3 ? M.bone : M.ink); w.addBox(0, -118.4, 1.5, 0.75); w.addBox(0, -119.1, 4.4, 0.4);
    // Pews, turned towards the door
    for (let r = 0; r < 4; r++) for (const s of [-1, 1]) { const x = s * 5.4, z = -83.2 - r * 2.05; k.at(x, 0, z, 0, () => { k.box(0, 0.45, 0, 4.2, 0.06, 0.42, M.oak); k.box(0, 0.85, 0.22, 4.2, 0.62, 0.05, M.oakDark, 0, 0.1); for (const q of [-2.05, 0, 2.05]) k.box(q, 0.45, 0.02, 0.07, 0.9, 0.5, M.oakDark); }); w.addBox(x, z, 2.1, 0.25); }
    // Votive candles drowned in their own wax
    for (let i = 0; i < 70; i++) { const s = i % 2 ? 1 : -1, a = i * 2.4, r = 0.25 + (i % 9) * 0.14, x = s * 13.1 + Math.cos(a) * r, z = (i % 4 < 2 ? -106 : i % 8 < 4 ? -84 : -90) + Math.sin(a) * r; if (Math.abs(x) > 14) continue; const h = 0.06 + ((i * 37) % 13) * 0.018; k.cyl(x, h / 2, z, 0.035, 0.028, h, M.wax, 7); if (i % 5) k.ball(x, h + 0.025, z, 0.009, M.flame, 2.2, 6); }
    plane(sign([{ t: 'I', s: 170, c: '#c8703a' }, { t: 'then only one, so they have to lean in', s: 30, i: true, c: '#c8703a' }], 512, 420, { bg: '#2c1b1a', stain: false }), -20.72, 1.35, -100, 1.1, 0.9, Math.PI / 2, 0, M.salt);
  }
  // ---- Scriptorium
  { const k = K('office');
    for (const s of [-1, 1]) for (let b = 0; b < 4; b++) { const x = 32 + s * 4.95, z = s > 0 ? [-100, -102.6, -108.4, 0][b]! : -100.8 - b * 3.1; if (s < 0 && b > 1) continue; if (s > 0 && b === 3) continue; k.at(x, 0, z, 0, () => { k.box(s * 0.2, 1.35, 0, 0.05, 2.7, 2.3, M.oakDark); for (let i = 0; i < 6; i++) { k.box(0, 0.1 + i * 0.5, 0, 0.44, 0.045, 2.3, M.oak); if (i < 5) for (let j = 0; j < 17; j++) { const h = 0.28 + ((i * 31 + j * 17 + b * 7) % 11) * 0.012; if ((i * 13 + j * 7 + b) % 19 === 0) continue; k.box(-s * 0.02, 0.13 + h / 2 + i * 0.5, -1.05 + j * 0.131, 0.3, h, 0.1, [M.leather, M.feltDark, M.oakDark, M.leather][(i + j * 3 + b) % 4]!, 0, (j * 7 + i) % 9 === 0 ? 0.12 : 0); } } for (const q of [-1.15, 1.15]) k.box(0, 1.35, q, 0.46, 2.7, 0.05, M.oakDark); }); w.addBox(x, z, 0.25, 1.2); }
    k.at(32, 0, -105.6, 0, () => { k.box(0, 0.76, 0, 2.6, 0.08, 1.2, M.oak); for (const a of [-1.1, 1.1]) k.box(a, 0.36, 0, 0.4, 0.74, 1.0, M.oakDark); k.box(0, 0.86, 0.12, 0.96, 0.07, 0.62, M.leather, 0, 0.1); k.box(-0.23, 0.915, 0.12, 0.44, 0.04, 0.56, M.paper, 0, 0.1, 0.03); k.box(0.23, 0.915, 0.12, 0.44, 0.04, 0.56, M.paper, 0, 0.1, -0.03); k.cyl(0.9, 0.86, 0.1, 0.05, 0.04, 0.1, M.ink, 10); }); w.addBox(32, -105.6, 1.35, 0.62);
    // The house, drawn as Thole understood it: an ear
    plate(k, sign([], 900, 640, { border: true, bg: '#d8c49a', draw: (g) => { g.lineWidth = 3; g.strokeStyle = '#3a1d16'; g.beginPath(); for (let i = 0; i < 200; i++) { const t = i / 200, a = Math.PI + t * 1.81 * 6.283, r = 165 - t * 118; g.lineTo(640 + r * Math.cos(a), 300 + r * Math.sin(a)); } g.stroke(); g.strokeRect(300, 170, 150, 230); for (const x of [335, 375, 415]) { g.beginPath(); g.moveTo(x, 170); g.lineTo(x, 400); g.stroke(); } g.beginPath(); g.moveTo(90, 520); g.bezierCurveTo(140, 470, 210, 430, 375, 400); g.stroke(); g.beginPath(); g.ellipse(375, 110, 105, 56, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(480, 120); g.quadraticCurveTo(530, 180, 475, 300); g.stroke(); g.fillStyle = '#3a1d16'; g.font = 'italic 25px "IM Fell English", Georgia'; g.fillText('canal', 100, 560); g.fillText('ossicles', 330, 432); g.fillText('drum', 345, 118); g.fillText('cochlea', 600, 510); g.fillText('and here it does not hear', 560, 306); g.font = '30px "IM Fell English", Georgia'; g.fillText('We did not build a house. We uncovered one.', 180, 610); } }), 32, 2.0, -98.32, 1.7, 1.2, Math.PI);
    plane(sign([{ t: 'IIII', s: 150, c: '#c8703a' }, { t: 'then four, for dig, and she will. She will.', s: 28, i: true, c: '#c8703a' }], 512, 420, { bg: '#2c1b1a', stain: false }), 43.12, 1.35, -105, 1.1, 0.9, -Math.PI / 2, 0, M.salt);
    // A brother who completed his own entry
    const g = congregant('bow'); k.at(29.3, 0, -112.2, 2.6, () => k.add(g, M.salt)); w.addCircle(29.3, -112.2, 0.4);
  }
  { const k = K('slype'); for (let i = 0; i < 6; i++) k.box(26.2 - i * 0.05, 0.06, -58 + i * 3.4, 0.5, 0.05, 0.34, M.deal, i); k.box(6.4, 0.45, -37.2, 1.1, 0.06, 0.34, M.oak); for (const q of [-0.45, 0.45]) k.box(6.4 + q, 0.22, -37.2, 0.06, 0.44, 0.3, M.oakDark); w.addBox(6.4, -37.2, 0.55, 0.2); }
  { const k = K('junction'); plate(k, sign(PLATES.ante, 760, 300, { size: 32, border: true, bg: '#4a1016', fg: '#dcbf86' }), 29.02, 1.55, -62.42, 0.9, 0.355, -Math.PI / 2 - 0.55); }
  // ---- Cochlea: brass ribs, and the wires that carried it all inwards
  { const k = K('cochlea');
    for (let u = 0.02; u < 1.8; u += 0.045) { const a = sp(u), b = sp(u + 0.045); for (const s of [-0.5, 0, 0.5]) { const ax = Math.cos(a.yaw) * s, az = -Math.sin(a.yaw) * s; k.tube([[a.x + ax, a.y + 3.15 - Math.abs(s) * 0.4, a.z + az], [(a.x + b.x) / 2 + ax, (a.y + b.y) / 2 + 3.0 - Math.abs(s) * 0.4, (a.z + b.z) / 2 + az], [b.x + ax, b.y + 3.15 - Math.abs(s) * 0.4, b.z + az]], 0.018, M.brass, 5, 4); } }
    const pg = congregant('ears'); for (const u of [0.2, 0.68, 0.72, 1.2, 1.26, 1.7]) { const q = sp(u), s = u * 100 % 2 < 1 ? 1 : -1, off = q.w - 0.42; k.at(q.x + Math.cos(q.yaw) * s * off, q.y, q.z - Math.sin(q.yaw) * s * off, q.yaw + (s > 0 ? Math.PI / 2 : -Math.PI / 2), () => k.add(pg, M.salt)); w.addCircle(q.x + Math.cos(q.yaw) * s * off, q.z - Math.sin(q.yaw) * s * off, 0.3, q.y - 1, q.y + 2); }
  }
  // ---- Dead Room: felt wedges, and a wall that belongs to another place
  { const k = K('dead'), cone = new THREE.ConeGeometry(0.21, 0.42, 4, 1); cone.rotateY(Math.PI / 4);
    for (let r = 0; r < 9; r++) { const y = -5.8 + r * 0.4, n = 44; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, up = Math.max(0, (y + 3.4) / 1.8), R = 3.42 * Math.sqrt(Math.max(0.03, 1 - up * up)); if (Math.abs(a - (r % 2 ? 0 : 6.283)) < 0.0001) { /* seam */ } const da = Math.abs(((a + 3.1416) % 6.283) - 3.1416); if (da < 0.52 && y < -3.4) continue; const door = Math.abs(((a - 4.24 + 9.4248) % 6.283) - 3.1416); if (door < 0.34 && y < -3.6) continue; k.add(cone, (i + r) % 2 ? M.felt : M.feltDark, 53 + Math.cos(a) * R, y, -64 + Math.sin(a) * R, 0, -a + Math.PI / 2, 0, 1.12); k.add(cone, M.feltDark, 53 + Math.cos(a) * (R - 0.1), y, -64 + Math.sin(a) * (R - 0.1), Math.PI / 2, -a - Math.PI / 2, 0, 1); } }
    let s = 5; const R = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 95; i++) { const y = R() * 2.6, z = (R() - 0.5) * 3.4, q = 0.22 + R() * 0.34; k.add(new THREE.DodecahedronGeometry(q, 0), M.coal, 56.15 + R() * 0.35 - (2.6 - y) * 0.12, -6 + y, -64 + z, R() * 3, R() * 3, R() * 3, 1, 0.75, 1); }
    k.box(55.75, -4.7, -65.35, 0.2, 2.7, 0.2, M.deal, 0, 0, 0.06); k.box(55.75, -4.7, -62.65, 0.2, 2.7, 0.2, M.deal, 0, 0, -0.05); k.box(55.72, -3.38, -64, 0.22, 0.22, 3.1, M.deal, 0, 0.05); w.addBox(56.3, -64, 0.55, 1.9);
    k.box(53, -5.985, -64, 4.6, 0.02, 4.6, M.feltDark); k.box(52.4, -5.75, -64.9, 0.46, 0.5, 0.46, M.oakDark); w.addBox(52.4, -64.9, 0.25, 0.25, 0, -7, 0);
  }

  let n = 0; const jobs: Promise<unknown>[] = []; const tick = () => onProgress(++n / total);
  const total = [...kits.values()].filter((k) => !k.empty).length + signs.length;
  for (const k of kits.values()) if (!k.empty) jobs.push(w.addProps(k.build()).then(tick));
  for (const s of signs) jobs.push(w.addProps(s.g, makeMaterial('prop', { map: s.tex })).then(tick));
  await Promise.all(jobs);
}
function zoneId(x: number, z: number) { if (Math.hypot(x - 53, z + 64) < 4) return 'dead'; for (const q of ZONES) if (x >= q.box[0] && x <= q.box[1] && z >= q.box[2] && z <= q.box[3]) return q.id; return 'landing'; }
