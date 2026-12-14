import { h, openModal } from './dom.ts';
import type { Modal } from './dom.ts';
import type { Host } from './host.ts';
import { CHAPTERS, ENDINGS, PEOPLE, REVELATIONS, SOURCE_BY_ID, TALKS } from '../story/data.ts';
import { choose, contradictions, decideSafe, enterNode, collectHotspot, epilogueKeys, hotspotStatus, talkStart, visibleChoices, check, has } from '../story/engine.ts';
import { RULES } from '../story/rules.ts';
import { HOTSPOTS_BY_ID } from './util.ts';
import { KIND_LABEL, claimsList, flag, itemNo, sentence, statusFlags } from './views.ts';
import { SceneRenderer } from '../render/scene.ts';
import { personPhoto, sourceImage } from '../render/photos.ts';
import type { EndingId, Source, TalkId } from '../story/types.ts';
import { mountLanguageSwitcher, formatDate, raw } from '../../../../i18n/src';
import { clock, hsExamine, hsLabel, hsLocked, locName, num, personRole, ruleExplain, ruleName, srcText, srcTitle, srcWhere, t } from '../i18n.ts';

type Kids = (string | Node | null | undefined | false | Kids)[];

/** Opens a modal whose content `build()` is re-run in place after a language switch. */
function liveModal(cls: string, build: () => Kids, opts: Parameters<typeof openModal>[1] = {}): Modal {
  const part = h('div', { style: 'display:contents' }, build());
  const body = h('div', { class: cls }, part);
  return openModal(body, { ...opts, refresh: () => { part.replaceChildren(...flat(build())); opts.refresh?.(); } });
}
const flat = (k: Kids): Node[] => k.flatMap((x) => (Array.isArray(x) ? flat(x) : x === null || x === undefined || x === false ? [] : [typeof x === 'string' ? document.createTextNode(x) : x]));

/** A switcher that survives the in-place refresh of the modal around it. */
function langRow(m: () => Modal | undefined, cls = 'lang-row'): HTMLElement {
  const host = h('div', { class: cls });
  const dispose = mountLanguageSwitcher(host, { variant: 'pill', align: 'start' });
  queueMicrotask(() => { const mm = m(); if (mm) { const prev = mm.close; mm.close = () => { dispose(); prev(); }; } });
  return host;
}

const caseDate = (): string => formatDate(new Date(2091, 10, 3), { dateStyle: 'long' });

/** Photo or frame with its paper tag, as shown in evidence sheets. */
function exhibit(host: Host, src: Source, dim = false): HTMLElement {
  return h('figure', { class: 'exhibit' + (dim ? ' dim' : '') },
    h('img', { src: sourceImage(src, 640, 430), alt: t('ui.sheet.photoAlt', { title: srcTitle(src) }), width: 320, height: 215 }),
    h('figcaption', { class: 'paper-tag' },
      h('span', { class: 'no' }, itemNo(host.state, src.id)),
      h('span', null, srcTitle(src)),
      h('span', { class: 'case' }, t('case.name'))));
}

function provenance(src: Source): HTMLElement {
  const rows: [string, string, boolean][] = [[t('ui.sheet.found'), srcWhere(src), false], [t('ui.sheet.type'), KIND_LABEL[src.kind], false], [t('ui.sheet.reliability'), t(src.hard ? 'ui.sheet.hardReliability' : 'ui.sheet.softReliability'), false]];
  if (src.ts !== undefined) rows.splice(1, 0, [t('ui.sheet.recorded'), clock(src.ts), true]);
  return h('dl', { class: 'prov' }, rows.map(([k, v, mono]) => [h('dt', null, k), h('dd', { class: mono ? 'mono' : '' }, v)]));
}

