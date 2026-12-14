/**
 * The shared localization runtime: one small, dependency-free module used by the hub, the
 * Observatory Catalog, the frontier shell and every game.
 *
 * - Resources are JSON files `i18n/locales/<namespace>/<code>.json`, passed in as Vite
 *   `import.meta.glob` loaders, so each language is its own lazily loaded chunk.
 * - English is always loaded and is the fallback for any key missing in the active language.
 * - Choice order: `?lang=` in the URL, then localStorage (`mw:lang`, shared by every page),
 *   then the browser's languages, then English.
 * - `t()` supports `{name}` interpolation and CLDR plural objects
 *   (`{ "one": "{count} life", "other": "{count} lives" }`) chosen with Intl.PluralRules.
 */
import { DEFAULT_LOCALE, LOCALES, STORAGE_KEY, localeInfo, matchLocale } from '../locales.mjs';
import type { LocaleCode } from '../locales.mjs';

export type { LocaleCode } from '../locales.mjs';
export { LOCALES, LOCALE_CODES, DEFAULT_LOCALE } from '../locales.mjs';

export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };
export interface Dict { [key: string]: string | PluralForms | Dict }
export type Params = Record<string, string | number>;
type Loader = () => Promise<unknown>;
/** The shape `import.meta.glob('…/locales/<ns>/*.json')` returns. */
export type NamespaceLoaders = Record<string, Loader>;

const PLURAL_KEYS = new Set(['zero', 'one', 'two', 'few', 'many', 'other']);

const loaders = new Map<string, Map<LocaleCode, Loader>>();
const store = new Map<string, Dict>(); // `${ns}|${code}` → dict
const listeners = new Set<(code: LocaleCode) => void>();
const missing = new Set<string>();
let current: LocaleCode = DEFAULT_LOCALE;
let defaultNs = 'common';
let ready: Promise<void> | null = null;

const keyOf = (ns: string, code: string): string => `${ns}|${code}`;
const codeFromPath = (path: string): LocaleCode | null => matchLocale(path.split('/').pop()!.replace(/\.json$/, ''));

/** Registers a namespace from an `import.meta.glob` result. Call before initI18n/setLang. */
export function addNamespace(ns: string, files: NamespaceLoaders): void {
  const byCode = new Map<LocaleCode, Loader>();
  for (const [path, load] of Object.entries(files)) {
    const code = codeFromPath(path);
    if (code) byCode.set(code, load);
  }
  loaders.set(ns, byCode);
}

async function loadOne(ns: string, code: LocaleCode): Promise<void> {
  if (store.has(keyOf(ns, code))) return;
  const load = loaders.get(ns)?.get(code);
  if (!load) return;
  const mod = (await load()) as { default?: Dict } & Dict;
  store.set(keyOf(ns, code), (mod.default ?? mod) as Dict);
}

const loadAll = (code: LocaleCode): Promise<unknown> =>
  Promise.all([...loaders.keys()].flatMap((ns) => [loadOne(ns, DEFAULT_LOCALE), loadOne(ns, code)]));

