# Mission author guide — CANCER CURE 3D

An educational, cinematic 3D game about cancer biology and how established treatments work
(Vite + TypeScript strict + three 0.170.0; no other dependencies; no asset files). Seven missions, each a 3D
scene plus 4–6 interactive steps, then a quiz. You write one or two missions.

## Files you own
- `src/missions/<id>.ts` — exports `create<ID>` (e.g. `export const createM3: MissionFactory = (ctx) => {...}`).
  You may add helpers as `src/missions/<id>-*.ts`. Nothing else may be edited (not the engine, not the bio kit,
  not other missions, not `content/base.json`). If the engine lacks something you need, work within the contract
  and mention it in your report.
- `content/<id>.json` — all English text of your mission (see "Text").

## Read first
- `src/missions/types.ts` — the whole contract: `Mission`, `Step`, `Inspectable`, `Control`, `Readout`,
  `QuizItem`, `MissionContext` (inspect registry, controls, readouts, labels, caption, compare slider, custom
  panel, toast, achieve).
- `src/missions/kit.ts` — `addLabLights`, `PropBag`, `Eased`.
- `src/engine/camera.ts` — `CameraRig`: `flyTo(pos, look, seconds, {fov, arc})` (returns a Promise), `focus`,
  `set`, `shake`, `free` (set false during a scripted moment, true after), `drift`.
- `src/engine/renderer.ts` — `Renderer`: `flash`, `dof` + `focusDistance`, `desatTarget`, `applyLook`.
- `src/bio/common.ts` — `organicMaterial` (lit, wobbling, rim-lit living-matter material), `glowTexture`,
  `disposeTree`, `bioTime`.
- `src/bio/cells.ts` — `makeCell`, `makeSwarm`, `CELL_COLORS`, cell `state` (health, dividing, apoptosis,
  highlight, active, markers).
- `src/bio/molecules.ts` — `makeProtein`, `makeAntibody`, `makeReceptor`, `makeSmallMolecule`, `makeDna`,
  `makeSpindle`, `makeMembranePatch`, `makePathway`, `makeBeam`, `makeMotes`.
- `src/bio/environment.ts` — `makeVessel`, `makeCapillaries`, `makeMatrixFibers`, `makeAmbientMotes`,
  `makeBackdrop`, `makeHumanFigure`, `makeSkinLayers`, `makeLightShafts`.
- `src/audio/types.ts` — sfx names and music tracks.
- `src/core/util.ts` — math helpers, `Rng`, `el`.

The three `src/bio/*.ts` kit files are being written by other people right now. If one does not exist yet, design
your mission and write your text first, then wait for it (check every minute or so, up to ~25 minutes) and code
against the **real exports you read in the file** — never against a guess. If a kit file never appears, build
what you need from three.js primitives plus `organicMaterial` and say so in your report.

## How a mission works
The engine calls your factory once, adds `mission.group` to the scene, sets the camera to `home`, then runs
steps in order: `enter()`, then every frame `update(dt, time)` and `progress()`; when `progress()` reaches 1 the
player presses Continue, the engine calls `exit()` and enters the next step. After the last step the engine runs
your `quiz`, then shows `<id>.summary`. `mission.update(dt, time)` runs every frame regardless of step.
`dispose()` must free everything (use `PropBag.dispose(group)` / `disposeTree`).

Rules that make it a game and not a slideshow:
- Every step's goal is an **action**: inspect named objects, press a control and watch the simulation respond,
  drag a slider to a target, choose between options, find something in the scene. Progress must come from that
  action (`ctx.inspect.seen/count`, simulation state), never from a timer alone — but never be impossible:
  if a simulation can end badly, the step still completes (and the text explains what happened) or offers reset.
- The player has a free orbit camera at all times except during short scripted flights (set `ctx.camera.free =
  false` before a flight, `true` after). Use `ctx.camera.flyTo` at step entry to present the new subject.
- Register every important biological object as an `Inspectable` (6–10 per mission) with `highlight` feedback
  (e.g. set `cell.state.highlight`). Clicking flies the camera in and opens its panel.
- Use `ctx.readouts` for live numbers, `ctx.controls` for buttons/sliders/choices, `ctx.label` for 3D
  annotations (keep to ≤ 6 visible at once), `ctx.caption` for a one-line narration at key moments,
  `ctx.compare` for the before/after slider where the mission asks for a comparison, `ctx.audio.sfx(...)` for
  feedback, `ctx.achieve('<your achievement id>')` once for the skilful outcome named in your brief.
