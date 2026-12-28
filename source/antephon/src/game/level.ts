import * as THREE from 'three';
import { audio } from '../audio/engine';
import { Kit, M } from '../render/kit';
import { makeMaterial } from '../render/materials';
import type { GameMaterial } from '../render/materials';
import type { V3 } from '../world/sdf';
import { FALL, sp } from '../world/layout';
import type { Collider } from '../world/world';
import type { Game } from './game';
import type { Noise } from './soundfield';
import { NICHES, PAPERS, T } from './story';

const S = Math.sin, C = Math.cos;
export class Door {
  readonly group = new THREE.Group(); open = 0; want = 0; private col: Collider; private nav = true; private mat: GameMaterial; private leaves: THREE.Object3D[] = []; private entry: { x: number; z: number; r: number; closed: boolean }; hold = 0; private lit = false;
  constructor(private g: Game, readonly id: string, readonly x: number, readonly y: number, readonly z: number, readonly ry: number, readonly hw: number, private h: number, private kind: 'slab' | 'oak' = 'slab') {
    this.mat = makeMaterial('prop', { dynamic: true });
    if (kind === 'slab') {
      const k = new Kit(), w = hw * 2 + 0.5; k.box(0, h / 2, 0, w, h, 0.42, M.saltWhite); for (const s of [-1, 1]) for (const y2 of [0.35, h * 0.72]) k.box(0, y2, s * 0.215, w, 0.09, 0.02, M.brass);
      for (const s of [-1, 1]) { let r = 0.34; const pts: [number, number, number][] = []; for (let i = 0; i < 34; i++) { const a = i * 0.36; pts.push([C(a) * r, 1.45 + S(a) * r, s * 0.225]); r *= 0.95; } k.tube(pts, 0.017, M.brass, 60, 5); } // an ear, or a snail
      const m = new THREE.Mesh(k.build(), this.mat); m.castShadow = m.receiveShadow = true; this.group.add(m);
    } else for (const s of [-1, 1]) { const k = new Kit(), w = hw + 0.12; k.box(-s * w / 2, h / 2, 0, w, h, 0.09, M.oakDark); for (const y2 of [0.45, 1.3, 2.2]) k.box(-s * w / 2, y2, 0.05, w * 0.86, 0.1, 0.03, M.brass); k.ball(-s * (w - 0.12), 1.15, 0.09, 0.045, M.brassBright); const p = new THREE.Group(); p.position.x = s * w; const m = new THREE.Mesh(k.build(), this.mat); m.castShadow = m.receiveShadow = true; p.add(m); p.userData.s = s; this.leaves.push(p); this.group.add(p); }
    this.group.position.set(x, y, z); this.group.rotation.y = ry; g.pipe.scene.add(this.group); this.col = g.world.addBox(x, z, hw + 0.3, 0.22, ry, y - 0.5, y + 3); this.entry = { x, z, r: hw + 0.2, closed: true }; g.world.doors.push(this.entry); g.world.setBlocked(x, z, Math.max(0.75, hw * 0.75), true);
  }
  set(open: boolean, now = false) {
    if (this.want === +open && !now) return; this.want = +open; if (now) { this.open = this.want; this.hold = 0; }
    else { audio.play(this.kind === 'oak' ? 'latch' : 'door', { pos: [this.x, this.y + 1, this.z], gain: 0.95, wet: 0.9, ref: 4 }); this.g.sound.emit({ what: 'door', snd: 'door', pos: [this.x, this.y + 0.5, this.z], loud: 8, quiet: true, keep: false }, 'world'); if (Math.hypot(this.x - this.g.player.pos.x, this.z - this.g.player.pos.z) < 9) this.g.player.shake(0.25); }
    if (this.nav !== !open) { this.nav = !open; this.entry.closed = !open; this.g.world.setBlocked(this.x, this.z, Math.max(0.75, this.hw * 0.75), !open); }
  }
  update(dt: number) {
    if (this.hold > 0) { this.hold -= dt; if (this.hold <= 0) this.set(false); }
    const sp2 = this.kind === 'oak' ? 1.3 : 0.5; this.open += Math.max(-dt * sp2 * 1.3, Math.min(dt * sp2, this.want - this.open)); const e = this.open * this.open * (3 - 2 * this.open);
    if (this.kind === 'slab') this.group.position.y = this.y - e * (this.h + 0.1) + (this.open > 0 && this.open < 1 ? S(this.g.time * 60) * 0.004 : 0); else for (const l of this.leaves) l.rotation.y = -(l.userData.s as number) * e * 1.75;
    this.col.on = this.open < 0.62; this.group.visible = this.kind === 'oak' || this.open < 0.995; if (!this.lit) { this.lit = true; this.relight(); }
  }
  private relight() { const c = new THREE.Color(), b = new THREE.Color(); for (const s of [-0.9, 0.9]) { this.g.world.lightAt(this.x + S(this.ry) * s, this.y + 1.5, this.z + C(this.ry) * s, c); if (c.r > b.r) b.copy(c); } this.mat.u.uDyn.value.copy(b).multiplyScalar(0.5); }
}

