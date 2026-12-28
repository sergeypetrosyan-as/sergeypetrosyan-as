---
name: verify
description: Check a change in this repository before calling it done or committing it. Runs the typecheck, headless tests and i18n checks the change can break, then exercises the affected game or page in a browser. Use after changing games, the hub, translations or shared code, or when asked to test, check or verify.
argument-hint: "[package ...]"
---

# Verify a change

Not for reviewing code quality (`/code-review`) or refreshing bundles (`/rebuild`).

## 1. Automatic checks

```
node .claude/scripts/check.mjs                      # everything uncommitted
node .claude/scripts/check.mjs --pkg unfall,site    # only these packages (use when someone else's work is also uncommitted)
```

If packages were named ($ARGUMENTS), pass them to `--pkg`. The script skips packages without `node_modules`: install with `npm ci --prefix <package>` rather than reporting them as passed.

When something fails, first find out whether it failed before the change. Fix the cause; do not loosen a test, a baseline or a glossary list to get to green.

Nine games have headless tests. The others, and anything visual, are only covered by step 2.

## 2. In the browser

Needed for anything a player or visitor can see. Text-only locale edits need only a look at the longest language and Arabic.

1. Start the dev server from `.claude/launch.json` (`<game>-dev`, `hub-dev`), or `npm --prefix <package> run dev`. To see what Pages will serve, use `pages-static` on the built output.
2. Reach the changed state, not just the title screen. [game-hooks.md](game-hooks.md) lists the URL parameters and debug handles that jump there.
3. Use the real input the change affects. Check the console for errors.
4. For layout, repeat at 390 px wide and with `?lang=ar` (right to left) and `?lang=de` (long words).

If no browser tool is available, the scripted smoke test covers built pages (it needs Chrome or Edge, and `node_modules` in `source/frontier-games`):

```
node i18n/scripts/smoke.mjs --pages games/unfall/ --langs en,ar
```

Frontier games have a stronger harness, described at the end of `source/frontier-games/ENGINE.md`.

## 3. Report

State what ran and its result, what you saw in the browser, and what was not checked and why. If the source changed and the committed bundle did not, say so and offer `/rebuild`.
