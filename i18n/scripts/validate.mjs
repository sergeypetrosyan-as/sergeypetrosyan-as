#!/usr/bin/env node
/**
 * Localization validation for the whole repository. No dependencies.
 *
 *   node i18n/scripts/validate.mjs            check everything, exit 1 on errors
 *   node i18n/scripts/validate.mjs --report   also write i18n/COVERAGE.md
 *   node i18n/scripts/validate.mjs --strict   treat warnings (untranslated, unused keys) as errors
 *   node i18n/scripts/validate.mjs --ns unfall,hub   only these namespaces
 *   node i18n/scripts/validate.mjs --update-baseline  accept the current hardcoded-string count
 *
 * Checks, per namespace (a folder under i18n/locales with an en.json):
 *  1 every one of the 15 locale files exists, and no file uses an unknown code
 *  2 valid JSON, no duplicate keys inside one object
 *  3 the key structure matches English: no missing keys, no extra keys
 *  4 no empty strings
 *  5 every {placeholder} in English appears in each translation and no new ones appear
 *  6 plural objects carry every CLDR category the language needs (Intl.PluralRules)
 *  7 strings identical to English are reported as untranslated unless listed in
 *    i18n/glossary/do-not-translate.json (brand names, units, key names)
 *  8 keys never referenced by the namespace's source are reported as unused
 *  9 every game/page in i18n/namespaces.json has its namespace and calls the runtime
 * 10 user-facing literals that bypass the runtime (hardcoded strings) must not grow past
 *    the committed baseline (i18n/hardcoded-baseline.json)
 */
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_LOCALE, LOCALE_CODES } from '../locales.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const I18N = resolve(HERE, '..');
const REPO = resolve(I18N, '..');
const LOCALES_DIR = join(I18N, 'locales');
const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const opt = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : undefined; };
const STRICT = flag('--strict');
const ONLY = opt('--ns')?.split(',');

const errors = [];
const warnings = [];
const err = (ns, msg) => errors.push(`${ns}: ${msg}`);
const warn = (ns, msg) => warnings.push(`${ns}: ${msg}`);

// ---- 0. locale codes are valid BCP 47
for (const code of LOCALE_CODES) {
  try { if (Intl.getCanonicalLocales(code)[0] !== code) err('locales.mjs', `"${code}" is not canonical BCP 47`); }
  catch { err('locales.mjs', `"${code}" is not a valid language tag`); }
}
if (LOCALE_CODES.length !== 15) err('locales.mjs', `expected 15 languages, found ${LOCALE_CODES.length}`);

// ---- discovery
function findNamespaces(dir, prefix = '') {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    const ns = prefix ? `${prefix}/${name}` : name;
    if (existsSync(join(p, `${DEFAULT_LOCALE}.json`))) out.push(ns);
    out.push(...findNamespaces(p, ns));
  }
  return out;
}
const allNamespaces = findNamespaces(LOCALES_DIR).sort();
const namespaces = ONLY ? allNamespaces.filter((n) => ONLY.includes(n)) : allNamespaces;

const config = JSON.parse(readFileSync(join(I18N, 'namespaces.json'), 'utf8'));
const glossary = JSON.parse(readFileSync(join(I18N, 'glossary', 'do-not-translate.json'), 'utf8'));
const keep = new Set(glossary.terms);
// A string counts as genuinely the same in that language when it is listed whole, or when every
// word left after placeholders and kept terms is a listed word ("Terminal {id}" with "Terminal").
const sameAs = (code, s) => {
  const list = glossary.sameAsEnglish?.[code] ?? [];
  if (list.includes(String(s).trim())) return true;
  const words = residue(String(s)).match(/\p{L}{3,}/gu) ?? [];
  return words.length > 0 && words.every((w) => list.includes(w));
};

