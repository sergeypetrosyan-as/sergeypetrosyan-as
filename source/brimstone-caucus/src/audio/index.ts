// Audio engine: fully synthesized music and sfx on the Web Audio API.
//
//   track gains -> musicIn -> duck LP -> slow-mo LP -> duck gain -> music vol -+-> master -> limiter -> out
//   sfx patches ----------------------------------------------------> sfx vol -+
//   (both volumes and per-patch sends) -> convolver reverb -> master
import { MusicPlayer } from './music.ts';
import { SfxPlayer } from './sfx.ts';
import { makeImpulse, makeNoiseBuffer, makePluck, mulberry32 } from './synth.ts';
import type { Graph, PluckBuffer } from './synth.ts';
import type { AudioEngine, MusicTrack, SfxName, SfxOptions } from './types.ts';

export type { AudioEngine, MusicTrack, SfxName, SfxOptions } from './types.ts';

type Ctor = new () => AudioContext;

const OPEN = 20000;
const clamp01 = (v: number): number => (Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0);

/** Freezes a param at its current value so a new ramp starts without a jump. */
function hold(p: AudioParam, now: number): void {
  const h = p as unknown as { cancelAndHoldAtTime?: (t: number) => void };
  if (typeof h.cancelAndHoldAtTime === 'function') {
    h.cancelAndHoldAtTime(now);
  } else {
    const v = p.value;
    p.cancelScheduledValues(now);
    p.setValueAtTime(v, now);
  }
}

interface Core {
  ctx: AudioContext;
  master: GainNode;
  musicVol: GainNode;
  sfxVol: GainNode;
  sfxWet: GainNode;
  duckGain: GainNode;
  duckLp: BiquadFilterNode;
  slowLp: BiquadFilterNode;
  bend: ConstantSourceNode | null;
  music: MusicPlayer;
  sfx: SfxPlayer;
}

