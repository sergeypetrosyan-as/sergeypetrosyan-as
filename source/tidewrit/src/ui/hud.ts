import { clamp } from '../core/util.ts';
import type { GameApi } from '../game/api.ts';
import { hoursUntilCrossing, nextExtremes, springness, tideRate } from '../sim/tide.ts';
import { N, bindAttr, bindText, newsText, num, onLangChange, t } from '../i18n.ts';
import { clock, h, metres, mk, span } from './dom.ts';

/**
 * The heads-up display: tide gauge, clock, purse, compass, prompt, toasts, cinematic bars.
 * Everything lives in the corners; the centre of the frame belongs to the world.
 */

const G_MIN = -5.5;
const G_MAX = 5.5;
const gy = (lvl: number): string => `${clamp(((G_MAX - lvl) / (G_MAX - G_MIN)) * 100, 0, 100)}%`;
const wrapDeg = (d: number): number => ((((d + 180) % 360) + 360) % 360) - 180;

export function createHud(api: GameApi, root: HTMLElement): void {
  // ── tide gauge ──
  const gFill = h('div', { class: 'g-fill' });
  const gNow = h('div', { class: 'g-now' }, h('span', { class: 'num' }));
  const gHigh = h('div', { class: 'g-mark g-high' }, h('i'), h('span', { class: 'num' }));
  const gLow = h('div', { class: 'g-mark g-low' }, h('i'), h('span', { class: 'num' }));
  const gGround = bindAttr(h('div', { class: 'g-ground' }, h('i')), 'title', 'tidewrit:hud.groundTitle');
  const ticks: HTMLElement[] = [];
  const nums: HTMLElement[] = [];
  for (let m = -5; m <= 5; m++) {
    ticks.push(h('div', { class: 'g-tick' + (m === 0 ? ' g-zero' : ''), style: `top:${gy(m)}` }));
    if (m % 2 === 0) nums.push(h('span', { class: 'g-num num', style: `top:${gy(m)}`, text: (m > 0 ? '+' : m < 0 ? '−' : '') + num(Math.abs(m)) }));
  }
  const gLevel = h('span', { class: 'num g-level' });
  const gTrend = h('span', { class: 'g-trend' });
  const gNote = h('div', { class: 'g-note' });
  const gauge = h(
    'div',
    { class: 'gauge-wrap plate' },
    h('div', { class: 'g-head' }, bindText(h('span', { class: 'cap' }), 'tidewrit:hud.sea'), gLevel, gTrend),
    h('div', { class: 'gauge' }, h('div', { class: 'g-track' }, gFill, ...ticks), ...nums, gHigh, gLow, gNow, gGround),
    gNote,
  );

  // ── mission tracker ──
  const mTitle = h('div', { class: 'ms-title' });
  const mObj = h('div', { class: 'ms-obj' });
  const mission = h('div', { class: 'mission plate' }, bindText(h('span', { class: 'cap' }), 'tidewrit:hud.ledger'), mTitle, mObj);

  // ── compass ──
  const cLabels = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'].map((d, i) => ({ el: bindText(h('span', { class: 'c-l' + (i % 2 ? ' c-minor' : '') }), `tidewrit:hud.compass.${d}`), deg: i * 45 }));
  const cMark = bindAttr(h('span', { class: 'c-mark' }), 'title', 'tidewrit:hud.markTitle');
  const cStrip = h('div', { class: 'c-strip' });
  const compass = h('div', { class: 'compass' }, cStrip, ...cLabels.map((l) => l.el), cMark, h('i', { class: 'c-needle' }));

  // ── clock ──
  const kDay = h('span', { class: 'k-day' });
  const kClock = h('span', { class: 'k-clock num' });
  const kMoon = h('i', { class: 'k-moon' });
  const kPhase = h('span', { class: 'k-phase' });
  const kWx = h('span', { class: 'k-wx' });
  const kPlace = h('span', { class: 'k-place' });
  const clockBox = h('div', { class: 'clockbox plate' }, h('div', { class: 'k-row' }, kDay, kClock), h('div', { class: 'k-row k-sub' }, kMoon, kPhase, h('b', { text: '·' }), kWx), kPlace);

  // ── purse ──
  const pCoin = h('span', { class: 'num' });
  const pScrip = h('span', { class: 'num' });
  const pScripRate = h('span', { class: 'num sub' });
  const pPaper = h('span', { class: 'num' });
  const pLoad = h('span', { class: 'num' });
  const pGlean = h('span', { class: 'num sub' });
  const purse = h(
    'div',
    { class: 'purse plate' },
    h('div', { class: 'p-row p-main' }, bindText(h('span', { class: 'cap' }), 'tidewrit:hud.coin'), pCoin),
    h('div', { class: 'p-row' }, bindText(h('span', { class: 'cap' }), 'tidewrit:hud.scrip'), h('span', null, pScrip, ' ', pScripRate)),
    h('div', { class: 'p-row' }, bindText(h('span', { class: 'cap' }), 'tidewrit:hud.yourName'), pPaper),
    h('div', { class: 'p-row' }, bindText(h('span', { class: 'cap' }), 'tidewrit:hud.satchel'), h('span', null, pLoad, ' ', pGlean)),
  );

  // ── prompt, breath, news, toasts ──
  const prKey = h('kbd', { class: 'key' });
  const prText = h('span');
  const prompt = h('div', { class: 'prompt' }, prKey, prText);
  const brFill = h('i');
  const breath = h('div', { class: 'breath' }, bindText(h('span', { class: 'cap' }), 'tidewrit:hud.breath'), h('span', { class: 'meter' }, brFill));
  const news = h('div', { class: 'ticker' });
  const toasts = h('div', { class: 'toasts', 'aria-live': 'polite' });
  const hints = h('div', { class: 'keys-hint' }, 'Tab', bindText(h('span'), 'tidewrit:hud.hintBook'), 'M', bindText(h('span'), 'tidewrit:hud.hintMap'), 'J', bindText(h('span'), 'tidewrit:hud.hintJournal'), 'L', bindText(h('span'), 'tidewrit:hud.hintLedger'));

  const hud = h('div', { class: 'hud' }, h('div', { class: 'hud-left' }, gauge, mission), compass, clockBox, purse, h('div', { class: 'hud-low' }, breath, prompt), news, hints);

  // ── cinematic ──
  const cineTitle = h('div', { class: 'cine-title' });
  const cineCap = h('div', { class: 'cine-cap' });
  const skipFill = h('i');
  const cine = h('div', { class: 'cine' }, h('div', { class: 'bar bar-t' }), h('div', { class: 'bar bar-b' }), cineTitle, cineCap, h('div', { class: 'cine-skip' }, h('kbd', { class: 'key', text: 'Space' }), bindText(h('span'), 'tidewrit:hud.holdToSkip'), h('span', { class: 'meter' }, skipFill)));

  root.append(hud, toasts, cine);

  // ── events ──
  api.events.on('prompt', ({ text, key }) => {
    prompt.classList.toggle('on', !!text);
    if (text) {
      prKey.textContent = key || 'E';
      prText.textContent = text;
    }
  });

  api.events.on('toast', ({ text, tone }) => {
    const el = h('div', { class: 'toast t-' + tone, text });
    toasts.append(el);
    while (toasts.children.length > 4) toasts.firstElementChild?.remove();
    requestAnimationFrame(() => el.classList.add('on'));
    window.setTimeout(() => {
      el.classList.remove('on');
      window.setTimeout(() => el.remove(), 300);
    }, 4200);
  });

  let cineOn = false;
  let capKey = '';
  api.events.on('cinematic', ({ active, title, caption }) => {
    cineOn = active;
    cine.classList.toggle('on', active);
    cineTitle.textContent = title ?? '';
    cineTitle.classList.toggle('on', !!title);
    capKey = caption ?? '';
    cineCap.textContent = capKey ? t(capKey) : '';
    cineCap.classList.toggle('on', !!caption);
  });

  let skipTimer = 0;
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || !cineOn || e.repeat || skipTimer) return;
    skipFill.style.transition = 'width 0.7s linear';
    skipFill.style.width = '100%';
    skipTimer = window.setTimeout(() => {
      skipTimer = 0;
      skipFill.style.transition = 'none';
      skipFill.style.width = '0';
      api.skipCinematic();
    }, 700);
  });
  window.addEventListener('keyup', (e) => {
    if (e.code !== 'Space' || !skipTimer) return;
    window.clearTimeout(skipTimer);
    skipTimer = 0;
    skipFill.style.transition = 'none';
    skipFill.style.width = '0';
  });

  let newsTimer = 0;
  let lastNews = '';
  // Live parts that are not repainted by the loop below.
  onLangChange(() => {
    if (capKey) cineCap.textContent = t(capKey);
    if (lastNews) news.textContent = newsText(lastNews);
    if (api.mode === 'playing') slow();
  });
  let offNews: (() => void) | null = null;
  const bindSim = (): void => {
    offNews?.();
    offNews = api.sim.events.on('news', (n) => {
      lastNews = n.text;
      news.textContent = newsText(n.text);
      news.className = 'ticker on n-' + n.kind;
      window.clearTimeout(newsTimer);
      newsTimer = window.setTimeout(() => news.classList.remove('on'), 9000);
    });
  };
  api.events.on('simReplaced', bindSim);
  try {
    bindSim();
  } catch {
    /* the simulation may not exist until the first game starts */
  }

  const applyHints = (): void => {
    hints.classList.toggle('on', api.settings.hints);
  };

  // ── the loop ──
  let lastText = 0;
  const slow = (): void => {
    const sim = api.sim;
    const s = sim.s;
    const p = api.player();
    const mods = sim.mods;
    const lvl = sim.level();
    const rate = tideRate(s.t, mods);

    gFill.style.height = `${clamp(((lvl - G_MIN) / (G_MAX - G_MIN)) * 100, 0, 100)}%`;
    gNow.style.top = gy(lvl);
    (gNow.firstElementChild as HTMLElement).textContent = metres(lvl);
    gLevel.textContent = metres(lvl);
    const slack = Math.abs(rate) < 0.25;
    gTrend.textContent = slack ? t('hud.slack') : t(rate > 0 ? 'hud.flooding' : 'hud.ebbing', { rate: t('units.metresPerHour', { n: N(Math.abs(rate), 1)() }) });
    gTrend.className = 'g-trend ' + (slack ? '' : rate > 0 ? 'is-flood' : 'is-ebb');
    const ex = nextExtremes(s.t, mods, 2);
    for (const e of ex) {
      const el = e.high ? gHigh : gLow;
      el.style.top = gy(e.level);
      (el.lastElementChild as HTMLElement).textContent = `${t(e.high ? 'hud.hw' : 'hud.lw')} ${clock(e.t)}`;
    }
    const onScale = p.ground > G_MIN && p.ground < G_MAX;
    gGround.style.display = onScale ? '' : 'none';
    gGround.style.top = gy(p.ground);
    if (p.onSkimmer) gNote.textContent = t('hud.afloat');
    else if (p.swimming) gNote.textContent = t('hud.outOfDepth');
    else if (!onScale || p.ground > 5.4) gNote.textContent = t('hud.highGround');
    else {
      const wet = lvl >= p.ground;
      const dt = hoursUntilCrossing(s.t, p.ground, mods);
      gNote.textContent = Number.isFinite(dt) ? t(wet ? 'hud.driesIn' : 'hud.floodsIn', { span: span(dt) }) : t(wet ? 'hud.underForDays' : 'hud.dryForDays');
      gNote.classList.toggle('is-bad', !wet && dt < 0.75);
    }

    kDay.textContent = t('hud.day', { day: sim.day });
    kClock.textContent = clock(s.t);
    const sp = springness(s.t);
    kMoon.style.boxShadow = `inset ${((1 - sp) * 0.95).toFixed(2)}em 0 0 0 rgba(20,17,15,0.85)`;
    kPhase.textContent = t(sp > 0.8 ? 'moon.springs' : sp < 0.2 ? 'moon.neaps' : springness(s.t + 6) > sp ? 'moon.making' : 'moon.takingOff');
    const w = s.weather;
    kWx.textContent = w.storm > 0.3 ? t('weather.stormSurge', { surge: metres(w.storm * 1.1) }) : t(w.rain > 0.3 ? 'weather.rain' : w.fog > 0.5 ? 'weather.mist' : w.wind > 0.55 ? 'weather.blowing' : 'weather.fair');
    kWx.classList.toggle('is-bad', w.storm > 0.3);
    kPlace.textContent = t(`districts.${p.district}`);

    const pl = s.player;
    pCoin.textContent = mk(pl.cash);
    pScrip.textContent = mk(pl.scrip);
    pScripRate.textContent = `@${num(s.bank.scripRate, 2)}`;
    pScripRate.classList.toggle('is-bad', s.bank.scripRate < 0.7);
    pPaper.textContent = t('hud.onTheMark', { rate: num(sim.paperRate(), 2) });
    pLoad.textContent = `${num(sim.invCount())}/${num(pl.cap)}`;
    pGlean.textContent = p.gleanLeft > 0 ? t('hud.glean', { count: p.gleanLeft }) : '';

    breath.classList.toggle('on', p.swimming || p.breath < 0.99);
    brFill.style.width = `${clamp(p.breath, 0, 1) * 100}%`;
    breath.classList.toggle('is-bad', p.breath < 0.35);

    const m = api.missions().find((x) => x.main && x.state === 'active') ?? api.missions().find((x) => x.state === 'active');
    mission.classList.toggle('on', !!m);
    if (m) {
      mTitle.textContent = m.title;
      mObj.textContent = m.objectives.find((o) => !o.done)?.text ?? m.summary;
    }
  };

  const fast = (): void => {
    const p = api.player();
    const heading = wrapDeg((-p.yaw * 180) / Math.PI);
    const half = compass.clientWidth / 2 || 170;
    const pxPerDeg = half / 90;
    cStrip.style.backgroundPositionX = `${half - heading * pxPerDeg}px`;
    for (const l of cLabels) {
      const d = wrapDeg(l.deg - heading);
      l.el.style.opacity = Math.abs(d) > 86 ? '0' : String(1 - Math.abs(d) / 130);
      l.el.style.transform = `translateX(${d * pxPerDeg}px) translateX(-50%)`;
    }
    const mark = api.mapMarks().find((k) => k.kind === 'mission');
    if (mark) {
      const bearing = (Math.atan2(mark.x - p.x, -(mark.z - p.z)) * 180) / Math.PI;
      const d = clamp(wrapDeg(bearing - heading), -88, 88);
      cMark.style.display = '';
      cMark.style.transform = `translateX(${d * pxPerDeg}px) translateX(-50%)`;
      cMark.classList.toggle('edge', Math.abs(d) >= 88);
    } else cMark.style.display = 'none';
  };

  const frame = (now: number): void => {
    requestAnimationFrame(frame);
    if (api.mode !== 'playing') return;
    try {
      fast();
      if (now - lastText > 100) {
        lastText = now;
        slow();
        applyHints();
      }
    } catch {
      /* state is mid-replacement; the next frame will be whole again */
    }
  };
  requestAnimationFrame(frame);
}
