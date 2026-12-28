---
name: fix-game-bug
description: Investigate and fix a bug in a game or the hub by reproducing it first, headless where possible. Use for reports such as a crash, a stuck state, wrong scoring, a level that cannot be finished, broken controls, a visual glitch, a leak or poor frame rate.
argument-hint: "[game] [symptom]"
---

# Fix a bug

Reported: $ARGUMENTS

1. **Is it already fixed in source?** The live site runs the committed bundle. If the report is about the live game, run `node .claude/scripts/check.mjs --pkg <game> --no-tests --bundles`; a stale bundle may be the whole bug.
2. **Reproduce it** before changing anything.
   - Rules, scoring, AI or level bugs: in Node, against the game's simulation. The existing test or `scripts/check-*` file shows how to create and step a world. Use a fixed seed.
   - Everything else: in the browser, with the entry points in [game-hooks.md](../verify/game-hooks.md).
   - If you cannot reproduce it, say so and share what you ruled out. Do not ship a guess as a fix.
3. **Find the cause.** Trace from the wrong value to the first place it goes wrong. Usual suspects here:
   - state not reset between runs, or listeners and timers surviving a restart
   - rules that depend on frame time, or that run while paused or hidden
   - an old save without a newer field
   - text composed once and not updated on a language change, or layout that breaks right to left
   - Three.js resources created per level and never disposed (watch `renderer.info.memory` across restarts)
   - work or allocation per frame that should happen once
4. **Fix the cause**, in the smallest change that does it. If the same pattern exists in other games, list them; do not change them uninvited.
5. **Keep it fixed.** If the game has headless tests, add the case and see it fail without the fix. If the bug is only visible, describe how you confirmed it.
6. Run `/verify`, then offer `/rebuild`: players get the fix only through the bundle.
