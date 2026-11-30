import type { GameApi, GameMode, Settings } from '../game/api.ts';
import { btn, clear, h, mk, sfx } from './dom.ts';

/** Main menu, loading screen, pause menu, ending card, and the shared settings sheet. */

export interface Menus {
  /** Handle Esc inside a menu. Returns true when the key was consumed. */
  escape(): boolean;
}

function range(label: string, value: number, min: number, max: number, step: number, fmt: (v: number) => string, onInput: (v: number) => void): HTMLElement {
  const out = h('span', { class: 'num set-v', text: fmt(value) });
  const input = h('input', {
    type: 'range', min, max, step, value: String(value), 'aria-label': label,
    oninput: (e: Event) => {
      const v = Number((e.target as HTMLInputElement).value);
      out.textContent = fmt(v);
      onInput(v);
    },
  });
  return h('label', { class: 'set-row' }, h('span', { class: 'set-l', text: label }), input, out);
}

export function settingsSheet(api: GameApi): HTMLElement {
  const s = api.settings;
  const set = <K extends keyof Settings>(k: K, v: Settings[K]): void => api.setSetting(k, v);
  const quality = h(
    'div',
    { class: 'seg', role: 'group', 'aria-label': 'Graphics quality' },
    (['low', 'medium', 'high'] as const).map((q) =>
      h('button', {
        type: 'button', class: 'seg-b' + (s.quality === q ? ' on' : ''), text: q,
        onclick: (e: Event) => {
          sfx('ui_click');
          set('quality', q);
          const me = e.currentTarget as HTMLElement;
          me.parentElement?.querySelectorAll('.seg-b').forEach((b) => b.classList.toggle('on', b === me));
        },
      }),
    ),
  );
  const check = (label: string, key: 'invertY' | 'hints'): HTMLElement =>
    h('label', { class: 'set-row set-check' }, h('span', { class: 'set-l', text: label }), h('input', { type: 'checkbox', checked: s[key], onchange: (e: Event) => set(key, (e.target as HTMLInputElement).checked) }));
  const p100 = (v: number): string => Math.round(v * 100) + '%';
  return h(
    'div',
    { class: 'settings' },
    h('h3', { class: 'sec-t', text: 'Picture' }),
    h('div', { class: 'set-row' }, h('span', { class: 'set-l', text: 'Quality' }), quality),
    range('Field of view', s.fov, 50, 95, 1, (v) => v.toFixed(0) + '°', (v) => set('fov', v)),
    h('h3', { class: 'sec-t', text: 'Sound' }),
    range('Master', s.master, 0, 1, 0.01, p100, (v) => set('master', v)),
    range('Music', s.music, 0, 1, 0.01, p100, (v) => set('music', v)),
    range('Effects', s.sfx, 0, 1, 0.01, p100, (v) => set('sfx', v)),
    h('h3', { class: 'sec-t', text: 'Hand & pace' }),
    range('Mouse sensitivity', s.sensitivity, 0.2, 3, 0.05, (v) => v.toFixed(2) + '×', (v) => set('sensitivity', v)),
    check('Invert vertical look', 'invertY'),
    range('Speed of the day', s.timeScale, 0.5, 2, 0.1, (v) => v.toFixed(1) + '×', (v) => set('timeScale', v)),
    check('Show key hints', 'hints'),
  );
}

function slotList(api: GameApi, mode: 'load' | 'save', onDone: () => void): HTMLElement {
  const slots = api.slots();
  const rows: HTMLElement[] = [];
  for (let i = mode === 'save' ? 1 : 0; i <= 3; i++) {
    const info = slots[i] ?? null;
    const name = i === 0 ? 'Autosave' : `Slot ${i}`;
    const body = info
      ? h('div', { class: 'slot-b' }, h('strong', { text: info.chapter || 'On the Shelf' }), h('span', { class: 'num', text: `day ${info.day}, ${info.clock} · worth ${mk(info.netWorth)}` }), h('span', { class: 'muted', text: new Date(info.savedAt).toLocaleString() }))
      : h('div', { class: 'slot-b' }, h('span', { class: 'muted', text: 'Empty' }));
    const action =
      mode === 'save'
        ? btn(info ? 'Overwrite' : 'Save here', () => {
            api.save(i);
            onDone();
          })
        : btn('Load', () => {
            if (!api.load(i)) api.report({ ok: false, msg: 'That save could not be read.' });
            onDone();
          }, { disabled: !info });
    rows.push(h('div', { class: 'slot' }, h('span', { class: 'cap', text: name }), body, action));
  }
  return h('div', { class: 'slots' }, rows);
}

const CONTROLS: [string, string][] = [
  ['W A S D', 'walk'], ['Shift', 'run'], ['Space', 'jump'], ['Mouse', 'look'], ['E', 'use / talk / rake'], ['F', 'board the skimmer'],
  ['Tab', 'the book'], ['M · J · L', 'map · journal · ledger'], ['Esc', 'pause'],
];

function aboutCard(): HTMLElement {
  return h(
    'div',
    { class: 'about' },
    h('p', { text: 'You are Ione Vask, come home to a stilt house with a lien on it and a name nobody will take at the counter. On the Shelf the sea decides what is land, what is work and what a promise is worth. Read the tide. Keep your word, or learn exactly what it costs not to.' }),
    h('div', { class: 'keys' }, CONTROLS.map(([k, v]) => h('div', { class: 'keys-r' }, h('kbd', { class: 'key', text: k }), h('span', { text: v })))),
    h('p', { class: 'muted', text: 'An original game. World, simulation, sound and interface generated in code — no borrowed assets.' }),
  );
}

