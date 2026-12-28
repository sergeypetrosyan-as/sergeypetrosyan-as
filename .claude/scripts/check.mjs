#!/usr/bin/env node
/**
 * One entry point for this repository's checks. It never changes a tracked file.
 *
 *   node .claude/scripts/check.mjs                 what the uncommitted changes can break
 *   node .claude/scripts/check.mjs --all           everything CI runs, minus artwork and browser tests
 *   node .claude/scripts/check.mjs --pkg site,unfall
 *   node .claude/scripts/check.mjs --bundles       also build to a temp folder and compare with the
 *                                                  committed bundle (what Pages actually serves)
 *   node .claude/scripts/check.mjs --no-tests | --list
 *
 * The "generated files" checks (design tokens, READMEs, frontier English) compare text byte for byte,
 * so they report every file as stale in a CRLF checkout. Here they run against an LF copy instead.
 */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { ROOT, affectsTypes, namespacesOf, packageOf, packages, pool, run, tail, testScript, typecheckTask, validateTask } from './lib.mjs';

const args = process.argv.slice(2);
const flag = (f) => args.includes(f);
const valueAt = args.indexOf('--pkg');
const known = new Set(['--all', '--pkg', '--bundles', '--no-tests', '--list']);
const bad = args.filter((a, i) => !known.has(a) && !(valueAt >= 0 && i === valueAt + 1));
if (bad.length || (valueAt >= 0 && !args[valueAt + 1])) { console.error(`Unknown or incomplete arguments: ${bad.join(' ') || '--pkg'}\nSee the header of .claude/scripts/check.mjs`); process.exit(2); }

const all = packages();
const git = async (...a) => { const r = await run('git', ['-c', 'core.quotepath=off', '-c', 'core.safecrlf=false', ...a]); if (r.code) throw new Error(r.out); return r.out.split('\0').filter(Boolean); };

