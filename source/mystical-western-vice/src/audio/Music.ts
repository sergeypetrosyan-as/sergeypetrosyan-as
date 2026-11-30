import { NOTE, type AudioCore } from './AudioCore';
import { MusicVoices } from './MusicVoices';
import { STATIONS } from './Stations';

export type MusicState = 'title' | 'explore' | 'tension' | 'combat' | 'radio' | 'silent';

type Layer = 'pad' | 'arp' | 'drums' | 'bass' | 'lead' | 'noir' | 'pulse';
const LAYERS: readonly Layer[] = ['pad', 'arp', 'drums', 'bass', 'lead', 'noir', 'pulse'];

/** Layer levels of the adaptive score per state. Radio and silence mute the score entirely. */
const MIX: Record<MusicState, Record<Layer, number>> = {
  title: { pad: 1, arp: 0.9, drums: 0.22, bass: 0, lead: 0, noir: 0, pulse: 0 },
  explore: { pad: 0.5, arp: 0, drums: 0, bass: 0, lead: 0, noir: 1, pulse: 0 },
  tension: { pad: 0.6, arp: 0.25, drums: 0, bass: 0, lead: 0, noir: 0.8, pulse: 1 },
  combat: { pad: 1, arp: 1, drums: 1, bass: 1, lead: 0.8, noir: 0, pulse: 0 },
  radio: { pad: 0, arp: 0, drums: 0, bass: 0, lead: 0, noir: 0, pulse: 0 },
  silent: { pad: 0, arp: 0, drums: 0, bass: 0, lead: 0, noir: 0, pulse: 0 },
};

// A minor → F → C → G.
const CHORDS = [
  { root: 45, tones: [57, 60, 64, 69] },
  { root: 41, tones: [53, 57, 60, 65] },
  { root: 48, tones: [55, 60, 64, 67] },
  { root: 43, tones: [55, 59, 62, 67] },
];
const ARP_ORDER = [0, 1, 2, 3, 2, 1, 2, 3, 0, 2, 1, 3, 2, 1, 3, 2];
const LEAD = [76, -1, 74, 72, -1, 69, -1, 72, 74, -1, -1, 76, 79, -1, 76, -1];
const BPM = 104;
const STEP = 60 / BPM / 4;
const FADE = 0.7;

/**
 * Adaptive score plus in-car radio. One layered A-minor piece is re-orchestrated
 * per game state by fading layer buses, so transitions always stay in time;
 * radio stations run on their own sequencer and bus.
 */
export class Music {
  readonly stationNames: readonly string[] = STATIONS.map((s) => s.name);
  private readonly voices: MusicVoices;
  private readonly layers: Record<Layer, GainNode>;
  private readonly layerLive: Record<Layer, number>;
  private readonly radioBus: GainNode;
  private readonly radioIn: BiquadFilterNode;
  private readonly echo: DelayNode;
  private running = false;
  private state: MusicState = 'title';
  private stationIndex = 0;
  private nextTime = 0;
  private step = 0;
  private radioNext = 0;
  private radioStep = 0;

  constructor(private readonly core: AudioCore) {
    const ctx = core.ctx;
    this.voices = new MusicVoices(core);
    const mk = () => {
      const g = ctx.createGain();
      g.gain.value = 0;
      g.connect(core.musicBus);
      return g;
    };
    this.layers = { pad: mk(), arp: mk(), drums: mk(), bass: mk(), lead: mk(), noir: mk(), pulse: mk() };
    this.layerLive = { pad: 0, arp: 0, drums: 0, bass: 0, lead: 0, noir: 0, pulse: 0 };

    // Tempo-synced dotted-eighth echo for the arp.
    this.echo = ctx.createDelay(1);
    this.echo.delayTime.value = (60 / BPM) * 0.75;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    const echoOut = ctx.createGain();
    echoOut.gain.value = 0.35;
    this.echo.connect(fb).connect(this.echo);
    this.echo.connect(echoOut).connect(this.layers.arp);

    // Radio: band-limited like a dashboard speaker.
    this.radioIn = ctx.createBiquadFilter();
    this.radioIn.type = 'highpass';
    this.radioIn.frequency.value = 170;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 5200;
    this.radioBus = ctx.createGain();
    this.radioBus.gain.value = 0;
    this.radioIn.connect(lp).connect(this.radioBus).connect(core.musicBus);
  }

  get station(): number {
    return this.stationIndex;
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.nextTime = this.core.now + 0.1;
    this.radioNext = this.nextTime;
    this.step = 0;
    this.applyMix();
  }

  stop(): void {
    this.running = false;
    const t = this.core.now;
    for (const l of LAYERS) this.layers[l].gain.setTargetAtTime(0, t, 0.1);
    this.radioBus.gain.setTargetAtTime(0, t, 0.1);
  }

  setState(state: MusicState): void {
    if (state === this.state) return;
    const wasRadio = this.radioOn;
    this.state = state;
    if (this.radioOn && !wasRadio) this.retune();
    this.applyMix();
  }

