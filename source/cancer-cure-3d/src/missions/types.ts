// The contract between the engine and a mission. A mission is a 3D scene plus an ordered list of
// steps; each step sets up something to look at or do, and reports its own progress.
import type * as THREE from 'three';
import type { AudioEngine } from '../audio/types.ts';
import type { CameraRig } from '../engine/camera.ts';
import type { Look, Quality, Renderer } from '../engine/renderer.ts';

export type MissionId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7';

/**
 * How solid the science behind a statement or a visual is. Shown as a badge on every panel.
 * established: standard, clinically used or textbook biology. experimental: under study, not proven.
 * theoretical: a proposed mechanism. simplified: a deliberate teaching simplification of something real.
 */
export type Evidence = 'established' | 'experimental' | 'theoretical' | 'simplified';

/** Something in the scene the player can click to fly to and read about. */
export interface Inspectable {
  /** Unique within the mission. Texts: `<mission>.info.<id>.name` and `<mission>.info.<id>.body`. */
  id: string;
  /** The picked object: any descendant mesh (or an InstancedMesh) counts as a hit. */
  object: THREE.Object3D;
  evidence?: Evidence;
  /** Camera distance when framed. Default: 3.2 × the object's bounding-sphere radius. */
  distance?: number;
  /** Where to look and where the label sits. Default: centre of the object's world bounds (for instanced meshes: the hit point). */
  anchor?: () => THREE.Vector3;
  /** Not pickable while this returns false. */
  enabled?: () => boolean;
  /** Hover / selection feedback, 0..1. */
  highlight?: (k: number) => void;
  onInspect?: () => void;
}

export type Control =
  | { kind: 'button'; id: string; /** i18n key */ label: string; primary?: boolean; enabled?: () => boolean; onPress: () => void }
  | { kind: 'slider'; id: string; label: string; min: number; max: number; step: number; value: number; format?: (v: number) => string; onChange: (v: number) => void }
  | { kind: 'choice'; id: string; label: string; options: { id: string; /** i18n key */ label: string }[]; value: string; onChange: (id: string) => void };

/** A live number in the instrument panel (e.g. "Tumour cells: 212"). */
export interface Readout { /** i18n key */ label: string; value: () => string; tone?: () => 'good' | 'warn' | 'bad' | 'neutral' }

export interface Step {
  /** Texts: `<mission>.steps.<id>.title`, `.text` (2–4 sentences of explanation), `.goal` (one imperative line: what to do). */
  id: string;
  evidence?: Evidence;
  /** Called when the step begins: move the camera, add inspectables, set controls. */
  enter?: () => void;
  update?: (dt: number, time: number) => void;
  /** 0..1. At 1 the player may continue. Must be reachable through the interactions the goal describes. */
  progress: () => number;
  /** Called when leaving the step (forward only): clean up controls/labels the step added. */
  exit?: () => void;
}

export interface QuizItem {
  /** Texts: `<mission>.quiz.<id>.q`, `.a0`…`.a{options-1}`, `.why` (explanation shown after answering). */
  id: string;
  options: number;
  correct: number;
}

export interface Mission {
  /** Everything the mission renders; the engine adds it to the scene and removes it afterwards. */
  group: THREE.Group;
  steps: Step[];
  quiz: QuizItem[];
  /** Initial camera placement. */
  home: { pos: THREE.Vector3; look: THREE.Vector3 };
  /** Free-camera limits: target stays within `bounds` of the origin; zoom between min and max distance. */
  bounds?: number; minDist?: number; maxDist?: number;
  look?: Partial<Look>;
  background?: THREE.Color;
  fog?: THREE.FogExp2 | null;
  /** Called every frame (after the current step's update). */
  update: (dt: number, time: number) => void;
  /** Free every geometry, material and texture the mission created. */
  dispose: () => void;
}

export interface LabelHandle { remove(): void; setVisible(v: boolean): void }

export interface MissionContext {
  readonly id: MissionId;
  readonly renderer: Renderer;
  readonly scene: THREE.Scene;
  readonly camera: CameraRig;
  readonly audio: AudioEngine;
  readonly quality: Quality;
  /** Translates a key of the game's namespace, e.g. t('m3.steps.bind.title'). */
  t: (key: string, vars?: Record<string, string | number>) => string;
  inspect: {
    add(i: Inspectable): void;
    remove(id: string): void;
    /** Has the player opened this one? */
    seen(id: string): boolean;
    /** How many of these ids (default: all registered so far) the player has opened. */
    count(ids?: string[]): number;
    /** Programmatically open one (flies the camera and shows the panel). */
    open(id: string): void;
  };
  /** Replaces the instrument panel's controls (empty array clears them). */
  controls(list: Control[]): void;
  /** Replaces the live readouts. */
  readouts(list: Readout[]): void;
  /** Floating annotation tied to a point in the scene. Text: the key as given (full key). */
  label(key: string, anchor: THREE.Object3D | (() => THREE.Vector3), opts?: { evidence?: Evidence; tone?: 'good' | 'warn' | 'bad' | 'neutral' }): LabelHandle;
  /** Narration subtitle at the bottom (full key). null hides it. */
  caption(key: string | null, seconds?: number): void;
  /** Before/after slider (keys for the two end labels). `onChange(k)` gets 0 = before … 1 = after. null removes it. */
  compare(cfg: { before: string; after: string; value?: number; onChange: (k: number) => void } | null): void;
  /** A slot for mission-specific DOM (e.g. a patient chart). null clears it. All text in it must come from t(). */
  panel(el: HTMLElement | null): void;
  /** Small transient notice (full key). */
  toast(key: string, tone?: 'good' | 'warn' | 'bad' | 'neutral'): void;
  /** Unlocks an achievement by id (texts `ach.<id>.name` / `ach.<id>.desc`); ignored if already earned. */
  achieve(id: string): void;
}

export type MissionFactory = (ctx: MissionContext) => Mission;