- Simulations are real state machines (cells with positions and states that divide, die, get attacked…), stepped
  in `update` with `dt`, deterministic enough to always be winnable, and visibly different depending on the
  player's choices.
- Clean up in `exit()` what the step added (controls, readouts, labels, compare, caption, panel). Inspectables
  normally stay registered for the whole mission.

## Look
Realistic scientific visualization (high-end medical animation), not cartoon. Dark, deep, atmospheric: a
backdrop (`makeBackdrop`) + `FogExp2` + ambient motes + matrix fibres give depth; 3 lights from `addLabLights`
(tint to taste) plus at most 2 point lights. Set `mission.look` (exposure/bloom) and `background`/`fog`.
Compose scenes around the origin within ~20 units; hero objects 1–3 units across. Keep it fast: ≤ ~120 draw
calls, use `makeSwarm` for crowds (hundreds of cells), `makeMotes` for particle effects; no per-frame
allocations in hot loops; no shadows. `ctx.quality === 'low'` → halve crowd/particle counts.

## Text (`content/<id>.json`)
One JSON object, merged into the game's locale under your mission id. Every user-visible string must come from
it through `ctx.t('<id>....')` — no string literals shown to the player in code (CI rejects them). Shape:
```json
{
  "summary": "2–3 sentences shown on the completion screen: what the player now understands.",
  "steps": { "<stepId>": { "title": "…", "text": "2–4 sentences.", "goal": "One imperative line." } },
  "info": { "<inspectableId>": { "name": "…", "body": "2–5 sentences." } },
  "quiz": { "<quizId>": { "q": "…", "a0": "…", "a1": "…", "a2": "…", "why": "1–2 sentences." } },
  "ui": { "<anything else: control labels, readout labels, captions, labels, toasts, panel text>": "…" }
}
```
Placeholders use `{name}` syntax: `ctx.t('m5.ui.cells', { n: 12 })`. Numbers shown to the player should be
formatted with `formatNumber` from `src/i18n.ts`. Plain keys only (letters, digits, underscore). Write for a
curious 15-year-old: precise, calm, concrete, no hype, no second-person melodrama. British/neutral spelling
is fine ("tumour"). 4–5 quiz questions per mission, 3 options each (4 allowed), one clearly correct, testing
understanding of what the player just did rather than trivia; vary the position of the correct answer.

## Scientific accuracy — non-negotiable
- Only describe mechanisms that are standard in NCI (cancer.gov), WHO, or textbook molecular biology
  (e.g. Alberts, Weinberg; Hanahan & Weinberg's Hallmarks). If you are not sure a statement is true, leave it
  out. Never invent a mechanism, a drug, a statistic or a survival figure. No percentages of efficacy.
- Real, approved drug classes and examples may be named as examples of a mechanism (e.g. "PD-1 inhibitors such
  as pembrolizumab or nivolumab", "EGFR inhibitors such as osimertinib", "trastuzumab for HER2-positive breast
  cancer", "imatinib for BCR-ABL"). Never give doses, schedules, or advice; never say a treatment "cures"
  cancer or works for everyone; always show limits (side effects, resistance, not all patients respond).
- Mark evidence honestly with the `evidence` field on steps, inspectables and labels: `established` (default),
  `experimental`, `theoretical`, or `simplified` — use `simplified` wherever the visual or the simulation is a
  teaching model (speeds, counts, colours, "dose" sliders in arbitrary units, game-like scoring). Any
  in-game "dose" or "drug amount" must be in unlabeled/arbitrary units and described as a model.
- The game must never read as a treatment simulator or as instructions for treating a person.

## Verify
Run `npx tsc --noEmit` in the project folder until your files are error-free (ignore errors in files you do not
own). Validate your JSON parses and that every key your code uses exists in it (write a throwaway script that
greps `ctx.t('…')` / step ids / inspectable ids / quiz ids against the JSON; delete it afterwards). You cannot
see the result in a browser, so be careful with three.js API use, and keep camera positions sensible relative to
where you place things (state them in comments).

## Report (≤ 200 words per mission)
Step list with each step's interaction, inspectable ids, the achievement trigger, anything in the engine or kit
that got in your way, and any scientific statement you were less than sure about.
