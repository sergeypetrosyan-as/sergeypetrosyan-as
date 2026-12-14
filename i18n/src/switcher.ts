/**
 * The language switcher: a compact button (flag + native name or code) that opens a listbox of
 * all fifteen languages. Keyboard: Enter/Space/↓ open, ↑/↓/Home/End move, letters jump,
 * Enter selects, Esc/Tab close and return focus. Colours come from CSS custom properties so
 * each game can tint it (`--lsw-bg`, `--lsw-fg`, `--lsw-accent`, `--lsw-line`, `--lsw-font`).
 */
import { flagSvg } from '../flags.mjs';
import { LOCALES } from '../locales.mjs';
import { getLang, onLangChange, setLang, t } from './runtime';

export interface SwitcherOptions {
  /** 'pill' shows flag + native name; 'compact' shows flag + code (for tight game HUDs). */
  variant?: 'pill' | 'compact';
  /** Which way the list opens. */
  placement?: 'down' | 'up';
  /** Align the list to the button's inline end (default) or start. */
  align?: 'end' | 'start';
  /** Extra class on the root for game-specific tinting. */
  className?: string;
}

const CSS = `
.lsw{position:relative;display:inline-block;font:600 13px/1.2 var(--lsw-font,system-ui,-apple-system,"Segoe UI",sans-serif);color:var(--lsw-fg,#F1EDE7);letter-spacing:0;text-transform:none}
.lsw *{box-sizing:border-box}
.lsw-btn{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;min-height:36px;padding:6px 12px;border:1px solid var(--lsw-line,rgba(233,107,116,.55));border-radius:999px;background:var(--lsw-bg,rgba(21,6,7,.82));color:inherit;font:inherit;cursor:pointer;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);transition:background .15s,border-color .15s}
.lsw-btn:hover{border-color:var(--lsw-accent,#E96B74)}
.lsw-btn:focus-visible,.lsw-opt:focus-visible{outline:2px solid var(--lsw-accent,#E96B74);outline-offset:2px}
.lsw-btn svg,.lsw-opt svg{flex:none;border-radius:2px}
.lsw-code{font-variant-caps:all-small-caps;letter-spacing:.04em}
.lsw-chev{width:10px;height:10px;flex:none;transition:transform .18s ease}
.lsw[data-open] .lsw-chev{transform:rotate(180deg)}
.lsw-list{position:absolute;z-index:2147483600;inset-inline-end:0;top:calc(100% + 6px);width:max-content;min-width:220px;max-width:min(300px,calc(100vw - 20px));max-height:min(70vh,520px);overflow:auto;margin:0;padding:6px;list-style:none;border:1px solid var(--lsw-line,rgba(233,107,116,.55));border-radius:12px;background:var(--lsw-panel,rgba(21,6,7,.97));box-shadow:0 14px 40px rgba(0,0,0,.45);opacity:0;transform:translateY(-4px) scale(.98);transform-origin:top right;visibility:hidden;transition:opacity .16s ease,transform .16s ease,visibility 0s .16s;overscroll-behavior:contain}
.lsw[data-align="start"] .lsw-list{inset-inline-end:auto;inset-inline-start:0;transform-origin:top left}
.lsw[data-placement="up"] .lsw-list{top:auto;bottom:calc(100% + 6px);transform-origin:bottom right}
.lsw[data-open] .lsw-list{opacity:1;transform:none;visibility:visible;transition:opacity .16s ease,transform .16s ease}
.lsw-opt{display:flex;align-items:center;gap:10px;min-height:40px;padding:7px 10px;border-radius:8px;cursor:pointer;outline:none}
.lsw-opt[aria-selected="true"]{background:var(--lsw-active,rgba(114,21,29,.75))}
.lsw-opt[data-focus]{background:var(--lsw-hover,rgba(233,107,116,.22))}
.lsw-opt-text{display:flex;flex-direction:column;min-width:0;flex:1}
.lsw-native{font-weight:600;font-size:14px;line-height:1.35}
.lsw-english{font-weight:400;font-size:11px;opacity:.7;line-height:1.3}
.lsw-check{width:14px;height:14px;flex:none;opacity:0}
.lsw-opt[aria-selected="true"] .lsw-check{opacity:1}
.lsw-sep{height:1px;margin:5px 4px;background:var(--lsw-line,rgba(233,107,116,.35));opacity:.6}
@media (prefers-reduced-motion:reduce){.lsw-list,.lsw-chev{transition:none!important}}
@media (pointer:coarse){.lsw-btn{min-height:44px}.lsw-opt{min-height:46px}}
`;

const CHEV = '<svg class="lsw-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CHECK = '<svg class="lsw-check" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

let styled = false;
let uid = 0;
function injectStyle(): void {
  if (styled || typeof document === 'undefined') return;
  styled = true;
  const s = document.createElement('style');
  s.id = 'lsw-style';
  s.textContent = CSS;
  document.head.append(s);
}

