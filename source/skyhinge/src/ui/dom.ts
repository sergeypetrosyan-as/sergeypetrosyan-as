/** Tiny DOM helpers: no framework, just typed element construction. */
import { t } from '../i18n.ts';

type Attrs = Record<string, string | number | boolean | null | undefined | EventListener>;
export type Child = Node | string | number | null | undefined | false | Child[];

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Attrs = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'class') el.className = String(v);
    else if (k === 'html') el.innerHTML = String(v);
    else if (k === 'style') el.setAttribute('style', String(v));
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, String(v));
  }
  append(el, children);
  return el;
}

export function append(el: Element, children: Child[]): void {
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    if (Array.isArray(c)) append(el, c);
    else el.append(c instanceof Node ? c : String(c));
  }
}

export function clear(el: Element): void {
  while (el.firstChild) el.firstChild.remove();
}

export const svgNS = 'http://www.w3.org/2000/svg';

export function svg(tag: string, attrs: Record<string, string | number> = {}, ...children: SVGElement[]): SVGElement {
  const el = document.createElementNS(svgNS, tag) as SVGElement;
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  for (const c of children) el.append(c);
  return el;
}

export const wait = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

export function toast(text: string, kind: 'info' | 'warn' | 'good' = 'info'): void {
  let host = document.getElementById('toasts');
  if (!host) {
    host = h('div', { id: 'toasts', role: 'status', 'aria-live': 'polite' });
    document.body.append(host);
  }
  const el = h('div', { class: `toast toast-${kind}` }, text);
  host.append(el);
  while (host.children.length > 3) host.firstElementChild!.remove();
  setTimeout(() => el.classList.add('out'), 2600);
  setTimeout(() => el.remove(), 3100);
}

/** A modal dialog on top of everything. Returns a function that closes it. */
export function modal(content: HTMLElement, opts: { onClose?: () => void; label?: string; wide?: boolean } = {}): () => void {
  const prev = document.activeElement as HTMLElement | null;
  const box = h('div', { class: `modal-box${opts.wide ? ' wide' : ''}`, role: 'dialog', 'aria-modal': 'true', 'aria-label': opts.label ?? t('ui.dialog') }, content);
  const back = h('div', { class: 'modal-back' }, box);
  let closed = false;
  const close = (): void => {
    if (closed) return;
    closed = true;
    back.classList.add('out');
    document.removeEventListener('keydown', onKey, true);
    setTimeout(() => back.remove(), 180);
    prev?.focus?.();
    opts.onClose?.();
  };
  const onKey = (e: KeyboardEvent): void => {
    // Escape inside the language switcher only closes its list.
    if (e.key === 'Escape' && !(e.target as Element | null)?.closest?.('.lsw')) {
      e.stopPropagation();
      close();
    }
  };
  back.addEventListener('pointerdown', (e) => {
    if (e.target === back) close();
  });
  document.addEventListener('keydown', onKey, true);
  document.body.append(back);
  requestAnimationFrame(() => (box.querySelector<HTMLElement>('button, [tabindex]') ?? box).focus?.());
  return close;
}

export function confirmBox(title: string, text: string, yes: string, onYes: () => void): void {
  let close = (): void => {};
  const body = h(
    'div',
    { class: 'confirm' },
    h('h2', {}, title),
    h('p', {}, text),
    h(
      'div',
      { class: 'row' },
      h('button', { class: 'btn ghost', onclick: () => close() }, t('ui.cancel')),
      h('button', { class: 'btn danger', onclick: () => { close(); onYes(); } }, yes),
    ),
  );
  close = modal(body, { label: title });
}