export class Horn {
  heardLive = -99; heardReturn = -99; glow = 0; private mat: GameMaterial; private bead: GameMaterial; mesh = new THREE.Group(); mute = false; private tint = new THREE.Color(1, 0.55, 0.2);
  constructor(private g: Game, readonly id: string, readonly pos: V3, readonly ry: number, readonly gold = false) {
    this.mat = makeMaterial('prop', { dynamic: true }); this.bead = makeMaterial('prop', { dynamic: true }); const k = new Kit();
    k.lathe([[0.05, -0.22], [0.045, 0], [0.06, 0.12], [0.1, 0.22], [0.19, 0.31], [0.33, 0.37], [0.34, 0.38], [0.32, 0.375], [0.18, 0.3], [0.08, 0.2], [0.03, 0.05]], M.brassBright, 0, 0, 0, Math.PI / 2, 0, 0, 30); k.ring(0, 0, 0.375, 0.335, 0.014, M.brass); k.box(0, 0, -0.02, 0.3, 0.3, 0.06, M.oakDark); k.box(0, 0.4, 0, 0.09, 0.32, 0.05, M.brass);
    const b = new Kit().ball(0, 0.6, 0.02, 0.045, { ...M.amber, e: 2.5 }, 1, 14); k.ring(0, 0.6, 0.02, 0.06, 0.012, M.brass);
    const m = new THREE.Mesh(k.build(), this.mat); m.castShadow = true; this.mesh.add(m, new THREE.Mesh(b.build(), this.bead)); this.mesh.position.set(...pos); this.mesh.rotation.y = ry; g.pipe.scene.add(this.mesh); this.bead.u.uGlow.value = 0.04; void this.tint;
  }
  private lit = false;
  near(p: V3, r = 2.3) { return Math.hypot(p[0] - this.pos[0], p[2] - this.pos[2]) < r; }
  update(dt: number) { if (!this.lit) { this.lit = true; this.g.world.lightAt(this.pos[0] + S(this.ry) * 0.6, this.pos[1] + 0.2, this.pos[2] + C(this.ry) * 0.6, this.mat.u.uDyn.value); } this.glow = Math.max(0, this.glow - dt * 0.55); this.bead.u.uGlow.value = 0.05 + this.glow * 1.6; }
  sing(gain = 0.7) { this.glow = 1; audio.play('horn_hear', { pos: this.pos, gain, wet: 0.9, ref: 4 }); }
}
interface Hollow { id: string; x: number; z: number; ry: number; hits: number; mesh: THREE.Mesh; mat: GameMaterial; col: Collider; open: boolean }
export interface Use { pos: V3; r: number; label: string; when: () => boolean; act: () => void; hold?: number; prog?: number }