// ------------------------------------------------------------------ source / evidence
export function openSourceModal(host: Host, id: string): void {
  const src = SOURCE_BY_ID[id];
  if (!src) return;
  const S = host.state;
  let m: Modal | undefined;
  const build = (): Kids => {
    const cs = contradictions(S).filter((c) => c.a === id || c.b === id);
    return [exhibit(host, src),
      h('div', { class: 'sheet-text' },
        h('h2', null, srcTitle(src)),
        h('div', { class: 'flags' }, statusFlags(src, cs)),
        provenance(src),
        h('p', { class: 'evidence-text' }, srcText(src)),
        has(S, id) ? h('section', null, h('h3', null, t('ui.sheet.claimsTitle')), claimsList(src)) : null,
        cs.length ? h('section', null, h('h3', null, t('ui.sheet.contradictionsTitle')), h('ul', { class: 'con-mini' }, cs.map((c) => h('li', { class: c.resolved ? 'resolved' : c.verdict },
          h('span', { class: 'rule' }, c.rule), ' ', t('ui.sheet.conWith', { rule: ruleName(c.rule) }), ' ', h('b', null, srcTitle(SOURCE_BY_ID[c.a === id ? c.b : c.a])), c.resolved ? t('ui.sheet.conResolved') : '')))) : null,
        h('div', { class: 'row end' }, h('button', { class: 'btn primary', type: 'button', 'data-autofocus': '', onclick: () => m?.close() }, t('common:actions.close'))))];
  };
  m = liveModal('sheet', build, { label: () => srcTitle(src), wide: true });
}

// ------------------------------------------------------------------ hotspot
export function openHotspotModal(host: Host, hsId: string): void {
  const S = host.state;
  const hs = HOTSPOTS_BY_ID[hsId];
  if (!hs) return;
  if (hs.kind === 'talk' && hs.talk) { openTalk(host, hs.talk); return; }
  let m: Modal | undefined;
  const closeRow = (): HTMLElement => h('div', { class: 'row end' }, h('button', { class: 'btn primary', type: 'button', 'data-autofocus': '', onclick: () => m?.close() }, t('common:actions.close')));
  if (hs.kind === 'lore') {
    m = liveModal('modal-body', () => [h('p', { class: 'kicker' }, t('ui.hotspot.observation')), h('h2', null, hsLabel(hs)), h('p', { class: 'evidence-text' }, hsExamine(hs)), closeRow()], { label: () => hsLabel(hs) });
    return;
  }
  const src = hs.source ? SOURCE_BY_ID[hs.source] : undefined;
  if (!src) return;
  const build = (): Kids => {
    const st = hotspotStatus(S, hs);
    const done = has(S, src.id);
    const isDecision = hs.kind === 'decision' && S.decisions.bleed === 'unset' && S.chapter < 3;
    const buttons: HTMLElement[] = [];
    if (done) buttons.push(h('span', { class: 'muted' }, t('ui.hotspot.alreadyLogged')));
    else if (!st.open) buttons.push(h('p', { class: 'locked-text' }, st.reasonKey ? t(st.reasonKey) : hs.lockedText ? hsLocked(hs) : t('case.notices.locked')));
    else if (isDecision) {
      buttons.push(
        h('button', { class: 'btn danger', type: 'button', onclick: () => { m?.close(); host.apply(decideSafe(S, 'bleed')); }, 'data-fk': 'dec-bleed' }, t('ui.hotspot.bleed')),
        h('button', { class: 'btn primary', type: 'button', 'data-autofocus': '', onclick: () => { m?.close(); host.apply(decideSafe(S, 'subpoena')); } }, t('ui.hotspot.subpoena')));
    } else {
      buttons.push(h('button', { class: 'btn primary', type: 'button', 'data-autofocus': '', onclick: () => { m?.close(); host.apply(collectHotspot(S, hs.id)); } }, t('ui.hotspot.collect')));
    }
    const cs = contradictions(S).filter((c) => c.a === src.id || c.b === src.id);
    const open = st.open || done;
    return [open ? exhibit(host, src) : h('figure', { class: 'exhibit sealed' }, h('div', { class: 'sealed-box' }, h('span', null, t('ui.hotspot.notAvailable')))),
      h('div', { class: 'sheet-text' },
        h('h2', null, hsLabel(hs)),
        done ? h('div', { class: 'flags' }, flag(t('ui.flags.logged'), 'ok'), statusFlags(src, cs)) : null,
        open ? provenance(src) : null,
        h('p', { class: 'evidence-text' }, !open ? hsLocked(hs) : srcText(src)),
        done ? h('section', null, h('h3', null, t('ui.sheet.claimsTitle')), claimsList(src)) : null,
        isDecision ? h('p', { class: 'muted' }, t('ui.hotspot.taintWarning')) : null,
        h('div', { class: 'row end' }, buttons, h('button', { class: 'btn', type: 'button', onclick: () => m?.close() }, t('common:actions.close'))))];
  };
  m = liveModal('sheet', build, { label: () => hsLabel(hs), wide: true });
}

