/** Shared Web Audio graph: buses, reverb, master chain. Nothing here runs until `unlock()`. */

export interface Graph {
  ac: AudioContext;
  master: GainNode;
  /** Music buses (volume x duck), each behind its own duck low-pass. */
  musicDry: GainNode;
  musicWet: GainNode;
  musicLpDry: BiquadFilterNode;
  musicLpWet: BiquadFilterNode;
  sfxDry: GainNode;
  sfxWet: GainNode;
  /** Two seconds of white noise, shared by every noise voice. */
  noise: AudioBuffer;
}

export const clamp = (v: number, lo: number, hi: number): number =>
  Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : lo;

export const mtof = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

/** Disconnects nodes, tolerating ones that are already gone. */
export function release(nodes: readonly AudioNode[]): void {
  for (const n of nodes) {
    try { n.disconnect(); } catch { /* already disconnected */ }
  }
}

export function stopAll(srcs: readonly AudioScheduledSourceNode[]): void {
  for (const s of srcs) {
    try { s.stop(); } catch { /* never started or already stopped */ }
  }
}

export function createContext(): AudioContext | null {
  const g = globalThis as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  const Ctor = g.AudioContext ?? g.webkitAudioContext;
  if (!Ctor) return null;
  try {
    return new Ctor();
  } catch {
    return null;
  }
}

/** A long, dark, diffuse tail: "inside the body / deep underwater laboratory". */
function makeImpulse(ac: AudioContext, seconds: number): AudioBuffer {
  const sr = ac.sampleRate;
  const n = Math.max(1, Math.floor(sr * seconds));
  const buf = ac.createBuffer(2, n, sr);
  const pre = Math.floor(sr * 0.018);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let lp = 0;
    for (let i = pre; i < n; i++) {
      const x = i / n;
      const k = 0.55 - 0.47 * x; // the tail loses its highs as it decays
      lp += k * (Math.random() * 2 - 1 - lp);
      d[i] = lp * Math.pow(1 - x, 2.6);
    }
  }
  return buf;
}

function makeNoise(ac: AudioContext): AudioBuffer {
  const n = Math.floor(ac.sampleRate * 2);
  const buf = ac.createBuffer(1, n, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

export function buildGraph(ac: AudioContext): Graph {
  const master = ac.createGain();
  const comp = ac.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.knee.value = 24;
  comp.ratio.value = 3;
  comp.attack.value = 0.012;
  comp.release.value = 0.3;
  master.connect(comp);
  comp.connect(ac.destination);

  const reverb = ac.createConvolver();
  reverb.buffer = makeImpulse(ac, 3.4);
  const reverbReturn = ac.createGain();
  reverbReturn.gain.value = 0.85;
  reverb.connect(reverbReturn);
  reverbReturn.connect(master);

  const lowpass = (): BiquadFilterNode => {
    const f = ac.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 20000;
    f.Q.value = 0.5;
    return f;
  };

  const musicDry = ac.createGain();
  const musicWet = ac.createGain();
  const musicLpDry = lowpass();
  const musicLpWet = lowpass();
  musicDry.connect(musicLpDry);
  musicLpDry.connect(master);
  musicWet.connect(musicLpWet);
  musicLpWet.connect(reverb);

  const sfxDry = ac.createGain();
  const sfxWet = ac.createGain();
  sfxDry.connect(master);
  sfxWet.connect(reverb);

  return { ac, master, musicDry, musicWet, musicLpDry, musicLpWet, sfxDry, sfxWet, noise: makeNoise(ac) };
}
