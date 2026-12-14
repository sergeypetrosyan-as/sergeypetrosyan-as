import { h, clear, put } from './dom.ts';
import type { Host } from './host.ts';
import { CHAPTERS, LOCATIONS, LOC_ORDER, PEOPLE, SLOTS, SOURCES, SOURCE_BY_ID } from '../story/data.ts';
import {
  MAX_SUPPORT, check, chapterGoals, canCloseDay, collected, contradictions, evaluateBoard, hotspotStatus, hotspotsAt, link,
  linkConfirmed, locationOpen, place, setConclusion, slotFor, toggleSupport, unlink,
} from '../story/engine.ts';
import { RULES } from '../story/rules.ts';
import type { Contradiction } from '../story/rules.ts';
import { SceneRenderer } from '../render/scene.ts';
import { sourceImage } from '../render/photos.ts';
import type { CaseState, Culprit, Mechanism, Motive, Source, SourceKind } from '../story/types.ts';
import { claimText, clock, getLang, hsLabel, kindLabel, locBlurb, locFloor, locName, num, ruleExplain, ruleName, srcText, srcTitle, srcWhere, t, timecode } from '../i18n.ts';

/** Source kind in words, in the active language (`ui.kinds.*`). */
export const KIND_LABEL = new Proxy({} as Record<SourceKind, string>, { get: (_, k) => kindLabel(k as SourceKind) });
/** Person names are proper names and stay as written in the story data. */
export const personName = (id: string): string => (PEOPLE as Record<string, { name: string }>)[id]?.name ?? id;
export const describeClaim = (c: Source['claims'][number]): string => capital(claimText(c, personName));
const lower = (x: string): string => x.toLocaleLowerCase(getLang());

export const flag = (text: string, cls = ''): HTMLElement => h('span', { class: 'flag ' + cls }, text);
/** Back-compat name used by modals. */
export const badge = flag;

export function conMap(cons: Contradiction[]): Map<string, Contradiction[]> {
  const m = new Map<string, Contradiction[]>();
  for (const c of cons) for (const id of [c.a, c.b]) { const l = m.get(id) ?? []; l.push(c); m.set(id, l); }
  return m;
}

/** Item number as printed on the evidence tag: E (hard), F (fragment), S (statement), counted in order of collection. */
export function itemNo(S: CaseState, id: string): string {
  const pre = (s: Source): string => (s.hard ? 'E' : s.kind === 'fragment' ? 'F' : 'S');
  const src = SOURCE_BY_ID[id];
  if (!src || !S.log.includes(id)) return t('ui.notLogged');
  const p = pre(src); let n = 0;
  for (const x of S.log) { if (pre(SOURCE_BY_ID[x]) === p) n++; if (x === id) break; }
  return `${p}-${String(n).padStart(2, '0')}`;
}

/** Status flags in words (never colour alone). */
export function statusFlags(src: Source, cs: Contradiction[]): HTMLElement[] {
  const active = cs.filter((c) => !c.resolved);
  const out: HTMLElement[] = [];
  if (active.some((c) => c.refuted === src.id)) out.push(flag(t('ui.flags.refuted'), 'bad'));
  else if (active.length && src.hard && active.every((c) => c.refuted && c.refuted !== src.id)) out.push(flag(t('ui.flags.refutes', { count: active.length }), 'ok'));
  else if (active.length) out.push(flag(active.length === 1 ? t('ui.flags.inConflict') : t('ui.flags.inConflictCount', { count: active.length }), 'warn'));
  else if (cs.length) out.push(flag(t('ui.flags.resolved'), 'ok'));
  return out;
}
export function sourceBadges(src: Source, cs: Contradiction[]): HTMLElement[] {
  return [flag(KIND_LABEL[src.kind], 'kind'), flag(t(src.hard ? 'ui.flags.hard' : 'ui.flags.soft'), src.hard ? 'hard' : 'soft'), ...statusFlags(src, cs)];
}

export function claimsList(src: Source): HTMLElement {
  if (!src.claims.length) return h('p', { class: 'muted' }, t('ui.claimsNone'));
  return h('ul', { class: 'readout' }, src.claims.map((c) => h('li', null, describeClaim(c))));
}

/** Photographed object, video frame or slip, as an <img>. */
export function thumb(src: Source, w: number, h2: number, cls = 'thumb'): HTMLElement {
  return h('img', { class: cls, src: sourceImage(src, w, h2), alt: '', width: w / 2, height: h2 / 2, decoding: 'async' });
}

