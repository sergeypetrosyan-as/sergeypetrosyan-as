/** Tiny DOM helpers shared by the HUD and the menus. */
export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/** Points an `<svg><use/></svg>` at another sprite symbol. */
export function setIcon(svg: Element, symbol: string): void {
  svg.querySelector('use')?.setAttribute('href', `#${symbol}`);
}

export function icon(symbol: string, cls = 'ico'): string {
  return `<svg class="${cls}" aria-hidden="true"><use href="#${symbol}"/></svg>`;
}

/** Restarts a CSS animation bound to a class. */
export function restart(el: Element, cls: string): void {
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
}

/** Dollar amounts with the active language's digits and grouping. */
export { money } from '../i18n';

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

const FOCUSABLE = 'button:not([disabled]):not([hidden]), input:not([disabled]), [tabindex]:not([tabindex="-1"]), canvas[tabindex]';

export function focusables(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((n) => n.offsetParent !== null);
}

/** Keeps Tab / Shift+Tab inside `root`. Returns true when the event was handled. */
export function trapTab(root: HTMLElement, e: KeyboardEvent): boolean {
  if (e.key !== 'Tab') return false;
  const list = focusables(root);
  if (!list.length) return false;
  const first = list[0], last = list[list.length - 1];
  const active = document.activeElement as HTMLElement | null;
  if (!active || !root.contains(active)) {
    e.preventDefault();
    first.focus();
    return true;
  }
  if (e.shiftKey && active === first) {
    e.preventDefault();
    last.focus();
    return true;
  }
  if (!e.shiftKey && active === last) {
    e.preventDefault();
    first.focus();
    return true;
  }
  return false;
}
