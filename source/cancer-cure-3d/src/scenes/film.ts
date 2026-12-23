// The opening film: from outside a body, through the skin, along a blood vessel, into a cell's DNA,
// and out again to find a tumour. Five shots on one timeline; the camera is driven directly.
import * as THREE from 'three';
import { makeCell, makeSwarm } from '../bio/cells.ts';
import { makeAmbientMotes, makeBackdrop, makeHumanFigure, makeMatrixFibers, makeSkinLayers, makeVessel } from '../bio/environment.ts';
import { makeDna } from '../bio/molecules.ts';
import { easeInOut, lerp, Rng, smooth, span } from '../core/util.ts';
import type { App, Film } from '../engine/app.ts';
import { t } from '../i18n.ts';
import { addLabLights, PropBag } from '../missions/kit.ts';

const SHOTS = [0, 9, 14.5, 24, 34, 44] as const; // start time of each shot; the last value is the end

export function createFilm(app: App): Film {
  const group = new THREE.Group(), bag = new PropBag(), rng = new Rng(21);
  const low = app.save.settings.quality === 'low';
  const r = app.renderer, cam = app.rig;
  cam.bounds = 1e9; // the sets are far apart; the free-camera leash does not apply here
  const backdrop = bag.add(makeBackdrop({ top: 0x0b1c30, bottom: 0x030509, glow: 0x16405a, radius: 300 }));
  group.add(backdrop.group);
  const fog = new THREE.FogExp2(0x05090f, 0.02);

  // Shot 0 — the body (around the origin).
  const s0 = new THREE.Group(); group.add(s0);
  addLabLights(s0, { key: 1.6, rim: 1.2, ambient: 0.5, rimColor: 0x58c8ff });
  const body = bag.add(makeHumanFigure()); s0.add(body.group);

  // Shot 1 — skin (at x = 200).
  const s1 = new THREE.Group(); s1.position.set(200, 0, 0); group.add(s1);
  addLabLights(s1, { key: 2.2, rim: 1.0, ambient: 0.7, keyColor: 0xffe2d0, rimColor: 0xff8a70 });
  const skin = bag.add(makeSkinLayers()); s1.add(skin.group);

  // Shot 2 — the bloodstream (at x = 400).
  const s2 = new THREE.Group(); s2.position.set(400, 0, 0); group.add(s2);
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 30), new THREE.Vector3(2, 1, 18), new THREE.Vector3(-2, -1, 6), new THREE.Vector3(1, 1.5, -6), new THREE.Vector3(-1, 0, -18), new THREE.Vector3(0, -1, -30)]);
  const vessel = bag.add(makeVessel({ curve, radius: 3.2, cells: low ? 120 : 260, seed: 4 })); s2.add(vessel.group);
  const vesselLight = new THREE.PointLight(0xffb0a0, 60, 26, 1.6); s2.add(vesselLight, new THREE.HemisphereLight(0xff8a8a, 0x300810, 0.9));

  // Shot 3 — a healthy cell and its DNA (at x = 600).
  const s3 = new THREE.Group(); s3.position.set(600, 0, 0); group.add(s3);
  addLabLights(s3, { key: 2.3, rim: 1.4, ambient: 0.7 });
  const cell = bag.add(makeCell({ kind: 'healthy', radius: 2.4, seed: 5, detail: 2 })); s3.add(cell.group);
  for (let i = 0; i < 7; i++) { const n = bag.add(makeCell({ kind: 'healthy', radius: rng.range(1.6, 2.1), seed: 60 + i, detail: 1 })); const a = (i / 7) * Math.PI * 2; n.group.position.set(Math.cos(a) * 5.4, rng.range(-1.5, 1.5), Math.sin(a) * 5.4 - 2); s3.add(n.group); }
  const dna = bag.add(makeDna({ length: 7, turns: 5, radius: 0.45 })); dna.group.position.set(0, 40, 0); dna.group.rotation.z = Math.PI / 2; s3.add(dna.group);
  const dnaLight = new THREE.PointLight(0x7fd8ff, 30, 16, 1.5); dnaLight.position.set(0, 41.5, 3); s3.add(dnaLight);

  // Shot 4 — the tumour (at x = 800).
  const s4 = new THREE.Group(); s4.position.set(800, 0, 0); group.add(s4);
  addLabLights(s4, { key: 2.0, rim: 1.8, ambient: 0.55, rimColor: 0xff3a5c });
  const nT = low ? 220 : 520, nH = low ? 160 : 360;
  const tumour = bag.add(makeSwarm('cancer', nT, { radius: 0.5, seed: 9, nuclei: !low })); s4.add(tumour.group);
  const tissue = bag.add(makeSwarm('healthy', nH, { radius: 0.5, seed: 10 })); s4.add(tissue.group);
  const v = new THREE.Vector3();
  for (let i = 0; i < nT; i++) {
    const rr = Math.cbrt(rng.next()) * 5.2, th = rng.range(0, Math.PI * 2), ph = Math.acos(rng.range(-1, 1));
    v.set(Math.sin(ph) * Math.cos(th) * rr * 1.15, Math.cos(ph) * rr * 0.9, Math.sin(ph) * Math.sin(th) * rr);
    tumour.setTransform(i, v, rng.range(0.8, 1.5));
    const core = 1 - rr / 5.2; tumour.setTint(i, new THREE.Color().setHSL(0.95, 0.5, 0.62 - core * 0.3));
  }
  for (let i = 0; i < nH; i++) {
    const th = rng.range(0, Math.PI * 2), rr = rng.range(6.4, 15);
    // A bed of normal tissue below and behind the tumour, clear of the camera path.
    v.set(Math.cos(th) * rr, -3.2 - rng.next() * 3.5 - (rr - 6.4) * 0.12, Math.sin(th) * rr);
    tissue.setTransform(i, v, rng.range(0.7, 0.95));
  }
  tumour.commit(); tissue.commit();
  s4.add(bag.add(makeMatrixFibers({ radius: 10, count: low ? 60 : 140, color: 0x5a4658, seed: 8 })).group);
  const motes = bag.add(makeAmbientMotes({ count: low ? 200 : 500, radius: 18, color: 0xbfe8ff, size: 0.05, seed: 2 })); group.add(motes.group);

  const stages = [s0, s1, s2, s3, s4];
  let time = 0, shot = -1, done = false, mutated = false;
  const pos = new THREE.Vector3(), look = new THREE.Vector3(), tan = new THREE.Vector3(), tmp = new THREE.Vector3();
  const captions: [number, number, string][] = [[1.2, 8, 'film.c1'], [9.8, 14, 'film.c2'], [24.8, 29.5, 'film.c3'], [30.2, 34, 'film.c4'], [36.5, 43, 'film.c5']];
  let caption = '';

  const enter = (i: number): void => {
    shot = i;
    stages.forEach((s, k) => { s.visible = k === i; });
    r.flash(0x000000, 1);
    app.audio.sfx(i === 0 ? 'scan' : i === 4 ? 'pulse' : 'dive');
    app.audio.heartbeat(i === 0 ? 0 : i === 2 ? 72 : 60);
    if (i === 2) backdrop.setColors(0x3a0a12, 0x120306, 0x7a1420); else if (i === 4) backdrop.setColors(0x1a0c1c, 0x05050a, 0x6a1030); else backdrop.setColors(0x0b1c30, 0x030509, 0x16405a);
    fog.color.setHex(i === 2 ? 0x2a0509 : i === 4 ? 0x0c0610 : 0x05090f); fog.density = i === 2 ? 0.045 : i === 0 ? 0.004 : 0.02;
    if (i === 4) app.audio.music('tension');
  };

  return {
    group, background: new THREE.Color(0x030509), fog,
    get finished() { return done; },
    skip() { time = SHOTS[5]; },
    update(dt, clock) {
      if (done) return;
      time += dt;
      if (time >= SHOTS[5]) { done = true; app.ui.filmCaption(null); r.dof = false; r.aperture = 1; app.audio.heartbeat(0); return; }
      let i = 0; while (i < 4 && time >= SHOTS[i + 1]!) i++;
      if (i !== shot) enter(i);
      const k = span(time, SHOTS[i]!, SHOTS[i + 1]!), origin = stages[i]!.position;
      let fov = 44, focus = 6;
      if (i === 0) {
        // Slow orbit around the scan, then a plunge toward the chest.
        const a = -0.5 + k * 0.9, dive = easeInOut(span(k, 0.72, 1));
        body.setScan((time * 0.22) % 1);
        body.target.getWorldPosition(tmp);
        pos.set(Math.sin(a) * 3.6, 1.15, Math.cos(a) * 3.6).lerp(tmp.clone().add(new THREE.Vector3(0, 0, 0.12)), dive);
        look.set(0, 1.0, 0).lerp(tmp, smooth(span(k, 0.5, 0.9)));
        fov = lerp(40, 22, dive); focus = pos.distanceTo(look);
      } else if (i === 1) {
        skin.setPass(easeInOut(k));
        // The slab faces +Z; travel along −Z through the opening layers.
        pos.set(origin.x + Math.sin(k * 2) * 0.15, 0.1, lerp(4.2, -2.6, easeInOut(k))); look.set(origin.x, 0, pos.z - 3);
        fov = 52; focus = 2.2;
      } else if (i === 2) {
        const u = lerp(0.06, 0.9, k);
        vessel.at(u, pos, tan); vessel.at(Math.min(0.99, u + 0.05), look);
        pos.add(origin); look.add(origin); pos.y += Math.sin(clock * 0.9) * 0.25;
        vesselLight.position.copy(pos).sub(origin).addScaledVector(tan, 3);
        vessel.setFlow(1.2); vessel.setPulse(72);
        fov = 62; focus = 5;
      } else if (i === 3) {
        // Approach the cell, then cut inside to the helix.
        if (k < 0.5) {
          const q = easeInOut(k / 0.5);
          pos.set(origin.x + lerp(9, 2.6, q), lerp(2.5, 0.4, q), lerp(11, 4.2, q)); look.copy(origin);
          focus = pos.distanceTo(look); fov = 42;
        } else {
          const q = (k - 0.5) / 0.5;
          if (q > 0.45 && !mutated) { mutated = true; dna.mutate(0.5, 0xff3050); app.audio.sfx('dnaBreak'); r.flash(0xff2040, 0.25); cam.shake(0.5); }
          const a = q * 1.1 - 0.4;
          look.set(origin.x, 40, 0); pos.set(origin.x + Math.sin(a) * lerp(5, 2.6, q), 40 + 0.6, Math.cos(a) * lerp(5, 2.6, q));
          focus = pos.distanceTo(look); fov = 38;
          dna.group.rotation.x += dt * 0.25;
        }
      } else {
        const q = easeInOut(k), a = 0.6 - q * 0.9;
        pos.set(origin.x + Math.sin(a) * lerp(26, 13, q), lerp(7, 2.5, q), Math.cos(a) * lerp(26, 13, q)); look.set(origin.x, 0, 0);
        focus = pos.distanceTo(look) - 3; fov = 44;
        r.desatTarget = 0;
      }
      cam.set(pos, look, fov);
      r.dof = true; r.focusDistance = focus; r.aperture = i === 3 ? 2 : 1.2;
      motes.follow(pos);
      bag.update(dt, clock);
      let now = '';
      for (const c of captions) if (time >= c[0] && time < c[1]) now = c[2];
      if (now !== caption) { caption = now; app.ui.filmCaption(now ? t(now) : null); }
    },
    dispose() { r.dof = false; r.aperture = 1; r.desatTarget = 0; bag.dispose(group); },
  };
}