const sentence = (x: string): string => (x === x.toLocaleUpperCase(getLang()) && x !== x.toLocaleLowerCase(getLang()) ? x.charAt(0) + lower(x.slice(1)) : x);
const capital = (x: string): string => x.charAt(0).toLocaleUpperCase(getLang()) + x.slice(1);
const short = (x: string): string => (x.length > 240 ? x.slice(0, 238).trimEnd() + '…' : x);
/** A plural phrase whose number is shown bold: the locale string carries `{n}` where the number goes. */
function boldCount(key: string, count: number): (string | HTMLElement)[] {
  const [before, after = ''] = t(key, { count, n: '\u0001' }).split('\u0001');
  return [before, h('b', null, num(count)), after];
}
export { sentence };

// ================================================================== SCENE
export interface SceneView { el: HTMLElement; update(): void; renderer: SceneRenderer }

/** Hotspot outline sizes (percent of the stage), matched to the painted objects. */
const HS_BOX: Record<string, [number, number]> = {
  'hs-door-ledger': [8, 16], 'hs-relay': [8, 26], 'hs-booth-recorder': [7, 7], 'hs-booth-loop': [10, 11], 'hs-booth-badge': [10, 11], 'npc-brisk': [11, 38], 'npc-pell': [11, 36],
  'hs-cradle': [8, 7], 'hs-wire': [10, 12], 'hs-safe': [9, 17], 'hs-photo': [9, 17], 'npc-quill': [11, 42],
  'hs-rig': [20, 28], 'hs-fuse': [9, 22], 'hs-b2-cam': [8, 9], 'hs-blackbox': [8, 8], 'hs-roque-reader': [11, 13], 'hs-chalk': [17, 12],
  'npc-voss': [10, 42], 'hs-annex-sign': [26, 60], 'hs-locker': [14, 38],
  'hs-dock-cam': [8, 9], 'hs-dock-console': [12, 22],
  'npc-quill-bar': [11, 42], 'hs-receipt': [11, 12],
};
const CAM_NO: Record<string, number> = { lobby: 1, office: 4, vault: 3, annex: 6, dock: 2, bar: 9 };
const NIGHT_CLOCK = [0, 41 * 60, 23 * 3600 + 5 * 60, 22 * 3600 + 30 * 60];

