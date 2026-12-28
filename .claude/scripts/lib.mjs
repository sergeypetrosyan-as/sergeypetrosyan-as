/**
 * Shared by check.mjs and the hooks: which package a file belongs to, which checks cover it,
 * and which files are build output. No dependencies; Node 20+ on Windows, macOS and Linux.
 */
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** Repo-relative path with forward slashes, or null when the file is outside `root`. */
export function rel(file, root = ROOT) {
  const r = relative(root, resolve(root, file)).split(sep).join('/');
  return r === '' || r === '..' || r.startsWith('../') || isAbsolute(r) ? null : r;
}

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

/** Every package with a `typecheck` script: `site` plus each folder in `source/`. */
export function packages(root = ROOT) {
  const dirs = ['site', ...readdirSync(join(root, 'source')).sort().map((d) => `source/${d}`)];
  return dirs.filter((d) => {
    const file = join(root, d, 'package.json');
    return existsSync(file) && readJson(file).scripts?.typecheck;
  });
}

/** Headless test scripts have no common name here, so look for the names in use. */
const TEST_SCRIPTS = ['test', 'test:sim', 'check', 'check:sim', 'check:levels'];
export const testScript = (pkg, root = ROOT) => {
  const scripts = readJson(join(root, pkg, 'package.json')).scripts ?? {};
  return TEST_SCRIPTS.find((s) => scripts[s]);
};

export const packageOf = (path) => /^(site|source\/[^/]+)\//.exec(path)?.[1] ?? null;

/** Locale namespaces a changed file can break. */
export function namespacesOf(path, root = ROOT) {
  const has = (ns) => existsSync(join(root, 'i18n/locales', ns, 'en.json'));
  let m = /^i18n\/locales\/(.+)\/[^/]+\.json$/.exec(path);
  if (m) return has(m[1]) ? [m[1]] : [];
  if (/^site\/(src\/|index\.html$)/.test(path)) return ['hub'];
  m = /^source\/frontier-games\/src\/(?:games|meta)\/([^/]+)\.m?[jt]s$/.exec(path);
  if (m) return [`frontier/${m[1]}`].filter(has);
  if (/^source\/frontier-games\/(src\/|frontier\/|concepts\.mjs)/.test(path)) return ['frontier'];
  m = /^source\/([^/]+)\/(?:src\/|index\.html$)/.exec(path);
  return m && has(m[1]) ? [m[1]] : [];
}

/** True when a change to `path` can affect `tsc --noEmit` in its package. */
export const affectsTypes = (path) => /\.(ts|tsx|mts|cts|mjs|js|json)$/.test(path) && !path.includes('/node_modules/');

/**
 * Build output → how to regenerate it. Returns null for a file that is edited by hand.
 * `games/<id>/` has two owners: a large game (source/<id>) or a frontier game.
 */
export function generatedBy(path, root = ROOT) {
  let m = /^games\/([^/]+)\//.exec(path);
  if (m) {
    if (existsSync(join(root, 'source/frontier-games/src/games', `${m[1]}.ts`))) return `edit source/frontier-games/src/games/${m[1]}.ts or src/meta/${m[1]}.mjs, then run: npm --prefix source/frontier-games run build`;
    if (existsSync(join(root, 'source', m[1], 'package.json'))) return `edit source/${m[1]}/, then run: npm --prefix source/${m[1]} run build`;
    return null;
  }
  m = /^source\/frontier-games\/(games\/[^/]+\/index\.html$|public\/frontier\/covers\/)/.exec(path);
  if (m) return 'edit source/frontier-games/concepts.mjs or src/meta/<id>.mjs, then run: npm --prefix source/frontier-games run prep';
  if (/^frontier\//.test(path)) return 'edit source/frontier-games/, then run: npm --prefix source/frontier-games run build';
  if (/^arcade\/assets\//.test(path) || path === 'index.html' || path === 'sitemap.xml') return 'edit site/ (games are listed in site/src/data/games.ts), then run: npm --prefix site run build';
  if (/^(404\.html|robots\.txt|favicon\.svg)$/.test(path)) return `edit site/public/${path}, then run: npm --prefix site run build`;
  if (path === 'design/19_mystical-western/tokens.css') return 'edit design/19_mystical-western/palette.mjs, then run: node design/19_mystical-western/build-tokens.mjs';
  if (path === 'i18n/COVERAGE.md') return 'run: node i18n/scripts/validate.mjs --report';
  if (/^assets\/flags\//.test(path)) return 'edit i18n/flags.mjs, then run: node i18n/scripts/readmes.mjs';
  if (/(^|\/)package-lock\.json$/.test(path)) return 'change package.json and run npm install in that package';
  return null;
}

/** Runs one command without a shell. Resolves to { code, out, ms }; never rejects. */
export function run(cmd, args, { cwd = ROOT, timeout = 180_000 } = {}) {
  return new Promise((done) => {
    const start = Date.now();
    let out = '';
    const child = spawn(cmd, args, { cwd, windowsHide: true, timeout, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' } });
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { out += d; });
    child.on('error', (e) => done({ code: 1, out: String(e), ms: Date.now() - start }));
    child.on('close', (code, signal) => done({ code: code ?? 1, out: signal ? `${out}\nkilled (${signal}) after ${timeout / 1000} s` : out, ms: Date.now() - start }));
  });
}

/** Runs task functions with bounded concurrency, results in order. */
export async function pool(tasks, limit = Math.max(2, Math.min(4, Math.floor(availableParallelism() / 2)))) {
  const results = new Array(tasks.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, async () => {
    while (next < tasks.length) { const i = next++; results[i] = await tasks[i](); }
  }));
  return results;
}

/** Type-check task, or a skip note when dependencies are not installed. */
export function typecheckTask(pkg, root = ROOT) {
  const tsc = join(root, pkg, 'node_modules/typescript/bin/tsc');
  const name = `typecheck ${pkg}`;
  if (!existsSync(tsc)) return { name, skip: `dependencies missing: npm ci --prefix ${pkg}` };
  return { name, exec: () => run(process.execPath, [tsc, '--noEmit', '--pretty', 'false'], { cwd: join(root, pkg) }) };
}

export const validateTask = (namespaces, root = ROOT) => ({
  name: `i18n ${namespaces.length > 4 ? `${namespaces.length} namespaces` : namespaces.join(', ')}`,
  exec: () => run(process.execPath, [join(root, 'i18n/scripts/validate.mjs'), '--ns', namespaces.join(',')], { cwd: root }),
});

/** The end of a log, where compilers and the validators put what matters. */
export const tail = (text, lines = 25) => text.trimEnd().split(/\r?\n/).slice(-lines).join('\n');