// ------------------------------------------------------------------ talk
/** Transcript lines keep ids, not text, so a language switch re-renders the whole interview. */
interface Line { who: 'npc' | 'you'; node?: string; choice?: string }

export function openTalk(host: Host, talkId: TalkId): void {
  const S = host.state;
  const talk = TALKS[talkId];
  const person = PEOPLE[talk.who];
  const lines: Line[] = [];
  let node = talkStart(S, talk);
  let m: Modal | undefined;
  const log = h('div', { class: 'transcript', role: 'log', 'aria-live': 'polite' });
  const choicesEl = h('div', { class: 'choices' });
  const roleLine = h('p', { class: 'muted' });
  const hint = h('p', { class: 'muted hint' });
  const lineText = (l: Line): string => (l.node ? t(`dialogue.${talk.id}.nodes.${l.node}`) : choiceText(l.choice ?? '', false));
  const choiceText = (id: string, withTone: boolean): string => {
    const c = Object.values(talk.nodes).flatMap((n) => n.choices).find((x) => x.id === id);
    const base = id === 'leave' ? t('dialogue.leave') : t(`dialogue.${talk.id}.choices.${id}`);
    return withTone && c && (c.tone === 'pressure' || c.tone === 'rapport') ? `${base} ${t(`dialogue.tone.${c.tone}`)}` : base;
  };
  const enter = (id: string): void => {
    node = id;
    host.apply(enterNode(S, talk, id));
    lines.push({ who: 'npc', node: id });
  };
  const render = (focus = true): void => {
    roleLine.textContent = t('ui.talk.roleLine', { role: personRole(talk.who), place: locName(S.loc) });
    hint.textContent = t('ui.talk.hint');
    log.replaceChildren(...lines.slice(-6).map((l) => h('p', { class: 'line ' + l.who }, h('b', null, l.who === 'npc' ? person.name.split(' ').slice(-1)[0] : 'Halvard'), h('span', null, lineText(l)))));
    log.scrollTop = log.scrollHeight;
    const vis = visibleChoices(S, talk, talk.nodes[node]);
    choicesEl.replaceChildren(...vis.map((c, i) => h('button', {
      class: `choice ${c.tone}`, type: 'button', 'data-choice': c.id, onclick: () => pick(c.id),
    }, h('span', { class: 'num' }, num(i + 1)), h('span', null, choiceText(c.id, true)))));
    if (focus) (choicesEl.firstElementChild as HTMLElement | null)?.focus();
  };
  const pick = (cid: string): void => {
    const c = talk.nodes[node].choices.find((x) => x.id === cid);
    if (!c) return;
    lines.push({ who: 'you', choice: c.id });
    const r = choose(S, talk, node, cid);
    host.apply(r.events);
    if (r.next === null) { m?.close(); return; }
    node = r.next;
    lines.push({ who: 'npc', node });
    render();
  };
  enter(node);
  const body = h('div', { class: 'modal-body talk' },
    h('div', { class: 'talk-head' }, h('img', { class: 'idphoto', src: personPhoto(talk.who, 180), alt: '', width: 72, height: 86 }),
      h('div', null, h('h2', null, person.name), roleLine)),
    log, choicesEl, hint);
  m = openModal(body, {
    label: () => t('ui.talk.aria', { name: person.name }), wide: true,
    refresh: () => render(false),
    onKey: (e) => {
      if (/^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const b = choicesEl.children[Number(e.key) - 1] as HTMLElement | undefined;
        if (b) { e.preventDefault(); b.click(); return true; }
      }
      return false;
    },
  });
  render();
}

