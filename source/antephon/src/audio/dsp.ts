// Every sound in the game is computed here. No recordings.
let seed = 1931;
const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
const noise = () => rnd() * 2 - 1;
const TAU = Math.PI * 2;
export let SR = 44100;
export const setRate = (r: number) => { SR = r; };

const make = (sec: number) => new Float32Array(Math.ceil(sec * SR));
const norm = (b: Float32Array, peak = 0.9) => { let m = 1e-6; for (const v of b) m = Math.max(m, Math.abs(v)); for (let i = 0; i < b.length; i++) b[i]! *= peak / m; return b; };

/** Two-pole resonator. */
class Res {
  a = 0; b = 0; g = 0; y1 = 0; y2 = 0;
  constructor(f: number, bw: number) { this.set(f, bw); }
  set(f: number, bw: number) { const r = Math.exp((-Math.PI * bw) / SR); this.a = 2 * r * Math.cos((TAU * f) / SR); this.b = -r * r; this.g = (1 - r * r) * 0.5; }
  run(x: number) { const y = this.g * x + this.a * this.y1 + this.b * this.y2; this.y2 = this.y1; this.y1 = y; return y; }
}
class LP { y = 0; k: number; constructor(f: number) { this.k = 1 - Math.exp((-TAU * f) / SR); } set(f: number) { this.k = 1 - Math.exp((-TAU * f) / SR); } run(x: number) { return (this.y += (x - this.y) * this.k); } }

function modes(b: Float32Array, at: number, list: [number, number, number][], amp = 1) {
  const s = (at * SR) | 0;
  for (const [f, d, a] of list) { const ph = rnd() * 0.6; for (let i = s; i < b.length; i++) { const t = (i - s) / SR; const e = Math.exp(-t / d); if (e < 0.0006) break; b[i]! += Math.sin(TAU * f * t + ph) * e * a * amp; } }
}
function burst(b: Float32Array, at: number, len: number, f: number, amp: number, hp = 0) {
  const l = new LP(f), h = new LP(hp || 20), s = (at * SR) | 0, n = (len * SR) | 0;
  for (let i = 0; i < n && s + i < b.length; i++) { const e = Math.pow(1 - i / n, 2.4) * Math.min(1, i / 40); let v = l.run(noise()); if (hp) v -= h.run(v); b[s + i]! += v * e * amp; }
}

const VOW: Record<string, [number, number, number]> = { a: [760, 1220, 2550], e: [500, 1820, 2560], i: [310, 2200, 2960], o: [480, 860, 2450], u: [330, 780, 2300], y: [320, 1950, 2700] };