function build(volumes: { master: number; music: number; sfx: number }): Core | null {
  const w = window as unknown as { AudioContext?: Ctor; webkitAudioContext?: Ctor };
  const AC = w.AudioContext ?? w.webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();

  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -9;
  limiter.knee.value = 10;
  limiter.ratio.value = 8;
  limiter.attack.value = 0.004;
  limiter.release.value = 0.22;
  limiter.connect(ctx.destination);

  const master = ctx.createGain();
  master.gain.value = volumes.master;
  master.connect(limiter);

  const reverb = ctx.createConvolver();
  reverb.buffer = makeImpulse(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.9;
  reverb.connect(wet);
  wet.connect(master);

  // Music bus.
  const musicVol = ctx.createGain();
  musicVol.gain.value = volumes.music * 0.8;
  musicVol.connect(master);
  const musicSend = ctx.createGain();
  musicSend.gain.value = 0.34;
  musicVol.connect(musicSend);
  musicSend.connect(reverb);
  const duckGain = ctx.createGain();
  duckGain.connect(musicVol);
  const slowLp = ctx.createBiquadFilter();
  slowLp.type = 'lowpass';
  slowLp.frequency.value = OPEN;
  slowLp.Q.value = 0.5;
  slowLp.connect(duckGain);
  const duckLp = ctx.createBiquadFilter();
  duckLp.type = 'lowpass';
  duckLp.frequency.value = OPEN;
  duckLp.Q.value = 0.5;
  duckLp.connect(slowLp);

  // Sfx bus; per-patch reverb sends go through `sfxWet` so they follow the sfx volume too.
  const sfxVol = ctx.createGain();
  sfxVol.gain.value = volumes.sfx;
  sfxVol.connect(master);
  const sfxSend = ctx.createGain();
  sfxSend.gain.value = 0.14;
  sfxVol.connect(sfxSend);
  sfxSend.connect(reverb);
  const sfxWet = ctx.createGain();
  sfxWet.gain.value = volumes.sfx;
  sfxWet.connect(reverb);

  // Cents offset fed to every music oscillator: the tape-slowdown pitch sag.
  let bend: ConstantSourceNode | null = null;
  if (typeof ctx.createConstantSource === 'function') {
    bend = ctx.createConstantSource();
    bend.offset.value = 0;
    bend.start();
  }

  const plucks = new Map<number, PluckBuffer>();
  const pluckRng = mulberry32(0xb51a57);
  const graph: Graph = {
    ctx,
    noise: makeNoiseBuffer(ctx),
    reverb: sfxWet,
    pluckBuf(midi, bright) {
      const key = midi * 16 + Math.round(bright * 10);
      let b = plucks.get(key);
      if (!b) {
        b = makePluck(ctx, 440 * Math.pow(2, (midi - 69) / 12), bright, pluckRng);
        plucks.set(key, b);
      }
      return b;
    },
  };

  return {
    ctx, master, musicVol, sfxVol, sfxWet, duckGain, duckLp, slowLp, bend,
    music: new MusicPlayer(graph, duckLp, bend),
    sfx: new SfxPlayer(graph, sfxVol),
  };
}

export function createAudio(): AudioEngine {
  let core: Core | null = null;
  let failed = false;
  // State requested before unlock is replayed once the context exists.
  const volumes = { master: 0.9, music: 0.7, sfx: 0.9 };
  let track: MusicTrack = 'none';
  let scale = 1;

  const applyScale = (c: Core): void => {
    const now = c.ctx.currentTime;
    const s = Math.max(0.15, Math.min(2, scale));
    c.music.setScale(s);
    hold(c.slowLp.frequency, now);
    c.slowLp.frequency.setTargetAtTime(s >= 1 ? OPEN : 450 + 9000 * s * s, now, 0.09);
    if (c.bend) {
      // Half the true tape drop: clearly slowed, still in tune enough to stay musical.
      hold(c.bend.offset, now);
      c.bend.offset.setTargetAtTime(600 * Math.log2(s), now, 0.12);
    }
  };

  return {
    unlock() {
      if (failed) return;
      if (!core) {
        try {
          core = build(volumes);
        } catch {
          core = null;
        }
        if (!core) {
          failed = true;
          return;
        }
        applyScale(core);
        core.music.play(track);
      }
      if (core.ctx.state !== 'running') void core.ctx.resume().catch(() => undefined);
    },

    setVolumes(v) {
      volumes.master = clamp01(v.master);
      volumes.music = clamp01(v.music);
      volumes.sfx = clamp01(v.sfx);
      if (!core) return;
      const now = core.ctx.currentTime;
      core.master.gain.setTargetAtTime(volumes.master, now, 0.03);
      core.musicVol.gain.setTargetAtTime(volumes.music * 0.8, now, 0.03);
      core.sfxVol.gain.setTargetAtTime(volumes.sfx, now, 0.03);
      core.sfxWet.gain.setTargetAtTime(volumes.sfx, now, 0.03);
    },

    music(next: MusicTrack) {
      track = next;
      core?.music.play(next);
    },

    duck(amount, seconds) {
      if (!core) return;
      const a = clamp01(amount);
      const s = Math.max(0.05, seconds);
      const now = core.ctx.currentTime;
      hold(core.duckGain.gain, now);
      core.duckGain.gain.setTargetAtTime(1 - a, now, 0.03);
      core.duckGain.gain.setTargetAtTime(1, now + s, 0.25);
      hold(core.duckLp.frequency, now);
      core.duckLp.frequency.setTargetAtTime(OPEN * Math.pow(0.03, a), now, 0.04);
      core.duckLp.frequency.setTargetAtTime(OPEN, now + s, 0.3);
    },

    timeScale(next) {
      scale = Number.isFinite(next) && next > 0 ? next : 1;
      if (core) applyScale(core);
    },

    sfx(name: SfxName, opts?: SfxOptions) {
      if (!core || core.ctx.state !== 'running') return;
      core.sfx.play(name, opts);
    },
  };
}
