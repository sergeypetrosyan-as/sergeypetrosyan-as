import { h, clear, initModals, initToasts, modalOpen, toast } from './dom.ts';
import { TABS } from './host.ts';
import type { Host, Tab } from './host.ts';
import { buildScene, renderBoard, renderConclude, renderContradictions, renderLog, renderReconstruct, resetViewState } from './views.ts';
import {
  openChapter, openConfirmClose, openEndingModal, openHelp, openHotspotModal, openRevelation, openSettings, openSourceModal,
  openSubmitModal, openTitleScreen,
} from './modals.ts';
import { Sound } from '../audio/audio.ts';
import { SceneRenderer } from '../render/scene.ts';
import { load, save } from '../storage/storage.ts';
import type { SaveData } from '../storage/storage.ts';
import { CHAPTERS, SOURCES, SOURCE_BY_ID } from '../story/data.ts';
import { bindAttr, bindText, mountLanguageSwitcher } from '../../../../i18n/src';
import { noticeText, num, onLangChange, srcTitle, t } from '../i18n.ts';
import { closeDay, contradictions, newState, submit, travelTo } from '../story/engine.ts';
import type { GameEvent, LocId } from '../story/types.ts';

export function start(): void {
  const appRoot = document.getElementById('app') as HTMLElement;
  const overlay = document.getElementById('overlay') as HTMLElement;
  const toasts = document.getElementById('toasts') as HTMLElement;
  const live = document.getElementById('live') as HTMLElement;
  const data: SaveData = load();
  const sound = new Sound();
  let sceneView: ReturnType<typeof buildScene> | null = null;
  const viewEls: Record<Tab, HTMLElement> = {
    scene: h('div'), log: h('div', { class: 'view' }), board: h('div', { class: 'view' }), reconstruct: h('div', { class: 'view' }),
    contradictions: h('div', { class: 'view' }), conclude: h('div', { class: 'view' }),
  };
  const headerInfo = h('dl', { class: 'readouts' });
  const muteBtn = h('button', { class: 'icon-btn', type: 'button', onclick: () => toggleMute() }, '');
  const tabNav = bindAttr(h('nav', { class: 'tabs' }), 'aria-label', 'ghost-signal:ui.header.mainSections');
  const main = h('main', { id: 'main', class: 'main', tabindex: -1 });

  const host: Host = {
    state: data.progress ?? newState(),
    data, sound, tab: 'scene',
    setTab(t) { host.tab = t; host.rerender(); window.scrollTo(0, 0); },
    apply(ev) { handle(ev); },
    rerender() { render(); },
    persist() { data.progress = host.state; save(data); },
    go(loc: LocId) { const e = travelTo(host.state, loc); if (!e.length) sound.blip(); host.apply(e); },
    openSource(id) { sound.blip(); openSourceModal(host, id); },
    openHotspot(id) { sound.blip(); openHotspotModal(host, id); },
    confirmCloseDay() { openConfirmClose(host, () => host.apply(closeDay(host.state))); },
    openSubmit() { openSubmitModal(host, (mother) => host.apply(submit(host.state, mother))); },
    newCase() { startNewCase(); },
    openEnding() { if (host.state.ending) openEndingModal(host, host.state.ending); },
    applySettings() { applySettings(); },
    openTitle() { openTitle(); },
    openHelp() { openHelp(); },
    openSettings() { openSettings(host); },
  };

  // ---------------------------------------------------------------- settings
  function applySettings(): void {
    const s = data.settings;
    const root = document.documentElement;
    root.dataset.text = s.textSize;
    root.classList.toggle('reduced', s.reducedMotion);
    root.classList.toggle('hc', s.highContrast);
    sound.setVolume(s.volume / 100);
    sound.setMuted(s.muted);
    for (const r of SceneRenderer.live) { r.setReduced(s.reducedMotion); r.setQuality(s.quality); }
    muteBtn.textContent = t(s.muted ? 'common:sound.off' : 'common:sound.on');
    muteBtn.setAttribute('aria-pressed', String(s.muted));
    muteBtn.setAttribute('aria-label', t(s.muted ? 'ui.sound.unmuteAria' : 'ui.sound.muteAria'));
  }
  function toggleMute(): void {
    data.settings.muted = !data.settings.muted;
    sound.unlock();
    applySettings(); host.persist();
    toast(t(data.settings.muted ? 'ui.sound.mutedToast' : 'ui.sound.onToast'));
  }

  // ---------------------------------------------------------------- events
  function handle(events: GameEvent[]): void {
    const reveals: string[] = [];
    let chapter = 0;
    let ending: string | null = null;
    for (const e of events) {
      switch (e.t) {
        case 'collected': toast(t('ui.toast.collected', { title: srcTitle(SOURCE_BY_ID[e.id]) }), 'good'); sound.collect(); break;
        case 'contradiction': { const [, a, b] = e.id.split('|'); const A = SOURCE_BY_ID[a]; const B = SOURCE_BY_ID[b]; toast(t('ui.toast.contradiction', { text: A && B ? t('rules.versus', { a: srcTitle(A), b: srcTitle(B) }) : e.text.replace(/^[^:]+: /, '') }), 'warn'); } sound.contradiction(); pulseTab('contradictions'); break;
        case 'revelation': reveals.push(e.id); break;
        case 'chapter': chapter = e.n; break;
        case 'ending': ending = e.id; if (!data.endings.includes(e.id)) data.endings.push(e.id); break;
        case 'locked': toast(noticeText(e), 'bad'); sound.deny(); break;
        case 'note': toast(noticeText(e), 'info'); sound.notify(); break;
      }
    }
    host.persist();
    render();
    for (const r of reveals) openRevelation(host, r);
    if (chapter) openChapter(host, chapter);
    if (ending) openEndingModal(host, ending as NonNullable<typeof host.state.ending>);
  }
  function pulseTab(t: Tab): void {
    if (data.settings.reducedMotion) return;
    const b = tabNav.querySelector(`[data-tab="${t}"]`);
    b?.classList.remove('pulse'); void (b as HTMLElement | null)?.offsetWidth; b?.classList.add('pulse');
  }

  // ---------------------------------------------------------------- render
  function renderHeader(): void {
    const S = host.state;
    const ch = CHAPTERS[S.chapter - 1];
    const active = contradictions(S).filter((c) => !c.resolved).length;
    const ro = (k: string, v: string, extra?: string, cls = ''): HTMLElement => h('div', { class: 'ro ' + cls }, h('dt', null, k), h('dd', null, h('span', { class: 'v' }, v), extra ? h('span', { class: 'x' }, extra) : null));
    headerInfo.replaceChildren(
      ro(t('ui.header.night'), num(ch.n), t(`case.chapters.${ch.n}.title`)),
      ro(t('ui.header.sources'), num(S.log.length), t('ui.header.sourcesOf', { total: SOURCES.length })),
      ro(t('ui.header.openConflicts'), num(active), undefined, active ? 'alert' : ''));
    clear(tabNav);
    for (const tb of TABS) {
      tabNav.appendChild(h('button', {
        class: 'tab' + (host.tab === tb.id ? ' on' : ''), type: 'button', 'data-tab': tb.id, 'data-fk': 'tab-' + tb.id,
        'aria-current': host.tab === tb.id ? 'page' : null, onclick: () => { sound.blip(); host.setTab(tb.id); },
      }, h('span', { class: 'k', 'aria-hidden': 'true' }, tb.key), t(`ui.tabs.${tb.id}`), tb.id === 'contradictions' && active ? h('span', { class: 'count' }, h('span', { class: 'sr-only' }, t('ui.header.openCount')), num(active)) : null));
    }
  }

  function render(): void {
    const active = document.activeElement as HTMLElement | null;
    const fk = active?.dataset?.fk;
    const caret = active instanceof HTMLInputElement && active.type === 'search' ? active.selectionStart : null;
    renderHeader();
    for (const [id, el] of Object.entries(viewEls)) el.hidden = id !== host.tab;
    switch (host.tab) {
      case 'scene': sceneView?.update(); break;
      case 'log': renderLog(host, viewEls.log); break;
      case 'board': renderBoard(host, viewEls.board); break;
      case 'reconstruct': renderReconstruct(host, viewEls.reconstruct); break;
      case 'contradictions': renderContradictions(host, viewEls.contradictions); break;
      case 'conclude': renderConclude(host, viewEls.conclude); break;
    }
    if (fk && !modalOpen()) {
      const t = document.querySelector<HTMLElement>(`[data-fk="${fk}"]`);
      if (t && t !== document.activeElement) { t.focus({ preventScroll: true }); if (caret !== null && t instanceof HTMLInputElement) t.setSelectionRange(caret, caret); }
    }
    syncScene();
  }

  function syncScene(): void {
    if (!sceneView) return;
    const run = host.tab === 'scene' && !document.hidden && !modalOpen();
    if (run) { sceneView.renderer.resize(); sceneView.renderer.start(); } else sceneView.renderer.stop();
  }

  // ---------------------------------------------------------------- case lifecycle
  function startNewCase(): void {
    host.state = newState();
    data.progress = host.state;
    resetViewState();
    host.tab = 'scene';
    host.persist();
    render();
    openChapter(host, 1);
  }
  function openTitle(): void {
    openTitleScreen(host, !!data.progress, () => { render(); }, () => startNewCase());
  }

  // ---------------------------------------------------------------- shell
  sceneView = buildScene(host);
  viewEls.scene = sceneView.el;
  const brand = h('div', { class: 'brand' }, h('span', { class: 'logo-mark', 'aria-hidden': 'true' }), h('span', { class: 'brand-name' }, 'Ghost Signal'), bindText(h('span', { class: 'brand-case' }), 'ghost-signal:case.name'));
  const langHost = h('div', { class: 'lang-host' });
  const header = h('header', { class: 'top' }, brand, headerInfo, h('div', { class: 'top-actions' },
    langHost,
    muteBtn,
    bindText(h('button', { class: 'icon-btn', type: 'button', onclick: () => openHelp() }), 'ghost-signal:ui.header.help'),
    bindText(h('button', { class: 'icon-btn', type: 'button', onclick: () => openSettings(host) }), 'common:actions.settings'),
    bindText(h('button', { class: 'icon-btn', type: 'button', onclick: () => openTitle() }), 'ghost-signal:ui.header.menu')));
  mountLanguageSwitcher(langHost, { variant: 'compact' });
  main.append(...Object.values(viewEls));
  appRoot.append(bindText(h('a', { class: 'skip', href: '#main', onclick: (e: Event) => { e.preventDefault(); main.focus(); } }), 'ghost-signal:ui.skip'), header, tabNav, main);
  initModals(overlay, appRoot, syncScene);
  initToasts(toasts, live);
  applySettings();
  render();
  // Language switch: re-translate the whole shell in place; game state and the open tab are untouched.
  onLangChange(() => { applySettings(); render(); });

  window.addEventListener('resize', () => { if (host.tab === 'scene') sceneView?.renderer.resize(); });
  document.addEventListener('visibilitychange', syncScene);
  // The audio context may only start after a user gesture.
  const unlock = (): void => { sound.unlock(); };
  window.addEventListener('pointerdown', unlock, { once: true });
  window.addEventListener('keydown', unlock, { once: true });

  document.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement | null;
    const typing = !!t && (t.tagName === 'INPUT' && (t as HTMLInputElement).type !== 'checkbox' && (t as HTMLInputElement).type !== 'radio' && (t as HTMLInputElement).type !== 'range' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT');
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'm' || e.key === 'M') { e.preventDefault(); toggleMute(); return; }
    if (modalOpen()) return;
    if (e.key === '?') { e.preventDefault(); openHelp(); return; }
    const tab = TABS.find((x) => x.key === e.key);
    if (tab) { e.preventDefault(); sound.blip(); host.setTab(tab.id); }
  });

  openTitle();
}
