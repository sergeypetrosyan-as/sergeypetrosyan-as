#!/usr/bin/env node
/**
 * The multilingual GitHub profile README.
 *
 *   node i18n/scripts/readmes.mjs           write assets/flags/*.svg and the language selector
 *                                           block into README.md and every README.<code>.md
 *   node i18n/scripts/readmes.mjs --check   exit 1 if a README is missing, its selector is stale,
 *                                           or its structure drifted from the English README
 *
 * GitHub renders no scripts, so the selector is a row of plain links (flag + native name) between
 * `<!-- lang-selector:start -->` and `<!-- lang-selector:end -->`; the current language is shown
 * bold and unlinked. The structure check compares what must be identical in every language:
 * images, link targets, headings count, tables and <details> blocks.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_LOCALE, LOCALES } from '../locales.mjs';
import { flagSvg } from '../flags.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const CHECK = process.argv.includes('--check');
const file = (code) => (code === DEFAULT_LOCALE ? 'README.md' : `README.${code}.md`);
const START = '<!-- lang-selector:start -->';
const END = '<!-- lang-selector:end -->';
const problems = [];

// ---- flags
const flagDir = join(REPO, 'assets/flags');
if (!CHECK) mkdirSync(flagDir, { recursive: true });
for (const l of LOCALES) {
  const svg = `${flagSvg(l.code, { width: 30, height: 20 }).replace('aria-hidden="true"', `aria-label="${l.english}"`)}\n`;
  const p = join(flagDir, `${l.code}.svg`);
  if (CHECK) { if (!existsSync(p) || readFileSync(p, 'utf8') !== svg) problems.push(`assets/flags/${l.code}.svg is missing or stale`); }
  else writeFileSync(p, svg);
}

// ---- selector
function selector(active) {
  const items = LOCALES.map((l) => {
    const flag = `<img src="./assets/flags/${l.code}.svg" width="21" height="14" alt="" />`;
    return l.code === active
      ? `${flag}&nbsp;<b>${l.native}</b>`
      : `<a href="./${file(l.code)}" title="${l.english}">${flag}&nbsp;${l.native}</a>`;
  });
  // Three rows of five keep the bar readable on phones and on the desktop profile column.
  const rows = [items.slice(0, 5), items.slice(5, 10), items.slice(10)].map((r) => r.join(' &nbsp;·&nbsp; '));
  return `${START}\n<p align="center">\n<sub>\n${rows.join('<br />\n')}\n</sub>\n</p>\n${END}`;
}

const blockRe = new RegExp(`${START}[\\s\\S]*?${END}`);
function structure(md) {
  const body = md.replace(blockRe, '');
  return {
    images: [...body.matchAll(/(?:src|srcset)="([^"]+)"/g)].map((m) => m[1]).join('|'),
    links: [...body.matchAll(/\]\((https?:[^)]+|\.\/[^)]+)\)|href="([^"]+)"/g)].map((m) => m[1] ?? m[2]).filter((h) => !h.startsWith('#') && !h.includes('img.shields.io')).join('|'),
    headings: (body.match(/^#{1,6} /gm) ?? []).length,
    tables: (body.match(/^\|---/gm) ?? []).length,
    details: (body.match(/<details>/g) ?? []).length,
    badges: (body.match(/img\.shields\.io/g) ?? []).length,
  };
}

const english = existsSync(join(REPO, 'README.md')) ? readFileSync(join(REPO, 'README.md'), 'utf8') : '';
const enShape = structure(english);
for (const l of LOCALES) {
  const p = join(REPO, file(l.code));
  if (!existsSync(p)) { problems.push(`${file(l.code)} is missing`); continue; }
  const md = readFileSync(p, 'utf8');
  if (!blockRe.test(md)) { problems.push(`${file(l.code)} has no language selector block`); continue; }
  const next = md.replace(blockRe, selector(l.code));
  if (next !== md) {
    if (CHECK) problems.push(`${file(l.code)}: language selector is stale (run node i18n/scripts/readmes.mjs)`);
    else writeFileSync(p, next);
  }
  if (l.code !== DEFAULT_LOCALE) {
    const shape = structure(next);
    for (const k of Object.keys(enShape)) {
      if (shape[k] !== enShape[k]) problems.push(`${file(l.code)}: ${k} differ from README.md`);
    }
  }
}

for (const p of problems) console.log(`error    ${p}`);
console.log(`${LOCALES.length} READMEs · ${problems.length} problems`);
if (problems.length) process.exit(1);