/** Mounts a switcher into `host`. Returns a disposer. */
export function mountLanguageSwitcher(host: HTMLElement, opts: SwitcherOptions = {}): () => void {
  injectStyle();
  const id = `lsw-${++uid}`;
  const root = document.createElement('div');
  root.className = `lsw${opts.className ? ` ${opts.className}` : ''}`;
  root.dataset.variant = opts.variant ?? 'pill';
  root.dataset.placement = opts.placement ?? 'down';
  root.dataset.align = opts.align ?? 'end';
  root.setAttribute('translate', 'no');

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lsw-btn';
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', `${id}-list`);

  const list = document.createElement('ul');
  list.className = 'lsw-list';
  list.id = `${id}-list`;
  list.setAttribute('role', 'listbox');
  list.tabIndex = -1;

  const options = LOCALES.map((l, i) => {
    const li = document.createElement('li');
    li.className = 'lsw-opt';
    li.id = `${id}-${l.code}`;
    li.setAttribute('role', 'option');
    li.setAttribute('lang', l.code);
    li.setAttribute('dir', l.dir);
    li.dataset.code = l.code;
    li.innerHTML = `${flagSvg(l.code)}<span class="lsw-opt-text"><span class="lsw-native"></span><span class="lsw-english" lang="en" dir="ltr"></span></span>${CHECK}`;
    li.querySelector('.lsw-native')!.textContent = l.native;
    li.querySelector('.lsw-english')!.textContent = l.english;
    li.addEventListener('click', () => choose(l.code));
    li.addEventListener('pointermove', () => focusIndex(i, false));
    return li;
  });
  // The three primary languages first, then a quiet divider.
  const primaries = LOCALES.filter((l) => l.primary).length;
  options.forEach((li, i) => {
    list.append(li);
    if (i === primaries - 1) {
      const sep = document.createElement('li');
      sep.className = 'lsw-sep';
      sep.setAttribute('role', 'presentation');
      list.append(sep);
    }
  });
  root.append(btn, list);
  host.append(root);

  let open = false;
  let focus = 0;

  function paintButton(): void {
    const code = getLang();
    const info = LOCALES.find((l) => l.code === code)!;
    const label = opts.variant === 'compact'
      ? `<span class="lsw-code">${code.split('-')[0]}</span>`
      : `<span class="lsw-name" lang="${code}"></span>`;
    btn.innerHTML = `${flagSvg(code)}${label}${CHEV}`;
    btn.querySelector('.lsw-name')?.append(info.native);
    btn.setAttribute('aria-label', `${t('common:language.label')}: ${info.native}`);
    btn.title = t('common:language.change');
    list.setAttribute('aria-label', t('common:language.label'));
    for (const li of options) li.setAttribute('aria-selected', String(li.dataset.code === code));
  }

  function focusIndex(i: number, scroll = true): void {
    focus = (i + options.length) % options.length;
    options.forEach((li, j) => (j === focus ? li.setAttribute('data-focus', '') : li.removeAttribute('data-focus')));
    list.setAttribute('aria-activedescendant', options[focus].id);
    if (scroll) options[focus].scrollIntoView({ block: 'nearest' });
  }

  function setOpen(next: boolean, returnFocus = true): void {
    if (open === next) return;
    open = next;
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      root.setAttribute('data-open', '');
      focusIndex(Math.max(0, options.findIndex((li) => li.dataset.code === getLang())));
      list.focus({ preventScroll: true });
      document.addEventListener('pointerdown', outside, true);
    } else {
      root.removeAttribute('data-open');
      document.removeEventListener('pointerdown', outside, true);
      if (returnFocus) btn.focus({ preventScroll: true });
    }
  }

  function outside(e: Event): void {
    if (!root.contains(e.target as Node)) setOpen(false, false);
  }

  function choose(code: string): void {
    setOpen(false);
    if (code !== getLang()) void setLang(code);
  }

  // Keep the game from also receiving keys that drive the switcher.
  const stop = (e: Event): void => e.stopPropagation();
  root.addEventListener('keyup', stop);
  btn.addEventListener('click', () => setOpen(!open));
  btn.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true); }
  });
  let typed = '';
  let typedAt = 0;
  list.addEventListener('keydown', (e) => {
    e.stopPropagation();
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); focusIndex(focus + 1); break;
      case 'ArrowUp': e.preventDefault(); focusIndex(focus - 1); break;
      case 'Home': e.preventDefault(); focusIndex(0); break;
      case 'End': e.preventDefault(); focusIndex(options.length - 1); break;
      case 'Enter': case ' ': e.preventDefault(); choose(options[focus].dataset.code!); break;
      case 'Escape': e.preventDefault(); setOpen(false); break;
      case 'Tab': setOpen(false, false); break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const now = performance.now();
          typed = now - typedAt > 700 ? e.key.toLowerCase() : typed + e.key.toLowerCase();
          typedAt = now;
          const hit = LOCALES.findIndex((l) => l.native.toLowerCase().startsWith(typed) || l.english.toLowerCase().startsWith(typed) || l.code.toLowerCase().startsWith(typed));
          if (hit >= 0) focusIndex(hit);
        }
    }
  });

  paintButton();
  const off = onLangChange(paintButton);
  return () => {
    off();
    document.removeEventListener('pointerdown', outside, true);
    root.remove();
  };
}

/**
 * A fixed corner switcher for full-screen games, placed next to the "← Arcade" link
 * (top, inline end). Adds nothing if one is already on the page.
 */
export function mountFloatingSwitcher(opts: SwitcherOptions & { top?: string; side?: 'end' | 'start' } = {}): () => void {
  const existing = document.getElementById('lsw-float');
  if (existing) return () => existing.remove();
  const host = document.createElement('div');
  host.id = 'lsw-float';
  const side = opts.side ?? 'end';
  host.style.cssText = `position:fixed;z-index:2147483001;top:${opts.top ?? 'max(10px, env(safe-area-inset-top))'};${side === 'end' ? 'inset-inline-end' : 'inset-inline-start'}:max(10px, env(safe-area-inset-right))`;
  document.body.append(host);
  const dispose = mountLanguageSwitcher(host, { variant: 'compact', align: side, ...opts });
  return () => { dispose(); host.remove(); };
}