/** The language this visitor should see, before anything is loaded. */
export function detectLang(): LocaleCode {
  try {
    const fromUrl = matchLocale(new URLSearchParams(location.search).get('lang'));
    if (fromUrl) return fromUrl;
  } catch { /* no location (tests) */ }
  try {
    const saved = matchLocale(localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch { /* storage blocked */ }
  const prefs = typeof navigator !== 'undefined' ? [...(navigator.languages ?? []), navigator.language] : [];
  for (const tag of prefs) {
    const m = matchLocale(tag);
    if (m) return m;
  }
  return DEFAULT_LOCALE;
}

function applyDocument(code: LocaleCode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.lang = code;
  root.dir = localeInfo(code).dir;
  root.dataset.lang = code;
}

/**
 * Loads English plus the detected (or given) language for every registered namespace and
 * applies `lang`/`dir` to <html>. Await it before the first render.
 */
export function initI18n(opts: { namespaces?: Record<string, NamespaceLoaders>; defaultNamespace?: string; lang?: string } = {}): Promise<void> {
  for (const [ns, files] of Object.entries(opts.namespaces ?? {})) addNamespace(ns, files);
  if (opts.defaultNamespace) defaultNs = opts.defaultNamespace;
  const code = matchLocale(opts.lang) ?? detectLang();
  ready = loadAll(code).then(() => {
    current = code;
    applyDocument(code);
  });
  return ready;
}

export const getLang = (): LocaleCode => current;
export const isRtl = (code: string = current): boolean => localeInfo(code).dir === 'rtl';
export const whenReady = (): Promise<void> => ready ?? Promise.resolve();

/** Switches language without a reload: loads its files, updates <html>, persists, notifies. */
export async function setLang(tag: string): Promise<void> {
  const code = matchLocale(tag);
  if (!code) return;
  await loadAll(code);
  current = code;
  try { localStorage.setItem(STORAGE_KEY, code); } catch { /* storage blocked */ }
  applyDocument(code);
  for (const fn of [...listeners]) {
    try { fn(code); } catch (err) { console.error(err); }
  }
}

/** Runs `fn` after every language change. Returns an unsubscribe function. */
export function onLangChange(fn: (code: LocaleCode) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function lookup(dict: Dict | undefined, path: string): string | PluralForms | Dict | undefined {
  if (!dict) return undefined;
  if (path in dict) return dict[path];
  let node: unknown = dict;
  for (const part of path.split('.')) {
    if (node && typeof node === 'object' && part in (node as Dict)) node = (node as Dict)[part];
    else return undefined;
  }
  return node as string | PluralForms | Dict;
}

const isPlural = (v: unknown): v is PluralForms =>
  !!v && typeof v === 'object' && 'other' in (v as object) && Object.keys(v as object).every((k) => PLURAL_KEYS.has(k));

const pluralRules = new Map<string, Intl.PluralRules>();
function pluralCategory(code: string, n: number): Intl.LDMLPluralRule {
  let pr = pluralRules.get(code);
  if (!pr) { pr = new Intl.PluralRules(code); pluralRules.set(code, pr); }
  return pr.select(n);
}

export function interpolate(s: string, params?: Params): string {
  if (!params) return s;
  return s.replace(/\{(\w+)\}/g, (m, name: string) => {
    if (!(name in params)) return m;
    const v = params[name];
    // Locale digits; grouping only from 10 000 up so years and small counts stay "2026", "1200".
    return typeof v === 'number' ? formatNumber(v, Math.abs(v) >= 10000 ? {} : { useGrouping: false }) : String(v);
  });
}

function resolve(code: string, value: string | PluralForms | Dict | undefined, params?: Params): string | undefined {
  if (typeof value === 'string') return interpolate(value, params);
  if (isPlural(value)) {
    const n = Number(params?.count ?? 0);
    const form = value[pluralCategory(code, n)] ?? value.other;
    return interpolate(form, params);
  }
  return undefined;
}

function report(id: string, code: string): void {
  const tag = `${code}:${id}`;
  if (missing.has(tag)) return;
  missing.add(tag);
  if (code === DEFAULT_LOCALE) console.warn(`[i18n] missing key "${id}"`);
}

/**
 * Translates `key` (or `ns:key`) in the active language, falling back to English, then to the
 * key itself. Missing keys are recorded in `window.__i18n.missing` for QA.
 */
export function t(key: string, params?: Params): string {
  const sep = key.indexOf(':');
  const ns = sep > 0 ? key.slice(0, sep) : defaultNs;
  const path = sep > 0 ? key.slice(sep + 1) : key;
  const own = resolve(current, lookup(store.get(keyOf(ns, current)), path), params);
  if (own !== undefined) return own;
  if (current !== DEFAULT_LOCALE) report(`${ns}:${path}`, current);
  const fallback = resolve(DEFAULT_LOCALE, lookup(store.get(keyOf(ns, DEFAULT_LOCALE)), path), params);
  if (fallback !== undefined) return fallback;
  report(`${ns}:${path}`, DEFAULT_LOCALE);
  return path;
}

/** A translator bound to one namespace: `const tt = scoped('unfall'); tt('hud.lantern')`. */
export function scoped(ns: string): (key: string, params?: Params) => string {
  return (key, params) => t(key.includes(':') ? key : `${ns}:${key}`, params);
}

/** True when the key exists in English (useful for optional strings). */
export function has(key: string): boolean {
  const sep = key.indexOf(':');
  const ns = sep > 0 ? key.slice(0, sep) : defaultNs;
  return lookup(store.get(keyOf(ns, DEFAULT_LOCALE)), sep > 0 ? key.slice(sep + 1) : key) !== undefined;
}

/** A raw resource object (e.g. a list of tips), in the active language or English. */
export function raw<T = unknown>(key: string): T | undefined {
  const sep = key.indexOf(':');
  const ns = sep > 0 ? key.slice(0, sep) : defaultNs;
  const path = sep > 0 ? key.slice(sep + 1) : key;
  return (lookup(store.get(keyOf(ns, current)), path) ?? lookup(store.get(keyOf(ns, DEFAULT_LOCALE)), path)) as T | undefined;
}

// ---- Intl formatting in the active language
const fmtCache = new Map<string, Intl.NumberFormat>();
export function formatNumber(n: number, opts: Intl.NumberFormatOptions = {}): string {
  const k = `${current}|${JSON.stringify(opts)}`;
  let f = fmtCache.get(k);
  if (!f) { f = new Intl.NumberFormat(current, opts); fmtCache.set(k, f); }
  return f.format(n);
}
export const formatPercent = (ratio: number, digits = 0): string =>
  formatNumber(ratio, { style: 'percent', maximumFractionDigits: digits });
export const formatCurrency = (n: number, currency: string, opts: Intl.NumberFormatOptions = {}): string =>
  formatNumber(n, { style: 'currency', currency, ...opts });
export const formatDate = (d: Date | number, opts: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }): string =>
  new Intl.DateTimeFormat(current, opts).format(d);
export const formatList = (items: string[], type: 'conjunction' | 'disjunction' = 'conjunction'): string =>
  new Intl.ListFormat(current, { style: 'long', type }).format(items);
/** m:ss style clock with locale digits (seconds in, e.g. 75 → "1:15"). */
export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${formatNumber(Math.floor(s / 60))}:${formatNumber(s % 60, { minimumIntegerDigits: 2 })}`;
}

if (typeof window !== 'undefined') {
  (window as unknown as { __i18n: unknown }).__i18n = {
    get lang() { return current; },
    missing,
    locales: LOCALES,
    setLang,
    t,
  };
}
