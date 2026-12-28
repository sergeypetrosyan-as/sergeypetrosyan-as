/**
 * PostToolUse (Edit, Write): notes which file was edited, nothing else.
 * Stop: type-checks the packages and validates the locale namespaces this session edited, and
 * sends Claude back once or twice if they fail. Files changed by others or by shell commands are
 * not tracked, so a failure points at this session's work.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { affectsTypes, namespacesOf, packageOf, packages, pool, rel, tail, typecheckTask, validateTask } from '../scripts/lib.mjs';

const MAX_BLOCKS = 2;
const input = JSON.parse(readFileSync(0, 'utf8'));
const dir = join(tmpdir(), 'claude-arcade-hooks');
const id = String(input.session_id ?? 'unknown').replace(/[^\w-]/g, '');
const touchedFile = join(dir, `${id}.touched`);
const blocksFile = join(dir, `${id}.blocks`);

if (input.hook_event_name === 'PostToolUse') {
  const path = input.tool_input?.file_path && rel(input.tool_input.file_path);
  if (path && ((packageOf(path) && affectsTypes(path)) || namespacesOf(path).length)) {
    mkdirSync(dir, { recursive: true });
    appendFileSync(touchedFile, `${path}\n`); // append-only: parallel edits run this hook concurrently
  }
  process.exit(0);
}

if (!existsSync(touchedFile)) process.exit(0);
// A running subagent may be halfway through an edit. Keep the list and check at the next stop.
if (input.background_tasks?.some((t) => t.type === 'subagent' && t.status === 'running')) process.exit(0);

const touched = [...new Set(readFileSync(touchedFile, 'utf8').split('\n').filter(Boolean))];
const known = packages();
const pkgs = [...new Set(touched.filter(affectsTypes).map(packageOf))].filter((p) => known.includes(p));
const namespaces = [...new Set(touched.flatMap((p) => namespacesOf(p)))];
const tasks = [...pkgs.map((p) => typecheckTask(p)), ...(namespaces.length ? [validateTask(namespaces)] : [])].filter((t) => !t.skip);
const failed = (await pool(tasks.map((t) => async () => ({ ...t, ...await t.exec() })))).filter((r) => r.code);

const clear = () => { rmSync(touchedFile, { force: true }); rmSync(blocksFile, { force: true }); };
if (!failed.length) { clear(); process.exit(0); }

const blocks = existsSync(blocksFile) ? Number(readFileSync(blocksFile, 'utf8')) : 0;
if (blocks >= MAX_BLOCKS) {
  clear();
  console.log(JSON.stringify({ systemMessage: `Still failing after ${MAX_BLOCKS} attempts: ${failed.map((f) => f.name).join('; ')}` }));
  process.exit(0);
}
writeFileSync(blocksFile, String(blocks + 1));
console.log(JSON.stringify({
  decision: 'block',
  reason: `Checks fail in what you edited. Fix them, or if a failure was there before or the work is deliberately unfinished, say so and stop.\n\n${failed.map((f) => `--- ${f.name}\n${tail(f.out)}`).join('\n\n')}`,
}));
