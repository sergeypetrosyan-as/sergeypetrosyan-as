import type { Vector3 } from 'three';
import type { GameAudio } from '../../audio/audio';
import type { ParticleKind } from '../../engine/particles';
import type { Gums } from '../../models/gums';
import type { Instrument } from '../../models/instruments';
import type { Patient } from '../../models/patient';
import type { Tooth } from '../../models/tooth';
import type { Session } from '../session';
import type { ToolId } from '../types';

export interface Hit {
  kind: 'tooth' | 'gum' | 'tongue';
  /** Tooth under (or nearest to) the pointer. */
  fdi: number;
  tooth: Tooth;
  gums: Gums;
  /** Contact point in tooth space and in arch (mouth or jaw) space. */
  local: Vector3;
  arch: Vector3;
  world: Vector3;
  normal: Vector3;
}

/** A dial shown beside the pointer. `lo`..`hi` is the target zone, if any. */
export interface Gauge { label: string; value: number; lo?: number; hi?: number; warn?: boolean }

export interface ToolContext {
  readonly dt: number;
  readonly time: number;
  readonly session: Session;
  readonly patient: Patient;
  readonly audio: GameAudio;
  readonly instrument: Instrument;
  readonly perks: ReadonlySet<string>;
  /** Contact under the pointer, or null over empty space. */
  hit: Hit | null;
  /** Primary button held after starting on tissue. */
  readonly pressed: boolean;
  /** True only on the first frame of a press. */
  readonly started: boolean;
  readonly released: boolean;
  /** Pointer travel this frame in pixels. */
  readonly dx: number;
  readonly dy: number;
  /** Speed of the tip over the tissue in cm/s. */
  readonly stroke: number;

  // ---- outputs
  gauge: Gauge | null;
  /** 0..1 vibration of the instrument. */
  buzz: number;
  /** Overrides the point the tip rests on (world space). */
  anchor: Vector3 | null;
  /** Overrides the direction the instrument stands in (world space). */
  stand: Vector3 | null;
  spray(kind: ParticleKind, count: number, at?: Vector3): void;
  say(key: string, tone?: 'good' | 'bad' | 'info'): void;
  /** Records a misuse at most every few seconds. */
  mistake(kind: 'slip' | 'tool', key: string): void;
}

/** An instrument's behaviour. It edits tissue directly; treatments notice the result by measuring. */
export interface Tool {
  readonly id: ToolId;
  update(c: ToolContext): void;
  /** Called when the instrument is put down. */
  stop?(c: { patient: Patient }): void;
}
