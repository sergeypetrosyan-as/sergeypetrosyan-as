/**
 * Build-time localization for the pre-rendered hub. The page is rendered in English (the
 * source language, good for crawlers and no-JS visitors) and every translatable element carries
 * `data-i18n` / `data-i18n-attr` keys; the runtime in main.ts swaps in the visitor's language.
 * English values are read from i18n/locales/hub/en.json, so the JSON is the single source.
 */
import en from '../../i18n/locales/hub/en.json';
import { esc } from './lib/html';

type Params = Record<string, string | number>;
type Tree = { [k: string]: string | Tree };

function lookup(key: string): string {
  let node: unknown = en;
  for (const part of key.split('.')) node = (node as Tree | undefined)?.[part];
  if (typeof node !== 'string') throw new Error(`hub i18n: missing English key "${key}"`);
  return node;
}

/** The English text of a hub key (escaped for HTML), with `{placeholders}` filled in. */
export function tr(key: string, params?: Params): string {
  return esc(lookup(key).replace(/\{(\w+)\}/g, (m, n: string) => (params && n in params ? String(params[n]) : m)));
}

const paramsAttr = (params?: Params): string => (params ? ` data-i18n-params='${esc(JSON.stringify(params))}'` : '');

/** Attributes that make an element's text translatable: ` data-i18n="key"…`. */
export function ti(key: string, params?: Params): string {
  return ` data-i18n="${key}"${paramsAttr(params)}`;
}

/** Attributes that make element attributes translatable: ta({ 'aria-label': 'nav.menu' }). */
export function ta(map: Record<string, string>, params?: Params): string {
  return ` data-i18n-attr="${Object.entries(map).map(([a, k]) => `${a}:${k}`).join(';')}"${paramsAttr(params)}`;
}

/** An element whose text is a translatable key: `<span data-i18n="key">English</span>`. */
export function span(key: string, params?: Params, cls?: string): string {
  return `<span${cls ? ` class="${cls}"` : ''}${ti(key, params)}>${tr(key, params)}</span>`;
}

/** Text that comes from the game registry: rendered in English, translated by key at runtime. */
export function gameText(key: string, english: string): string {
  return `<span data-i18n="${key}">${esc(english)}</span>`;
}