export class Level {
  doors = new Map<string, Door>(); horns = new Map<string, Horn>(); hollows: Hollow[] = []; uses: Use[] = []; private reedMesh: THREE.Mesh; private fitMesh: THREE.Mesh; private stops: { id: string; m: THREE.Mesh; p: V3; ry: number }[] = []; private nicheBusy = 0;
  constructor(private g: Game) {
    const D = (id: string, x: number, y: number, z: number, ry: number, hw: number, h: number, k?: 'slab' | 'oak') => this.doors.set(id, new Door(g, id, x, y, z, ry, hw, h, k)); const q = Math.PI / 2;
    D('d1', 0, 0, -11.9, 0, 1.25, 3.2); D('d2', 0, 0, -40.6, 0, 1.2, 3.0, 'oak'); D('d3', 16.4, 0, -67, q, 0.75, 2.5); D('d4', 0, 0, -78, 0, 1.4, 3.4); D('n1', 17.6, 0, -110.97, q - 0.28, 1.35, 3.3); D('o1', 27.8, 0, -95.6, -0.21, 1.4, 3.3); D('g0', 30, 0, -64, q, 1.4, 3.2);
    [0.56, 1.1, 1.6].forEach((u, i) => { const p = sp(u); D('g' + (i + 1), p.x, p.y, p.z, p.yaw, 1.75, 3.6); }); D('g4', 51.0, -6, -59.7, -0.33, 0.95, 2.6);
    const H = (id: string, p: V3, ry: number, gold = false) => this.horns.set(id, new Horn(g, id, p, ry, gold)); H('h1', [2.25, 1.35, -10.45], 0); H('h2', [-20.25, 1.4, -53], q); H('h3', [-7, 1.4, -75.5], 0); H('h4', [7, 1.4, -75.5], 0);
    const HS = (id: string, u: number, s: number) => { const p = sp(u), off = (p.w - 0.18) * s; H(id, [p.x + C(p.yaw) * off, p.y + 1.35, p.z - S(p.yaw) * off], p.yaw - s * q, true); };
    HS('a1', 0.42, 1); HS('a2', 0.915, 1); HS('a3', 0.985, -1); HS('a4', 1.405, 1); HS('a5', 1.45, -1); HS('a6', 1.495, 1);
    this.hollow('s1', -18.6, -64.1, 0, 0.95); this.hollow('s2', -15.3, -100, q, 0.95); this.hollow('s3', 37.75, -105, q, 0.95);
    const dm = makeMaterial('prop', { dynamic: true }); g.world.lightAt(19, 1.2, -67.5, dm.u.uDyn.value); this.reedMesh = new THREE.Mesh(new Kit().box(0, 0, 0, 0.05, 0.012, 0.3, M.brassBright).box(0, 0.02, -0.1, 0.07, 0.03, 0.08, M.brass).build(), dm); this.reedMesh.position.set(19.75, 1.27, -66.75); this.reedMesh.rotation.y = 0.5; g.pipe.scene.add(this.reedMesh);
    const f2 = makeMaterial('prop', { dynamic: true }); this.fitMesh = new THREE.Mesh(new Kit().box(0, 0, 0.2, 0.05, 0.3, 0.012, M.brassBright).build(), f2); this.fitMesh.position.set(7, 1.4, -75.5); f2.u.uDyn.value.setRGB(0.4, 0.22, 0.1); g.pipe.scene.add(this.fitMesh);
    for (const [id, p, ry] of [['stopW', [-13.6, 1.25, -108.6], q], ['stopE', [13.6, 1.25, -96.8], -q], ['stopD', [0.9, 1.5, -117.62], 0]] as [string, V3, number][]) {
      const mt = makeMaterial('prop', { dynamic: true }); const k = new Kit(); if (id !== 'stopD') { k.box(0, -0.62, -0.06, 0.36, 1.25, 0.24, M.oakDark); k.box(0, 0.1, -0.02, 0.42, 0.42, 0.2, M.oak); } g.world.lightAt(p[0] + S(ry) * 0.6, p[1], p[2] + C(ry) * 0.6, mt.u.uDyn.value); const base = new THREE.Mesh(k.empty ? new THREE.BufferGeometry() : k.build(), mt); const kn = new THREE.Mesh(new Kit().cyl(0, 0, 0.06, 0.018, 0.018, 0.2, M.oak, 8, q).ball(0, 0, 0.18, 0.05, M.bone, 1, 12).build(), mt); const gr = new THREE.Group(); gr.add(base, kn); gr.position.set(...p); gr.rotation.y = ry; g.pipe.scene.add(gr); this.stops.push({ id, m: kn, p, ry }); if (id !== 'stopD') g.world.addCircle(p[0], p[2], 0.25);
    }
    this.fillUses(); g.sound.on((n) => this.heard(n));
  }
  private hollow(id: string, x: number, z: number, ry: number, hw: number) {
    const mat = makeMaterial('prop', { hollow: true }), k = new Kit(); k.frame.makeRotationY(ry).setPosition(x, 0, z); k.box(0, 1.2, 0, hw * 2, 2.5, 0.2, M.salt); for (let i = 0; i < 11; i++) k.box(S(i * 9.1) * hw * 0.8, 0.2 + (i / 11) * 2.2, 0, 0.3 + (i % 3) * 0.12, 0.22, 0.25 + (i % 4) * 0.02, M.salt);
    const m = new THREE.Mesh(k.build(), mat); this.g.world.group.add(m); this.g.world.lightAt(x + S(ry) * 0.7 * (id === 's2' ? 1 : -1), 1.4, z + C(ry) * 0.7 * (id === 's1' ? -1 : 1), mat.u.uDyn.value); this.hollows.push({ id, x, z, ry, hits: 0, mesh: m, mat, col: this.g.world.addBox(x, z, hw, 0.18, ry), open: false }); this.g.world.setBlocked(x, z, 0.8, true);
  }
  /** Distance along a ray to a closed door or walled-up opening. */
  solidHit(o: V3, d: V3, max: number): number { let best = Infinity; const slab = (x: number, z: number, ry: number, hw: number) => { const nx = S(ry), nz = C(ry), dn = d[0] * nx + d[2] * nz; if (Math.abs(dn) < 0.05) return; const t = ((x - o[0]) * nx + (z - o[2]) * nz) / dn - 0.22 / Math.abs(dn); if (t < 0 || t > max) return; const px = o[0] + d[0] * t - x, pz = o[2] + d[2] * t - z; if (Math.abs(px * nz - pz * nx) < hw + 0.2) best = Math.min(best, t); }; for (const q of this.doors.values()) if (q.open < 0.5) slab(q.x, q.z, q.ry, q.hw); for (const h of this.hollows) if (!h.open) slab(h.x, h.z, h.ry, 0.9); return best; }
  struckHollow(p: V3): boolean {
    const h = this.hollows.find((q) => !q.open && Math.hypot(q.x - p[0], q.z - p[2]) < 1.15); if (!h) return false; h.hits++; const g = this.g; g.once('hollow', () => g.think(T.hollow, 5));
    if (h.hits >= 3) { h.open = true; g.save.flags[h.id] = true; this.breakHollow(h); audio.play('crumble', { pos: [h.x, 1, h.z], gain: 1, wet: 0.7 }); g.sound.emit({ what: 'fall', snd: 'crumble', pos: [h.x, 0.6, h.z], loud: 16, quiet: true }, 'live'); g.dust([h.x, 1.1, h.z], 60); g.player.shake(0.4); g.persist(); } else g.dust([p[0], p[1], p[2]], 14); return true;
  }
  private breakHollow(h: Hollow) { h.mesh.visible = false; h.col.on = false; this.g.world.setBlocked(h.x, h.z, 0.8, false); }