// ---- scope
let pkgs = [];
let namespaces = [];
const generated = { tokens: false, readmes: false, frontier: false };
let fullI18n = false;
if (flag('--all')) {
  pkgs = all;
  fullI18n = true;
  generated.tokens = generated.readmes = generated.frontier = true;
} else if (valueAt >= 0) {
  for (const name of args[valueAt + 1].split(',')) {
    const pkg = all.find((p) => p === name || p === `source/${name}`);
    if (!pkg) { console.error(`No package "${name}". Known: ${all.join(', ')}`); process.exit(2); }
    pkgs.push(pkg);
    namespaces.push(...namespacesOf(`${pkg}/src/x.ts`));
    if (pkg === 'source/frontier-games') generated.frontier = true;
  }
} else {
  // Deleted files are included: removing a module breaks its importers.
  const changed = [...new Set([...await git('diff', '--name-only', '-z', 'HEAD'), ...await git('ls-files', '--others', '--exclude-standard', '-z')])];
  for (const path of changed) {
    const pkg = packageOf(path);
    if (pkg && all.includes(pkg) && affectsTypes(path)) pkgs.push(pkg);
    if (/^i18n\/(src\/|locales\.|flags\.)/.test(path)) pkgs.push(...all); // compiled into every page
    if (/^design\/19_mystical-western\//.test(path)) { generated.tokens = true; if (/\.m[jt]s$/.test(path)) pkgs.push(...all); }
    if (/^i18n\/(scripts\/validate|namespaces\.json|hardcoded-baseline|glossary\/do-not|locales\.mjs)/.test(path)) fullI18n = true;
    if (/^(README[^/]*\.md$|assets\/flags\/|i18n\/(flags|locales)\.mjs|i18n\/scripts\/readmes)/.test(path)) generated.readmes = true;
    if (/^(source\/frontier-games\/(concepts\.mjs|src\/meta\/)|i18n\/locales\/frontier\/|docs\/arcade-90\/starting-roster)/.test(path)) generated.frontier = true;
    namespaces.push(...namespacesOf(path));
  }
  console.log(`${changed.length} changed file(s)`);
}
pkgs = [...new Set(pkgs)];
namespaces = [...new Set(namespaces)];

// ---- LF copy for the byte-for-byte checks
let mirror;
const temp = [];
const makeTemp = (name) => { const d = mkdtempSync(join(tmpdir(), name)); temp.push(d); return d; };
process.on('exit', () => { for (const d of temp) rmSync(d, { recursive: true, force: true }); });
async function lfMirror() {
  const dir = makeTemp('arcade-lf-');
  const files = await git('ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', 'i18n', 'design', 'docs/arcade-90', 'assets/flags', 'README*.md', 'source/frontier-games/concepts.mjs', 'source/frontier-games/src/meta');
  for (const f of new Set(files)) {
    if (!existsSync(join(ROOT, f))) continue;
    mkdirSync(dirname(join(dir, f)), { recursive: true });
    writeFileSync(join(dir, f), readFileSync(join(ROOT, f), 'utf8').replaceAll('\r\n', '\n'));
  }
  return dir;
}
const inMirror = (name, script) => ({ name, exec: async () => run(process.execPath, [join(await mirror, script), '--check'], { cwd: await mirror }) });

// ---- bundle freshness
function listFiles(dir, prefix = '') {
  return readdirSync(join(dir, prefix)).flatMap((n) => { const p = prefix ? `${prefix}/${n}` : n; return statSync(join(dir, p)).isDirectory() ? listFiles(dir, p) : [p]; });
}
const isText = (f) => /\.(html|js|css|svg|json|txt|xml|map)$/.test(f);
const same = (a, b) => (isText(a) ? readFileSync(a, 'utf8').replaceAll('\r', '') === readFileSync(b, 'utf8').replaceAll('\r', '') : readFileSync(a).equals(readFileSync(b)));
function bundleTask(pkg) {
  const id = pkg.slice('source/'.length);
  const name = `bundle ${id}`;
  const vite = join(ROOT, pkg, 'node_modules/vite/bin/vite.js');
  const committed = join(ROOT, 'games', id);
  if (pkg === 'site' || id === 'frontier-games') return { name: `bundle ${pkg}`, skip: 'builds into the repository root; run its build and read git status' };
  if (!existsSync(vite)) return { name, skip: `dependencies missing: npm ci --prefix ${pkg}` };
  return {
    name,
    exec: async () => {
      const out = makeTemp('arcade-build-');
      const r = await run(process.execPath, [vite, 'build', '--outDir', out, '--emptyOutDir', '--logLevel', 'error'], { cwd: join(ROOT, pkg) });
      if (r.code) return r;
      if (!existsSync(committed)) return { ...r, code: 1, out: `games/${id}/ does not exist: never built. Run: npm --prefix ${pkg} run build` };
      const fresh = listFiles(out), old = listFiles(committed);
      const diff = [...fresh.filter((f) => !old.includes(f)).map((f) => `missing  ${f}`), ...old.filter((f) => !fresh.includes(f)).map((f) => `stale    ${f}`), ...fresh.filter((f) => old.includes(f) && !same(join(out, f), join(committed, f))).map((f) => `differs  ${f}`)];
      return diff.length ? { ...r, code: 1, out: `games/${id}/ is not what the source builds. Run: npm --prefix ${pkg} run build\n${diff.slice(0, 12).join('\n')}` } : r;
    },
  };
}

// ---- tasks
const tasks = pkgs.map((p) => typecheckTask(p));
if (!flag('--no-tests')) {
  for (const p of pkgs) {
    const script = testScript(p);
    if (!script) continue;
    const name = `${script} ${p}`;
    if (!existsSync(join(ROOT, p, 'node_modules'))) { tasks.push({ name, skip: `dependencies missing: npm ci --prefix ${p}` }); continue; }
    // npm is a .cmd shim on Windows, which cannot be spawned without a shell. The arguments are fixed names.
    tasks.push({ name, exec: () => (process.platform === 'win32' ? run('cmd.exe', ['/d', '/s', '/c', `npm run --silent ${script}`], { cwd: join(ROOT, p) }) : run('npm', ['run', '--silent', script], { cwd: join(ROOT, p) })) });
  }
}
if (fullI18n) tasks.push({ name: 'i18n all namespaces', exec: () => run(process.execPath, ['i18n/scripts/validate.mjs']) });
else if (namespaces.length) tasks.push(validateTask(namespaces));
if (generated.tokens) tasks.push(inMirror('design tokens', 'design/19_mystical-western/build-tokens.mjs'));
if (generated.readmes) tasks.push(inMirror('READMEs', 'i18n/scripts/readmes.mjs'));
if (generated.frontier) tasks.push(inMirror('frontier English', 'i18n/scripts/sync-frontier.mjs'));
if (flag('--bundles')) tasks.push(...pkgs.map(bundleTask));

if (!tasks.length) { console.log('Nothing to check.'); process.exit(0); }
if (flag('--list')) { for (const t of tasks) console.log(`${t.skip ? 'skip' : 'run '}  ${t.name}${t.skip ? ` (${t.skip})` : ''}`); process.exit(0); }
if (Object.values(generated).some(Boolean)) mirror = lfMirror();

const results = await pool(tasks.map((t) => async () => {
  if (t.skip) { console.log(`SKIP  ${t.name}: ${t.skip}`); return { ...t, code: 0 }; }
  const r = await t.exec();
  console.log(`${r.code ? 'FAIL' : 'ok  '}  ${t.name}  ${(r.ms / 1000).toFixed(1)} s`);
  return { ...t, ...r };
}));
const failed = results.filter((r) => r.code);
for (const f of failed) console.log(`\n--- ${f.name}\n${tail(f.out, 30)}`);
console.log(`\n${results.length - failed.length - results.filter((r) => r.skip).length} passed, ${failed.length} failed, ${results.filter((r) => r.skip).length} skipped`);
process.exit(failed.length ? 1 : 0);
