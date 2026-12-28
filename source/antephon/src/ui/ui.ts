import './ui.css';
import { audio } from '../audio/engine';
import type { Action, Settings } from '../core/settings';
import { ACTION_NAMES, DEFAULT_KEYS, keyName, saveSettings, settings } from '../core/settings';
import { endings } from '../core/save';
import type { Input } from '../core/input';
import { CREDITS, PAPERS, T } from '../game/story';

type Panel = 'title' | 'pause' | 'settings' | 'read' | 'death' | 'credits' | 'papers' | 'confirm';
const el = <K extends keyof HTMLElementTagNameMap>(t: K, a: Record<string, string> = {}, ...c: (Node | string)[]) => { const e = document.createElement(t); for (const k in a) e.setAttribute(k, a[k]!); e.append(...c); return e; };

export class UI {
  private p: Record<Panel, HTMLElement>; private bits: Record<string, HTMLElement> = {}; private timers: Record<string, number> = {}; private from: Panel = 'title';
  on: { play(cont: boolean): void; resume(): void; quit(): void; again(): void; closeRead(): void; changed(k: keyof Settings): void; hasSave(): boolean; papers(): string[]; openPaper(id: string): void } = null!;
  constructor(private root: HTMLElement, private input: Input) {
    this.p = {} as Record<Panel, HTMLElement>; for (const k of ['title', 'pause', 'settings', 'read', 'death', 'credits', 'papers', 'confirm'] as Panel[]) { this.p[k] = el('section', { id: k, class: 'panel' }); }
    for (const k of ['dot', 'voice', 'think', 'hint', 'prompt', 'owed', 'caps', 'card', 'saved']) { this.bits[k] = el('div', { id: k }); root.append(this.bits[k]!); } this.bits.think!.setAttribute('role', 'status'); root.append(...Object.values(this.p));
  }
  /** A menu line answers you a second and a half later. */
  private item(t: string, f: () => void, off = false) { const b = el('button', { 'data-t': t, type: 'button' }, t); b.disabled = off; const echo = () => { audio.play('knock', { gain: 0.09, variants: 3, inner: true, rate: 1.2, lowpass: 2600 }); window.setTimeout(() => { b.classList.remove('back'); void b.offsetWidth; b.classList.add('back'); audio.play('knock', { gain: 0.04, variants: 3, inner: true, rate: 1.1, lowpass: 900 }); }, 1400); }; b.addEventListener('mouseenter', () => { if (!b.disabled) echo(); }); b.addEventListener('click', () => { audio.play('latch', { gain: 0.25, inner: true }); f(); }); return el('li', {}, b); }
  private menu(...i: HTMLElement[]) { return el('ul', { class: 'menu' }, ...i); }
  private show(k: Panel | null) { for (const q in this.p) this.p[q as Panel].classList.toggle('on', q === k); if (k) window.setTimeout(() => this.p[k].querySelector<HTMLElement>('button:not([disabled])')?.focus({ preventScroll: true }), 60); }
  get panel(): Panel | null { return (Object.keys(this.p) as Panel[]).find((k) => this.p[k].classList.contains('on')) ?? null; }
  hideAll() { this.show(null); }