  private fillUses() {
    const g = this.g, fl = () => g.save.flags;
    this.uses.push({ pos: [0, 1.15, -40.6], r: 2.1, label: 'Open', when: () => !fl().d2 && g.player.pos.z > -40.5, act: () => { fl().d2 = true; this.doors.get('d2')!.set(true); } });
    this.uses.push({ pos: [19.75, 1.25, -66.75], r: 1.7, label: 'Take the reed', when: () => !fl().reed, act: () => { fl().reed = true; audio.play('latch', { gain: 0.5, rate: 1.5 }); g.think(T.reed); g.checkpoint('reed'); g.after(10.5, () => { if (this.doors.get('d3')!.want === 0) g.think(T.shut, 5); }); } });
    this.uses.push({ pos: [16.9, 1.2, -67], r: 1.3, label: 'Lift the slab from inside', when: () => g.player.pos.x > 16.7 && g.player.pos.x < 20 && Math.abs(g.player.pos.z + 67) < 2 && this.doors.get('d3')!.want === 0, act: () => { const d = this.doors.get('d3')!; d.set(true); d.hold = fl().reed ? 0 : 9; } });
    this.uses.push({ pos: [7, 1.4, -75.3], r: 2, label: 'Fit the reed', when: () => !!fl().reed && !fl().fitted, act: () => { fl().fitted = true; this.horns.get('h4')!.sing(0.4); g.think(T.fitted, 6); g.persist(); } });
    this.uses.push({ pos: [7, 1.4, -75.3], r: 2, label: 'Look at the horn', when: () => !fl().reed, act: () => g.think(T.needReed) });
    for (const s of this.stops) this.uses.push({ pos: s.p, r: 1.75, label: 'Draw the stop', hold: 4, when: () => !fl()[s.id] && g.level.inNave(), act: () => { fl()[s.id] = true; g.sound.emit({ what: 'stop', snd: 'horn_hear', pos: s.p, loud: 17, gain: 0.9, rate: s.id === 'stopW' ? 0.75 : s.id === 'stopE' ? 0.89 : 1 }); if (fl().stopW && fl().stopE && fl().stopD) g.organ(); } });
    for (const p of PAPERS) if (p.pos) { if (p.id === 'cochlea') { const a = sp(0.62); p.pos = [a.x + C(a.yaw) * (a.w - 0.3), a.y + 1.3, a.z - S(a.yaw) * (a.w - 0.3)]; } this.uses.push({ pos: p.pos, r: 1.75, label: p.label!, when: () => true, act: () => g.read(p.id) }); }
    this.uses.push({ pos: [32, 0.95, -105.5], r: 2, label: 'Read the ledger', when: () => true, act: () => g.readLedger() });
  }
  inNave() { const p = this.g.player.pos; return p.z < -80 && Math.abs(p.x) < 15.5; }

