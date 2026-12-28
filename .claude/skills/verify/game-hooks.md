# Ways into a running game

"Dev" means the handle exists only under `npm run dev`. All pages accept `?lang=<code>`. Progress is in `localStorage`; clear the game's key to see a first run.

| Game | URL | Handle on `window` |
|---|---|---|
| antephon | | `G` (game), `A` (audio), dev |
| blackout-protocol | `?debug=1` | `__bp`, only with `?debug=1` |
| brimstone-caucus | | `brimstone` |
| cancer-cure-3d | | `cc3d` |
| frontier games | `?seed=<n>` | `__arcade`: `state`, `outcome`, `inst.probe()`, `inst.play('win')`, `inst.play('lose')` |
| ghost-signal | `?scene=lobby\|office\|vault\|annex\|dock\|bar\|street`, `&quality=` | |
| molar-moon | | `game`, `director`, `newBot()` (plays a treatment), dev; `lab.html` shows single models |
| mystical-western-jump | | `__nj` (game), `__pt` (scripted play-test), dev |
| mystical-western-overdrive | `?screen=title\|setup\|guide\|settings\|records` | `__overdrive`, dev |
| mystical-western-tanks | `?debug` | `__nt`, dev or `?debug` |
| mystical-western-vice | | `__nv`, dev |
| paradox-room | `?level=2-1`, `&quality=low\|medium\|high` | `__paradox`, only with `?debug` |
| tidewrit | | `tidewrit` |
| unfall | | `__unfall`, dev |
| void-survivor | `#seed=<n>`, `#demo` (busy arena), `#demo-late` | `__vs`: `world`, `app`, `summary`, `fps` |
| skyhinge, space-invaders | | none; skyhinge rules are fully reachable from `test/helpers.ts` |

A throttled or hidden tab slows `requestAnimationFrame`, so do not judge frame rate or timing from an automated browser.
