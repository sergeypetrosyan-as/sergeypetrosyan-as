/**
 * PreToolUse (Edit, Write, NotebookEdit): refuses hand edits to build output and says which source
 * to change. An edit there works in the browser until the next build silently erases it.
 * If this script fails, the edit goes ahead: it protects work, it is not a security boundary.
 */
import { readFileSync } from 'node:fs';
import { generatedBy, rel } from '../scripts/lib.mjs';

const input = JSON.parse(readFileSync(0, 'utf8'));
const file = input.tool_input?.file_path ?? input.tool_input?.notebook_path;
const path = file && rel(file);
const how = path && generatedBy(path);
if (how) {
  console.log(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: `${path} is generated. Instead, ${how}` },
  }));
}
