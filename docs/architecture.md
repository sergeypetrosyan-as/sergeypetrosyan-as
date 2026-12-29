# Architecture

One repository holds a GitHub profile README, a hub page and 105 published browser games (15 large, 90 small). GitHub Pages serves the root of `main` directly, so production bundles are committed next to their source. There is no server, database, account system or API: every page is static, and progress is kept in the browser's `localStorage`.

```
design/19_mystical-western/   palette, tokens, canvas primitives ──┐
i18n/  runtime + locale files (15 languages) ──────────────────────┤ compiled in
                                                                   ▼
source/<game>/ ─────────────── npm run build ──▶ games/<game>/ ──────┐
source/frontier-games/ ─────── npm run build ──▶ games/<id>/, frontier/ ─┤
tools/profile-art/ ─────────── npm run build ──▶ assets/, arcade/media/ ─┤ GitHub Pages
site/ (reads its registry, ─── npm run build ──▶ index.html, sitemap.xml,┘ (main, /)
      checks the games exist)                    arcade/assets/
```

Packages do not depend on each other. Each has its own lockfile and `node_modules`; they share only `design/` and `i18n/`, imported by relative path.

## Packages

| Package | Kind | Dev port | Headless test |
|---|---|---|---|
| `site` | the hub, pre-rendered TypeScript | 5210 | registry validation in the build |
| `source/frontier-games` | 90 small games and their catalog | 5300 | `verify` (needs a browser) |
| `source/antephon` | Three.js; in progress, not published | 5270 | |
| `source/blackout-protocol` | Three.js | 5234 | `check:sim` |
| `source/brimstone-caucus` | Three.js | 5240 | |
| `source/cancer-cure-3d` | Three.js | 5250 | |
| `source/ghost-signal` | Canvas 2D and DOM | 5233 | `check` |
| `source/molar-moon` | Three.js with a React interface | 5260 | |
| `source/mystical-western-jump` | Canvas 2D | 5230 | `check:levels` |
| `source/mystical-western-overdrive` | Three.js | 5231 | `test` |
| `source/mystical-western-space-invaders` | JavaScript with a TypeScript entry | 5511 | |
| `source/mystical-western-tanks` | Three.js | 5230 | `check` |
| `source/mystical-western-vice` | Three.js | 5199 | |
| `source/paradox-room` | Three.js | 5232 | `check:levels` |
| `source/saltcrown` | Three.js | 5280 | `test` |
| `source/skyhinge` | DOM and SVG, AI in a Web Worker | 5220 | `test`, `sim` for balance |
| `source/tidewrit` | Three.js | 5210 | `test:sim` |
| `source/unfall` | Canvas 2D | 5220 | |
| `source/void-survivor` | Three.js | 5235 | `test` |
| `tools/profile-art` | image and GIF generator | | `check` (needs a browser) |
| `tools/theme` | recolouring codemod, screenshot helper | | |

## Inside a game

Most games separate a simulation (plain data, fixed 60 Hz steps, seeded randomness, no DOM) from the renderer, audio and interface that read it. That is what lets the headless tests play whole levels, matches or economies in seconds. The separation is not universal: `brimstone-caucus` and `mystical-western-vice` mix rules and rendering, and have no headless tests.

Every page starts with `setupI18n()`, which picks the language, loads English plus one language file, and keeps bound text live when the language changes.

## Root files that look odd

- `unfall/` and `mystical-western-vice/` in the root only redirect old addresses to `games/`.
- `site/user-site/` is the content of a separate repository that would mirror the site at the bare domain. It is not used here.
- `design/19_mystical-western/tokens.css`, `i18n/COVERAGE.md`, `assets/flags/` and `source/frontier-games/games/` are generated.

## More detail

- Hub: `site/README.md`
- Localization: `i18n/README.md`
- Small games: `source/frontier-games/ENGINE.md`
- Design system: `design/19_mystical-western/README.md`, artwork: `tools/profile-art/README.md`
- Claude Code setup: `CLAUDE.md`, and `.claude/README.md` for hooks and permissions
