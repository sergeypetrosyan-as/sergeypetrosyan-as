# PARADOX ROOM — notes for translators

Tone: quiet, literate, a little wry. The game is a survey office ("sheets", "plans", "surveyed") in a
house drawn by the cartographer Ilse Varga. Hints are her pencil notes; the ending is prose. Keep UI labels
short, keep the prose unhurried. Terminology: see `i18n/glossary/paradox-room.md` (en/hy/ru columns).

Proper names that stay as they are: **PARADOX ROOM** (brand, `meta.title`, the wordmark is not a key),
**Ilse Varga** / **Ilse** (transliterate into your script: ru «Ильза Варга», hy «Իլզե Վարգա»).
"the House" / "Paradox House" is the setting: translate it and capitalise it like a name.

## Casing
All names (`levels.*.name`, `rooms.*`, `chapters.*.name`) are written in **sentence case** and shown as is
(the 2D view upper-cases the room caption itself). Use your language's normal capitalisation.

## Keys whose meaning isn't obvious
| Key | Notes |
|---|---|
| `title.continue` | Title-screen button. `{id}` = sheet number like `2-1`, `{name}` = level name. |
| `select.levelAria` | Screen-reader label of a level card: `{id}` sheet number, `{name}` level name, `{status}` one of `select.locked/ready/solved`. `select.ariaNote*` is appended after a space. |
| `select.ofTotal` | Counter cell, `{n}` of `{total}` (rooms solved, notes found). |
| `select.noteHiddenMark` | Written in Ilse's pencil hand on the level card: lowercase, tentative, ends with "?". |
| `hud.shortestKnown` / `hud.yourBest` | Row label in the small record table (~16 characters). The value is a number of turns (the solver's par / your best). |
| `hud.progress` | Plural on `{count}` = axioms in the room; `{held}` = how many you hold. |
| `hud.hintNo` | Small label before Ilse's hint: `{stage}` of `{total}` (always 3). |
| `rail.fold.*.label` | Button labels on the bottom rail; **max ~14 characters**. `rollL/rollR` turn the room sideways (left/right wall becomes the floor); `pitchA/pitchB` tip it toward/away (near/far wall becomes the floor). |
| `rail.hintIn` | Cooldown on the hint button, `{count}` seconds; abbreviate the unit, keep it short. |
| `rail.use` | Button label (max ~10 characters): use the lever/switch you stand at. |
| `prompt.lever.*` | Lower-case detail after "Pull the lever" on the rose tag: what this lever does. |
| `prompt.doorWill*` | Lower-case detail after "Flip the switch on/off". |
| `reasons.*` | Shown when a move or fold is refused. `farside`: the portal leads to a room whose floor is missing until it is folded. |
| `msg.axiomHeld` / `msg.axiomLast` | `{held}` = axioms now held, `{total}` = axioms in the room. |
| `hints.shortest` | Second hint. Prefixed by Ilse's level hint. `{count}` = turns left; `{kind}` = one of `hints.kindWalk/kindFold/kindUse` (grammatically "the next one is {kind}" — adapt freely, e.g. "next: {kind}"). |
| `hints.next` | Third hint. `{action}` = one of `describe.*` (imperative), `{key}` = key(s) to press, `{count}` = turns after that. |
| `describe.keys*` | Key names shown in brackets. Letters are physical keys and stay Latin; arrows/"Space" may be translated or shown as symbols. |
| `describe.fold` | `{what}` = one of `describe.foldName.*`. |
| `howTo.rules.*` | Use with markup: keep `<b>…</b>` around the lead phrase and the `<kbd>` keys. |
| `complete.headline` | `{name}` = level name. Large display font, keep it short. |
| `complete.over` | Plural on `{count}` = turns above the shortest known solution. |
| `ending.*` | Five pages of the ending, literary prose. `ilseLine` and `allNotes` quote Ilse — use your language's quotation marks. `allNotes` appears only when all three margin notes were found; otherwise `someNotes` (`{found}` of `{total}`). |
| `ending.page` | `{page}` of `{total}`. |
| `settings.qualityAuto` / `qualityInUse` | `{name}` = one of `settings.qualityOptions.low/medium/high`. |
| `a11y.*` | Screen-reader only. `walkAway`/`walkToward`: away from / toward the viewer (into / out of the screen). |
