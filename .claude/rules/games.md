---
paths:
  - "source/**/*.{ts,tsx,js,mjs,css,scss}"
  - "source/*/index.html"
---

# Game source

Each game is its own Vite + strict TypeScript package. Follow the game you are in: they differ in storage keys, folder names and whether imports carry `.ts`. Do not unify them in passing.

- **Dependencies are exact versions**, shared across packages (`typescript` 5.6.3, `vite` 5.4.11, `three` 0.170.0). Do not bump one package alone. Fonts come from `@fontsource`; art and audio are generated in code. Nothing loads from a CDN at runtime.
- **Keep rules separate from presentation.** Folders named `sim/`, `engine/` (skyhinge) or `levels/` hold logic that the headless checks run in Node: no DOM, no Three.js, no wall clock, and randomness only from the seeded generator in the state. `cancer-cure-3d/src/engine` and `molar-moon/src/engine` are rendering code and exempt. `brimstone-caucus/src/combat` mixes both: don't copy that into a new game.
- **Simulations step at a fixed 60 Hz**; rendering interpolates or follows. Never scale rules by frame time.
- **Three.js:** dispose geometries, materials, textures and render targets when a scene or level is torn down; clamp the pixel ratio through the game's quality preset; do not allocate vectors or arrays in the per-frame path.
- **Saves:** `localStorage` under a key with the game's id, always in `try/catch` (private mode), merged over defaults so old saves still load. Changing a save's shape means migrating it or moving to a new version key. The origin is shared by every game.
- **Boot order:** `await setupI18n(...)` before building any UI, inside an async `boot()`; several packages target es2020, which has no top-level await.
- **`noUnusedLocals`, `noUnusedParameters` and `noImplicitReturns` are errors.** The code has no `@ts-ignore` and almost no `any`; keep it so. The remaining `any` is at debug hooks on `window`.
- **Respect `prefers-reduced-motion`**, pause when the tab is hidden, and keep pointer, touch and keyboard all working where the game supports them.
- Files of around 1,000 lines exist (`Renderer`, `Game`). Extract when your change needs it, not as a side effect.