// ------------------------------------------------------------------ revelation / chapter / ending overlays
export function openRevelation(host: Host, id: string, onDone?: () => void): void {
  if (!REVELATIONS[id]) { onDone?.(); return; }
  host.sound.revelation();
  let m: Modal | undefined;
  const title = (): string => sentence(t(`case.revelations.${id}.title`));
  m = liveModal('modal-body overlay-card reveal', () => [
    h('h2', { class: 'display glitch', 'data-text': title() }, title()),
    (raw<string[]>(`ghost-signal:case.revelations.${id}.${'lines'}`) ?? []).map((l) => h('p', null, l)),
    h('div', { class: 'row end' }, h('button', { class: 'btn primary', type: 'button', 'data-autofocus': '', onclick: () => m?.close() }, t('common:actions.continue')))],
  { label: title, cls: 'cinema', onClose: onDone });
}

export function openChapter(host: Host, n: number, onDone?: () => void): void {
  const prev = CHAPTERS[n - 2];
  const ch = CHAPTERS[n - 1];
  host.sound.notify();
  let m: Modal | undefined;
  const word = (): string => (n >= 1 && n <= 3 ? t(`ui.chapter.nightWord.${n}`) : num(n));
  m = liveModal('modal-body overlay-card', () => [
    h('h2', { class: 'display' }, t('ui.chapter.title', { word: word(), title: t(`case.chapters.${ch.n}.title`) })),
    prev ? h('p', { class: 'muted' }, t(`case.chapters.${prev.n}.close`)) : null,
    h('p', null, t(`case.chapters.${ch.n}.brief`)),
    h('div', { class: 'row end' }, h('button', { class: 'btn primary', type: 'button', 'data-autofocus': '', onclick: () => m?.close() }, t('ui.chapter.begin', { word: word() })))],
  { label: () => t('ui.scene.briefTitle', { n, title: t(`case.chapters.${ch.n}.title`) }), cls: 'cinema', onClose: onDone });
}

export function openConfirmClose(host: Host, onYes: () => void): void {
  const ch = CHAPTERS[host.state.chapter - 1];
  let m: Modal | undefined;
  m = liveModal('modal-body', () => [h('h2', null, t('ui.closeDay.title')),
    h('p', null, t('ui.closeDay.text', { n: ch.n })),
    h('div', { class: 'row end' }, h('button', { class: 'btn', type: 'button', onclick: () => m?.close() }, t('ui.closeDay.notYet')),
      h('button', { class: 'btn primary', type: 'button', 'data-autofocus': '', onclick: () => { m?.close(); onYes(); } }, t('ui.scene.closeDay')))], { label: () => t('ui.scene.closeDay') });
}

export function openSubmitModal(host: Host, onYes: (mother?: 'return' | 'seal' | 'release') => void): void {
  const S = host.state;
  const c = S.conclusion;
  const res = check(S);
  const askMother = has(S, 'ev-ledger') && c.culprit === 'voss';
  let mother: 'return' | 'seal' | 'release' = 'seal';
  let m: Modal | undefined;
  m = liveModal('modal-body', () => [h('h2', null, t('ui.submit.title')),
    h('p', null, t('ui.submit.text', { name: c.culprit === 'none' ? t('ui.submit.noOne') : PEOPLE[c.culprit as 'voss'].name })),
    !res.complete ? h('p', { class: 'warn-text' }, t('ui.submit.incomplete')) : null,
    askMother ? h('fieldset', { class: 'q' }, h('legend', null, t('ui.submit.motherLegend')),
      (['return', 'seal', 'release'] as const).map((v) => h('label', { class: 'opt' + (v === mother ? ' on' : '') }, h('input', { type: 'radio', name: 'mother', value: v, checked: v === mother, onchange: () => { mother = v; } }), h('span', null, t(`ui.submit.mother.${v}`))))) : null,
    h('div', { class: 'row end' }, h('button', { class: 'btn', type: 'button', 'data-autofocus': '', onclick: () => m?.close() }, t('ui.closeDay.notYet')),
      h('button', { class: 'btn danger', type: 'button', onclick: () => { m?.close(); onYes(askMother ? mother : undefined); } }, t('ui.submit.fileIt')))], { label: () => t('ui.submit.title') });
}

