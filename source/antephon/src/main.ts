import { audio } from './audio/engine';
import { Game } from './game/game';

const load = document.getElementById('loading')!, text = document.getElementById('loadtext')!, marks = [...load.querySelectorAll('i')];
const fail = (m: string) => { load.classList.remove('gone'); text.textContent = m; };
const canvas = document.getElementById('scene') as HTMLCanvasElement;

async function boot() {
  const probe = document.createElement('canvas').getContext('webgl2'); if (!probe) { fail('This needs WebGL 2, which this browser has turned off or does not have.'); return; } probe.getExtension('WEBGL_lose_context')?.loseContext();
  const g = new Game(canvas, document.getElementById('ui')!); if (import.meta.env.DEV) Object.assign(window, { G: g, A: audio });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail('The graphics driver let go. Reload the page; the salt has kept your place.'); });
  canvas.addEventListener('click', () => { if (g.input.enabled && !g.input.locked) g.input.lock(); });
  const T0 = performance.now(), lines = ['Lowering the lamp', 'Cutting the galleries', 'Laying the felt', 'Seating the congregation', 'Hanging the bell'];
  await g.load((k) => { marks.forEach((m, i) => m.classList.toggle('on', k > (i + 0.5) / 6.2)); text.textContent = lines[Math.min(4, Math.floor(k * 5))]!; });
  if (import.meta.env.DEV) console.info(`loaded in ${Math.round(performance.now() - T0)} ms`);
  if (matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches) { fail('ANTEPHON needs a keyboard, a mouse and headphones. Come back with those.'); return; }
  load.classList.add('gone'); setTimeout(() => load.remove(), 1400);
  let last = performance.now(); const tick = (t: number) => { requestAnimationFrame(tick); const dt = (t - last) / 1000; last = t; if (g.testing) return; g.frame(dt); if (g.mode === 'play' || g.mode === 'toll') g.pipe.govern(dt); }; requestAnimationFrame(tick);
}
boot().catch((e: unknown) => { console.error(e); fail(`Something gave way while loading: ${e instanceof Error ? e.message : String(e)}`); });