// ---- 2. duplicate-key aware JSON scan
function duplicateKeys(text) {
  const dups = [];
  const stack = [];
  let i = 0;
  const str = () => { let s = ''; i++; while (text[i] !== '"') { if (text[i] === '\\') { s += text[i] + text[i + 1]; i += 2; } else s += text[i++]; } i++; return s; };
  while (i < text.length) {
    const c = text[i];
    if (c === '{') { stack.push({ obj: true, keys: new Set(), expectKey: true }); i++; }
    else if (c === '[') { stack.push({ obj: false }); i++; }
    else if (c === '}' || c === ']') { stack.pop(); i++; }
    else if (c === ',') { const top = stack[stack.length - 1]; if (top?.obj) top.expectKey = true; i++; }
    else if (c === '"') {
      const top = stack[stack.length - 1];
      const s = str();
      if (top?.obj && top.expectKey) {
        if (top.keys.has(s)) dups.push(s);
        top.keys.add(s);
        top.expectKey = false;
      }
    } else i++;
  }
  return dups;
}

const PLURAL = new Set(['zero', 'one', 'two', 'few', 'many', 'other']);
const isPlural = (v) => v && typeof v === 'object' && !Array.isArray(v) && 'other' in v && Object.keys(v).every((k) => PLURAL.has(k));