export function openEndingModal(host: Host, id: EndingId): void {
  const S = host.state;
  const e = ENDINGS.find((x) => x.id === id)!;
  host.sound.ending(id === 'clean-signal' ? 'good' : id === 'burned-evidence' || id === 'ghost-remains' ? 'neutral' : 'bad');
  const epi = epilogueKeys(S);
  const reached = host.data.endings.length;
  let m: Modal | undefined;
  m = liveModal('modal-body overlay-card ending', () => [
    h('h2', { class: 'display' }, sentence(t(`endings.${id}.title`))),
    e.canonical ? h('p', { class: 'canon' }, t('ui.ending.canonical')) : null,
    h('p', { class: 'lead' }, t(`endings.${id}.summary`)),
    (raw<string[]>(`ghost-signal:endings.${id}.${'body'}`) ?? e.body).map((p) => h('p', null, p)),
    epi.length ? h('div', { class: 'epilogue' }, h('h3', null, t('ui.ending.choicesTitle')), epi.map((k) => h('p', null, t(k)))) : null,
    h('p', { class: 'muted' }, `${t('ui.ending.found', { count: reached, total: ENDINGS.length })} ${e.canonical ? '' : t('ui.ending.stillOut')}`),
    h('div', { class: 'row end' },
      h('button', { class: 'btn', type: 'button', onclick: () => m?.close() }, t('ui.ending.readCaseFile')),
      h('button', { class: 'btn', type: 'button', onclick: () => { m?.close(); host.openTitle(); } }, t('ui.ending.titleScreen')),
      h('button', { class: 'btn primary', type: 'button', 'data-autofocus': '', onclick: () => { m?.close(); host.newCase(); } }, t('ui.conclude.newCase')))],
  { label: () => t(`endings.${id}.title`), cls: 'cinema', wide: true });
}

// ------------------------------------------------------------------ help / settings / endings / title
export function openHelp(): void {
  let m: Modal | undefined;
  // Key labels are `<row>Keys` in the locale files: 'focusKeys', 'activateKeys', 'sectionsKeys', 'replyKeys', 'closeKeys', 'muteKeys', 'helpKeys'.
  const keys = ['focus', 'activate', 'sections', 'reply', 'close', 'mute', 'help'] as const;
  m = liveModal('modal-body', () => [h('h2', null, t('ui.help.title')),
    h('p', null, t('ui.help.intro')),
    h('h3', null, t('ui.help.sourcesTitle')),
    h('p', null, t('ui.help.sources')),
    h('h3', null, t('ui.help.reconTitle')),
    h('p', null, t('ui.help.recon')),
    h('h3', null, t('ui.help.conclusionTitle')),
    h('p', null, t('ui.help.conclusion')),
    h('h3', null, t('ui.help.rulesTitle')),
    h('dl', { class: 'rule-list' }, (Object.keys(RULES) as (keyof typeof RULES)[]).map((r) => [h('dt', null, h('span', { class: 'rule' }, r), ' ', ruleName(r)), h('dd', null, ruleExplain(r))])),
    h('h3', null, t('ui.help.keysTitle')),
    h('table', { class: 'keys' }, h('tbody', null,
      keys.map((k) => h('tr', null, h('th', null, h('kbd', null, t(`ui.help.keys.${k}Keys`))), h('td', null, t(`ui.help.keys.${k}`)))))),
    h('div', { class: 'row end' }, h('button', { class: 'btn primary', type: 'button', 'data-autofocus': '', onclick: () => m?.close() }, t('common:actions.close')))],
  { label: () => t('ui.help.title'), wide: true });
}

