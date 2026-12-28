---
paths:
  - "source/**/*.tsx"
---

# React (only `molar-moon`)

React is the interface layer of one game. The hub and every other game build DOM directly; do not add React to them.

- The game runs outside React. `game/director.ts` and `engine/` own the loop and the Three.js scene; components read the zustand store in `state/store.ts` and call the director. Per-frame values must not go through React state.
- Select the narrowest slice from the store, so a HUD tick does not re-render a screen.
- Reuse `ui/kit.tsx` (`Button`, `Plate`, `Stars`, `Bar`, `Icon`): it carries the sounds, focus styles and aria attributes. One file per screen; small helpers stay beside the screen that uses them.
- Styles are plain class names in the SCSS partials in `styles/`, with colours from the custom properties in `_tokens.scss`. This game has its own palette, not the 19_mystical-western one.