  setStation(index: number): void {
    const next = index < 0 ? -1 : Math.floor(index) % STATIONS.length;
    if (next === this.stationIndex) return;
    this.stationIndex = next;
    if (this.state === 'radio') {
      // Dial static between stations.
      this.core.noiseHit({ freq: 3200, q: 0.4, dur: 0.22, vol: 0.12, dest: this.core.musicBus });
      if (next >= 0) this.retune();
    }
    this.applyMix();
  }

  private get radioOn(): boolean {
    return this.state === 'radio' && this.stationIndex >= 0;
  }

  private retune(): void {
    this.radioStep = 0;
    this.radioNext = this.core.now + 0.25;
  }

  private applyMix(): void {
    if (!this.running) return;
    const t = this.core.now;
    const mix = MIX[this.state];
    for (const l of LAYERS) {
      this.layers[l].gain.setTargetAtTime(mix[l], t, FADE * 0.4);
      if (mix[l] > 0) this.layerLive[l] = Infinity;
      else if (this.layerLive[l] === Infinity) this.layerLive[l] = t + FADE * 2;
    }
    this.radioBus.gain.setTargetAtTime(this.radioOn ? 0.9 : 0, t, 0.25);
  }

  /** Lookahead scheduler; driven by the manager's timer. */
  tick(): void {
    if (!this.running) return;
    const horizon = this.core.now + 0.15;
    // If the tab was throttled, skip ahead rather than machine-gunning late notes.
    if (this.nextTime < this.core.now - 0.2) this.nextTime = this.core.now + 0.05;
    while (this.nextTime < horizon) {
      this.playStep(this.step, this.nextTime);
      this.nextTime += STEP;
      this.step = (this.step + 1) % 128;
    }
    if (!this.radioOn) return;
    const st = STATIONS[this.stationIndex];
    if (this.radioNext < this.core.now - 0.2) this.radioNext = this.core.now + 0.05;
    while (this.radioNext < horizon) {
      st.play(this.voices, this.radioStep, this.radioNext, this.radioIn);
      this.radioNext += st.stepDur;
      this.radioStep = (this.radioStep + 1) % st.steps;
    }
  }

  private on(layer: Layer, t: number): boolean {
    return t < this.layerLive[layer];
  }

  private playStep(step: number, t: number): void {
    const v = this.voices;
    const L = this.layers;
    const bar = Math.floor(step / 16) % 4;
    const s = step % 16;
    const chord = CHORDS[bar];

    if (this.on('drums', t)) {
      if (s % 4 === 0) v.kick(t, L.drums);
      if (s === 4 || s === 12) v.snare(t, L.drums);
      if (s % 2 === 1) v.hat(t, L.drums, s % 4 === 3 ? 0.06 : 0.034);
    }
    if (this.on('bass', t) && s % 2 === 0) v.bass(t, NOTE(chord.root - 12 + (s % 8 === 6 ? 12 : 0)), STEP * 1.8, L.bass);
    if (this.on('arp', t)) v.arp(t, NOTE(chord.tones[ARP_ORDER[s]] + 12), STEP * 0.9, L.arp, 0.06, this.echo);
    if (this.on('pad', t) && s === 0) v.pad(t, chord.tones, STEP * 16, L.pad);
    if (this.on('lead', t) && s % 2 === 0) {
      const phrase = Math.floor(step / 32) % 2;
      const n = LEAD[(Math.floor(step / 16) % 2) * 8 + s / 2];
      if (phrase === 1 && n > 0) v.lead(t, NOTE(n), STEP * 1.9, L.lead);
    }
    if (this.on('noir', t)) {
      // Sparse baritone figure: root, fifth, a chord tone, and a pickup every other bar.
      if (s === 0) v.pluck(t, NOTE(chord.root), STEP * 9, L.noir, 0.2);
      if (s === 6) v.pluck(t, NOTE(chord.root + 7), STEP * 6, L.noir, 0.13);
      if (s === 10) v.pluck(t, NOTE(chord.tones[(bar + 1) % 3]), STEP * 6, L.noir, 0.11);
      if (s === 14 && bar % 2 === 1) v.pluck(t, NOTE(chord.root + 10), STEP * 3, L.noir, 0.09);
      if (s === 8 && bar % 2 === 0 && Math.floor(step / 64) % 2 === 1) {
        v.slide(t, NOTE(chord.tones[1] + 12), NOTE(chord.tones[2] + 12), STEP * 14, L.noir, 0.045);
      }
    }
    if (this.on('pulse', t)) {
      if (s % 2 === 0) v.softBass(t, NOTE(chord.root - 12), STEP * 1.4, L.pulse, s % 8 === 0 ? 0.4 : 0.24);
      if (s === 0 || s === 3) v.kick(t, L.pulse, 0.5);
      if (s % 4 === 2) v.hat(t, L.pulse, 0.03);
    }
  }
}
