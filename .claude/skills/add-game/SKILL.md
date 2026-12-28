---
name: add-game
description: Add a new large game to the arcade, or finish publishing one that exists only in source/. Covers the package, localization in 15 languages, tarot card, hub entry, CI workflow and build output. Use when asked to create, add, integrate, list or publish a game. Not for the 90 small frontier games.
argument-hint: "[game-id]"
---

# Add a game to the arcade

A game touches about ten places outside its own folder, and forgetting one leaves it half published. The most complete example is `git show --stat a21da82` (CANCER CURE 3D).

First find out what already exists for the id (`git status --short`, `ls source games i18n/locales`), because games are often started in one session and finished in another. If the concept, controls or scope are open, settle them with the user before building.

## 1. The package: `source/<id>/`

- Copy `package.json`, `tsconfig.json`, `vite.config.ts` and `.gitignore` from the closest recent game: `brimstone-caucus` for Three.js, `skyhinge` for DOM. Keep the exact versions, `base: './'`, `assetsInlineLimit: 0` and `outDir: '../../games/<id>'`.
- Pick a free port (they are in `docs/architecture.md`) and add `<name>-dev` to `.claude/launch.json`.
- Put the rules in a folder with no DOM, Three.js, wall clock or `Math.random`, and add a headless test that proves the game can be won and lost. Name the script `test` so the check runner finds it.
- Include the back-to-arcade button the other games have, a `README.md`, and pause, reduced-motion and touch handling.
- Characters, names and art must be original.

## 2. Localization

1. `i18n/locales/<id>/` with 15 files and `i18n/glossary/<id>.md`. Follow the `localize` skill.
2. An entry in `i18n/namespaces.json`; list key prefixes built at runtime under `dynamic`.
3. `"<id>": 0` in `i18n/hardcoded-baseline.json`, and the title in `i18n/glossary/do-not-translate.json`.
4. The id in the `BIG` list in `i18n/scripts/smoke.mjs`.

## 3. Card

Add a scene and a card entry with an unused tarot arcana to `tools/profile-art/src/cards.mjs`. Generate with `node src/build.mjs posters` in that folder (plus `cards` if the card is animated). Look at the image. Then restore the other images the run rewrote, after checking they had no uncommitted changes before.

## 4. Hub

- An entry in `site/src/data/games.ts`. `thumbnailAlt` describes the card.
- The number of games, in words, in `site/index.html` (three times) and `site/src/data/site.ts`.
- `games.<id>` in `i18n/locales/hub/*.json`: English is written by the build, the other 14 by you.

## 5. CI and output

- `.github/workflows/<id>-build.yml`, from `skyhinge-build.yml`, including the test step.
- A row in `docs/architecture.md`.
- Build the game, then the hub (`/rebuild`).

## Done when

- `node .claude/scripts/check.mjs --pkg <id>,site --bundles` and `node i18n/scripts/validate.mjs` pass.
- From the built hub, the card opens the game, a full round can be won and lost, and going back returns to the hub. No console errors, also at 390 px and in Arabic.
- `git status` shows nothing outside this list. Report anything not verified, such as sound, gamepads or real touch devices. Do not commit unless asked.