/** Speech with the words rubbed off: right rhythm, right mouth, wrong side of the wall. */
export function speak(text: string, o: { pitch?: number; rate?: number; breath?: number; shake?: number } = {}): Float32Array {
  const pitch = o.pitch ?? 120, rate = o.rate ?? 1, breath = o.breath ?? 0.25, shake = o.shake ?? 0.02;
  const seg: { k: 'v' | 'n' | 's' | 't' | '_'; f: [number, number, number]; d: number }[] = [];
  for (const c of text.toLowerCase()) {
    if (VOW[c]) seg.push({ k: 'v', f: VOW[c]!, d: 0.105 }); else if ('mnlrwgbdvjz'.includes(c)) seg.push({ k: 'n', f: [260, 1100 + (c.charCodeAt(0) % 5) * 160, 2300], d: 0.055 });
    else if ('sfhcx'.includes(c)) seg.push({ k: 's', f: [c === 's' ? 5200 : 2400, 0, 0], d: 0.07 }); else if ('tkpq'.includes(c)) seg.push({ k: 't', f: [c === 't' ? 3600 : 1700, 0, 0], d: 0.05 });
    else if (c === ' ') seg.push({ k: '_', f: [500, 1500, 2500], d: 0.045 }); else if ('.,?—;:'.includes(c)) seg.push({ k: '_', f: [500, 1500, 2500], d: c === ',' ? 0.24 : 0.46 });
  }
  const tot = seg.reduce((s, q) => s + q.d / rate, 0), b = make(tot + 0.5), r1 = new Res(500, 90), r2 = new Res(1500, 120), r3 = new Res(2500, 170), rn = new Res(3000, 1100);
  let i = 0, ph = 0, amp = 0, f = [500, 1500, 2500], drift = 0;
  seg.forEach((q, qi) => {
    const n = ((q.d / rate) * (0.85 + rnd() * 0.3) * SR) | 0, stress = rnd() < 0.3 ? 1.12 : 1;
    for (let k = 0; k < n && i < b.length; k++, i++) {
      const u = k / n, voiced = q.k === 'v' ? 1 : q.k === 'n' ? 0.5 : 0; amp += (voiced - amp) * 0.0022;
      if (voiced && k % 16 === 0) { for (let j = 0; j < 3; j++) f[j]! += (q.f[j]! - f[j]!) * 0.028; r1.set(f[0]!, 90); r2.set(f[1]!, 120); r3.set(f[2]!, 170); }
      drift += noise() * 0.0009; drift *= 0.9995;
      const p = pitch * stress * (1.12 - 0.26 * (qi / seg.length)) * (1 + drift + shake * Math.sin(i * TAU * 5.3 / SR));
      ph += p / SR; if (ph > 1) ph -= 1;
      const gl = (ph < 0.42 ? Math.sin((ph / 0.42) * Math.PI) ** 2 : 0) - 0.21, ex = (gl * (1 - breath) * 2.4 + noise() * breath * 0.6) * amp;
      let v = r1.run(ex) * 7 + r2.run(ex) * 6 + r3.run(ex) * 3.4;
      if (q.k === 's') { if (k === 0) rn.set(q.f[0], 1300); v += rn.run(noise()) * 1.5 * Math.sin(u * Math.PI); }
      if (q.k === 't') { if (k === 0) rn.set(q.f[0], 900); v += rn.run(u > 0.55 ? noise() * Math.exp(-(u - 0.55) * 14) : 0) * 3; }
      b[i] = v;
    }
  });
  return norm(b, 0.8);
}

function choir(sec: number, notes: number[], vow: string, o: { air?: number; wob?: number } = {}): Float32Array {
  const b = make(sec), vs = vow.split('').map((c) => VOW[c]!);
  for (const n of notes) for (let q = 0; q < 2; q++) {
    const det = 1 + (rnd() - 0.5) * 0.012, r = [new Res(500, 80), new Res(1200, 100), new Res(2500, 150)], sp = 0.11 + rnd() * 0.12, po = rnd() * TAU; let ph = rnd();
    for (let i = 0; i < b.length; i++) {
      const t = i / SR;
      if (i % 64 === 0) { const w = ((t / sec) * vs.length) % vs.length, a = vs[w | 0]!, c = vs[((w | 0) + 1) % vs.length]!, k = w % 1; for (let j = 0; j < 3; j++) r[j]!.set(a[j]! + (c[j]! - a[j]!) * k, 70 + j * 40); }
      ph += (n * det * (1 + (o.wob ?? 0.006) * Math.sin(TAU * (4.6 + q * 0.7) * t + po))) / SR; if (ph > 1) ph -= 1;
      const e = 0.55 + 0.45 * Math.sin(TAU * sp * t + po), x = (ph < 0.4 ? Math.sin((ph / 0.4) * Math.PI) : 0) - 0.25 + noise() * (o.air ?? 0.09);
      b[i]! += (r[0]!.run(x) * 6 + r[1]!.run(x) * 4 + r[2]!.run(x) * 2) * e;
    }
  }
  return norm(loopable(b), 0.8);
}
/** Crossfade the tail into the head so the buffer loops without a seam. */
function loopable(b: Float32Array, sec = 0.6): Float32Array {
  const n = (sec * SR) | 0, o = b.slice(0, b.length - n);
  for (let i = 0; i < n; i++) { const k = i / n; o[i] = b[i]! * Math.sqrt(k) + b[b.length - n + i]! * Math.sqrt(1 - k); }
  return o;
}