export function buildScene(host: Host): SceneView {
  const canvas = h('canvas', { class: 'scene-canvas', 'aria-hidden': 'true' });
  const hotLayer = h('div', { class: 'hotspots' });
  const plate = h('div', { class: 'plate' });
  const cam = h('div', { class: 'cam', 'aria-hidden': 'true' });
  const stage = h('div', { class: 'stage' }, canvas, hotLayer, plate, cam);
  const bezel = h('div', { class: 'bezel' }, stage);
  const nav = h('div', { class: 'loc-nav', role: 'group' });
  const blurb = h('p', { class: 'loc-blurb' });
  const side = h('aside', { class: 'side' });
  const navLabel = h('span', { class: 'nav-label' });
  const el = h('section', { class: 'scene-view' }, h('div', { class: 'scene-main' }, bezel, h('div', { class: 'nav-row' }, navLabel, nav), blurb), side);
  const renderer = new SceneRenderer(canvas);
  let lastLoc = '';
  const started = Date.now();
  const tc = h('span', { class: 'tc' });
  const tick = (): void => {
    const base = NIGHT_CLOCK[host.state.chapter] ?? 0;
    const secs = (base + Math.floor((Date.now() - started) / 1000)) % 86400;
    tc.textContent = timecode(secs);
  };
  window.setInterval(() => { if (!el.hidden && el.isConnected && !document.hidden) tick(); }, 1000);

  const update = (): void => {
    const S = host.state;
    const loc = LOCATIONS[S.loc];
    nav.setAttribute('aria-label', t('ui.scene.goToAria'));
    side.setAttribute('aria-label', t('ui.scene.sideAria'));
    navLabel.textContent = t('ui.scene.goTo');
    if (lastLoc !== S.loc) { renderer.setLocation(S.loc); lastLoc = S.loc; }
    plate.replaceChildren(h('strong', null, locName(loc.id)), h('span', null, locFloor(loc.id)));
    tick();
    cam.replaceChildren(h('span', null, t('ui.scene.cam', { n: CAM_NO[S.loc] ?? 1 })), tc);
    blurb.textContent = locBlurb(loc.id);
    clear(nav);
    for (const id of LOC_ORDER) {
      const L = LOCATIONS[id];
      const open = locationOpen(S, id);
      nav.appendChild(h('button', {
        class: 'loc' + (id === S.loc ? ' on' : ''), type: 'button', disabled: !open, 'aria-current': id === S.loc ? 'location' : null,
        'data-fk': 'loc-' + id, onclick: () => host.go(id),
      }, h('span', null, locName(L.id)), !open ? h('small', null, t('ui.scene.opensNight', { n: L.unlock })) : null));
    }
    clear(hotLayer);
    const spots = hotspotsAt(S, S.loc);
    for (const hs of spots) {
      const st = hotspotStatus(S, hs);
      const [bw, bh] = HS_BOX[hs.id] ?? [8, 10];
      hotLayer.appendChild(h('button', {
        class: `hot ${hs.kind}${st.done ? ' done' : ''}${!st.open ? ' locked' : ''}`, type: 'button', tabindex: -1, 'aria-hidden': 'true',
        style: `left:${hs.x - bw / 2}%;top:${hs.y - bh / 2}%;width:${bw}%;height:${bh}%`, 'data-hs': hs.id, onclick: () => host.openHotspot(hs.id),
      }, h('i', { class: 'c tl' }), h('i', { class: 'c tr' }), h('i', { class: 'c bl' }), h('i', { class: 'c br' }), h('i', { class: 'scan' }),
      h('span', { class: 'hot-label' }, hsLabel(hs), st.done ? h('em', null, t('ui.flags.logged')) : !st.open ? h('em', null, t('ui.flags.locked')) : null)));
    }
    clear(side);
    const ch = CHAPTERS[S.chapter - 1];
    const goals = chapterGoals(S);
    const verb = (k: string): string => t(`ui.scene.verbs.${k === 'talk' || k === 'lore' || k === 'decision' ? k : 'evidence'}`);
    side.append(
      h('section', { class: 'panel brief' }, h('h2', null, t('ui.scene.briefTitle', { n: ch.n, title: t(`case.chapters.${ch.n}.title`) })), h('p', null, t(`case.chapters.${ch.n}.brief`))),
      h('section', { class: 'panel' },
        h('h3', null, t(ch.n < 3 ? 'ui.scene.tonight' : 'ui.scene.finalNight')),
        goals.length
          ? h('ul', { class: 'goals' }, goals.map((g) => h('li', { class: g.done ? 'done' : '' }, h('span', { class: 'box', 'aria-hidden': 'true' }), h('span', null, t(`case.goals.${g.id}`)), h('span', { class: 'sr-only' }, t(g.done ? 'ui.scene.goalDone' : 'ui.scene.goalOpen')))))
          : h('p', null, t('ui.scene.finalGoal')),
        ch.n < 3
          ? h('button', { class: 'btn primary', type: 'button', disabled: !canCloseDay(S), onclick: () => host.confirmCloseDay(), 'data-fk': 'close-day' }, t('ui.scene.closeDay'))
          : h('button', { class: 'btn primary', type: 'button', onclick: () => host.setTab(S.ending ? 'conclude' : 'reconstruct'), 'data-fk': 'to-recon' }, t('ui.scene.openReconstruction'))),
      h('section', { class: 'panel room' }, h('h3', null, t('ui.scene.inRoom')),
        h('ul', { class: 'room-list' }, spots.map((hs) => {
          const st = hotspotStatus(S, hs);
          return h('li', null, h('button', {
            class: 'room-btn', type: 'button', 'data-fk': 'poi-' + hs.id, onclick: () => host.openHotspot(hs.id),
            onmouseenter: () => mark(hs.id, true), onmouseleave: () => mark(hs.id, false), onfocus: () => mark(hs.id, true), onblur: () => mark(hs.id, false),
          }, h('span', { class: 'verb' }, verb(hs.kind)), h('span', { class: 'name' }, hsLabel(hs)),
          st.done ? flag(t('ui.flags.logged'), 'ok') : !st.open ? flag(t('ui.flags.locked'), 'warn') : null));
        }))),
    );
  };
  const mark = (id: string, on: boolean): void => { hotLayer.querySelector(`[data-hs="${id}"]`)?.classList.toggle('hl', on); };
  return { el, update, renderer };
}

// ================================================================== LOG
let logFilter: 'all' | 'evidence' | 'fragment' | 'testimony' = 'all';
let logQuery = '';