  title() {
    this.from = 'title'; const logo = el('h1', { class: 'logo', 'aria-label': 'ANTEPHON' }); 'Antephon'.split('').forEach((c, i) => logo.append(el('span', { 'data-c': c, style: `--i:${i}`, 'aria-hidden': 'true' }, c)));
    const e = endings(), have = this.on.hasSave(), names = { paid: 'Paid', arrears: 'In Arrears', unsaid: 'Unsaid' }; const ends = el('div', { class: 'ends' }); if (e.length) { ends.append('Entries closed:'); for (const k of ['paid', 'arrears', 'unsaid'] as const) ends.append(e.includes(k) ? el('b', {}, names[k]) : el('span', {}, '—')); }
    this.p.title.replaceChildren(el('div', { class: 'in' }, el('div', {}, logo), this.menu(...(have ? [this.item('Continue', () => this.on.play(true))] : []), this.item(have ? 'New Game' : 'Go Down', () => (have ? this.confirm() : this.on.play(false))), this.item('Settings', () => this.settings()), this.item('Credits', () => this.credits())), el('p', { class: 'tag' }, 'Wear headphones. She is deaf in the left ear, and so are you.'), ends)); this.show('title');
  }
  private confirm() { this.p.confirm.replaceChildren(el('div', {}, el('h2', {}, 'Begin again?'), el('p', { class: 'tag' }, 'The salt will let go of the descent you have already made.'), this.menu(this.item('Begin again', () => this.on.play(false)), this.item('Keep it', () => this.title())))); this.show('confirm'); }
  pause() { this.from = 'pause'; this.p.pause.replaceChildren(el('div', {}, el('h2', {}, 'Be still'), this.menu(this.item('Go on', () => this.on.resume()), this.item('Papers', () => this.papers()), this.item('Settings', () => this.settings()), this.item('Leave for the surface', () => this.on.quit())))); this.show('pause'); }
  papers() { const ids = this.on.papers(); this.p.papers.replaceChildren(el('div', { class: 'sheet' }, el('h2', {}, 'Papers'), this.menu(...PAPERS.filter((q) => ids.includes(q.id)).map((q) => this.item(q.title, () => this.on.openPaper(q.id))), this.item('Back', () => this.pause())))); this.show('papers'); }
  credits() { this.p.credits.replaceChildren(el('div', {}, el('div', { class: 'roll' }, CREDITS.join('\n')), el('p'), this.menu(this.item('Back', () => this.title())))); this.show('credits'); }
  private back() { saveSettings(); if (this.from === 'title') this.title(); else this.pause(); }
  escape(): boolean { const k = this.panel; if (k === 'settings') { this.back(); return true; } if (k === 'papers') { this.pause(); return true; } if (k === 'credits' || k === 'confirm') { this.title(); return true; } return false; }

