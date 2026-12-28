---
name: rebuild
description: Rebuild the committed production output (games/, frontier/, the hub in the repository root) after its source changed, and confirm only the intended output moved. Use after editing source/, site/, i18n/ or design/, when a bundle is stale, or before a release commit.
argument-hint: "[package ...]"
---

# Rebuild committed output

The bundles are what visitors get, so a source change without its rebuild does not ship. This skill does not commit or push.

## 1. Decide what is affected

| Changed | Rebuild |
|---|---|
| `source/<game>/` or `i18n/locales/<game>/` | that game |
| `source/frontier-games/`, `i18n/locales/frontier/` | `source/frontier-games` |
| `site/`, `i18n/locales/hub/`, a card image | `site` |
| `i18n/locales/common/` or `i18n/src/` | every package |
| `design/19_mystical-western/palette.mjs`, `primitives.mjs`, `tokens.css` | packages that import them: `grep -rl 19_mystical-western source/*/src site/src` |

To find stale game bundles without writing anything: `node .claude/scripts/check.mjs --pkg <names> --no-tests --bundles`.

Skip a game that is still in progress unless asked: building it publishes it with the next push.

## 2. Build

Note `git status --short` first, then run `npm --prefix <package> run build` for each. Build games before `site`, because the hub build fails if a listed game has no `index.html`.

A game build empties and rewrites `games/<game>/`. The frontier and hub builds clear only their own `assets` folder.

## 3. Check the result

- `git status --short` should show new changes only in the outputs you built. The hub build may also rewrite the `games` section of `i18n/locales/hub/en.json`: that is intended, and means the other 14 languages need the same change.
- A one-line change should give a small diff: `git diff --stat`. Many changed files with no content difference mean CRLF crept in.
- Open the built page (`pages-static` in `.claude/launch.json`), not just the dev server, and check the console.

Report which outputs changed and anything you left stale.