export function renderLog(host: Host, root: HTMLElement): void {
  const S = host.state;
  const cons = conMap(contradictions(S));
  const all = collected(S);
  const items = all.filter((s) => {
    if (logFilter === 'evidence' && (s.kind === 'fragment' || s.kind === 'testimony')) return false;
    if (logFilter === 'fragment' && s.kind !== 'fragment') return false;
    if (logFilter === 'testimony' && s.kind !== 'testimony') return false;
    const q = logQuery.trim().toLowerCase();
    return !q || (srcTitle(s) + ' ' + srcText(s) + ' ' + srcWhere(s)).toLowerCase().includes(q);
  });
  const count = (f: typeof logFilter): number => all.filter((s) => f === 'all' || (f === 'evidence' ? s.kind !== 'fragment' && s.kind !== 'testimony' : s.kind === f)).length;
  const filters: [typeof logFilter, string][] = (['all', 'evidence', 'fragment', 'testimony'] as const).map((f) => [f, t(`ui.log.filters.${f}`)]);
  clear(root);
  put(root,
    h('div', { class: 'view-head' }, h('h2', null, t('ui.log.title')), h('p', { class: 'muted' }, t('ui.log.count', { count: S.log.length, total: SOURCES.length }))),
    h('div', { class: 'toolbar' },
      h('div', { class: 'seg', role: 'group', 'aria-label': t('ui.log.showAria') }, filters.map(([id, label]) => h('button', {
        class: 'seg-btn' + (logFilter === id ? ' on' : ''), type: 'button', 'aria-pressed': String(logFilter === id), 'data-fk': 'lf-' + id,
        onclick: () => { logFilter = id; host.rerender(); },
      }, label, h('span', { class: 'n' }, num(count(id)))))),
      h('label', { class: 'search' }, h('span', { class: 'sr-only' }, t('ui.log.searchLabel')),
        h('input', { type: 'search', placeholder: t('ui.log.searchPlaceholder'), value: logQuery, 'data-fk': 'log-q', oninput: (e: Event) => { logQuery = (e.target as HTMLInputElement).value; host.rerender(); } }))),
    items.length ? h('ol', { class: 'ev-list' }, items.map((s) => logRow(host, s, cons.get(s.id) ?? [])))
      : h('p', { class: 'empty' }, t(S.log.length ? 'ui.log.noMatch' : 'ui.log.empty')),
  );
}

function logRow(host: Host, s: Source, cs: Contradiction[]): HTMLElement {
  const S = host.state;
  const flags = statusFlags(s, cs);
  return h('li', null, h('button', { class: 'ev-row' + (flags.some((f) => f.classList.contains('bad')) ? ' refuted' : flags.length && !flags[0].classList.contains('ok') ? ' conflict' : ''), type: 'button', 'data-fk': 'open-' + s.id, onclick: () => host.openSource(s.id) },
    thumb(s, 192, 128),
    h('span', { class: 'tag' }, itemNo(S, s.id)),
    h('span', { class: 'ev-main' },
      h('span', { class: 'ev-title' }, srcTitle(s)),
      h('span', { class: 'ev-sub' }, t('ui.log.rowSub', { kind: KIND_LABEL[s.kind], reliability: t(s.hard ? 'ui.log.hard' : 'ui.log.soft'), where: srcWhere(s) }))),
    h('span', { class: 'ev-time' }, s.ts !== undefined ? clock(s.ts) : ''),
    h('span', { class: 'ev-flags' }, flags)));
}

// ================================================================== BOARD
let boardSel: string[] = [];