  settings() {
    const S = settings, ch = (k: keyof Settings) => { saveSettings(); this.on.changed(k); };
    const range = (label: string, k: 'volume' | 'sens' | 'fov' | 'bob' | 'gamma', a: number, b: number, st: number, f: (v: number) => string) => { const o = el('output', {}, f(S[k])), i = el('input', { type: 'range', min: `${a}`, max: `${b}`, step: `${st}`, value: `${S[k]}`, 'aria-label': label }); i.addEventListener('input', () => { S[k] = +i.value; o.textContent = f(S[k]); ch(k); }); return el('div', { class: 'row' }, el('span', {}, label), o, i); };
    const cyc = <V extends string | boolean>(label: string, k: keyof Settings, vals: [V, string][], note?: string) => { const cur = () => vals.find((v) => v[0] === (S[k] as unknown as V)) ?? vals[0]!; const b = el('button', { class: 'v', type: 'button' }, cur()[1]); b.addEventListener('click', () => { const i = vals.indexOf(cur()); (S as unknown as Record<string, V>)[k] = vals[(i + 1) % vals.length]![0]; b.textContent = cur()[1]; ch(k); }); return el('div', { class: 'row' }, el('span', {}, label), b, ...(note ? [el('small', {}, note)] : [])); };
    const yes: [boolean, string][] = [[false, 'Off'], [true, 'On']]; const pc = (v: number) => `${Math.round(v * 100)}%`;
    const key = (a: Action) => { const b = el('button', { class: 'v', type: 'button' }, keyName(S.keys[a])); b.addEventListener('click', () => { b.textContent = 'press a key'; window.setTimeout(() => { this.input.capture = (c) => { const other = (Object.keys(S.keys) as Action[]).find((q) => S.keys[q] === c); if (other && other !== a) S.keys[other] = S.keys[a]; S.keys[a] = c; ch('keys'); this.settings(); }; }, 60); }); return el('div', { class: 'row' }, el('span', {}, ACTION_NAMES[a]), b); };
    this.p.settings.replaceChildren(el('div', { class: 'sheet' }, el('h2', {}, 'Settings'), el('div', { class: 'cols' },
      el('div', {}, cyc('Quality', 'quality', [['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]), cyc('Adaptive resolution', 'auto', yes), range('Brightness', 'gamma', 0.7, 1.6, 0.05, pc), range('Field of view', 'fov', 55, 95, 1, (v) => `${v}°`), range('Head movement', 'bob', 0, 1.5, 0.1, pc), range('Volume', 'volume', 0, 1, 0.02, pc), cyc('Sound captions', 'captions', yes, 'Names a sound and the side it came from.'), cyc('Balanced hearing', 'balanced', yes, 'Restores the left ear for the whole game.'), cyc('The house is', 'mercy', [['merciful', 'Merciful'], ['just', 'Just'], ['strict', 'Strict']], 'How well things hear, and how long you have to pay.')),
      el('div', {}, range('Mouse speed', 'sens', 0.2, 3, 0.05, pc), cyc('Invert look', 'invert', yes), ...(Object.keys(DEFAULT_KEYS) as Action[]).map(key))), el('p'), this.menu(this.item('Default keys', () => { S.keys = { ...DEFAULT_KEYS }; ch('keys'); this.settings(); }), this.item('Back', () => this.back())))); this.show('settings');
  }
  read(title: string, body: string[]) { const s = el('div', { class: 'sheet paper' }, el('h3', {}, title), ...body.map((b) => el('p', b.startsWith('OUTSTANDING') ? { class: 'owed' } : {}, b))); const b = el('button', { type: 'button' }, 'Put it down'); b.addEventListener('click', () => this.on.closeRead()); s.append(b); this.p.read.replaceChildren(s); this.show('read'); }
  death(lines: string[], under: string, entry: string) { this.p.death.replaceChildren(el('div', {}, ...lines.map((l) => el('p', {}, l)), el('small', {}, under, el('br'), entry), this.menu(this.item('Go back down', () => this.on.again()), this.item('Leave for the surface', () => this.on.quit())))); this.show('death'); }

  private flash(k: string, html: string | null, sec: number, cls = '') { const e = this.bits[k]!; window.clearTimeout(this.timers[k]); if (html !== null) { e.innerHTML = html; e.className = 'on ' + cls; } this.timers[k] = window.setTimeout(() => e.classList.remove('on'), sec * 1000); }
  think(t: string, sec = 4.5) { this.flash('think', esc(t), sec); }
  voice(who: string, t: string, gold = false, sec = 6.5) { this.flash('voice', `<i>${esc(who)}</i>${esc(t)}`, sec, gold ? 'gold' : ''); }
  hint(k: keyof typeof T, sec = 7) { const K = settings.keys, n = (a: Action) => `<kbd>${keyName(K[a])}</kbd>`; this.flash('hint', esc(T[k]).replace('{move}', `<kbd>${['forward', 'left', 'back', 'right'].map((a) => keyName(K[a as Action])).join(' ')}</kbd>`).replace(/\{(\w+)\}/g, (_, a: string) => n(a as Action)), sec); }
  hintRaw(t: string | null) { if (t === null) this.bits.hint!.classList.remove('on'); else this.flash('hint', esc(t), 5); }
  saved() { this.flash('saved', 'The salt has this.', 2.2); }
  card(html: string | null, cls = '') { const e = this.bits.card!; if (html === null) e.classList.remove('on'); else { e.innerHTML = html; e.className = 'on ' + cls; } }
  private lastPrompt = '';
  prompt(label: string | null, prog = 0) { const e = this.bits.prompt!; if (!label) { e.classList.remove('on'); return; } const h = `<kbd>${keyName(settings.keys.use)}</kbd> ${esc(label)}`; if (h !== this.lastPrompt) { this.lastPrompt = h; e.innerHTML = h + '<i></i>'; } e.classList.add('on'); (e.lastElementChild as HTMLElement).style.width = `${prog * 100}%`; }
  dot(on: boolean) { this.bits.dot!.classList.toggle('on', on); }
  owed(n: string | null, k = 1) { const e = this.bits.owed!; if (n === null) { e.classList.remove('on'); return; } if (e.dataset.n !== n) { e.dataset.n = n; e.innerHTML = `Owed: ${esc(n)}<i></i>`; } e.classList.add('on'); (e.lastElementChild as HTMLElement).style.transform = `scaleX(${k})`; }
  caption(t: string) { const c = this.bits.caps!; if ((c.lastElementChild as HTMLElement | null)?.textContent === t) return; const d = el('div', {}, t); c.append(d); while (c.children.length > 4) c.firstElementChild!.remove(); window.setTimeout(() => d.remove(), 2600); }
  quiet() { for (const k of ['think', 'voice', 'hint', 'prompt', 'owed', 'dot']) this.bits[k]!.classList.remove('on'); }
  get host() { return this.root; }
}
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
