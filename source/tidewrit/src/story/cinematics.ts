import * as THREE from 'three';
import { smoothstep } from '../core/util.ts';

type V3 = [number, number, number];

export interface Shot {
  from: V3;
  to: V3;
  lookFrom: V3;
  lookTo: V3;
  dur: number;
  title?: string;
  caption?: string;
}

/** The arrival: four shots that say what this place is before the player is given their feet. */
export const INTRO: Shot[] = [
  { from: [-430, 70, 540], to: [-270, 38, 390], lookFrom: [-120, 0, 80], lookTo: [-70, 2, 10], dur: 10, title: 'TIDEWRIT', caption: 'On the Shelf the sea leaves twice a day. Everything anyone owns is whatever it leaves behind.' },
  { from: [-292, 8.5, 26], to: [-128, 7, 20], lookFrom: [-210, 4.4, -8], lookTo: [-50, 4.4, -8], dur: 9, caption: 'The houses stand on stilts. Rent is set by how often the floor gets wet.' },
  { from: [300, 26, 170], to: [372, 15, 118], lookFrom: [433, 4, 50], lookTo: [433, 5, 50], dur: 9, caption: 'The Sluice Bank keeps the Weir, issues the scrip, and holds the liens.' },
  { from: [26, 13, 46], to: [4, 6.4, 4], lookFrom: [-22, 5, 14], lookTo: [-14, 4.6, -4], dur: 9, caption: 'Your mother died owing four hundred marks. She left you the house, the debt, and her name — which here is a kind of money.' },
];

export const ENDING_SHOTS: Shot[] = [
  { from: [380, 16, 130], to: [470, 22, 150], lookFrom: [433, 3, 50], lookTo: [433, 4, 50], dur: 9 },
  { from: [-40, 30, 160], to: [-180, 18, 110], lookFrom: [-130, 4, -10], lookTo: [-160, 4, -10], dur: 9 },
];

/** Plays a list of camera moves, reporting captions as it goes. */
export class Cinematics {
  active = false;
  private shots: Shot[] = [];
  private index = 0;
  private t = 0;
  private done: () => void = () => {};
  private a = new THREE.Vector3();
  private b = new THREE.Vector3();
  onShot: (shot: Shot | null) => void = () => {};

  play(shots: Shot[], done: () => void): void {
    this.shots = shots;
    this.index = 0;
    this.t = 0;
    this.done = done;
    this.active = true;
    this.onShot(shots[0]);
  }

  skip(): void {
    if (!this.active) return;
    this.active = false;
    this.onShot(null);
    this.done();
  }

  /** Returns a 0..1 fade value for cutting between shots. */
  update(dt: number, cam: THREE.PerspectiveCamera): number {
    if (!this.active) return 0;
    const s = this.shots[this.index];
    this.t += dt;
    const k = smoothstep(0, 1, this.t / s.dur);
    cam.position.set(...s.from).lerp(this.a.set(...s.to), k);
    cam.lookAt(this.b.set(...s.lookFrom).lerp(this.a.set(...s.lookTo), k));
    const fade = Math.max(1 - smoothstep(0, 0.9, this.t), smoothstep(s.dur - 0.9, s.dur, this.t));
    if (this.t >= s.dur) {
      this.index++;
      this.t = 0;
      if (this.index >= this.shots.length) {
        this.active = false;
        this.onShot(null);
        this.done();
      } else this.onShot(this.shots[this.index]);
    }
    return fade;
  }
}