export function renderBoard(host: Host, root: HTMLElement): void {
  const S = host.state;
  const all = contradictions(S);
  const cons = conMap(all);
  const items = collected(S);
  const groups: [string, string, Source[]][] = [['scene', t('ui.board.sceneGroup'), items.filter((x) => x.subject === 'scene')]];
  for (const p of ['quill', 'brisk', 'voss', 'pell', 'roque'] as const) groups.push([p, PEOPLE[p].name, items.filter((x) => x.subject === p)]);
  const linkCount = (id: string): number => S.links.filter((l) => l[0] === id || l[1] === id).length;
  const active = all.filter((c) => !c.resolved).length;
  clear(root);
  put(root,
    h('div', { class: 'view-head row-head' },
      h('div', null, h('h2', null, t('ui.board.title')),
        h('p', { class: 'muted' }, t('ui.board.intro'))),
      h('div', { class: 'board-actions' },
        h('button', { class: 'btn primary', type: 'button', disabled: boardSel.length !== 2, 'data-fk': 'link-btn', onclick: () => {
          const [a, b] = boardSel; boardSel = []; host.apply(link(S, a, b));
        } }, boardSel.length === 2 ? t('ui.board.linkPair') : t('ui.board.pickTwo', { count: boardSel.length })),
        h('button', { class: 'btn', type: 'button', disabled: !boardSel.length, onclick: () => { boardSel = []; host.rerender(); } }, t('ui.board.clearSelection')))),
    h('p', { class: 'board-stats' }, h('span', null, boldCount('ui.board.openConflicts', active)), h('span', null, boldCount('ui.board.links', S.links.length))),
    items.length ? h('div', { class: 'board-cols' }, groups.filter((g) => g[2].length).map(([, name, list]) =>
      h('section', { class: 'col', 'aria-label': name }, h('h3', null, name, h('span', { class: 'n' }, num(list.length))),
        list.map((s) => {
          const sel = boardSel.includes(s.id);
          const n = (cons.get(s.id) ?? []).filter((c) => !c.resolved).length;
          const lc = linkCount(s.id);
          return h('button', {
            class: `pin${sel ? ' sel' : ''}${n ? ' flagged' : ''}`, type: 'button', 'aria-pressed': String(sel), 'data-fk': 'pin-' + s.id,
            onclick: () => { boardSel = sel ? boardSel.filter((x) => x !== s.id) : [...boardSel, s.id].slice(-2); host.rerender(); },
          }, thumb(s, 112, 76, 'pin-thumb'),
          h('span', { class: 'pin-body' },
            h('span', { class: 'pin-top' }, h('span', { class: 'tag small' }, itemNo(S, s.id)), s.ts !== undefined ? h('span', { class: 'time' }, clock(s.ts)) : null),
            h('span', { class: 'pin-title' }, srcTitle(s)),
            (n || lc) ? h('span', { class: 'pin-note' }, [n ? t('ui.board.pinConflicts', { count: n }) : '', lc ? t('ui.board.pinLinks', { count: lc }) : ''].filter(Boolean).join(', ')) : null));
        })))) : h('p', { class: 'empty' }, t('ui.board.empty')),
    boardSel.length ? h('section', { class: 'compare', 'aria-label': t('ui.board.selectedAria') }, boardSel.map((id, i) => {
      const s = SOURCE_BY_ID[id];
      return h('div', { class: 'cmp' }, thumb(s, 320, 214, 'cmp-img'),
        h('div', null, h('p', { class: 'cmp-k' }, t('ui.board.selected', { n: i + 1 })), h('h4', null, srcTitle(s)), h('p', null, short(srcText(s))),
          h('button', { class: 'btn small', type: 'button', onclick: () => host.openSource(id) }, t('ui.board.readFull'))));
    })) : null,
    S.links.length ? h('section', { class: 'panel links' }, h('h3', null, t('ui.board.linksTitle')),
      h('ul', { class: 'link-list' }, S.links.map((l) => {
        const con = linkConfirmed(S, l);
        return h('li', { class: con ? (con.resolved ? 'resolved' : 'confirmed') : '' },
          h('span', { class: 'pair' }, h('b', null, srcTitle(SOURCE_BY_ID[l[0]])), h('span', { class: 'with' }, t('ui.board.with')), h('b', null, srcTitle(SOURCE_BY_ID[l[1]]))),
          con ? flag(con.resolved ? t('ui.flags.contradictionResolved') : t('ui.flags.confirmed', { rule: lower(ruleName(con.rule)), id: con.rule }), con.resolved ? 'ok' : 'bad') : flag(t('ui.flags.associationOnly'), 'kind'),
          h('button', { class: 'btn small', type: 'button', onclick: () => { unlink(S, l[0], l[1]); host.persist(); host.rerender(); } }, t('ui.board.removeLink')));
      }))) : null,
  );
}

// ================================================================== RECONSTRUCT
let selFrag: string | null = null;