export function openSettings(host: Host): void {
  const st = host.data.settings;
  let m: Modal | undefined;
  const upd = (fn: () => void): void => { fn(); host.applySettings(); host.persist(); };
  const group = <T extends string>(legend: string, name: string, opts: [T, string, string?][], cur: () => T, set: (v: T) => void): HTMLElement =>
    h('fieldset', { class: 'q seg-field' }, h('legend', null, legend), h('div', { class: 'seg' }, opts.map(([v, l, hint]) => h('label', { class: 'seg-btn' + (cur() === v ? ' on' : ''), title: hint ?? null },
      h('input', { type: 'radio', name, value: v, checked: cur() === v, onchange: (e: Event) => { upd(() => set(v)); const box = (e.target as HTMLElement).closest('.seg'); box?.querySelectorAll('.seg-btn').forEach((x) => x.classList.toggle('on', x.contains(e.target as Node))); } }), h('span', null, l)))));
  const head = h('div', { style: 'display:contents' });
  const rest = h('div', { style: 'display:contents' });
  const paint = (): void => {
    head.replaceChildren(h('h2', null, t('common:actions.settings')));
    rest.replaceChildren(
      h('label', { class: 'field' }, h('span', null, t('ui.settings.volume')), h('input', { type: 'range', min: 0, max: 100, value: st.volume, 'aria-label': t('ui.settings.volume'), 'data-autofocus': '', oninput: (e: Event) => upd(() => { st.volume = Number((e.target as HTMLInputElement).value); }) })),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: st.muted, onchange: (e: Event) => upd(() => { st.muted = (e.target as HTMLInputElement).checked; }) }), t('ui.settings.mute')),
      group(t('ui.settings.textSize'), 'tsize', [['small', t('ui.settings.small')], ['medium', t('ui.settings.medium')], ['large', t('ui.settings.large')]], () => st.textSize, (v) => { st.textSize = v; }),
      group(t('ui.settings.quality'), 'quality', [['low', t('ui.settings.low'), t('ui.settings.lowHint')], ['medium', t('ui.settings.medium')], ['high', t('ui.settings.high'), t('ui.settings.highHint')]], () => st.quality, (v) => { st.quality = v; }),
      h('p', { class: 'muted small' }, t('ui.settings.qualityNote')),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: st.reducedMotion, onchange: (e: Event) => upd(() => { st.reducedMotion = (e.target as HTMLInputElement).checked; }) }), t('ui.settings.reducedMotion')),
      h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: st.highContrast, onchange: (e: Event) => upd(() => { st.highContrast = (e.target as HTMLInputElement).checked; }) }), t('ui.settings.highContrast')),
      h('div', { class: 'row end' }, h('button', { class: 'btn primary', type: 'button', onclick: () => m?.close() }, t('common:actions.done'))));
  };
  paint();
  // The language switcher lives here (and on the title screen) and is not rebuilt by a language switch.
  m = openModal(h('div', { class: 'modal-body settings' }, head, h('div', { class: 'field lang-field' }, langRow(() => m)), rest),
    { label: () => t('common:actions.settings'), refresh: paint });
}

export function openEndingsGallery(host: Host): void {
  const got = new Set(host.data.endings);
  let m: Modal | undefined;
  m = liveModal('modal-body', () => [h('h2', null, t('ui.gallery.title', { count: got.size, total: ENDINGS.length })),
    h('ul', { class: 'endings' }, ENDINGS.map((e) => h('li', { class: got.has(e.id) ? 'got' : '' },
      h('strong', null, got.has(e.id) ? sentence(t(`endings.${e.id}.title`)) : t('ui.gallery.notFound')), got.has(e.id) && e.canonical ? flag(t('ui.flags.canonical'), 'ok') : null,
      h('p', { class: 'muted' }, got.has(e.id) ? t(`endings.${e.id}.summary`) : t('ui.gallery.playAgain'))))),
    h('div', { class: 'row end' }, h('button', { class: 'btn primary', type: 'button', 'data-autofocus': '', onclick: () => m?.close() }, t('common:actions.close')))], { label: () => t('ui.gallery.aria') });
}

