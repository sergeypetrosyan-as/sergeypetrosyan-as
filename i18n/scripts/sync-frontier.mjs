#!/usr/bin/env node
/**
 * Keeps the English resources of the frontier games in step with their code-side sources, so
 * English is written once:
 *   concepts.mjs              → locales/frontier/en.json   concepts.<id>.{title,line}, categories.<id>.*
 *   starting-roster.json      → locales/frontier/en.json   originals.<id>.line
 *   src/meta/<id>.mjs         → locales/frontier/<id>/en.json   how, controls
 * Everything else in those files (shell, catalog, game.*) is maintained by hand and preserved.
 *
 *   node i18n/scripts/sync-frontier.mjs          write
 *   node i18n/scripts/sync-frontier.mjs --check  exit 1 if anything is out of date (CI)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '../..');
const FG = join(REPO, 'source/frontier-games');
const LOC = join(REPO, 'i18n/locales');
const CHECK = process.argv.includes('--check');

const { CATEGORIES, CONCEPTS } = await import(pathToFileURL(join(FG, 'concepts.mjs')).href);
const roster = JSON.parse(readFileSync(join(REPO, 'docs/arcade-90/starting-roster.json'), 'utf8'));

const stale = [];
function put(file, next) {
  const text = JSON.stringify(next, null, 2) + '\n';
  const prev = existsSync(file) ? readFileSync(file, 'utf8') : '';
  if (prev === text) return;
  stale.push(file.slice(REPO.length + 1));
  if (!CHECK) { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, text); }
}
const read = (file) => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {});

// ---- the shared frontier namespace
const mainFile = join(LOC, 'frontier', 'en.json');
const main = read(mainFile);
main.categories = Object.fromEntries(CATEGORIES.map((c) => [c.id, { name: c.name, suit: c.suit, blurb: c.blurb }]));
main.concepts = Object.fromEntries(CONCEPTS.map((c) => [c.id, { title: c.title, line: c.line }]));
main.originals = Object.fromEntries(roster.games.map((g) => [g.id, { line: g.tagline }]));
put(mainFile, main);

// ---- one namespace per game
for (const c of CONCEPTS) {
  const metaPath = join(FG, 'src/meta', `${c.id}.mjs`);
  if (!existsSync(metaPath)) continue;
  const meta = (await import(pathToFileURL(metaPath).href)).default;
  const file = join(LOC, 'frontier', c.id, 'en.json');
  const cur = read(file);
  const next = { how: meta.how, controls: meta.controls.map((k) => ({ keys: [...k.keys], action: k.action })), ...cur };
  next.how = meta.how;
  next.controls = meta.controls.map((k) => ({ keys: [...k.keys], action: k.action }));
  put(file, next);
}

if (CHECK && stale.length) {
  console.error(`English frontier resources are out of date (run node i18n/scripts/sync-frontier.mjs):\n  ${stale.join('\n  ')}`);
  process.exit(1);
}
console.log(CHECK ? 'frontier English resources are in sync' : `synced ${stale.length} file(s)`);