export function renderReconstruct(host: Host, root: HTMLElement): void {
  const S = host.state;
  const view = evaluateBoard(S);
  const frags = collected(S).filter((s) => s.kind === 'fragment' && s.ts !== undefined).sort((a, b) => (a.ts ?? 0) - (b.ts ?? 0));
  const placedIds = new Set(Object.values(S.board).filter(Boolean));
  const cons = conMap(contradictions(S));
  clear(root);
  put(root,
    h('div', { class: 'view-head' }, h('h2', null, t('ui.recon.title')),
      h('p', { class: 'muted' }, t('ui.recon.intro'))),
    h('div', { class: 'recon-status ' + (view.valid ? 'ok' : view.contradictions.length ? 'bad' : 'idle'), role: 'status' },
      view.valid ? t('ui.recon.valid')
        : view.contradictions.length ? t('ui.recon.conflicts', { count: view.contradictions.length })
          : t(!view.keyFilled ? 'ui.recon.keyEmpty' : 'ui.recon.keyUnverified')),
    h('ol', { class: 'bays' }, SLOTS.map((sl, i) => {
      const sv = view.slots[i];
      const frag = sv.frag ? SOURCE_BY_ID[sv.frag] : null;
      const eligible = selFrag ? slotFor(SOURCE_BY_ID[selFrag]) === sl.id : false;
      const status = sv.status === 'conflict' ? t('ui.recon.conflictsWith', { count: sv.conflicts.length }) : t(sv.status === 'ok' ? 'ui.recon.holds' : sv.status === 'unverified' ? 'ui.recon.unverified' : 'ui.recon.empty');
      return h('li', { class: `bay ${sv.status}${eligible ? ' eligible' : ''}${sl.key ? ' key' : ''}` },
        h('div', { class: 'bay-head' }, h('span', { class: 'bay-n' }, num(i + 1)), h('strong', null, t(`case.slots.${sl.id}`))),
        h('div', { class: 'bay-time' }, t('ui.recon.window', { from: clock(sl.from), to: clock(sl.to) }), sl.key ? h('span', { class: 'keyslot' }, t('ui.recon.keySlot')) : null),
        frag ? h('div', { class: 'bay-frag' }, thumb(frag, 320, 180, 'frame'), h('b', null, srcTitle(frag)),
          h('div', { class: 'row' },
            h('button', { class: 'btn small', type: 'button', onclick: () => host.openSource(frag.id) }, t('ui.recon.read')),
            h('button', { class: 'btn small', type: 'button', 'data-fk': 'clear-' + sl.id, onclick: () => { host.apply(place(S, sl.id, null)); } }, t('ui.recon.clearSlot'))))
          : h('button', { class: 'bay-empty', type: 'button', disabled: !eligible, 'data-fk': 'slot-' + sl.id,
            onclick: () => { if (selFrag) { const f = selFrag; selFrag = null; host.apply(place(S, sl.id, f)); } } },
          t(eligible ? 'ui.recon.placeHere' : 'ui.recon.noFragment')),
        h('p', { class: 'bay-status' }, status));
    })),
    h('section', { class: 'panel tray' }, h('h3', null, t('ui.recon.tray')),
      h('p', { class: 'muted small' }, t(selFrag ? 'ui.recon.trayHintSelected' : 'ui.recon.trayHint')),
      frags.length ? h('ul', { class: 'strip' }, frags.map((f) => {
        const slot = SLOTS.find((x) => x.id === slotFor(f));
        const placed = placedIds.has(f.id);
        const sel = selFrag === f.id;
        return h('li', { class: 'reel' + (sel ? ' sel' : '') + (placed ? ' placed' : '') },
          thumb(f, 320, 180, 'frame'),
          h('div', { class: 'reel-body' },
            h('b', null, srcTitle(f)),
            h('span', { class: 'muted small' }, t('ui.recon.recorded', { time: clock(f.ts ?? 0), slot: slot ? t(`case.slots.${slot.id}`) : t('ui.recon.noSlot') })),
            h('span', { class: 'ev-flags' }, statusFlags(f, cons.get(f.id) ?? [])),
            h('div', { class: 'row' },
              h('button', { class: 'btn small', type: 'button', onclick: () => host.openSource(f.id) }, t('ui.recon.read')),
              placed ? flag(t('ui.flags.onBoard'), 'ok')
                : h('button', { class: 'btn small' + (sel ? ' primary' : ''), type: 'button', 'aria-pressed': String(sel), 'data-fk': 'sel-' + f.id, onclick: () => { selFrag = sel ? null : f.id; host.rerender(); } }, t(sel ? 'ui.recon.selectedBtn' : 'ui.recon.select')))));
      })) : h('p', { class: 'empty' }, t('ui.recon.trayEmpty'))),
    view.contradictions.length ? h('section', { class: 'panel' }, h('h3', null, t('ui.recon.boardContradicts')), h('ol', { class: 'analysis' }, view.contradictions.map((c) => conCard(host, c, false)))) : null,
  );
}

// ================================================================== CONTRADICTIONS
let showResolved = false;

function claimOf(c: Contradiction, side: 0 | 1): string | null {
  const parts = c.id.split('|');
  const src = SOURCE_BY_ID[side === 0 ? c.a : c.b];
  const idx = Number(parts[3 + side]);
  const cl = Number.isInteger(idx) && idx >= 0 ? src.claims[idx] : undefined;
  return cl ? describeClaim(cl) : null;
}

