import * as THREE from 'three';
import { el } from '../core/util.ts';
import { ACHIEVEMENTS, MISSION_IDS } from '../engine/app.ts';
import type { App, AppUi, LabelView } from '../engine/app.ts';
import type { Quality } from '../engine/renderer.ts';
import { formatNumber, mountLanguageSwitcher, onLangChange, t } from '../i18n.ts';
import type { Control, Evidence, Inspectable, Mission, MissionId, Readout } from '../missions/types.ts';

const SOURCES: { id: string; url: string }[] = [
  { id: 'nciWhat', url: 'https://www.cancer.gov/about-cancer/understanding/what-is-cancer' },
  { id: 'nciTypes', url: 'https://www.cancer.gov/about-cancer/treatment/types' },
  { id: 'nciImmuno', url: 'https://www.cancer.gov/about-cancer/treatment/types/immunotherapy/checkpoint-inhibitors' },
  { id: 'nciTargeted', url: 'https://www.cancer.gov/about-cancer/treatment/types/targeted-therapies' },
  { id: 'nciChemo', url: 'https://www.cancer.gov/about-cancer/treatment/types/chemotherapy' },
  { id: 'nciRadiation', url: 'https://www.cancer.gov/about-cancer/treatment/types/radiation-therapy' },
  { id: 'nciBiomarker', url: 'https://www.cancer.gov/about-cancer/treatment/types/biomarker-testing-cancer-treatment' },
  { id: 'nciMetastasis', url: 'https://www.cancer.gov/types/metastatic-cancer' },
  { id: 'whoCancer', url: 'https://www.who.int/news-room/fact-sheets/detail/cancer' },
  { id: 'hallmarks', url: 'https://pubmed.ncbi.nlm.nih.gov/21376230/' },
];

type Screen = 'title' | 'missions' | 'achievements' | 'settings' | 'about' | 'none';

/** The laboratory interface: menus, the mission HUD, quiz and completion sheets. All text comes from the locale files. */
export class Ui implements AppUi {
  private screen = el('div', 'screen');
  private hud = el('div', 'hud hidden');
  private labelLayer = el('div', 'labels');
  private toasts = el('div', 'toasts');
  private filmLayer = el('div', 'film hidden');
  private sheet = el('div', 'sheet hidden');
  private current: Screen = 'title';
  private unsubSwitcher: (() => void) | null = null;
  // HUD parts
  private missionTag = el('div', 'tag');
  private stepCount = el('div', 'step-count');
  private stepTitle = el('h2', 'step-title');
  private stepText = el('p', 'step-text');
  private stepGoal = el('div', 'goal');
  private stepBadge = el('span', 'badge');
  private bar = el('i');
  private nextBtn = el('button', 'btn primary next');
  private controlsBox = el('div', 'controls');
  private readoutBox = el('div', 'readouts');
  private infoBox = el('aside', 'info hidden');
  private hoverTip = el('div', 'hover-tip hidden');
  private captionBox = el('div', 'caption hidden');
  private compareBox = el('div', 'compare hidden');
  private panelBox = el('div', 'custom hidden');
  private readouts: { r: Readout; v: HTMLElement; row: HTMLElement }[] = [];
  private controls: { c: Control; el: HTMLElement }[] = [];
  private stepKey = '';
  private stepTotal = 0;
  private stepIndex = 0;
  private stepEvidence: Evidence | undefined;
  private info: Inspectable | null = null;
  private v = new THREE.Vector3();