const G: Record<string, (v: number) => Float32Array> = {
  step_salt: () => { const b = make(0.34); burst(b, 0, 0.09, 380, 1.6); for (let i = 0; i < 16; i++) burst(b, 0.005 + rnd() * rnd() * 0.2, 0.012 + rnd() * 0.02, 2600 + rnd() * 5200, 0.35 + rnd() * 0.5, 900); return norm(b, 0.8); },
  step_felt: () => { const b = make(0.26); burst(b, 0, 0.13, 210, 2.2); burst(b, 0.02, 0.16, 900, 0.22, 300); return norm(b, 0.55); },
  step_dead: () => { const b = make(0.2); burst(b, 0, 0.09, 150, 2); return norm(b, 0.4); },
  step_brine: () => { const b = make(0.6); burst(b, 0, 0.32, 1500, 1, 350); for (let i = 0; i < 9; i++) { const s = (rnd() * 0.3 * SR) | 0, f0 = 380 + rnd() * 900, d = 0.02 + rnd() * 0.05; for (let k = 0; k < d * SR * 3 && s + k < b.length; k++) { const t = k / SR; b[s + k]! += Math.sin(TAU * (f0 + t * 5200) * t) * Math.exp(-t / d) * 0.13; } } return norm(b, 0.8); },
  knock: (v) => { const b = make(0.9), k = 1 + (v - 1) * 0.03; burst(b, 0, 0.012, 7000, 1.4); modes(b, 0, [[96 * k, 0.07, 1.5], [418 * k, 0.05, 0.8], [1130 * k, 0.035, 0.5], [1893 * k, 0.05, 0.28], [3240 * k, 0.08, 0.16], [5120 * k, 0.05, 0.07]]); return norm(b, 0.95); },
  knock_hollow: () => { const b = make(1.4); burst(b, 0, 0.014, 3500, 1); modes(b, 0, [[71, 0.34, 1.6], [143, 0.26, 1.1], [287, 0.16, 0.6], [611, 0.07, 0.3]]); return norm(b, 0.95); },
  knock_coal: () => { const b = make(0.5); burst(b, 0, 0.02, 2200, 1.3); modes(b, 0, [[78, 0.06, 1.7], [190, 0.045, 0.9], [520, 0.02, 0.3]]); return norm(b, 0.9); },
  crumble: () => { const b = make(2.6); burst(b, 0, 0.7, 260, 3); for (let i = 0; i < 90; i++) burst(b, rnd() * rnd() * 2.2, 0.02 + rnd() * 0.05, 700 + rnd() * 4200, 0.7 * rnd(), 200); return norm(b, 0.9); },
  shatter: () => { const b = make(4); burst(b, 0, 0.4, 500, 3); for (let i = 0; i < 150; i++) { const t = rnd() * rnd() * 3; modes(b, t, [[1400 + rnd() * 6200, 0.03 + rnd() * 0.12, 0.16 * (1 - t / 4)]]); burst(b, t, 0.03, 6000, 0.25, 1200); } return norm(b, 0.9); },
  toll_ring: () => { const b = make(6.5), f = 87; modes(b, 0, [[f * 0.5, 2.2, 0.7], [f, 1.9, 1], [f * 1.007, 1.8, 0.8], [f * 1.19, 1.5, 0.75], [f * 1.503, 1.1, 0.5], [f * 2.02, 1.0, 0.55], [f * 2.74, 0.7, 0.35], [f * 4.21, 0.4, 0.25], [f * 6.3, 0.2, 0.2]]); const r1 = new Res(620, 90), r2 = new Res(1080, 110); let ph = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; ph += (f * 2 * (1 - 0.05 * t) * (1 + 0.012 * Math.sin(t * 31))) / SR; ph %= 1; const x = (ph < 0.35 ? 1 : -0.4) * Math.exp(-t * 0.75) * Math.min(1, t * 5); b[i]! += (r1.run(x) * 5 + r2.run(x) * 3.5) * 0.9; } return norm(b, 0.95); },
  toll_step: () => { const b = make(0.5); burst(b, 0, 0.09, 240, 2.4); for (let i = 0; i < 5; i++) { const t = 0.012 + i * (0.016 + rnd() * 0.014); burst(b, t, 0.01, 3800, 0.7, 700); modes(b, t, [[900 + rnd() * 900, 0.012, 0.25]]); } return norm(b, 0.8); },
  toll_creak: () => { const b = make(1.3), r = new Res(520, 60), r2 = new Res(1340, 90); let ph = 0; for (let i = 0; i < b.length; i++) { const t = i / SR, f = 24 + 46 * Math.sin(t * 2.3) ** 2 + noise() * 2; ph += f / SR; let x = 0; if (ph > 1) { ph -= 1; x = 0.6 + rnd() * 0.8; } b[i] = (r.run(x * 30) + r2.run(x * 20)) * Math.sin((t / 1.3) * Math.PI); } return norm(b, 0.55); },
  toll_listen: () => { const b = make(3.2), r = new Res(300, 160), r2 = new Res(1500, 500); for (let i = 0; i < b.length; i++) { const t = i / b.length; r.set(260 + 240 * t, 150); const e = Math.pow(Math.sin(t * Math.PI), 1.6); b[i] = (r.run(noise()) * 6 + r2.run(noise()) * 1.2) * e; } return norm(b, 0.5); },
  toll_hunt: () => { const b = make(2.4), r1 = new Res(500, 90), r2 = new Res(1300, 120); let ph = 0; for (let i = 0; i < b.length; i++) { const t = i / SR, f = 74 + 210 * Math.pow(t / 2.4, 2.4); ph += (f * (1 + 0.05 * Math.sin(t * 47) + noise() * 0.02)) / SR; ph %= 1; if (i % 32 === 0) { r1.set(380 + t * 260, 90); r2.set(900 + t * 520, 120); } const x = (ph < 0.3 ? 1 : -0.3) + noise() * 0.5; b[i] = (r1.run(x) * 5 + r2.run(x) * 4) * Math.min(1, t * 6) * (1 - Math.pow(t / 2.4, 9)); } modes(b, 2.0, [[87, 0.4, 0.4]]); return norm(b, 0.9); },
  bell_over: () => { const b = make(5); modes(b, 0.05, [[43, 1.8, 1.4], [87, 1.4, 1], [103, 1.2, 0.6]]); const l = new LP(220); for (let i = 0; i < b.length; i++) b[i] = l.run(b[i]! + noise() * 0.3 * Math.exp((-i / SR) * 1.5)); return norm(b, 0.95); },
  grind: () => { const b = make(0.55), l = new LP(1700), r = new Res(240, 120); for (let i = 0; i < b.length; i++) { const t = i / b.length, g = rnd() < 0.06 ? noise() * 3 : noise() * 0.35; b[i] = (l.run(g) + r.run(g) * 2) * Math.pow(Math.sin(t * Math.PI), 0.6); } return norm(b, 0.8); },
  door: () => { const b = make(3.4), l = new LP(420), r = new Res(62, 24); for (let i = 0; i < 2.7 * SR; i++) { const t = i / SR, g = noise() * (0.5 + 0.5 * vn(t * 11)); b[i] = (l.run(g) * 1.6 + r.run(g) * 4) * Math.min(1, t * 5); } burst(b, 2.7, 0.35, 170, 5); modes(b, 2.7, [[48, 0.25, 1.6], [91, 0.14, 0.8]]); return norm(b, 0.9); },
  latch: () => { const b = make(0.5); burst(b, 0, 0.03, 2200, 1); modes(b, 0, [[310, 0.05, 0.6], [820, 0.05, 0.5], [2210, 0.09, 0.3]]); burst(b, 0.13, 0.05, 900, 1.1); return norm(b, 0.7); },
  horn_hear: () => { const b = make(2.6); for (const [f, a] of [[146.8, 1], [293.7, 0.6], [440.5, 0.45], [587, 0.25], [881, 0.14]] as const) for (let i = 0; i < b.length; i++) { const t = i / SR; b[i]! += Math.sin(TAU * f * t + Math.sin(t * 29) * 0.12) * a * Math.min(1, t * 9) * Math.exp(-t * 1.5); } return norm(b, 0.6); },
  gold: () => { const b = make(1.6); modes(b, 0, [[418, 0.3, 0.8], [627, 0.5, 0.5], [1130, 0.4, 0.4], [1893, 0.3, 0.25], [96, 0.1, 1]]); const o = make(1.9); for (let i = 0; i < 0.4 * SR; i++) o[i] = b[((0.4 * SR) | 0) - i]! * Math.pow(i / (0.4 * SR), 2) * 0.9; for (let i = 0; i < 1.45 * SR; i++) o[i + ((0.4 * SR) | 0)]! += b[i]!; return norm(o, 0.75); },
  unpaid: () => { const b = make(3.5); modes(b, 0, [[58, 1.4, 1.2], [61.5, 1.3, 1.1], [173, 0.8, 0.6], [184, 0.8, 0.6], [367, 0.4, 0.3]]); return norm(b, 0.9); },
  drip: () => { const b = make(0.4), f = 900 + rnd() * 900; for (let i = 0; i < b.length; i++) { const t = i / SR; b[i] = Math.sin(TAU * (f + t * 2600) * t) * Math.exp(-t * 32) + Math.sin(TAU * f * 2.1 * t) * Math.exp(-t * 60) * 0.3; } return norm(b, 0.5); },
  tick: () => { const b = make(1.2); for (let i = 0; i < 5; i++) { const t = rnd() * 0.8; burst(b, t, 0.006, 5000, 0.8, 1000); modes(b, t, [[1700 + rnd() * 2400, 0.03, 0.3]]); } modes(b, 0.1, [[66, 0.2, 0.5]]); return norm(b, 0.5); },
  groan: () => { const b = make(5), r = new Res(70, 14), r2 = new Res(148, 20); for (let i = 0; i < b.length; i++) { const t = i / b.length; if (i % 64 === 0) { r.set(74 - 22 * t, 14); r2.set(150 - 40 * t, 20); } const x = noise() * Math.pow(Math.sin(t * Math.PI), 2); b[i] = r.run(x) * 5 + r2.run(x) * 2.4; } return norm(b, 0.7); },
  air: () => { const b = make(9), l = new LP(170), l2 = new LP(620), r = new Res(212, 26); for (let i = 0; i < b.length; i++) { const t = i / SR, n = noise(); b[i] = l.run(n) * 1.6 + l2.run(n) * 0.16 + r.run(n) * 0.5 * (0.5 + 0.5 * Math.sin(t * 0.7)); } return norm(loopable(b, 1.5), 0.5); },
  whisper: (v) => { const w = ['she is early, she is early', 'say it for me, say it', 'returned, not yet said', 'who is that behind you', 'it is your voice, not mine', 'three, and one, and two']; const b = speak(w[v % w.length]!, { pitch: 80, breath: 1, rate: 0.9 }); return norm(b, 0.45); },
  heart: () => { const b = make(0.8); modes(b, 0, [[46, 0.07, 1.2], [71, 0.04, 0.5]]); modes(b, 0.24, [[52, 0.055, 0.8]]); const l = new LP(150); for (let i = 0; i < b.length; i++) b[i] = l.run(b[i]!); return norm(b, 0.8); },
  breath: () => { const b = make(1.7), r = new Res(900, 700); for (let i = 0; i < b.length; i++) { const t = i / b.length; r.set(700 + 700 * Math.sin(t * Math.PI), 700); b[i] = r.run(noise()) * Math.pow(Math.sin(t * Math.PI), 1.5); } return norm(b, 0.32); },
  gasp: () => { const b = make(0.7), r = new Res(1500, 600); for (let i = 0; i < b.length; i++) { const t = i / b.length; b[i] = r.run(noise()) * Math.pow(1 - t, 0.6) * Math.min(1, t * 6); } return norm(b, 0.5); },
  page: () => { const b = make(0.5); burst(b, 0, 0.2, 5200, 0.6, 1400); burst(b, 0.12, 0.25, 7000, 0.8, 2000); return norm(b, 0.35); },
  lift: () => { const b = make(6), l = new LP(130), r = new Res(94, 9); let ph = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; ph += 8.5 / SR; let x = noise() * 0.3; if (ph > 1) { ph -= 1; x += 5; } b[i] = l.run(noise()) * 1.4 + r.run(x) * 3 + l.run(x) * Math.sin(t * 4) * 0.4; } return norm(loopable(b, 0.8), 0.6); },
  clank: () => { const b = make(1.8); burst(b, 0, 0.05, 1600, 2); modes(b, 0, [[132, 0.3, 1], [347, 0.4, 0.6], [702, 0.3, 0.4], [1411, 0.35, 0.25], [2290, 0.2, 0.15]]); return norm(b, 0.8); },
  organ: () => { const b = make(8.6), ns = [55, 65.41, 82.41, 98, 116.54, 164.81]; for (const n of ns) for (const [h, a] of [[1, 1], [2, 0.6], [3, 0.35], [4, 0.3], [6, 0.12], [8, 0.1]] as const) { const d = 1 + (rnd() - 0.5) * 0.005, p = rnd() * TAU; for (let i = 0; i < b.length; i++) { const t = i / SR; b[i]! += Math.sin(TAU * n * h * d * t + p + Math.sin(t * 19 + p) * 0.06) * a; } } const l = new LP(2100); for (let i = 0; i < b.length; i++) b[i] = l.run(b[i]! + noise() * 0.5); return norm(loopable(b, 0.8), 0.9); },
  song: () => choir(8.6, [130.8, 138.6, 196, 207.7, 261.6], 'aouo', { wob: 0.011 }),
  hum: () => choir(9.6, [65.4, 98, 103.8], 'uou', { air: 0.2 }),
  wind: () => { const b = make(8), l = new LP(500), h = new LP(90); for (let i = 0; i < b.length; i++) { const t = i / SR; l.set(380 + 240 * Math.sin(t * 0.8)); const v = l.run(noise()); b[i] = v - h.run(v); } return norm(loopable(b, 1.4), 0.4); },
  bird: () => { const b = make(1.4); let t0 = 0.05; for (let k = 0; k < 4; k++) { const f = 2600 + rnd() * 1500, d = 0.07 + rnd() * 0.09; for (let i = 0; i < d * SR; i++) { const t = i / SR; const j = ((t0 * SR) | 0) + i; if (j < b.length) b[j]! += Math.sin(TAU * (f + 900 * Math.sin((t / d) * Math.PI)) * t) * Math.sin((t / d) * Math.PI) * 0.4; } t0 += d + 0.05 + rnd() * 0.12; } return b; },
  static: () => { const b = make(5), l = new LP(2600), h = new LP(500); for (let i = 0; i < b.length; i++) { const v = l.run(noise() * (rnd() < 0.004 ? 5 : 0.5)); b[i] = v - h.run(v); } return norm(loopable(b), 0.35); },
};
function vn(t: number) { const i = Math.floor(t), f = t - i, h = (k: number) => { const s = Math.sin(k * 127.1) * 43758.5; return s - Math.floor(s); }; return h(i) + (h(i + 1) - h(i)) * f; }