  private heard(n: Noise) {
    if (n.what !== 'knock') return; const g = this.g, f = g.save.flags;
    for (const h of this.horns.values()) {
      if (h.gold || !h.near(n.pos)) continue; if (h.id === 'h4' && !f.fitted) continue;
      if (n.kind === 'live') { h.heardLive = n.t; h.glow = Math.max(h.glow, 0.35); if (h.id === 'h1' && !f.d1) g.think(T.hornWait, 6); if (h.id === 'h2' && !f.reed) g.once('timed', () => g.think(T.timed, 6)); }
      if (n.kind === 'return') {
        h.heardReturn = n.t; h.sing();
        if (h.id === 'h1' && !f.d1) { f.d1 = true; this.doors.get('d1')!.set(true); g.persist(); }
        if (h.id === 'h2' && !f.reed) { const d = this.doors.get('d3')!; d.set(true); d.hold = 9; }
      }
    }
    if (!f.d4 && f.fitted) { const a = this.horns.get('h3')!, b = this.horns.get('h4')!; if ((Math.abs(a.heardReturn - b.heardLive) < 1.4) || (Math.abs(b.heardReturn - a.heardLive) < 1.4)) { f.d4 = true; a.sing(1); b.sing(1); this.doors.get('d4')!.set(true); g.persist(); } }
    if (n.kind === 'live') for (const q of NICHES) if (Math.hypot(q.pos[0] - n.pos[0], q.pos[2] - n.pos[2]) < 1.35 && g.sound.time > this.nicheBusy) { this.nicheBusy = g.sound.time + 9; g.after(1.1, () => this.niche(q)); }
  }
  private niche(q: (typeof NICHES)[number]) {
    const g = this.g, p: V3 = [q.pos[0], 1.5, q.pos[2]]; g.sound.wave(p, 7, 'return', 8);
    if (q.id === 'maud') { let i = 0; for (const t of [0, 0.45, 0.9, 1.9, 2.9, 3.35]) g.after(t, () => g.sound.emit({ what: 'voice', snd: 'knock', pos: p, loud: 8, gain: 0.6, variants: 3, wave: 6 + (i++ % 2) }, 'echo')); }
    else if (!q.voice) audio.play('gasp', { pos: p, gain: 0.7, wet: 1.2, rate: 0.7 }); else { audio.say(q.text, q.voice, { pos: p, gain: 0.95, wet: 0.9, ref: 3 }); g.sound.emit({ what: 'voice', snd: '', pos: p, loud: 9, quiet: true, keep: false, wave: 0 }, 'echo'); }
    g.ui.voice(q.name, q.text); if (!g.save.niches.includes(q.id)) { g.save.niches.push(q.id); if (q.after) g.after(6.5, () => g.think(q.after!, 6)); }
  }
  /** Put every door and object where the save says it is. */
  apply() {
    const f = this.g.save.flags, o = (id: string, on: boolean) => this.doors.get(id)!.set(on, true), cp = this.g.save.cp; const past = (list: string[]) => list.includes(cp);
    o('d1', !!f.d1); o('d2', !!f.d2); o('d3', !!f.reed && cp !== 'reed'); o('d4', !!f.d4 && !past(['nave'])); o('n1', !!f.n1); o('o1', !!f.ledger); o('g0', !!f.slype); o('g1', !!f.g1); o('g2', !!f.g2); o('g3', !!f.g3); o('g4', !past(['dead']));
    for (const h of this.hollows) { h.hits = 0; if (f[h.id] && !h.open) { h.open = true; this.breakHollow(h); } else if (!f[h.id] && h.open) { h.open = false; h.mesh.visible = true; h.col.on = true; this.g.world.setBlocked(h.x, h.z, 0.8, true); } } for (const h of this.horns.values()) h.heardLive = h.heardReturn = -99;
  }
  update(dt: number) {
    for (const d of this.doors.values()) d.update(dt); for (const h of this.horns.values()) h.update(dt); const f = this.g.save.flags; this.reedMesh.visible = !f.reed; this.fitMesh.visible = !!f.fitted;
    for (const s of this.stops) { const u = this.uses.find((q) => q.pos === s.p)!; const k = f[s.id] ? 1 : (u.prog ?? 0); s.m.position.z += (k * 0.13 - s.m.position.z) * Math.min(1, dt * 8); }
  }
  /** What the player is close to and looking at. */
  focus(): Use | null {
    const p = this.g.player, h = p.head, f = p.forward; let best: Use | null = null, bs = 0.62;
    for (const u of this.uses) { const dx = u.pos[0] - h[0], dy = u.pos[1] - h[1], dz = u.pos[2] - h[2], d = Math.hypot(dx, dy, dz); if (d > u.r + 0.4 || !u.when()) continue; const c = (dx * f.x + dy * f.y + dz * f.z) / (d + 1e-4); if (c > bs) { bs = c; best = u; } } return best;
  }
}
export const nearFall = (p: V3) => Math.hypot(p[0] - FALL[0], p[2] - FALL[2]) < 2.4;
