# Claude Code setup

`CLAUDE.md` in the root loads in every session. The rest loads or runs only when needed.

| Path | What it is |
|---|---|
| `rules/*.md` | Conventions, loaded when a file matching their `paths` is read or edited |
| `skills/*/SKILL.md` | Procedures: `/verify`, `/rebuild`, `/add-game`, `/localize`, `/fix-game-bug` |
| `agents/*.md` | Read-only reviewers: `game-reviewer`, `localization-reviewer` |
| `hooks/`, `scripts/` | Below |
| `settings.json` | Shared permissions, hooks and plugin |
| `launch.json` | Dev servers for the desktop app |

General reviews are left to the built-in `/code-review`, `/security-review` and `/simplify`.

## Hooks

Both need only `node`. If one crashes, work continues.

**`guard-generated.mjs`**, before Edit, Write and NotebookEdit. Refuses edits to build output and names the source to change. The list is `generatedBy` in `scripts/lib.mjs`. It does not see changes made by shell commands, which is also why builds work.

**`check-touched.mjs`**, after Edit and Write, and at Stop. Records the files edited, then at the end of the turn type-checks those packages and validates those locale namespaces. A failure sends Claude back at most twice. It skips packages without `node_modules`, waits while a subagent is running, and ignores files changed by shell commands. The list is kept in `claude-arcade-hooks` in the system temp folder.

To test one by hand, pipe it an event:

```
echo '{"tool_input":{"file_path":"index.html"}}' | node .claude/hooks/guard-generated.mjs
```

To turn hooks off for yourself, set `"disableAllHooks": true` in `.claude/settings.local.json`.

## Permissions

- **Ask**: `git push` (it deploys), `git clean` and `git reset --hard` (unfinished games are often untracked). A rule matches the command as written, so `git -C . push` is not caught.
- **Deny**: reading `.env` files, private keys and certificates. None exist here; this is for the day one appears.
- **Allow**: the check runner and the i18n validator, both read-only as listed.

Personal settings go in `settings.local.json` and personal instructions in `CLAUDE.local.md`. Both are ignored by Git.