  constructor(root: HTMLElement, private app: App) {
    root.append(this.labelLayer, this.hud, this.filmLayer, this.screen, this.sheet, this.toasts);
    this.buildHud();
    onLangChange(() => this.relabel());
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') { if (this.app.film) this.app.film.skip(); else if (this.app.current) this.app.closeInfo(); else if (this.app.mission) this.togglePause(); else if (this.current !== 'title') this.title(); }
      if ((e.code === 'Enter' || e.code === 'Space') && this.app.film) this.app.film.skip();
    });
  }

  private click(): void { this.app.audio.unlock(); this.app.audio.sfx('uiClick'); }
  private button(key: string, cls: string, fn: () => void): HTMLButtonElement {
    const b = el('button', `btn ${cls}`, t(key));
    b.addEventListener('click', () => { this.click(); fn(); });
    return b;
  }
  private badge(e: Evidence | undefined, into: HTMLElement): void {
    const ev = e ?? 'established';
    into.className = `badge ev-${ev}`; into.textContent = t(`evidence.${ev}`); into.title = t(`evidence.${ev}Hint`);
  }

  // ───────── menus ─────────
  private show(name: Screen, build: (box: HTMLElement) => void): void {
    this.current = name;
    this.unsubSwitcher?.(); this.unsubSwitcher = null;
    this.screen.replaceChildren();
    this.screen.className = `screen s-${name}`;
    if (name !== 'none') build(this.screen);
  }
  private relabel(): void {
    if (this.app.mission) { this.paintStep(); this.setControls(this.controls.map((c) => c.c)); this.setReadouts(this.readouts.map((r) => r.r)); this.showInfo(this.info); for (const l of this.app.labels) if (l.el) this.paintLabel(l); }
    else if (this.current === 'title') this.title(); else if (this.current === 'missions') this.missions(); else if (this.current === 'achievements') this.achievements(); else if (this.current === 'settings') this.settings(); else if (this.current === 'about') this.about();
  }

  title(): void {
    this.app.toMenu();
    this.hud.classList.add('hidden'); this.sheet.classList.add('hidden');
    this.show('title', (box) => {
      const done = MISSION_IDS.filter((m) => this.app.save.missions[m]?.done).length;
      const head = el('header', 'brand');
      head.append(el('div', 'eyebrow', t('menu.eyebrow')), el('h1', 'logo', t('app.name')), el('p', 'tagline', t('app.tagline')));
      const nav = el('nav', 'menu');
      nav.append(
        this.button(done > 0 || this.app.save.introSeen ? 'menu.continue' : 'menu.begin', 'primary big', () => { if (this.app.save.introSeen) this.missions(); else this.playFilm(); }),
        this.button('menu.missions', 'ghost', () => this.missions()),
        this.button('menu.intro', 'ghost', () => this.playFilm()),
        this.button('menu.achievements', 'ghost', () => this.achievements()),
        this.button('menu.settings', 'ghost', () => this.settings()),
        this.button('menu.about', 'ghost', () => this.about()),
      );
      const foot = el('footer', 'disclaimer', t('app.disclaimer'));
      const stat = el('div', 'progress-line', t('menu.progress', { done: formatNumber(done), total: formatNumber(MISSION_IDS.length) }));
      box.append(head, nav, stat, foot);
    });
  }

  private playFilm(): void {
    this.hud.classList.add('hidden'); this.sheet.classList.add('hidden');
    this.show('none', () => undefined);
    this.filmLayer.classList.remove('hidden');
    this.filmLayer.replaceChildren(el('div', 'film-caption'), this.button('film.skip', 'ghost skip', () => this.app.film?.skip()));
    this.app.playFilm();
  }
  filmCaption(text: string | null): void {
    const c = this.filmLayer.querySelector('.film-caption') as HTMLElement | null;
    if (!c) return;
    c.classList.toggle('on', !!text);
    if (text) c.textContent = text;
  }
  filmEnded(): void { this.filmLayer.classList.add('hidden'); this.filmLayer.replaceChildren(); this.app.toMenu(); this.missions(); }

  private header(box: HTMLElement, key: string): void {
    const h = el('header', 'page-head');
    h.append(this.button('menu.back', 'ghost small', () => this.title()), el('h2', '', t(key)));
    box.append(h);
  }

  missions(): void {
    if (this.app.mission) this.app.toMenu();
    this.hud.classList.add('hidden'); this.sheet.classList.add('hidden');
    this.show('missions', (box) => {
      this.header(box, 'menu.missions');
      const grid = el('div', 'mission-grid');
      MISSION_IDS.forEach((id, i) => {
        const rec = this.app.save.missions[id], open = this.app.unlocked(id);
        const card = el('button', `mission-card${open ? '' : ' locked'}${rec?.done ? ' done' : ''}`);
        card.disabled = !open;
        const num = el('span', 'num', formatNumber(i + 1, { minimumIntegerDigits: 2 }));
        const status = el('span', 'status', rec?.done ? t('menu.scoreLine', { score: formatNumber(Math.round(rec.best * 100)) }) : open ? t('menu.ready') : t('menu.locked'));
        card.append(num, el('h3', '', t(`missions.${id}.name`)), el('p', '', t(`missions.${id}.tagline`)), status);
        card.addEventListener('click', () => { this.click(); this.startMission(id); });
        grid.append(card);
      });
      box.append(grid, el('p', 'hint', t('menu.unlockHint')));
    });
  }

  private startMission(id: MissionId): void {
    this.show('none', () => undefined);
    this.sheet.classList.add('hidden');
    this.app.startMission(id);
    this.app.audio.music(id === 'm2' ? 'tension' : 'explore');
  }

  achievements(): void {
    this.show('achievements', (box) => {
      this.header(box, 'menu.achievements');
      const list = el('div', 'ach-grid');
      for (const a of ACHIEVEMENTS) {
        const got = this.app.save.achievements.includes(a);
        const card = el('div', `ach${got ? ' got' : ''}`);
        card.append(el('span', 'ach-icon', got ? '◆' : '◇'), el('h3', '', t(`ach.${a}.name`)), el('p', '', t(`ach.${a}.desc`)));
        list.append(card);
      }
      box.append(list);
    });
  }

  private settingsBody(box: HTMLElement): void {
    const s = this.app.save.settings;
    const row = (key: string, control: HTMLElement): void => { const r = el('label', 'set-row'); r.append(el('span', '', t(key)), control); box.append(r); };
    const q = el('div', 'seg');
    for (const level of ['low', 'medium', 'high'] as Quality[]) {
      const b = el('button', `btn small${s.quality === level ? ' on' : ''}`, t(`settings.quality_${level}`));
      b.addEventListener('click', () => { this.click(); s.quality = level; this.app.applySettings(); this.app.persist(); q.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); });
      q.append(b);
    }
    row('settings.quality', q);
    const vol = (key: string, prop: 'volume' | 'music' | 'sfx'): void => {
      const i = el('input'); i.type = 'range'; i.min = '0'; i.max = '1'; i.step = '0.05'; i.value = String(s[prop]);
      i.addEventListener('input', () => { this.app.audio.unlock(); s[prop] = Number(i.value); this.app.applySettings(); this.app.persist(); });
      row(key, i);
    };
    vol('settings.volume', 'volume'); vol('settings.music', 'music'); vol('settings.sfx', 'sfx');
    const lang = el('div', 'lang-host');
    row('settings.language', lang);
    this.unsubSwitcher?.(); this.unsubSwitcher = mountLanguageSwitcher(lang);
  }

  settings(): void {
    this.show('settings', (box) => {
      this.header(box, 'menu.settings');
      const body = el('div', 'card-body');
      this.settingsBody(body);
      const reset = this.button('settings.reset', 'ghost small danger', () => { if (window.confirm(t('settings.resetConfirm'))) { this.app.resetProgress(); this.toast(t('settings.resetDone')); } });
      body.append(reset);
      box.append(body);
    });
  }

  about(): void {
    this.show('about', (box) => {
      this.header(box, 'menu.about');
      const body = el('div', 'card-body prose');
      body.append(el('p', '', t('about.purpose')), el('p', 'warn', t('about.notAdvice')), el('h3', '', t('about.evidenceTitle')));
      for (const e of ['established', 'experimental', 'theoretical', 'simplified'] as Evidence[]) {
        const r = el('div', 'ev-row'), b = el('span');
        this.badge(e, b);
        r.append(b, el('span', '', t(`evidence.${e}Hint`)));
        body.append(r);
      }
      body.append(el('h3', '', t('about.sourcesTitle')), el('p', '', t('about.sourcesIntro')));
      const ul = el('ul', 'sources');
      for (const s of SOURCES) {
        const li = el('li'), a = el('a', '', t(`sources.${s.id}`));
        a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        li.append(a); ul.append(li);
      }
      body.append(ul, el('h3', '', t('about.limitsTitle')), el('p', '', t('about.limits')), el('h3', '', t('about.controlsTitle')), el('p', '', t('about.controls')));
      box.append(body);
    });
  }

  // ───────── HUD ─────────
  private buildHud(): void {
    const top = el('div', 'hud-top');
    const menuBtn = this.button('hud.pause', 'ghost small', () => this.togglePause());
    menuBtn.dataset.key = 'hud.pause';
    top.append(this.missionTag, this.stepCount, menuBtn);
    const left = el('section', 'brief');
    const barBox = el('div', 'bar'); barBox.append(this.bar);
    const headRow = el('div', 'brief-head'); headRow.append(this.stepBadge);
    this.nextBtn.addEventListener('click', () => { this.app.audio.unlock(); this.app.nextStep(); });
    left.append(headRow, this.stepTitle, this.stepText, this.stepGoal, barBox, this.nextBtn);
    const right = el('section', 'instruments');
    right.append(this.readoutBox, this.controlsBox, this.panelBox);
    this.hud.append(top, left, right, this.infoBox, this.compareBox, this.captionBox, this.hoverTip);
  }

  missionStarted(id: MissionId, steps: number): void {
    this.hud.classList.remove('hidden');
    this.stepTotal = steps;
    this.missionTag.textContent = t(`missions.${id}.name`);
    this.missionTag.dataset.id = id;
  }
  stepChanged(index: number, step: { id: string; evidence?: Evidence }): void {
    this.stepIndex = index; this.stepKey = `${this.app.missionId}.steps.${step.id}`; this.stepEvidence = step.evidence;
    this.paintStep();
    this.nextBtn.disabled = true; this.nextBtn.classList.remove('ready'); this.stepGoal.classList.remove('done'); this.bar.style.width = '0%';
    const brief = this.hud.querySelector('.brief')!;
    brief.classList.remove('flash'); void (brief as HTMLElement).offsetWidth; brief.classList.add('flash');
  }
  private paintStep(): void {
    const id = this.app.missionId;
    if (!id) return;
    this.missionTag.textContent = t(`missions.${id}.name`);
    this.stepCount.textContent = t('hud.step', { n: formatNumber(this.stepIndex + 1), total: formatNumber(this.stepTotal) });
    this.stepTitle.textContent = t(`${this.stepKey}.title`);
    this.stepText.textContent = t(`${this.stepKey}.text`);
    this.stepGoal.textContent = t(`${this.stepKey}.goal`);
    this.badge(this.stepEvidence, this.stepBadge);
    this.nextBtn.textContent = t(this.stepIndex + 1 >= this.stepTotal ? 'hud.toQuiz' : 'hud.next');
    const p = this.hud.querySelector('[data-key="hud.pause"]'); if (p) p.textContent = t('hud.pause');
  }
  stepProgress(k: number): void {
    this.bar.style.width = `${Math.round(k * 100)}%`;
    const done = k >= 1;
    if (this.nextBtn.classList.contains('ready') !== done) { this.nextBtn.classList.toggle('ready', done); this.nextBtn.disabled = !done; this.stepGoal.classList.toggle('done', done); }
  }

  setControls(list: Control[]): void {
    this.controlsBox.replaceChildren(); this.controls = [];
    for (const c of list) {
      let node: HTMLElement;
      if (c.kind === 'button') {
        const b = el('button', `btn${c.primary ? ' primary' : ''}`, t(c.label));
        b.addEventListener('click', () => { this.click(); c.onPress(); });
        node = b;
      } else if (c.kind === 'slider') {
        node = el('label', 'slider');
        const val = el('b', '', c.format ? c.format(c.value) : formatNumber(c.value)), i = el('input');
        i.type = 'range'; i.min = String(c.min); i.max = String(c.max); i.step = String(c.step); i.value = String(c.value);
        i.addEventListener('input', () => { const v = Number(i.value); c.value = v; val.textContent = c.format ? c.format(v) : formatNumber(v); c.onChange(v); });
        const head = el('span'); head.append(el('span', '', t(c.label)), val);
        node.append(head, i);
      } else {
        node = el('div', 'choice');
        node.append(el('span', 'choice-label', t(c.label)));
        const seg = el('div', 'seg');
        for (const o of c.options) {
          const b = el('button', `btn small${o.id === c.value ? ' on' : ''}`, t(o.label));
          b.addEventListener('click', () => { this.click(); c.value = o.id; seg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); c.onChange(o.id); });
          seg.append(b);
        }
        node.append(seg);
      }
      this.controlsBox.append(node); this.controls.push({ c, el: node });
    }
    this.controlsBox.classList.toggle('hidden', list.length === 0);
  }
  setReadouts(list: Readout[]): void {
    this.readoutBox.replaceChildren(); this.readouts = [];
    for (const r of list) {
      const row = el('div', 'readout'), v = el('b');
      row.append(el('span', '', t(r.label)), v);
      this.readoutBox.append(row); this.readouts.push({ r, v, row });
    }
    this.readoutBox.classList.toggle('hidden', list.length === 0);
  }

  showInfo(i: Inspectable | null): void {
    this.info = i;
    this.infoBox.classList.toggle('hidden', !i);
    this.infoBox.replaceChildren();
    if (!i) return;
    const base = `${this.app.missionId}.info.${i.id}`, b = el('span');
    this.badge(i.evidence, b);
    const close = this.button('hud.closeInfo', 'ghost small', () => this.app.closeInfo());
    this.infoBox.append(el('div', 'eyebrow', t('hud.specimen')), el('h3', '', t(`${base}.name`)), b, el('p', '', t(`${base}.body`)), close);
  }
  setHover(i: Inspectable | null): void {
    this.hoverTip.classList.toggle('hidden', !i);
    this.app.canvas.style.cursor = i ? 'pointer' : '';
    if (i) this.hoverTip.textContent = t('hud.inspect', { name: t(`${this.app.missionId}.info.${i.id}.name`) });
  }
  caption(text: string | null): void { this.captionBox.classList.toggle('hidden', !text); if (text) this.captionBox.textContent = text; }
  compare(cfg: { before: string; after: string; value?: number; onChange: (k: number) => void } | null): void {
    this.compareBox.classList.toggle('hidden', !cfg);
    this.compareBox.replaceChildren();
    if (!cfg) return;
    const i = el('input'); i.type = 'range'; i.min = '0'; i.max = '1'; i.step = '0.01'; i.value = String(cfg.value ?? 0);
    i.addEventListener('input', () => cfg.onChange(Number(i.value)));
    this.compareBox.append(el('span', '', t(cfg.before)), i, el('span', '', t(cfg.after)));
  }
  panel(node: HTMLElement | null): void { this.panelBox.replaceChildren(); this.panelBox.classList.toggle('hidden', !node); if (node) this.panelBox.append(node); }

  toast(text: string, tone = 'neutral'): void {
    // Never stack a repeat, and keep at most three on screen.
    for (const old of [...this.toasts.children]) if (old.textContent === text) old.remove();
    while (this.toasts.children.length >= 3) this.toasts.firstElementChild!.remove();
    const n = el('div', `toast tone-${tone}`, text);
    this.toasts.append(n);
    window.setTimeout(() => n.classList.add('out'), 3200);
    window.setTimeout(() => n.remove(), 3800);
  }
  achievement(id: string): void {
    const n = el('div', 'toast ach-toast');
    n.append(el('span', 'eyebrow', t('hud.achievement')), el('b', '', t(`ach.${id}.name`)), el('span', '', t(`ach.${id}.desc`)));
    this.toasts.append(n);
    window.setTimeout(() => n.classList.add('out'), 4600);
    window.setTimeout(() => n.remove(), 5200);
  }

  private paintLabel(l: LabelView): void {
    if (!l.el) return;
    l.el.className = `label tone-${l.tone ?? 'neutral'}${l.evidence ? ` ev-${l.evidence}` : ''}`;
    l.el.textContent = t(l.key);
  }
  labelAdded(l: LabelView): void { l.el = el('div'); this.paintLabel(l); this.labelLayer.append(l.el); }
  labelRemoved(l: LabelView): void { l.el?.remove(); }

  frame(): void {
    if (!this.app.mission) return;
    for (const r of this.readouts) {
      const s = r.r.value();
      if (r.v.textContent !== s) r.v.textContent = s;
      if (r.r.tone) r.row.dataset.tone = r.r.tone();
    }
    for (const c of this.controls) if (c.c.kind === 'button' && c.c.enabled) (c.el as HTMLButtonElement).disabled = !c.c.enabled();
    const cam = this.app.renderer.camera, w = window.innerWidth, h = window.innerHeight;
    for (const l of this.app.labels) {
      if (!l.el) continue;
      this.v.copy(l.anchor()).project(cam);
      const on = l.visible && this.v.z < 1 && Math.abs(this.v.x) < 1.05 && Math.abs(this.v.y) < 1.05 && !this.app.paused;
      l.el.style.display = on ? '' : 'none';
      if (on) l.el.style.transform = `translate(${((this.v.x + 1) / 2) * w}px, ${((1 - this.v.y) / 2) * h}px) translate(-50%, -140%)`;
    }
  }

  // ───────── sheets ─────────
  private openSheet(cls: string, build: (box: HTMLElement) => void): void {
    this.sheet.className = `sheet ${cls}`;
    const card = el('div', 'sheet-card');
    build(card);
    this.sheet.replaceChildren(card);
  }
  private togglePause(): void {
    if (!this.app.mission || this.sheet.classList.contains('quiz') && !this.sheet.classList.contains('hidden')) return;
    if (this.app.paused) { this.app.paused = false; this.app.audio.duck(0); this.sheet.classList.add('hidden'); this.unsubSwitcher?.(); this.unsubSwitcher = null; return; }
    this.app.paused = true; this.app.audio.duck(0.7);
    this.openSheet('pause', (box) => {
      box.append(el('h2', '', t('pause.title')), el('p', 'hint', t('about.controls')));
      const set = el('div', 'card-body'); this.settingsBody(set);
      const row = el('div', 'row');
      row.append(
        this.button('pause.resume', 'primary', () => this.togglePause()),
        this.button('pause.restart', 'ghost', () => { const id = this.app.missionId!; this.sheet.classList.add('hidden'); this.app.audio.duck(0); this.startMission(id); }),
        this.button('pause.skip', 'ghost', () => { this.togglePause(); this.app.skipStep(); }),
        this.button('pause.quit', 'ghost', () => { this.app.audio.duck(0); this.missions(); }),
      );
      box.append(set, row);
    });
  }

  startQuiz(m: Mission): void {
    const id = this.app.missionId!;
    let index = 0, right = 0;
    const ask = (): void => {
      const q = m.quiz[index];
      if (!q) { this.complete(m.quiz.length ? right / m.quiz.length : 1); return; }
      this.openSheet('quiz', (box) => {
        const base = `${id}.quiz.${q.id}`;
        box.append(el('div', 'eyebrow', t('quiz.heading', { n: formatNumber(index + 1), total: formatNumber(m.quiz.length) })), el('h2', '', t(`${base}.q`)));
        const opts = el('div', 'options'), why = el('p', 'why hidden'), next = this.button(index + 1 >= m.quiz.length ? 'quiz.finish' : 'quiz.next', 'primary hidden', () => { index++; ask(); });
        let answered = false;
        for (let i = 0; i < q.options; i++) {
          const b = el('button', 'btn option', t(`${base}.a${i}`));
          b.addEventListener('click', () => {
            if (answered) return;
            answered = true; this.app.audio.unlock();
            const ok = i === q.correct;
            if (ok) right++;
            this.app.audio.sfx(ok ? 'quizRight' : 'quizWrong');
            b.classList.add(ok ? 'right' : 'wrong');
            (opts.children[q.correct] as HTMLElement).classList.add('right');
            why.textContent = `${t(ok ? 'quiz.correct' : 'quiz.incorrect')} ${t(`${base}.why`)}`;
            why.classList.remove('hidden'); next.classList.remove('hidden');
          });
          opts.append(b);
        }
        box.append(opts, why, next);
      });
    };
    ask();
  }

  private complete(score: number): void {
    const id = this.app.missionId!;
    this.app.finishMission(score);
    const i = MISSION_IDS.indexOf(id), nextId = MISSION_IDS[i + 1];
    this.openSheet('complete', (box) => {
      box.append(el('div', 'eyebrow', t('complete.eyebrow')), el('h2', '', t(`missions.${id}.name`)), el('div', 'score', t('complete.score', { score: formatNumber(Math.round(score * 100)) })), el('p', '', t(`${id}.summary`)), el('p', 'warn', t('complete.reminder')));
      const row = el('div', 'row');
      if (nextId) row.append(this.button('complete.next', 'primary', () => this.startMission(nextId)));
      else row.append(el('p', 'finale', t('complete.finale')));
      row.append(this.button('complete.replay', 'ghost', () => this.startMission(id)), this.button('complete.missions', 'ghost', () => this.missions()));
      box.append(row);
    });
  }
}