export function createMenus(api: GameApi, root: HTMLElement): Menus {
  // ── main menu ──
  const mmButtons = h('nav', { class: 'mm-nav' });
  const mmSide = h('div', { class: 'mm-side sheet' });
  const main = h(
    'div',
    { class: 'screen mainmenu' },
    h('div', { class: 'mm-left' },
      h('div', { class: 'mm-mark' }, h('i'), h('i'), h('i')),
      h('h1', { class: 'mm-title', text: 'TIDEWRIT' }),
      h('p', { class: 'mm-sub', text: 'Ledger of the Long Ebb' }),
      h('p', { class: 'mm-tag', text: 'The sea is the clock, the map and the money.' }),
      mmButtons),
    mmSide,
  );
  let mmView: 'none' | 'load' | 'settings' | 'about' = 'none';
  const showSide = (v: typeof mmView): void => {
    mmView = mmView === v ? 'none' : v;
    clear(mmSide);
    mmSide.classList.toggle('on', mmView !== 'none');
    if (mmView === 'load') mmSide.append(h('h2', { text: 'Load' }), slotList(api, 'load', () => showSide('none')));
    else if (mmView === 'settings') mmSide.append(h('h2', { text: 'Settings' }), settingsSheet(api));
    else if (mmView === 'about') mmSide.append(h('h2', { text: 'How it is played' }), aboutCard());
    if (mmView !== 'none') sfx('ui_open');
  };
  const buildMain = (): void => {
    clear(mmButtons);
    mmView = 'none';
    clear(mmSide);
    mmSide.classList.remove('on');
    const has = api.hasSave();
    const unlock = (fn: () => void) => (): void => {
      api.audio.unlock();
      fn();
    };
    if (has) mmButtons.append(btn('Continue', unlock(() => void api.continueGame()), { cls: 'mm-b primary' }));
    mmButtons.append(
      btn('New game', unlock(() => api.newGame()), { cls: 'mm-b' + (has ? '' : ' primary') }),
      btn('Load', unlock(() => showSide('load')), { cls: 'mm-b', disabled: !has }),
      btn('Settings', unlock(() => showSide('settings')), { cls: 'mm-b' }),
      btn('How it is played', unlock(() => showSide('about')), { cls: 'mm-b' }),
    );
  };

  // ── loading ──
  const ldFill = h('i');
  const ldLabel = h('span', { class: 'ld-label' });
  const loading = h('div', { class: 'screen loading' }, h('div', { class: 'ld-box' }, h('h1', { class: 'mm-title small', text: 'TIDEWRIT' }), h('div', { class: 'ld-bar' }, ldFill), ldLabel));
  api.events.on('loading', ({ progress, label }) => {
    ldFill.style.width = `${Math.round(Math.max(0, Math.min(1, progress)) * 100)}%`;
    ldLabel.textContent = label;
  });

  // ── pause ──
  const pzBody = h('div', { class: 'pz-body' });
  const pause = h('div', { class: 'screen pause' }, h('div', { class: 'sheet pz-sheet' }, h('h2', { text: 'Slack water' }), h('p', { class: 'muted', text: 'The world is holding its breath.' }), pzBody));
  let pzView: 'root' | 'save' | 'load' | 'settings' = 'root';
  const buildPause = (v: typeof pzView = 'root'): void => {
    pzView = v;
    clear(pzBody);
    if (v === 'root') {
      pzBody.append(
        h('nav', { class: 'pz-nav' },
          btn('Resume', () => api.pause(false), { cls: 'primary' }),
          btn('Save', () => buildPause('save')),
          btn('Load', () => buildPause('load')),
          btn('Settings', () => buildPause('settings')),
          btn('Quit to menu', () => api.quitToMenu(), { cls: 'danger' })),
      );
      return;
    }
    const back = btn('← Back', () => buildPause('root'), { cls: 'ghost' });
    if (v === 'save') pzBody.append(back, slotList(api, 'save', () => buildPause('save')));
    else if (v === 'load') pzBody.append(back, slotList(api, 'load', () => buildPause('root')));
    else pzBody.append(back, settingsSheet(api));
  };

  // ── ending ──
  const endTitle = h('h1', { class: 'end-title' });
  const endText = h('div', { class: 'end-text' });
  const ending = h('div', { class: 'screen ending' }, h('div', { class: 'end-box' }, h('span', { class: 'cap', text: 'The ledger closes' }), endTitle, endText, btn('Go on living on the Shelf', () => {
    ending.classList.remove('on');
    api.pause(false);
  }, { cls: 'primary' })));
  api.events.on('ending', ({ title, text }) => {
    endTitle.textContent = title;
    clear(endText);
    for (const para of text.split(/\n+/)) if (para.trim()) endText.append(h('p', { text: para.trim() }));
    ending.classList.add('on');
  });

  root.append(main, loading, pause, ending);

  const onMode = (mode: GameMode): void => {
    main.classList.toggle('on', mode === 'menu');
    loading.classList.toggle('on', mode === 'loading');
    pause.classList.toggle('on', mode === 'paused');
    if (mode !== 'ending') ending.classList.remove('on');
    if (mode === 'menu') buildMain();
    if (mode === 'paused') buildPause();
  };
  api.events.on('mode', ({ mode }) => onMode(mode));
  api.events.on('saved', () => {
    if (api.mode === 'paused' && pzView === 'save') buildPause('save');
  });
  onMode(api.mode);

  return {
    escape(): boolean {
      if (api.mode === 'paused') {
        if (pzView !== 'root') buildPause('root');
        else api.pause(false);
        return true;
      }
      if (api.mode === 'menu' && mmView !== 'none') {
        showSide(mmView);
        return true;
      }
      return false;
    },
  };
}