export const SOUNDS = Object.keys(G);
export const synth = (name: string, variant: number): Float32Array => { const f = G[name]; if (!f) throw new Error('no sound ' + name); return f(variant); };

/** Bowed-glass note for the few moments that have music. */
export function note(freq: number, sec: number): Float32Array {
  const b = make(sec);
  for (const [h, a] of [[1, 1], [2.003, 0.32], [2.99, 0.2], [4.02, 0.07], [5.4, 0.05]] as const) { const p = rnd() * TAU; for (let i = 0; i < b.length; i++) { const t = i / SR, e = Math.min(1, t / 0.35) * Math.pow(Math.max(0, 1 - t / sec), 1.6); b[i]! += Math.sin(TAU * freq * h * t + p + 0.09 * Math.sin(TAU * 4.7 * t)) * a * e * (1 - 0.3 * h * (t / sec) * 0.3); } }
  return norm(b, 0.5);
}
export function impulse(decay: number): [Float32Array, Float32Array] {
  const n = Math.max(0.05, decay * 1.15), out: Float32Array[] = [];
  for (let c = 0; c < 2; c++) { const b = make(n), l = new LP(6000); for (let i = 0; i < b.length; i++) { const t = i / SR; if (i % 256 === 0) l.set(6500 * Math.exp((-t / decay) * 2.2) + 500); b[i] = l.run(noise()) * Math.pow(10, (-3 * t) / decay) * Math.min(1, t * 90 + 0.1); } for (let k = 0; k < 7; k++) { const j = ((0.008 + rnd() * 0.05 * decay) * SR) | 0; if (j < b.length) b[j]! += (rnd() - 0.5) * 1.6; } out.push(b); }
  return [out[0]!, out[1]!];
}
