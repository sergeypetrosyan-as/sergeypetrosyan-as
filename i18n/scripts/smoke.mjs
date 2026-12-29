#!/usr/bin/env node
/**
 * Browser smoke test of the BUILT site in every language (run after the builds).
 *
 *   node i18n/scripts/smoke.mjs                  hub, catalog, 12 large games, 10 sample frontier games
 *   node i18n/scripts/smoke.mjs --all-frontier   every frontier game
 *   node i18n/scripts/smoke.mjs --langs ru,ar    only these languages
 *   node i18n/scripts/smoke.mjs --pages games/unfall/,frontier/
 *
 * Serves the repository root (what GitHub Pages serves) and, for each page × language, opens
 * `?lang=<code>` in headless Chrome/Edge and checks: <html lang> and dir (rtl for Arabic), the
 * language switcher is present, no key was missing in that language (window.__i18n.missing),
 * no raw key leaked into visible text, no console errors or failed requests. Then it switches
 * language through the runtime on the hub and checks the page re-translated without a reload.
 * Uses puppeteer-core from source/frontier-games/node_modules (no extra dependency).
 */
import { createServer } from 'node:http';
import { createReadStream, existsSync, readdirSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES } from '../locales.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const require = createRequire(join(REPO, 'source/frontier-games/package.json'));
const puppeteer = require('puppeteer-core');
const args = process.argv.slice(2);
const opt = (f) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : undefined; };
const LANGS = opt('--langs')?.split(',') ?? LOCALES.map((l) => l.code);

const BIG = ['unfall', 'mystical-western-tanks', 'mystical-western-vice', 'mystical-western-space-invaders', 'mystical-western-overdrive', 'paradox-room', 'ghost-signal', 'blackout-protocol', 'void-survivor', 'mystical-western-jump', 'tidewrit', 'skyhinge', 'brimstone-caucus', 'cancer-cure-3d', 'molar-moon', 'saltcrown'];
const FRONTIER = readdirSync(join(REPO, 'source/frontier-games/src/games')).map((f) => f.replace(/\.ts$/, ''));
const sample = args.includes('--all-frontier') ? FRONTIER : FRONTIER.filter((_, i) => i % 9 === 0);
const PAGES = opt('--pages')?.split(',') ?? ['', 'frontier/', ...BIG.map((g) => `games/${g}/`), ...sample.map((g) => `games/${g}/`)];

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const server = createServer((req, res) => {
  let p = decodeURIComponent((req.url ?? '/').split('?')[0]);
  let file = join(REPO, p);
  if (!file.startsWith(REPO)) { res.writeHead(403).end(); return; }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) { res.writeHead(404).end('not found'); return; }
  res.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream');
  createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;

const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(Boolean).find((p) => existsSync(p));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });

const failures = [];
let checks = 0;
for (const page of PAGES) {
  for (const lang of LANGS) {
    const tab = await browser.newPage();
    await tab.setViewport({ width: 1280, height: 800 });
    const errors = [];
    tab.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    tab.on('pageerror', (e) => errors.push(String(e)));
    tab.on('requestfailed', (r) => { if (!/fonts\.(googleapis|gstatic)/.test(r.url())) errors.push(`request failed ${r.url()}`); });
    const url = `${base}${page}?lang=${encodeURIComponent(lang)}`;
    try {
      await tab.goto(url, { waitUntil: 'load', timeout: 30000 });
      await tab.waitForFunction(() => (window).__i18n && document.documentElement.dataset.lang, { timeout: 15000 });
      await new Promise((r) => setTimeout(r, 400));
      const r = await tab.evaluate(() => {
        const i = (window).__i18n;
        const text = document.body.innerText;
        const leaked = [...text.matchAll(/\b(?:[a-z][a-zA-Z0-9]*\.){1,4}[a-z][a-zA-Z0-9]*\b/g)].map((m) => m[0])
          .filter((s) => /^(meta|menu|hud|pause|settings|title|results|game|catalog|shell|nav|hero|deck|card|footer|about|common|actions|missions|ui|dialog|items)\./.test(s));
        return {
          lang: document.documentElement.lang,
          dir: document.documentElement.dir,
          switcher: !!document.querySelector('.lsw'),
          missing: [...i.missing].filter((m) => m.startsWith(`${i.lang}:`)),
          leaked: [...new Set(leaked)].slice(0, 5),
          title: document.title,
        };
      });
      checks++;
      const want = LOCALES.find((l) => l.code === lang);
      const bad = [];
      if (r.lang !== lang) bad.push(`lang="${r.lang}"`);
      if (r.dir !== want.dir) bad.push(`dir="${r.dir}"`);
      if (!r.switcher) bad.push('no language switcher');
      if (r.missing.length) bad.push(`${r.missing.length} missing keys (${r.missing.slice(0, 3).join(', ')}…)`);
      if (r.leaked.length) bad.push(`raw keys visible: ${r.leaked.join(', ')}`);
      const errs = errors.filter((e) => !/WebGL|GPU|AudioContext|autoplay/i.test(e));
      if (errs.length) bad.push(`console: ${errs.slice(0, 2).join(' | ').slice(0, 200)}`);
      if (bad.length) failures.push(`/${page} [${lang}] ${bad.join('; ')}`);
    } catch (e) {
      failures.push(`/${page} [${lang}] ${String(e).slice(0, 160)}`);
    }
    await tab.close();
  }
  process.stdout.write(`checked /${page}\n`);
}

// Live switching without reload on the hub: the text must change and the document must not reload.
{
  const tab = await browser.newPage();
  await tab.goto(`${base}?lang=en`, { waitUntil: 'load' });
  await tab.waitForFunction(() => (window).__i18n);
  const before = await tab.evaluate(() => { (window).__marker = 1; return document.querySelector('.hero-lead')?.textContent; });
  await tab.evaluate(() => (window).__i18n.setLang('ru'));
  await new Promise((r) => setTimeout(r, 800));
  const after = await tab.evaluate(() => ({ text: document.querySelector('.hero-lead')?.textContent, marker: (window).__marker, saved: localStorage.getItem('mw:lang') }));
  checks++;
  if (after.text === before || after.marker !== 1 || after.saved !== 'ru') failures.push(`live switch on hub failed: ${JSON.stringify(after)}`);
  // The choice persists into another page without ?lang.
  await tab.goto(`${base}frontier/`, { waitUntil: 'load' });
  await tab.waitForFunction(() => document.documentElement.dataset.lang);
  const carried = await tab.evaluate(() => document.documentElement.lang);
  checks++;
  if (carried !== 'ru') failures.push(`language did not persist to the catalog (got ${carried})`);
  await tab.close();
}

await browser.close();
server.close();
for (const f of failures) console.log(`FAIL ${f}`);
console.log(`\n${checks} checks · ${failures.length} failures`);
process.exit(failures.length ? 1 : 0);
