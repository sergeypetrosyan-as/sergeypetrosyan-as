import type { GameApi, GameMode, Settings } from '../game/api.ts';
import { bindText, clockText, formatDateTime, mountLanguageSwitcher, num, onLangChange, percent, t } from '../i18n.ts';
import { chapterName } from '../story/story.ts';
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
    { class: 'seg', role: 'group', 'aria-label': t('settings.qualityAria') },
    (['low', 'medium', 'high'] as const).map((q) =>
      h('button', {
        type: 'button', class: 'seg-b' + (s.quality === q ? ' on' : ''), text: t(`settings.quality_${q}`),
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
  const p100 = (v: number): string => percent(v, 0);
  return h(
    'div',
    { class: 'settings' },
    h('h3', { class: 'sec-t', text: t('settings.picture') }),
    h('div', { class: 'set-row' }, h('span', { class: 'set-l', text: t('settings.quality') }), quality),
    range(t('settings.fov'), s.fov, 50, 95, 1, (v) => num(v) + '°', (v) => set('fov', v)),
    h('h3', { class: 'sec-t', text: t('settings.sound') }),
    range(t('settings.master'), s.master, 0, 1, 0.01, p100, (v) => set('master', v)),
    range(t('settings.music'), s.music, 0, 1, 0.01, p100, (v) => set('music', v)),
    range(t('settings.effects'), s.sfx, 0, 1, 0.01, p100, (v) => set('sfx', v)),
    h('h3', { class: 'sec-t', text: t('settings.handPace') }),
    range(t('settings.sensitivity'), s.sensitivity, 0.2, 3, 0.05, (v) => num(v, 2) + '×', (v) => set('sensitivity', v)),
    check(t('settings.invertY'), 'invertY'),
    range(t('settings.timeScale'), s.timeScale, 0.5, 2, 0.1, (v) => num(v, 1) + '×', (v) => set('timeScale', v)),
    check(t('settings.hints'), 'hints'),
  );
}

function slotList(api: GameApi, mode: 'load' | 'save', onDone: () => void): HTMLElement {
  const slots = api.slots();
  const rows: HTMLElement[] = [];
  for (let i = mode === 'save' ? 1 : 0; i <= 3; i++) {
    const info = slots[i] ?? null;
    const name = i === 0 ? t('menu.autosave') : t('menu.slot', { n: i });
    const body = info
      ? h('div', { class: 'slot-b' }, h('strong', { text: chapterName(info.chapter) }), h('span', { class: 'num', text: t('menu.slotInfo', { day: info.day, clock: clockText(info.clock), worth: mk(info.netWorth) }) }), h('span', { class: 'muted', text: formatDateTime(info.savedAt) }))
      : h('div', { class: 'slot-b' }, h('span', { class: 'muted', text: t('menu.empty') }));
    const action =
      mode === 'save'
        ? btn(info ? t('menu.overwrite') : t('menu.saveHere'), () => {
            api.save(i);
            onDone();
          })
        : btn(t('menu.load'), () => {
            if (!api.load(i)) api.report({ ok: false, msg: 'That save could not be read.', key: 'saveUnreadable' });
            onDone();
          }, { disabled: !info });
    rows.push(h('div', { class: 'slot' }, h('span', { class: 'cap', text: name }), body, action));
  }
  return h('div', { class: 'slots' }, rows);
}

/** [keys as printed, i18n key of what they do] */
const CONTROLS: [string, string][] = [
  ['W A S D', 'walk'], ['Shift', 'run'], ['Space', 'jump'], ['mouse', 'look'], ['E', 'use'], ['F', 'board'],
  ['Tab', 'book'], ['M · J · L', 'panels'], ['Esc', 'pause'],
];

function aboutCard(): HTMLElement {
  return h(
    'div',
    { class: 'about' },
    h('p', { text: t('about.intro') }),
    h('div', { class: 'keys' }, CONTROLS.map(([k, v]) => h('div', { class: 'keys-r' }, h('kbd', { class: 'key', text: k === 'mouse' ? t('controls.mouse') : k }), h('span', { text: t(`controls.${v}`) })))),
    h('p', { class: 'muted', text: t('about.credits') }),
  );
}

/** A language switcher in its own small row, so it never sits on top of the HUD. */
function switcherRow(placement: 'up' | 'down', align: 'start' | 'end'): HTMLElement {
  const row = h('div', { class: 'lang-row' });
  mountLanguageSwitcher(row, { variant: 'pill', placement, align, className: 'tw-lsw' });
  return row;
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
      bindText(h('p', { class: 'mm-sub' }), 'tidewrit:menu.subtitle'),
      bindText(h('p', { class: 'mm-tag' }), 'tidewrit:menu.tagline'),
      mmButtons,
      switcherRow('up', 'start')),
    mmSide,
  );
  let mmView: 'none' | 'load' | 'settings' | 'about' = 'none';
  const paintSide = (): void => {
    clear(mmSide);
    mmSide.classList.toggle('on', mmView !== 'none');
    if (mmView === 'load') mmSide.append(h('h2', { text: t('menu.load') }), slotList(api, 'load', () => showSide('none')));
    else if (mmView === 'settings') mmSide.append(h('h2', { text: t('common:actions.settings') }), settingsSheet(api));
    else if (mmView === 'about') mmSide.append(h('h2', { text: t('menu.howPlayed') }), aboutCard());
  };
  const showSide = (v: typeof mmView): void => {
    mmView = mmView === v ? 'none' : v;
    paintSide();
    if (mmView !== 'none') sfx('ui_open');
  };
  const paintButtons = (): void => {
    clear(mmButtons);
    const has = api.hasSave();
    const unlock = (fn: () => void) => (): void => {
      api.audio.unlock();
      fn();
    };
    if (has) mmButtons.append(btn(t('common:actions.continue'), unlock(() => void api.continueGame()), { cls: 'mm-b primary' }));
    mmButtons.append(
      btn(t('menu.newGame'), unlock(() => api.newGame()), { cls: 'mm-b' + (has ? '' : ' primary') }),
      btn(t('menu.load'), unlock(() => showSide('load')), { cls: 'mm-b', disabled: !has }),
      btn(t('common:actions.settings'), unlock(() => showSide('settings')), { cls: 'mm-b' }),
      btn(t('menu.howPlayed'), unlock(() => showSide('about')), { cls: 'mm-b' }),
    );
  };
  const buildMain = (): void => {
    mmView = 'none';
    clear(mmSide);
    mmSide.classList.remove('on');
    paintButtons();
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
  const pause = h('div', { class: 'screen pause' }, h('div', { class: 'sheet pz-sheet' },
    bindText(h('h2'), 'tidewrit:pause.title'),
    bindText(h('p', { class: 'muted' }), 'tidewrit:pause.subtitle'),
    switcherRow('down', 'start'),
    pzBody));
  let pzView: 'root' | 'save' | 'load' | 'settings' = 'root';
  const buildPause = (v: typeof pzView = 'root'): void => {
    pzView = v;
    clear(pzBody);
    if (v === 'root') {
      pzBody.append(
        h('nav', { class: 'pz-nav' },
          btn(t('common:actions.resume'), () => api.pause(false), { cls: 'primary' }),
          btn(t('pause.save'), () => buildPause('save')),
          btn(t('menu.load'), () => buildPause('load')),
          btn(t('common:actions.settings'), () => buildPause('settings')),
          btn(t('pause.quit'), () => api.quitToMenu(), { cls: 'danger' })),
      );
      return;
    }
    const back = btn(`← ${t('common:actions.back')}`, () => buildPause('root'), { cls: 'ghost' });
    if (v === 'save') pzBody.append(back, slotList(api, 'save', () => buildPause('save')));
    else if (v === 'load') pzBody.append(back, slotList(api, 'load', () => buildPause('root')));
    else pzBody.append(back, settingsSheet(api));
  };

  // ── ending ──
  const endTitle = h('h1', { class: 'end-title' });
  const endText = h('div', { class: 'end-text' });
  const endGoOn = h('span');
  const ending = h('div', { class: 'screen ending' }, h('div', { class: 'end-box' }, bindText(h('span', { class: 'cap' }), 'tidewrit:ending.closes'), endTitle, endText, btn('', () => {
    ending.classList.remove('on');
    api.pause(false);
  }, { cls: 'primary' })));
  (ending.querySelector('.btn') as HTMLElement).append(bindText(endGoOn, 'tidewrit:ending.goOn'));
  let endKind = '';
  const paintEnding = (): void => {
    if (!endKind) return;
    endTitle.textContent = t(`endings.${endKind}.title`);
    clear(endText);
    for (const para of t(`endings.${endKind}.text`).split(/\n+/)) if (para.trim()) endText.append(h('p', { text: para.trim() }));
  };
  api.events.on('ending', ({ kind }) => {
    endKind = kind;
    paintEnding();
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

  // A language switch repaints whatever menu is showing, in place: no view is reset.
  onLangChange(() => {
    if (api.mode === 'menu') {
      paintButtons();
      paintSide();
    }
    if (api.mode === 'paused') buildPause(pzView);
    paintEnding();
  });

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