export function openConfirm(title: () => string, text: () => string, yes: () => string, onYes: () => void): void {
  let m: Modal | undefined;
  m = liveModal('modal-body', () => [h('h2', null, title()), h('p', null, text()),
    h('div', { class: 'row end' }, h('button', { class: 'btn', type: 'button', 'data-autofocus': '', onclick: () => m?.close() }, t('ui.confirm.cancel')),
      h('button', { class: 'btn danger', type: 'button', onclick: () => { m?.close(); onYes(); } }, yes()))], { label: title });
}

export function openTitleScreen(host: Host, hasSave: boolean, onContinue: () => void, onNew: () => void): Modal {
  const canvas = h('canvas', { class: 'title-canvas', 'aria-hidden': 'true' });
  let renderer: SceneRenderer | null = null;
  try { renderer = new SceneRenderer(canvas); } catch { renderer = null; }
  const closable = hasSave;
  let m: Modal | undefined;
  const go = (fn: () => void) => (): void => { host.sound.unlock(); host.sound.select(); fn(); };
  const card = h('div', { style: 'display:contents' });
  const foot = h('p', { class: 'title-foot' });
  const paint = (): void => {
    card.replaceChildren(
      h('h1', { class: 'logo' }, 'Ghost Signal'),
      h('p', { class: 'tagline' }, t('ui.title.tagline')),
      h('p', { class: 'case-line' }, t('ui.title.caseLine', { case: t('case.name'), date: caseDate() })),
      h('div', { class: 'intro' }, (raw<string[]>('ghost-signal:case.intro') ?? []).map((l) => h('p', null, l))),
      h('div', { class: 'title-menu' },
        hasSave ? h('button', { class: 'btn primary big', type: 'button', 'data-autofocus': '', onclick: go(() => { m?.close(); onContinue(); }) }, t('ui.title.continue')) : null,
        h('button', { class: 'btn big' + (hasSave ? '' : ' primary'), type: 'button', 'data-autofocus': hasSave ? null : '', onclick: go(() => { if (hasSave) openConfirm(() => t('ui.confirm.newTitle'), () => t('ui.confirm.newText'), () => t('ui.confirm.newYes'), () => { m?.close(); onNew(); }); else { m?.close(); onNew(); } }) }, t('ui.title.newCase')),
        h('button', { class: 'btn big quiet', type: 'button', onclick: go(() => openEndingsGallery(host)) }, t('ui.title.endings', { count: host.data.endings.length, total: ENDINGS.length })),
        h('button', { class: 'btn big quiet', type: 'button', onclick: go(() => openHelp()) }, t('ui.help.title')),
        h('button', { class: 'btn big quiet', type: 'button', onclick: go(() => openSettings(host)) }, t('common:actions.settings'))));
    foot.textContent = t('ui.title.foot');
  };
  paint();
  const body = h('div', { class: 'title-screen' }, canvas, h('div', { class: 'title-shade', 'aria-hidden': 'true' }),
    h('div', { class: 'title-card' }, card, langRow(() => m, 'lang-row title-lang')),
    foot);
  const onResize = (): void => renderer?.resize();
  m = openModal(body, { closable, cls: 'title', label: () => t('ui.title.aria'), refresh: paint, onClose: () => { renderer?.dispose(); window.removeEventListener('resize', onResize); } });
  if (renderer) {
    const r = renderer;
    r.setReduced(host.data.settings.reducedMotion);
    r.setQuality(host.data.settings.quality);
    r.setLocation('street');
    requestAnimationFrame(() => { r.resize(); r.start(); });
    window.addEventListener('resize', onResize);
  }
  return m;
}
