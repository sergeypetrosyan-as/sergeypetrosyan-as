// The backdrop behind the menus: one cancer cell among healthy neighbours, T cells closing in.
import * as THREE from 'three';
import { makeCell } from '../bio/cells.ts';
import type { Cell } from '../bio/cells.ts';
import { makeAmbientMotes, makeBackdrop, makeLightShafts, makeMatrixFibers } from '../bio/environment.ts';
import { Rng } from '../core/util.ts';
import type { App, Backdrop } from '../engine/app.ts';
import { addLabLights, PropBag } from '../missions/kit.ts';

export function createMenuScene(app: App): Backdrop {
  const group = new THREE.Group(), bag = new PropBag(), rng = new Rng(7);
  const low = app.save.settings.quality === 'low';
  addLabLights(group, { key: 2.4, rim: 1.6, ambient: 0.6, rimColor: 0xff5a78 });
  group.add(bag.add(makeBackdrop({ top: 0x0a1a2c, bottom: 0x05070d, glow: 0x7a1830, radius: 140 })).group);
  const motes = bag.add(makeAmbientMotes({ count: low ? 250 : 600, radius: 22, color: 0x9fe6ff, size: 0.06, seed: 3 }));
  const web = bag.add(makeMatrixFibers({ radius: 9, count: low ? 40 : 80, color: 0x35566a, seed: 5 }));
  web.group.position.set(2, 0, -9); // behind the cells, never across the lens
  group.add(motes.group, web.group);
  const shafts = bag.add(makeLightShafts({ color: 0x6fd0ff, length: 30, count: 5 }));
  shafts.group.position.set(6, 16, -8); shafts.group.rotation.z = Math.PI * 0.92; group.add(shafts.group);

  const cells: { cell: Cell; spin: number; bob: number; base: THREE.Vector3 }[] = [];
  const put = (cell: Cell, x: number, y: number, z: number): Cell => {
    cell.group.position.set(x, y, z); group.add(cell.group); bag.add(cell);
    cells.push({ cell, spin: rng.range(-0.08, 0.08), bob: rng.range(0, 6), base: cell.group.position.clone() });
    return cell;
  };
  const hero = put(makeCell({ kind: 'cancer', radius: 2.2, seed: 11, detail: 2 }), 3.4, 0.1, 0);
  hero.state.markers = 1;
  for (let i = 0; i < (low ? 5 : 9); i++) {
    const a = rng.range(0, Math.PI * 2), r = rng.range(5.5, 11);
    put(makeCell({ kind: 'healthy', radius: rng.range(1.2, 1.6), seed: 20 + i, detail: 1 }), 3.4 + Math.cos(a) * r, rng.range(-3.5, 3.5), Math.sin(a) * r - 3);
  }
  const hunters: { cell: Cell; a: number; r: number; y: number; sp: number }[] = [];
  for (let i = 0; i < 4; i++) {
    const cell = makeCell({ kind: 'tcell', radius: 0.62, seed: 40 + i, detail: 1 });
    cell.state.markers = 1; cell.state.active = 0.6;
    group.add(cell.group); bag.add(cell);
    hunters.push({ cell, a: rng.range(0, Math.PI * 2), r: rng.range(3.4, 4.6), y: rng.range(-1.4, 1.6), sp: rng.range(0.12, 0.22) * (i % 2 ? 1 : -1) });
  }
  const look = new THREE.Vector3(0.4, 0.1, 0), pos = new THREE.Vector3();

  return {
    group, background: new THREE.Color(0x04070c), fog: new THREE.FogExp2(0x060b14, 0.028),
    update(dt, time) {
      for (const c of cells) { c.cell.group.rotation.y += c.spin * dt; c.cell.group.position.y = c.base.y + Math.sin(time * 0.3 + c.bob) * 0.18; }
      for (const h of hunters) {
        h.a += h.sp * dt;
        h.cell.group.position.set(hero.group.position.x + Math.cos(h.a) * h.r, h.y + Math.sin(time * 0.5 + h.a) * 0.3, Math.sin(h.a) * h.r);
        h.cell.group.lookAt(hero.group.position);
      }
      bag.update(dt, time);
      const a = Math.sin(time * 0.07) * 0.22;
      pos.set(Math.sin(a) * 11, 0.9 + Math.sin(time * 0.11) * 0.4, Math.cos(a) * 11);
      motes.follow(pos);
      app.rig.set(pos, look, 46);
      app.renderer.dof = true; app.renderer.focusDistance = pos.distanceTo(hero.group.position); app.renderer.aperture = 1.4;
    },
    dispose() { app.renderer.dof = false; app.renderer.aperture = 1; bag.dispose(group); },
  };
}
