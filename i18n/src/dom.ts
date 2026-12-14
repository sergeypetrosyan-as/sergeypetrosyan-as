/**
 * Live DOM bindings: text and attributes that re-translate themselves when the language
 * changes, so switching never reloads a page or resets a game in progress.
 *
 *   Declarative (static HTML):  <h2 data-i18n="pause.title">Paused</h2>
 *                               <button data-i18n-attr="aria-label:hud.mute;title:hud.mute">
 *                               <p data-i18n="hud.lives" data-i18n-params='{"count":3}'>
 *                               <p data-i18n-html="about.body"> (trusted markup from our own files)
 *   Imperative (built in code): el.append(tn('menu.play'))  bindText(el, 'menu.play')
 *                               bindAttr(btn, 'aria-label', 'hud.mute')
 */
import { onLangChange, t } from './runtime';
import type { Params } from './runtime';

type Binding = { key: string; params?: Params };
type Entry = { text?: Binding; html?: Binding; attrs?: Map<string, Binding> };

const entries = new WeakMap<Node, Entry>();
const live = new Set<WeakRef<Node>>();
let titleBinding: Binding | null = null;
const metaBindings = new Map<string, Binding>();

function track(node: Node): Entry {
  let e = entries.get(node);
  if (!e) {
    e = {};
    entries.set(node, e);
    live.add(new WeakRef(node));
  }
  return e;
}

function paint(node: Node, e: Entry): void {
  if (e.text) node.textContent = t(e.text.key, e.text.params);
  if (e.html && node instanceof Element) node.innerHTML = t(e.html.key, e.html.params);
  if (e.attrs && node instanceof Element) for (const [attr, b] of e.attrs) node.setAttribute(attr, t(b.key, b.params));
}

/** A text node that always shows `key` in the active language. */
export function tn(key: string, params?: Params): Text {
  const node = document.createTextNode('');
  const e = track(node);
  e.text = { key, params };
  paint(node, e);
  return node;
}

/** Sets an element's text to `key` and keeps it translated. Re-binding replaces the key/params. */
export function bindText<E extends Node>(el: E, key: string, params?: Params): E {
  const e = track(el);
  e.text = { key, params };
  e.html = undefined;
  paint(el, e);
  return el;
}

/** Same as bindText for keys whose English value carries simple trusted markup (<b>, <kbd>, <a>). */
export function bindHtml<E extends Element>(el: E, key: string, params?: Params): E {
  const e = track(el);
  e.html = { key, params };
  e.text = undefined;
  paint(el, e);
  return el;
}

/** Keeps an attribute (aria-label, title, placeholder, alt…) translated. */
export function bindAttr<E extends Element>(el: E, attr: string, key: string, params?: Params): E {
  const e = track(el);
  (e.attrs ??= new Map()).set(attr, { key, params });
  paint(el, e);
  return el;
}

/** Stops updating an element (e.g. before writing a dynamic, non-translated value into it). */
export function unbind(node: Node): void {
  entries.delete(node);
}

/** Keeps document.title translated. */
export function bindTitle(key: string, params?: Params): void {
  titleBinding = { key, params };
  document.title = t(key, params);
}

/** Keeps <meta name|property="…"> content translated (description, og:title, og:description…). */
export function bindMeta(name: string, key: string, params?: Params): void {
  metaBindings.set(name, { key, params });
  paintMeta(name);
}

function paintMeta(name: string): void {
  const b = metaBindings.get(name);
  if (!b) return;
  const el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"], meta[property="${name}"]`);
  if (el) el.content = t(b.key, b.params);
}

function readParams(el: Element): Params | undefined {
  const raw = el.getAttribute('data-i18n-params');
  if (!raw) return undefined;
  try { return JSON.parse(raw) as Params; } catch { return undefined; }
}

/** Binds every `data-i18n`, `data-i18n-html` and `data-i18n-attr` element under `root`. */
export function applyI18n(root: ParentNode = document): void {
  const scope = root instanceof Element ? [root, ...root.querySelectorAll('*')] : [...root.querySelectorAll('*')];
  for (const el of scope) {
    const text = el.getAttribute('data-i18n');
    const html = el.getAttribute('data-i18n-html');
    const attrs = el.getAttribute('data-i18n-attr');
    if (!text && !html && !attrs) continue;
    const params = readParams(el);
    if (text) bindText(el, text, params);
    if (html) bindHtml(el, html, params);
    if (attrs) {
      for (const pair of attrs.split(';')) {
        const i = pair.indexOf(':');
        if (i > 0) bindAttr(el, pair.slice(0, i).trim(), pair.slice(i + 1).trim(), params);
      }
    }
  }
}

/** Re-translates every live binding. Runs automatically on each language change. */
export function refreshBindings(): void {
  for (const ref of [...live]) {
    const node = ref.deref();
    const e = node && entries.get(node);
    if (!node || !e) { live.delete(ref); continue; }
    paint(node, e);
  }
  if (titleBinding) document.title = t(titleBinding.key, titleBinding.params);
  for (const name of metaBindings.keys()) paintMeta(name);
}

if (typeof window !== 'undefined') onLangChange(refreshBindings);
