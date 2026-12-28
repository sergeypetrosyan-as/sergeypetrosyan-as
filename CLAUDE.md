# MYSTICAL WESTERN ARCADE

Browser games, the hub page that launches them, and the GitHub profile README, in one repository. No backend, no accounts, no secrets. GitHub Pages serves `main` from the repository root, so **the committed build output is the live site and a push to `main` is a production deploy**.

Map of packages, ports and build outputs: `docs/architecture.md`.

## Source and output

| Edit here | Builds to (committed, never edit by hand) |
|---|---|
| `source/<game>/` | `games/<game>/` |
| `source/frontier-games/` (90 small games, one package) | `games/<id>/`, `frontier/` |
| `site/` | root `index.html`, `sitemap.xml`, `404.html`, `robots.txt`, `arcade/assets/` |
| `design/19_mystical-western/palette.mjs` | `tokens.css` beside it |
| `tools/profile-art/` | `assets/` images, `arcade/media/`, `site/public/` images |

After changing a source, rebuild its output in the same change: `/rebuild`. CI only *warns* when a bundle is stale, so nothing else will catch it.

## Commands

Every package is independent: no root `package.json`, no workspaces, and no linter, formatter or test framework. `tsc --noEmit` is the lint. Use `npm --prefix <package> run dev|typecheck|build`.

```
node .claude/scripts/check.mjs                 # typecheck, headless tests and i18n for what changed
node .claude/scripts/check.mjs --pkg unfall    # one package; add --bundles to compare the committed bundle
node .claude/scripts/check.mjs --all           # everything
node i18n/scripts/validate.mjs --ns unfall     # one locale namespace, under a second
```

A Stop hook already typechecks and validates what you edited with Edit or Write. Tests, bundles and the browser are yours to run.

## Gotchas

- **CRLF.** On Windows checkouts, `build-tokens.mjs --check`, `readmes.mjs --check` and `sync-frontier.mjs --check` report everything as stale because they compare bytes. That is not drift: `check.mjs` runs them on an LF copy. Don't "fix" it by regenerating.
- **Fifteen languages.** Any user-visible string needs a key in all 15 locale files, or CI fails.
- **Ports collide.** `strictPort` is on, and 5210, 5220 and 5230 are each shared by several packages. If a dev server won't start, look for another one before changing the port.
- **Pages runs Jekyll** (there is no `.nojekyll`). Files and folders whose name starts with `_` are not served, and Liquid tags in any `.md` file can break the site build.
- **URLs are relative.** The site lives under `/sergeypetrosyan-as/`; an absolute `/path` works in dev and 404s live.
- **`docs/game-prompts/` and `docs/arcade-90/verification/` are records**, not current specifications.
- The working tree often holds another game in progress. Leave files you did not change alone, and never `git add -A`.

## Git

Commit or push only when asked. Messages: an imperative subject in plain words ("Add X to the arcade", "Fix hub nav crash on the Catalog link"), then a body on what changed and why.