export function conCard(host: Host, c: Contradiction, withOpen = true): HTMLElement {
  const A = SOURCE_BY_ID[c.a]; const B = SOURCE_BY_ID[c.b];
  const refutedSrc = SOURCE_BY_ID[c.refuted ?? ''];
  const verdict = c.resolved ? t('ui.contra.verdictResolved') : c.verdict === 'refuted' ? t('ui.contra.verdictRefuted', { title: refutedSrc ? srcTitle(refutedSrc) : t('ui.contra.softFallback') }) : t('ui.contra.verdictDisputed');
  const side = (s: Source, i: 0 | 1): HTMLElement => {
    const cl = claimOf(c, i);
    return h('div', { class: 'side-src' + (c.refuted === s.id ? ' loses' : '') },
      h('span', { class: 'src-k' }, t(s.hard ? 'ui.contra.hardKind' : 'ui.contra.softKind', { kind: lower(KIND_LABEL[s.kind]) })),
      withOpen ? h('button', { class: 'linkish', type: 'button', onclick: () => host.openSource(s.id) }, srcTitle(s)) : h('b', null, srcTitle(s)),
      cl ? h('span', { class: 'claim' }, cl) : null);
  };
  return h('li', { class: 'finding ' + (c.resolved ? 'resolved' : c.verdict) },
    h('div', { class: 'finding-head' }, h('span', { class: 'rule' }, c.rule), h('strong', null, ruleName(c.rule))),
    h('div', { class: 'vs' }, side(A, 0), h('span', { class: 'vs-mark', 'aria-hidden': 'true' }, t('ui.contra.against')), side(B, 1)),
    (() => { const d = c.gap !== undefined && c.need !== undefined ? capital(t('rules.travelGap', { gap: c.gap, need: c.need })) + '.' : null; return d ? h('p', { class: 'detail' }, d) : null; })(),
    h('p', { class: 'verdict' }, verdict, ' ', h('span', { class: 'muted' }, ruleExplain(c.rule))));
}

export function renderContradictions(host: Host, root: HTMLElement): void {
  const all = contradictions(host.state);
  const active = all.filter((c) => !c.resolved);
  const resolved = all.filter((c) => c.resolved);
  clear(root);
  put(root,
    h('div', { class: 'view-head' }, h('h2', null, t('ui.contra.title')),
      h('p', { class: 'muted' }, t('ui.contra.intro'))),
    h('details', { class: 'panel rules' }, h('summary', null, t('ui.contra.rulesSummary')),
      h('dl', { class: 'rule-list' }, (Object.keys(RULES) as (keyof typeof RULES)[]).map((r) => [h('dt', null, h('span', { class: 'rule' }, r), ' ', ruleName(r)), h('dd', null, ruleExplain(r))]))),
    active.length ? h('ol', { class: 'analysis' }, active.map((c) => conCard(host, c))) : h('p', { class: 'empty' }, t('ui.contra.empty')),
    resolved.length ? h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: showResolved, onchange: (e: Event) => { showResolved = (e.target as HTMLInputElement).checked; host.rerender(); } }), t('ui.contra.showResolved', { count: resolved.length })) : null,
    showResolved ? h('ol', { class: 'analysis' }, resolved.map((c) => conCard(host, c))) : null,
  );
}

// ================================================================== CONCLUDE
// Answer ids are what the save file and the engine compare; labels are looked up at display time.
const CULPRITS = (): [Culprit, string][] => [['quill', 'Mara Quill'], ['brisk', 'Teodor Brisk'], ['voss', 'Linnea Voss'], ['pell', 'Ottoline Pell'], ['none', t('ui.conclude.culprits.none')]];
const MECHS = (): [Mechanism, string][] => (['self-overload', 'sabotage-restore', 'blackout-strike'] as const).map((m) => [m, t(`ui.conclude.mechanisms.${m}`)]);
const MOTIVES = (): [Motive, string][] => (['inheritance-money', 'cover-smuggling', 'stolen-grief', 'despair'] as const).map((m) => [m, t(`ui.conclude.motives.${m}`)]);

let lastCheck = false;