/** Flattens to { 'a.b': value } where value is a string, a plural object or an array of strings. */
function flatten(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string' || isPlural(v)) out[key] = v;
    else if (Array.isArray(v)) v.forEach((item, i) => (typeof item === 'object' && item && !isPlural(item) ? flatten(item, `${key}.${i}`, out) : (out[`${key}.${i}`] = item)));
    else if (v && typeof v === 'object') flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

const vars = (s) => new Set([...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]));
const strings = (v) => (isPlural(v) ? Object.values(v) : [v]);
const sameSet = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));
// What is left once placeholders, markup and kept terms (brands, key names, units) are removed:
// a string made only of those, like "{value}°" or "{xp} / {need} XP", has nothing to translate.
const residue = (s) => [...keep].sort((a, b) => b.length - a.length).reduce((r, k) => r.split(k).join(' '), s.replace(/\{[^}]*\}/g, ' ').replace(/<[^>]*>/g, ' '));
const looksTranslatable = (s) => /[A-Za-z]{3,}/.test(residue(s)) && !keep.has(s.trim()) &&!/^[\p{Lu}\d\s:·—\-&!.'’]+$/u.test(s.trim()) && !/^(https?:|\.\/|#)/.test(s);

const coverage = {}; // ns → code → { total, translated }

for (const ns of namespaces) {
  const dir = join(LOCALES_DIR, ns);
  const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
  // 1. unknown codes
  for (const f of files) {
    const code = f.replace(/\.json$/, '');
    if (!LOCALE_CODES.includes(code)) err(ns, `unknown locale file ${f} (valid: ${LOCALE_CODES.join(', ')})`);
  }
  const parsed = {};
  for (const code of LOCALE_CODES) {
    const p = join(dir, `${code}.json`);
    if (!existsSync(p)) { err(ns, `missing ${code}.json`); continue; }
    const text = readFileSync(p, 'utf8').replace(/^﻿/, '');
    try { parsed[code] = JSON.parse(text); } catch (e) { err(ns, `${code}.json is not valid JSON: ${e.message}`); continue; }
    for (const d of duplicateKeys(text)) err(ns, `${code}.json has duplicate key "${d}"`);
  }
  const en = parsed[DEFAULT_LOCALE];
  if (!en) continue;
  const enFlat = flatten(en);
  coverage[ns] = {};
  for (const code of LOCALE_CODES) {
    const tr = parsed[code];
    if (!tr) { coverage[ns][code] = { total: Object.keys(enFlat).length, translated: 0 }; continue; }
    const flat = flatten(tr);
    let translated = 0;
    const cats = new Set(new Intl.PluralRules(code).resolvedOptions().pluralCategories);
    for (const [key, enVal] of Object.entries(enFlat)) {
      const v = flat[key];
      if (v === undefined) { err(ns, `${code}: missing key "${key}"`); continue; }
      // 4. empty
      for (const s of strings(v)) if (typeof s !== 'string' || s.trim() === '') err(ns, `${code}: empty value at "${key}"`);
      // 6. plurals
      if (isPlural(enVal)) {
        if (!isPlural(v)) { err(ns, `${code}: "${key}" must be a plural object`); continue; }
        for (const c of cats) if (!(c in v)) err(ns, `${code}: "${key}" lacks plural category "${c}"`);
      } else if (isPlural(v)) {
        err(ns, `${code}: "${key}" is a plural object but English is a plain string`);
      }
      // 5. placeholders
      const enVars = new Set(strings(enVal).flatMap((s) => [...vars(s)]));
      for (const s of strings(v)) {
        const own = vars(s);
        const extra = [...own].filter((x) => !enVars.has(x));
        if (extra.length) err(ns, `${code}: "${key}" uses unknown placeholder(s) {${extra.join('}, {')}}`);
        if (!isPlural(enVal) && !sameSet(own, enVars)) {
          const lost = [...enVars].filter((x) => !own.has(x));
          if (lost.length) err(ns, `${code}: "${key}" drops placeholder(s) {${lost.join('}, {')}}`);
        }
      }
      // 7. untranslated
      const identical = JSON.stringify(v) === JSON.stringify(enVal);
      if (code !== DEFAULT_LOCALE && identical && strings(enVal).some((s) => typeof s === 'string' && looksTranslatable(s) && !sameAs(code, s))) {
        warn(ns, `${code}: "${key}" is identical to English ("${String(strings(enVal)[0]).slice(0, 50)}")`);
      } else translated++;
    }
    // 3. extra keys
    for (const key of Object.keys(flat)) if (!(key in enFlat)) err(ns, `${code}: extra key "${key}" not in English`);
    coverage[ns][code] = { total: Object.keys(enFlat).length, translated: code === DEFAULT_LOCALE ? Object.keys(enFlat).length : translated };
  }

  // 8. unused keys
  const entry = config.namespaces[ns] ?? (ns.startsWith('frontier/') ? { sources: [`source/frontier-games/src/games/${ns.slice(9)}.ts`, `source/frontier-games/src/meta/${ns.slice(9)}.mjs`], dynamic: ['how', 'controls.'] } : null);
  if (entry?.sources) {
    const code = entry.sources.map((s) => readTree(join(REPO, s))).join('\n');
    const dyn = entry.dynamic ?? [];
    for (const key of Object.keys(enFlat)) {
      const base = key.replace(/\.\d+(\..*)?$/, ''); // array items count as used with their array
      if (dyn.some((p) => key.startsWith(p) || base.startsWith(p))) continue;
      const leaf = base.split('.').pop();
      if (!code.includes(base) && !code.includes(`'${leaf}'`) && !code.includes(`"${leaf}"`)) warn(ns, `unused key "${key}"`);
    }
  }
}

function readTree(p) {
  if (!existsSync(p)) return '';
  if (statSync(p).isFile()) return readFileSync(p, 'utf8');
  return readdirSync(p).map((n) => (n === 'node_modules' ? '' : readTree(join(p, n)))).join('\n');
}

// ---- 9. every registered game/page is wired
for (const [ns, entry] of Object.entries(config.namespaces)) {
  if (ONLY && !ONLY.includes(ns)) continue;
  if (!allNamespaces.includes(ns)) { err(ns, 'namespace listed in i18n/namespaces.json has no locale files'); continue; }
  if (entry.entry) {
    const src = readTree(join(REPO, entry.entry));
    if (!/setupI18n|initI18n/.test(src)) err(ns, `${entry.entry} never initializes the i18n runtime`);
  }
}
if (!ONLY) {
  const frontierGames = readdirSync(join(REPO, 'source/frontier-games/src/games')).map((f) => f.replace(/\.ts$/, ''));
  for (const id of frontierGames) if (!allNamespaces.includes(`frontier/${id}`)) err(`frontier/${id}`, 'frontier game has no namespace');
}

// ---- 10. hardcoded user-facing literals
const HARD = [
  /\.(textContent|innerText)\s*=\s*(['"`])(?=[^'"`]*[A-Za-z]{3,}[^'"`]*\s[^'"`]*\2)/g,
  /\b(placeholder|title|alt)\s*=\s*(['"`])(?=[A-Z][a-z]+\s)/g,
  /['"]aria-label['"]\s*[:,]\s*(['"`])(?=[A-Z][a-z])/g,
  /setAttribute\(\s*['"](aria-label|title|placeholder|alt)['"]\s*,\s*['"`](?=[A-Z][a-z])/g,
];
function scanHardcoded() {
  const counts = {};
  for (const [ns, entry] of Object.entries(config.namespaces)) {
    if (!entry.scan) continue;
    let n = 0;
    const walk = (p) => {
      if (!existsSync(p)) return;
      if (statSync(p).isDirectory()) { for (const c of readdirSync(p)) if (c !== 'node_modules' && c !== 'test') walk(join(p, c)); return; }
      if (!/\.(ts|tsx|mjs|js)$/.test(p) || /\.d\.m?ts$/.test(p)) return;
      const text = readFileSync(p, 'utf8');
      for (const re of HARD) n += [...text.matchAll(re)].length;
    };
    for (const s of entry.scan) walk(join(REPO, s));
    counts[ns] = n;
  }
  return counts;
}
const baselinePath = join(I18N, 'hardcoded-baseline.json');
const hard = scanHardcoded();
if (flag('--update-baseline')) {
  writeFileSync(baselinePath, JSON.stringify(hard, null, 2) + '\n');
  console.log(`Baseline written: ${relative(REPO, baselinePath)}`);
} else if (existsSync(baselinePath)) {
  const base = JSON.parse(readFileSync(baselinePath, 'utf8'));
  for (const [ns, n] of Object.entries(hard)) {
    if (ONLY && !ONLY.includes(ns)) continue;
    if (n > (base[ns] ?? 0)) err(ns, `${n - (base[ns] ?? 0)} new hardcoded user-facing string(s) bypass i18n (baseline ${base[ns] ?? 0}, now ${n}); use t()/bindText() or data-i18n`);
  }
}

// ---- report
if (flag('--report')) {
  const lines = ['# Localization coverage', '', `Generated by \`node i18n/scripts/validate.mjs --report\`. ${namespaces.length} namespaces × ${LOCALE_CODES.length} languages.`, '', 'A string counts as translated when it differs from English or is a listed do-not-translate term (brand names, key names).', ''];
  const totals = Object.fromEntries(LOCALE_CODES.map((c) => [c, { total: 0, translated: 0 }]));
  for (const ns of Object.keys(coverage)) for (const c of LOCALE_CODES) { totals[c].total += coverage[ns][c].total; totals[c].translated += coverage[ns][c].translated; }
  lines.push('## Totals', '', `| Language | Strings | Translated | Coverage |`, '|---|---:|---:|---:|');
  for (const c of LOCALE_CODES) lines.push(`| \`${c}\` | ${totals[c].total} | ${totals[c].translated} | ${((100 * totals[c].translated) / Math.max(1, totals[c].total)).toFixed(1)}% |`);
  lines.push('', '## By namespace', '', `| Namespace | Keys | ${LOCALE_CODES.map((c) => `\`${c}\``).join(' | ')} |`, `|---|---:|${LOCALE_CODES.map(() => '---:').join('|')}|`);
  for (const ns of Object.keys(coverage)) {
    const t = coverage[ns][DEFAULT_LOCALE].total;
    lines.push(`| ${ns} | ${t} | ${LOCALE_CODES.map((c) => `${Math.round((100 * coverage[ns][c].translated) / Math.max(1, coverage[ns][c].total))}%`).join(' | ')} |`);
  }
  lines.push('', `Errors: ${errors.length} · Warnings: ${warnings.length}`, '');
  writeFileSync(join(I18N, 'COVERAGE.md'), lines.join('\n'));
  console.log('Wrote i18n/COVERAGE.md');
}

const showWarn = flag('--verbose') ? warnings : warnings.slice(0, 40);
for (const w of showWarn) console.log(`warning  ${w}`);
if (warnings.length > showWarn.length) console.log(`… ${warnings.length - showWarn.length} more warnings (--verbose)`);
for (const e of errors) console.log(`error    ${e}`);
console.log(`\n${namespaces.length} namespaces · ${LOCALE_CODES.length} languages · ${errors.length} errors · ${warnings.length} warnings`);
if (errors.length || (STRICT && warnings.length)) process.exit(1);
