import * as THREE from 'three';
import { audio, theme } from '../audio/engine';
import type { Voice } from '../audio/engine';
import { addEnding } from '../core/save';
import type { Ending } from '../core/save';
import { settings } from '../core/settings';
import { Kit, M } from '../render/kit';
import { makeMaterial, U } from '../render/materials';
import { FALL } from '../world/layout';
import type { V3 } from '../world/sdf';
import type { Game } from './game';
import { ease, mix } from './script';
import { T } from './story';

/** Authored moments. All of them use the same world, bodies and sound as play. */
export class Scenes {
  readonly cage: THREE.Group; hideHands = false; finaleOn = false; private groups: number[] = []; private last = -9; private listening = false; private verdict = ''; private look = new THREE.Vector3(); private gate: THREE.Mesh;
  constructor(private g: Game) {
    const m = makeMaterial('prop', { dynamic: true }); m.u.uDyn.value.setRGB(0.05, 0.05, 0.06); const k = new Kit(); k.box(0, 0.03, 0, 2.7, 0.06, 2.7, M.deal); k.box(0, 2.72, 0, 2.7, 0.06, 2.7, M.iron);
    for (const [x, z] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]] as const) k.box(x, 1.36, z, 0.09, 2.7, 0.09, M.iron); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) k.cyl(s * 1.3, 1.36, -1.15 + i * 0.29, 0.012, 0.012, 2.6, M.iron, 5); for (let i = 0; i < 9; i++) k.cyl(-1.15 + i * 0.29, 1.36, 1.3, 0.012, 0.012, 2.6, M.iron, 5); k.box(0, 1.1, 1.28, 2.6, 0.06, 0.05, M.oak); k.cyl(0, 20, 0, 0.03, 0.03, 34, M.iron, 6);
    const gk = new Kit(); for (let i = 0; i < 11; i++) gk.cyl(-1.2 + i * 0.24, 1.36, -1.3, 0.011, 0.011, 2.6, M.iron, 5); for (const y of [0.3, 1.36, 2.4]) gk.box(0, y, -1.3, 2.5, 0.04, 0.03, M.brass); this.gate = new THREE.Mesh(gk.build(), m); this.cage = new THREE.Group(); this.cage.add(new THREE.Mesh(k.build(), m), this.gate); this.cage.position.set(0, 0, 5.3); this.cage.visible = false; g.pipe.scene.add(this.cage);
  }
  private get cam() { return this.g.pipe.camera; } private get S() { return this.g.script; } private get L() { return this.g.pipe.look; }
  private aim(x: number, y: number, z: number, roll = 0) { this.cam.lookAt(this.look.set(x, y, z)); this.cam.rotateZ(roll); }
  private begin() { this.g.cine = true; this.g.player.frozen = true; this.g.player.pull.k = this.g.player.pull.walk = 0; this.g.ui.quiet(); }
  /** Hand the camera back exactly where it is. */
  private end() { const e = new THREE.Euler().setFromQuaternion(this.cam.quaternion, 'YXZ'), p = this.g.player; p.yaw = e.y; p.pitch = Math.max(-1.4, Math.min(1.4, e.x)); p.vel.set(0, 0, 0); p.frozen = false; this.g.cine = false; this.L.uBars.value = 0; this.g.input.clear(); this.g.input.enabled = true; this.g.ui.dot(true); }
  private async card(html: string, sec: number, cls = '') { this.g.ui.card(html, cls); await this.S.wait(sec); this.g.ui.card(null); await this.S.wait(0.9); }

  title() {
    const g = this.g; g.player.teleport(0, -90, 0); g.player.lampK = 0.0; g.save.flags = {}; g.save.cp = 'landing'; g.level.apply(); this.L.uDof.value.set(16, 0.35); this.finaleOn = false;
    void this.S.run(async () => { this.L.uFade.value = 1; for (;;) await this.S.wait(1e6, () => { const t = g.time; this.L.uFade.value = Math.max(0, this.L.uFade.value - 0.006); this.cam.position.set(0.5 + Math.sin(t * 0.045) * 0.9, 1.35 + Math.sin(t * 0.07) * 0.12, -89.6 - Math.sin(t * 0.03) * 1.5); this.aim(-3.6 + Math.sin(t * 0.05) * 0.5, 3.5, -118); }); });
  }

  // ================================================================ opening
  async opening() {
    const g = this.g, S = this.S, L = this.L; g.toTitleQuiet(); g.mode = 'play'; this.finaleOn = false; this.begin(); g.level.apply(); this.hideHands = true; const cam = this.cam; let st: Voice | null = null, lift: Voice | null = null;
    const ok = await S.run(async () => {
      L.uFade.value = 1; g.player.teleport(0, 5.3, 0); g.player.lampK = 0; audio.duck(1); st = audio.play('static', { inner: true, gain: 0.35, loop: true });
      g.ui.hintRaw('Esc to go straight down'); await this.card('<i>Harrow Deep. 11 November 1953.</i>', 3.2);
      audio.say('Quiet on the line. Everybody quiet.', { pitch: 104, rate: 1.1 }, { inner: true, gain: 0.5, lowpass: 2200 }); await this.card('“Quiet on the line. Everybody quiet.”', 3.4);
      st?.setGain(0.25, 0.8); await S.wait(1.2); for (const [t, n] of [[0, 3], [1.9, 1], [2.95, 2]] as const) for (let i = 0; i < n; i++) audio.play('knock_coal', { pos: [cam.position.x - 5, cam.position.y, cam.position.z], gain: 0.55, delay: t + i * 0.42, lowpass: 420, wet: 0 }); await S.wait(5.4);
      audio.say('Anything, Miss Vesterling?', { pitch: 104, rate: 1.05 }, { inner: true, gain: 0.5, lowpass: 2200 }); await this.card('“Anything, Miss Vesterling?”', 2.6); await S.wait(1.6);
      audio.say('Nothing.', { pitch: 196, rate: 0.8, breath: 0.4 }, { inner: true, gain: 0.5, lowpass: 2600 }); await this.card('“Nothing.”', 2); st?.stop(0.05); await S.wait(1.4);
      // Going down
      this.cage.visible = true; const Y = 31.5; this.gate.position.y = 0; this.cage.position.y = Y; lift = audio.play('lift', { inner: true, gain: 0.55, loop: true }); g.player.lampK = 1; this.hideHands = false; g.ui.card('<i>Low Quill. 3 February 1958.</i>', 'low'); L.uBars.value = 1;
      const thoughts: [number, () => void][] = [[0.14, () => g.ui.card(null)], [0.22, () => g.ui.think('They sent me a wax cylinder, from here, with my name on it.', 5)], [0.47, () => g.ui.think('It is a woman’s voice. She says she is Maud Vesterling, and that she is behind the wall.', 6)], [0.76, () => g.ui.think('The label says 1931. It is my voice.', 5)]]; let ti = 0;
      await S.wait(23, (k) => { const e = k < 0.94 ? k * 1.0 : 0.94 + (1 - (1 - (k - 0.94) / 0.06) ** 2) * 0.06, y = Y * (1 - e), j = Math.sin(g.time * 23) * 0.006 + Math.sin(g.time * 7) * 0.008; this.cage.position.y = y; cam.position.set(0.12, y + 1.58 + j, 5.55); g.player.pos.set(0, y, 5.3); L.uFade.value = Math.max(0, 1 - k * 9); const a = ease(Math.min(1, k * 1.15)); this.aim(mix(1.4, 0, a), y + mix(3.1, 1.5, a) + j, mix(4.3, 2, a), Math.sin(g.time * 0.9) * 0.012); while (ti < thoughts.length && k >= thoughts[ti]![0]) thoughts[ti++]![1](); });
      lift?.stop(0.4); audio.play('clank', { gain: 0.9, wet: 1.2 }); g.player.shake(0.6); await S.wait(1.3); audio.play('clank', { gain: 0.4, rate: 1.6, wet: 1 }); await S.wait(1.5, (k) => { this.gate.position.y = ease(k) * 2.5; }); await S.wait(0.4, (k) => { L.uBars.value = 1 - k; });
    });
    (st as Voice | null)?.stop(0.1); (lift as Voice | null)?.stop(0.3); this.hideHands = false; if (!ok) return; g.ui.card(null); g.ui.hintRaw(null); L.uFade.value = 0; L.uBars.value = 0; this.cage.visible = true; this.cage.position.y = 0; this.gate.position.y = 2.5; g.player.teleport(0, 5.0, 0); g.player.lampK = 1; cam.rotation.set(0, 0, 0, 'YXZ'); this.end(); g.save.cp = 'landing'; g.persist(); g.chapters.enter('landing');
  }

  // ================================================================ deaths
  async death(kind: 'toll' | 'pew' | 'precentor'): Promise<boolean> {
    const g = this.g, S = this.S, L = this.L, cam = this.cam, p = g.player; this.begin(); audio.play('gasp', { inner: true, gain: 0.7 }); const from = cam.position.clone(), q0 = cam.quaternion.clone(), q1 = new THREE.Quaternion(), tmp = new THREE.Object3D();
    const face = (x: number, y: number, z: number, k: number) => { tmp.position.copy(cam.position); tmp.up.set(0, 1, 0); const mtx = new THREE.Matrix4().lookAt(cam.position, new THREE.Vector3(x, y, z), tmp.up); q1.setFromRotationMatrix(mtx); cam.quaternion.slerpQuaternions(q0, q1, k); };
    return S.run(async () => {
      if (kind === 'toll') {
        const t = g.toll; t.state = 'script'; this.hideHands = true; const sx = t.pos.x, sz = t.pos.z; t.setMouth(2.05); audio.play('toll_ring', { pos: t.mid, gain: 1, wet: 1, ref: 8 }); g.sound.wave(t.mid, 24, 'body', 40, 0.5);
        // It stands up over you, and then it kneels.
        await S.wait(1.7, (k, dt) => { const e = ease(k); t.pos.x = mix(sx, p.pos.x, e); t.pos.z = mix(sz, p.pos.z, e); void dt; cam.position.set(from.x, mix(from.y, p.pos.y + 0.95, e), from.z); face(from.x + 0.001 + (sx - from.x) * (1 - e) * 0.4, p.pos.y + 3.2, from.z + 0.12 + (sz - from.z) * (1 - e) * 0.4, Math.min(1, k * 1.8)); L.uVig.value = 1; g.pipe.exposureBias = 1 - e * 0.5; p.lampK = 1 - e * 0.6; });
        audio.play('toll_listen', { inner: true, gain: 0.8 }); t.setMouth(0.02); await S.wait(1.5, (k) => { cam.position.y = mix(p.pos.y + 0.95, p.pos.y + 0.3, ease(k)); L.uFade.value = Math.max(0, k * 1.6 - 0.6); }); audio.duck(0.05, 0.1); audio.play('bell_over', { inner: true, gain: 1 }); L.uFade.value = 1; await S.wait(2.4); audio.duck(1, 0.5);
      } else if (kind === 'pew') {
        const c = g.flock.list.reduce((a, b) => (Math.hypot(a.x - p.pos.x, a.z - p.pos.z) < Math.hypot(b.x - p.pos.x, b.z - p.pos.z) ? a : b)); for (let i = 0; i < 7; i++) audio.play('grind', { gain: 0.8, delay: i * 0.33, variants: 4, wet: 0.5, rate: 0.7 });
        await S.wait(1.3, (k) => face(c.x, p.pos.y + 1.55, c.z, ease(Math.min(1, k * 1.5)))); await S.wait(3, (k) => { cam.position.y = mix(from.y, p.pos.y + 1.02, ease(k)); L.uSalt.value = ease(k) * 1.25; }); await S.wait(1.4, (k) => { L.uFade.value = k; });
      } else {
        const h = g.precentor; await S.wait(2.3, (k) => { const m = h.mouth; h.pos.x += (p.pos.x - h.pos.x) * 0.012; h.pos.z += (p.pos.z - h.pos.z) * 0.012; face(m[0], m[1] - 0.1, m[2], ease(Math.min(1, k * 2))); L.uWarp.value = 1 + k; this.cam.fov = settings.fov * (1 - 0.35 * ease(k)); this.cam.updateProjectionMatrix(); }); g.precentor.hide(); audio.play('gasp', { inner: true, gain: 1, rate: 0.6 }); L.uFade.value = 1; await S.wait(1.6);
      }
    });
  }

  // ================================================================ the Precentor, paid in full
  async shatter() {
    const g = this.g, S = this.S, h = g.precentor; this.begin(); h.active = false; h.compel = 0; const q0 = this.cam.quaternion.clone(), m0 = h.mouth, q1 = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(this.cam.position, new THREE.Vector3(m0[0], m0[1] - 0.5, m0[2]), new THREE.Vector3(0, 1, 0)));
    await S.run(async () => {
      await S.wait(1.4, (k) => { this.cam.quaternion.slerpQuaternions(q0, q1, ease(k)); this.L.uBars.value = k; }); g.toll.remove(); audio.play('gasp', { pos: m0, gain: 1.4, rate: 0.42, wet: 1.4 }); g.ui.voice('Osric Thole', 'Oh.', true, 3); audio.say('Oh.', { pitch: 74, rate: 0.35, breath: 0.6 }, { pos: m0, gain: 1.2, wet: 1.3, delay: 1.2 }); await S.wait(2.6);
      h.hide(); audio.play('shatter', { pos: m0, gain: 1.2, wet: 1.3 }); g.sound.wave(m0, 24, 'ante', 40, 1.5); for (let i = 0; i < 5; i++) g.dustFx.puff([m0[0], m0[1] - i * 0.42, m0[2]], 34, 0.7, 0.1); g.player.shake(0.5); await S.wait(2.2); g.ui.think('That was his word. That was all it was.', 5); await S.wait(1, (k) => { this.L.uBars.value = 1 - k; });
    }); h.hide(); this.L.uBars.value = 0; if (g.mode === 'play') this.end();
  }

  // ================================================================ the Dead Room
  knocked(coal: boolean) { if (!this.listening || !coal) return; const t = this.g.sound.time; if (t - this.last > 0.78 || !this.groups.length) this.groups.push(1); else this.groups[this.groups.length - 1]!++; this.last = t; }
  async deadRoom() {
    if (this.finaleOn) return; this.finaleOn = true; const g = this.g, S = this.S, wall: V3 = [FALL[0], FALL[1] + 0.6, FALL[2]]; this.verdict = ''; this.groups = []; this.listening = false; g.toll.remove(); g.sound.dead = true; g.sound.forgetAll(); const f0 = this.L.uFade.value;
    const say = (who: string, t: string, pitch: number, rate = 1) => { audio.say(t, { pitch, rate, breath: 0.35 }, { pos: wall, gain: 1.7, lowpass: 900, wet: 0, ref: 4 }); g.ui.voice(who, t, false, 4.2); };
    const ok = await S.run(async () => {
      await S.wait(1.2, (k) => { this.L.uFade.value = f0 * (1 - k); }); g.level.doors.get('g4')!.set(false); await S.wait(4.5); audio.setDeaf(0, 5); await S.wait(3); g.think(T.dead, 6); await S.wait(7.5); g.think(T.dead2, 5); await S.wait(7);
      say('Behind the coal', 'Quiet on the line. Everybody quiet.', 104, 1.1); await S.wait(6); say('Behind the coal', 'Go ahead, Miss Vesterling. Forty-five seconds.', 104, 1.05); await S.wait(6.2); g.think('The left ear to the rock. I am on the other side of it. I am right there.', 6); await S.wait(6.5);
      this.listening = true; g.ui.hint('hintKnock', 6); audio.play('breath', { pos: wall, gain: 0.9, lowpass: 900, wet: 0 }); let t = 0, b = 6, h1 = false;
      while (t < 45 && !this.verdict) { await S.wait(0.1); t += 0.1; b -= 0.1; if (b < 0) { b = 5 + Math.random() * 3; audio.play('breath', { pos: wall, gain: 0.8, lowpass: 900, wet: 0, rate: 1.1 }); } if (t > 15 && !h1 && !this.groups.length) { h1 = true; g.think('She is listening. She is so frightened that she will hear something.', 6); }
        if (this.groups.length && g.sound.time - this.last > 1.7) { const s = this.groups.join(''); if (s === '312') this.verdict = 'paid'; else if (s === '214') this.verdict = 'unsaid'; else { this.groups = []; g.think('That is not what she heard.', 4); } } else if (this.groups.length) t = Math.min(t, 43); }
      this.listening = false; if (!this.verdict) this.verdict = 'arrears'; this.begin();
      await S.wait(1.4); if (this.verdict !== 'unsaid') { say('Behind the coal', 'Anything, Miss Vesterling?', 104, 1.05); await S.wait(4.4); say('Yourself, at forty-one', this.verdict === 'paid' ? '… Nothing.' : 'No. Nothing at all.', 196, 0.8); await S.wait(4); }
      if (this.verdict === 'paid') await this.paid(); else if (this.verdict === 'arrears') await this.arrears(); else await this.unsaid(say);
    }); if (!ok) this.listening = false;
  }
  private async face(x: number, y: number, z: number, sec: number, to?: V3) { const q0 = this.cam.quaternion.clone(), p0 = this.cam.position.clone(), p1 = to ? new THREE.Vector3(...to) : p0, q1 = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(p1, new THREE.Vector3(x, y, z), new THREE.Vector3(0, 1, 0))); await this.S.wait(sec, (k) => { this.cam.position.lerpVectors(p0, p1, ease(k)); this.cam.quaternion.slerpQuaternions(q0, q1, ease(k)); }); }

  // ---- PAID
  private async paid() {
    const g = this.g, S = this.S, t = g.toll, L = this.L; g.ui.think('I heard it, Teo. I heard it and I said nothing, and it was only me.', 7); await S.wait(7); g.level.doors.get('g4')!.set(true); await this.face(51.1, -4.6, -60, 2.6, [54.6, -4.5, -64.8]); L.uBars.value = 1;
    t.place(50.7, -58.7, Math.PI - 0.33, 'script', -6); t.setMouth(0.9); let a = false; await S.wait(6, (_, dt) => { if (!a) a = t.stroll(52.6, -62.7, 0.95, dt); }); theme('end', 0.42); t.setMouth(1.5); const L0 = this.cam.quaternion.clone(), q1 = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(this.cam.position, new THREE.Vector3(t.pos.x, -4.62, t.pos.z), new THREE.Vector3(0, 1, 0)));
    await S.wait(4, (k) => { this.cam.quaternion.slerpQuaternions(L0, q1, ease(k)); this.cam.fov = mix(settings.fov, 44, ease(k)); this.cam.updateProjectionMatrix(); L.uDof.value.set(2.6, 0.6 * k); }); g.ui.think('It is wearing my coat.', 5); await S.wait(6); g.ui.think('It can stop looking now.', 5); t.setMouth(0.03); audio.play('groan', { pos: t.mid, gain: 0.8, wet: 0 }); await S.wait(4.2); audio.play('crumble', { pos: t.mid, gain: 0.8, wet: 0 }); for (let i = 0; i < 6; i++) g.dustFx.puff([t.pos.x, -5.8 + i * 0.28, t.pos.z], 40, 0.9, 0.2); t.remove(); await S.wait(3.4, (k) => { L.uFade.value = Math.max(0, k * 1.5 - 0.5); });
    await this.rise(false); await this.card('She heard birds in the left ear for the whole of that spring.', 5, 'dark'); await this.card('In March, before the water went in, she bought a wax cylinder<br>and put her mouth close to the horn.', 6, 'dark'); audio.say('It is Maud. I am behind the wall.', { pitch: 178, rate: 0.8, breath: 0.35 }, { inner: true, gain: 0.7, lowpass: 2600 }); await this.card('“It’s Maud. I’m behind the wall.”', 4.6, 'dark'); await this.card('Somebody had to have said it.', 4.4, 'dark'); await this.fin('paid', 'Paid', 'The entry is closed.');
  }
  private async rise(empty: boolean) {
    const g = this.g, S = this.S, L = this.L; L.uBars.value = 0; this.cage.visible = !empty; this.gate.position.y = 0; g.player.pos.set(0, 0, 5.3); this.cam.fov = settings.fov; this.cam.updateProjectionMatrix(); L.uDof.value.set(4, 0); audio.duck(1, 1); g.sound.dead = false; this.hideHands = true; const lift = audio.play('lift', { inner: true, gain: 0.35, loop: true }), wind = audio.play('wind', { inner: true, gain: 0.0001, loop: true }); L.uFadeC.value.setRGB(0, 0, 0); L.uFade.value = 1;
    await S.wait(15, (k) => { const y = 32 * k; this.cage.position.y = y; this.cam.position.set(0.1, y + 1.5, 5.4); this.aim(0.02, y + mix(1.8, 9, ease(k)), mix(2.2, 5.2, ease(k))); if (k < 0.1) L.uFade.value = 1 - k * 10; else if (k > 0.62) { L.uFadeC.value.setRGB(0.9, 0.87, 0.82); L.uFade.value = ease((k - 0.62) / 0.38); } else L.uFade.value = 0; g.pipe.exposureBias = 1 + k * 2; wind.setGain(9000 * Math.max(0, k - 0.5), 0.3); }); lift.stop(1.5); for (let i = 0; i < 9; i++) audio.play('bird', { pos: [this.cam.position.x - 4 + (i % 3), this.cam.position.y + 2, this.cam.position.z], gain: 0.3, delay: i * 2.7 + Math.random(), wet: 0 }); g.after(26, () => wind.stop(4));
  }

  // ---- IN ARREARS: the player walks it
  private async arrears() {
    const g = this.g, S = this.S, L = this.L, t = g.toll; g.ui.think('Then nobody made it. Then what did I hear?', 6); await S.wait(6.5); audio.play('unpaid', { inner: true, gain: 1 }); await S.wait(0.6, (k) => { L.uFade.value = k; }); await this.card('A sound was returned, and it was never made.', 4.5); await this.card('It leaves a hole the shape of a person.', 4);
    g.sound.dead = false; g.sound.forgetAll(); g.dim = 0; g.cine = true; g.level.doors.get('d2')!.set(true, true); g.level.doors.get('d1')!.set(true, true); t.place(0, -44.5, Math.PI, 'patrol'); t.drive = { x: 0, z: 0 }; g.player.frozen = true; g.player.lampK = 0; g.player.pos.set(0, 0, -44.5); this.hideHands = true; g.mode = 'toll'; g.input.clear(); g.input.enabled = true; audio.setDeaf(1, 0.1); let yaw = Math.PI, pitch = -0.12, done = false, lampOn = false; const ch = audio.play('hum', { inner: true, gain: 0.1, loop: true }); L.uSat.value = 0.4; g.ui.hint('hintMove', 7); g.after(9, () => g.ui.think('Something is missing. Every sound might be it.', 6)); let tk = 0;
    const her: V3 = [0.9, 0, -2.6]; await S.wait(2, (k) => { L.uFade.value = 1 - k; this.tollCam(yaw, pitch); });
    while (!done) await S.wait(0.35, (_, dt) => {
      if (g.mode !== 'toll') return; yaw -= g.input.mx * 0.0016 * settings.sens; pitch = Math.max(-0.9, Math.min(0.6, pitch - g.input.my * 0.0016 * settings.sens)); const f = +g.input.down('forward') - +g.input.down('back'), r = +g.input.down('right') - +g.input.down('left'), l = Math.hypot(f, r) || 1; t.drive = { x: (-Math.sin(yaw) * f + Math.cos(yaw) * r) / l, z: (-Math.cos(yaw) * f - Math.sin(yaw) * r) / l }; if (g.input.pressed('knock')) t.ring(0.7); this.tollCam(yaw, pitch);
      tk -= dt; if (tk < 0) { tk = 2.6; if (t.pos.z > -34) g.sound.emit({ what: 'later', snd: 'step_felt', pos: [her[0], 0.05, her[2]], loud: 3, gain: 0.8, variants: 4, wave: 9, keep: false }, 'live'); } if (t.pos.z > -30 && !lampOn) { lampOn = true; g.later.stand(her[0], her[2], 0); g.ui.think('There is somebody at the end with a lamp.', 6); } if (lampOn && Math.hypot(t.pos.x - her[0], t.pos.z - her[2]) < 2.6) done = true;
    }); ch.stop(0.2); t.drive = { x: 0, z: 0 }; g.input.enabled = false; audio.play('toll_ring', { inner: true, gain: 1 }); L.uFade.value = 1; g.later.hide(); t.remove(); await S.wait(3.6); await this.card('“It’s Maud,” it said. “I’m behind the wall.”', 5); await this.fin('arrears', 'In Arrears', 'The entry stays open.');
  }
  private tollCam(yaw: number, pitch: number) { const b = this.g.toll, s = Math.sin(yaw), c = Math.cos(yaw); this.cam.position.set(b.pos.x - s * 0.62, b.pos.y + b.mouth + 0.42 + Math.sin(this.g.time * 1.9) * 0.02, b.pos.z - c * 0.62); this.cam.rotation.set(pitch, yaw, Math.sin(this.g.time * 0.8) * 0.02, 'YXZ'); this.g.player.pos.set(b.pos.x, b.pos.y, b.pos.z); this.g.player.yaw = yaw; }

  // ---- UNSAID
  private async unsaid(say: (w: string, t: string, p: number, r?: number) => void) {
    const g = this.g, S = this.S, L = this.L; await S.wait(1.6); say('Yourself, at forty-one', 'That is dig. That is Teo’s. That is dig!', 200, 1.15); await S.wait(3.6); for (let i = 0; i < 6; i++) audio.say(['Here! Dig here!', 'Get the props up!', 'She has got them!'][i % 3]!, { pitch: 95 + i * 14, rate: 1.2 }, { pos: [FALL[0], FALL[1] + 0.6, FALL[2]], gain: 1.2, lowpass: 1100, wet: 0, delay: i * 0.5 }); g.ui.voice('Behind the coal', 'Here! Dig! Dig here!', false, 5); audio.play('crumble', { pos: [FALL[0], FALL[1], FALL[2]], gain: 1, wet: 0, delay: 1 }); g.player.shake(0.8); await S.wait(4.5); theme('end', 0.45); g.ui.think('That is not in the ledger. That is not in any ledger.', 6); L.uFadeC.value.setRGB(0.93, 0.9, 0.86);
    await S.wait(7, (k) => { U.uBleach.value = ease(k); g.dim = 1 + k * 2; g.pipe.exposureBias = 1 + k * 1.6; L.uFade.value = Math.max(0, k * 1.4 - 0.4); if (Math.random() < 0.05) g.player.shake(0.2); }); g.dim = 1; await this.rise(true); await this.card('Harrow Deep, 11 November 1953.<br>Eleven men brought up. One sounder, listening.', 6, 'dark'); await this.card('No one by the name of Vesterling<br>has ever been to Low Quill.', 5, 'dark'); await this.card('The visitors’ book has a single entry, and no name in it.<br><i>Somebody knocked.</i>', 6, 'dark'); await this.fin('unsaid', 'Unsaid', 'There was never an entry.');
  }
  private async fin(e: Ending, name: string, line: string) {
    const g = this.g, S = this.S; addEnding(e); this.L.uFade.value = 1; await S.wait(1.5, (k) => { this.L.uFadeC.value.multiplyScalar(1 - k * 0.12); }); this.L.uFadeC.value.setRGB(0, 0, 0); theme('title', 0.4); await this.card(`<div class="big">Antephon</div><br>${name}. <i>${line}</i>`, 9); this.hideHands = false; this.finaleOn = false; window.setTimeout(() => g.toTitle(), 0);
  }
}