export function renderConclude(host: Host, root: HTMLElement): void {
  const S = host.state;
  const c = S.conclusion;
  clear(root);
  if (S.ending) {
    put(root, h('div', { class: 'view-head' }, h('h2', null, t('ui.conclude.filedTitle'))), h('p', null, t('ui.conclude.filedText')),
      h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'button', onclick: () => host.openEnding() }, t('ui.conclude.readEnding')), h('button', { class: 'btn', type: 'button', onclick: () => host.newCase() }, t('ui.conclude.newCase'))));
    return;
  }
  const radios = <T extends string>(n: number, legend: string, name: string, opts: [T, string][], cur: T | '', set: (v: T) => void): HTMLElement =>
    h('fieldset', { class: 'q' }, h('legend', null, h('span', { class: 'qn' }, num(n)), legend), opts.map(([v, label]) =>
      h('label', { class: 'opt' + (cur === v ? ' on' : '') }, h('input', { type: 'radio', name, value: v, checked: cur === v, onchange: () => { set(v); host.persist(); lastCheck = false; host.rerender(); } }), h('span', null, label))));
  const log = collected(S);
  const res = lastCheck ? check(S) : null;
  const field = (ok: boolean, label: string, hint: string): HTMLElement =>
    h('li', { class: ok ? 'ok' : 'no' }, h('span', { class: 'mark', 'aria-hidden': 'true' }, ok ? '✓' : '✗'), h('span', null, h('strong', null, t(ok ? 'ui.conclude.supported' : 'ui.conclude.notSupported', { label })), ok ? null : h('span', { class: 'muted' }, ' ' + hint)));
  put(root,
    h('div', { class: 'view-head' }, h('h2', null, t('ui.conclude.title')),
      h('p', { class: 'muted' }, t(S.chapter < 3 ? 'ui.conclude.draftEarly' : 'ui.conclude.intro'))),
    h('form', { class: 'filing', onsubmit: (e: Event) => e.preventDefault() },
      h('div', { class: 'concl-grid' },
        radios(1, t('ui.conclude.who'), 'culprit', CULPRITS(), c.culprit, (v) => setConclusion(S, { culprit: v })),
        radios(2, t('ui.conclude.how'), 'mech', MECHS(), c.mechanism, (v) => setConclusion(S, { mechanism: v })),
        radios(3, t('ui.conclude.why'), 'motive', MOTIVES(), c.motive, (v) => setConclusion(S, { motive: v }))),
      h('fieldset', { class: 'q support' }, h('legend', null, h('span', { class: 'qn' }, num(4)), t('ui.conclude.cite', { count: c.support.length, max: MAX_SUPPORT })),
        log.length ? h('div', { class: 'support-list' }, log.map((s) => {
          const on = c.support.includes(s.id);
          return h('label', { class: 'opt cite' + (on ? ' on' : '') }, h('input', { type: 'checkbox', checked: on, disabled: !on && c.support.length >= MAX_SUPPORT, onchange: () => { toggleSupport(S, s.id); host.persist(); lastCheck = false; host.rerender(); } }),
            h('span', { class: 'tag small' }, itemNo(S, s.id)), h('span', null, srcTitle(s)));
        })) : h('p', { class: 'empty' }, t('ui.conclude.logEmpty'))),
      h('div', { class: 'row' },
        h('button', { class: 'btn', type: 'button', 'data-fk': 'check-btn', onclick: () => { lastCheck = true; host.rerender(); } }, t('ui.conclude.runCheck')),
        h('button', { class: 'btn primary', type: 'button', disabled: !c.culprit || S.chapter < 3, 'data-fk': 'submit-btn', onclick: () => host.openSubmit() }, t('ui.conclude.file')))),
    res ? h('section', { class: 'panel report', role: 'status' }, h('h3', null, t('ui.conclude.reportTitle')), h('p', { class: 'muted small' }, t('ui.conclude.reportPreview')),
      h('ul', { class: 'checks' },
        field(res.supported.culprit, t('ui.conclude.labels.culprit'), t('case.proofHints.culprit')),
        field(res.supported.mechanism, t('ui.conclude.labels.mechanism'), t('case.proofHints.mechanism')),
        field(res.supported.motive, t('ui.conclude.labels.motive'), t('case.proofHints.motive')),
        field(res.board.valid, t('ui.conclude.labels.reconstruction'), t(res.board.contradictions.length ? 'ui.conclude.hintBoardContradicts' : 'ui.conclude.hintFillKeys')),
        S.log.includes('ev-ledger') ? field(res.lawful, t('ui.conclude.labels.lawfulness'), t('ui.conclude.hintLawfulness')) : null)) : null,
  );
}

export function resetViewState(): void { boardSel = []; selFrag = null; logFilter = 'all'; logQuery = ''; lastCheck = false; showResolved = false; }
