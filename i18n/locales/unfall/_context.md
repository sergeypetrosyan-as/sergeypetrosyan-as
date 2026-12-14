# UNFALL — translator notes (`unfall` namespace)

Tone: quiet, melancholic, a little wry. A city is ending tonight; nobody panics. Ilo speaks in short,
plain sentences to the player (who is an unseen presence holding a "time lens"). UI labels stay short.
See `i18n/glossary/unfall.md` for fixed terminology.

- **Names stay in Latin script**: `Ilo` (the courier, she/her) and `Vesper` (the city), as in the other
  arcade games. Attach grammar with a hyphen where the language needs it (hy: `Ilo-ն`, `Ilo-յի`).
  `UNFALL` is the brand and never changes.
- **Address the player informally** (ru «ты», hy «դու», etc.). Avoid forms that force a gender for the
  player (ru: no «заметил/отпустил» in second person past tense); Ilo is female.
- `{seconds}` is always a pre-formatted number with one decimal ("4.5", "4,5"); `{percent}` is a
  pre-formatted percent including the sign ("72%", "72 %"); do not add another `%`. `{index}`, `{total}`,
  `{found}` are integers. `{district}` is a translated district name (`levels.*.name`). `{line}` is one
  of Ilo's lines (`levels.*.line`).
- `s` in `hud.spare`, `complete.seconds`, `districts.bestBorrowed`, `messages.spark` is the abbreviation
  for seconds (ru `с`, hy `վ`). Keep it an abbreviation: these values have decimals and sit in a tight HUD.
- `intro.quote`: wraps Ilo's line on the district card; use your language's quotation marks.
- `title.controlsKeys`, `intro.skip`, `failed.retry`: contain `<kbd>` markup; keep the tags and the key
  names (`Q`, `E`, `Space`, `Enter`, `R`) exactly — they are physical keys.
- `hud.*`, `complete.borrowed|sparks|time`, `hud.lensSmall|Medium|Large`: HUD/stat labels, ≤ ~22 chars.
  `complete.*` labels are shown uppercase in a small box.
- `messages.*`: toast in the middle of the screen during play, one line if possible (≤ ~60 chars).
- `levels.*.hints.*`: tutorial hints in a box bottom-left, ≤ ~110 chars.
- `ending.*.title`: one word, shown huge (Dawn / Lantern / Ember are the three endings, best to worst).
- **Painted lettering** (`billboards.*`, `signs.*`, `world.*`): baked onto signs in the game world in
  a slab serif. Write them in CAPITALS (where the script has case), short — billboards ≤ ~30 chars,
  signs ≤ ~14 chars (the hanging sign keeps its size; longer text just gets smaller).
  - `billboards.everySecond` + `billboards.fromLantern` are ONE sentence split over two billboards
    ("EVERY SECOND YOU TAKE BACK / COMES FROM HER LANTERN"); each half must read on its own line.
  - `billboards.lastTram` contains a time `23:58`: keep it as written.
  - `signs.stay` / `signs.leave` are a pair (a city deciding whether to stay or leave); `signs.fall` is
    a sign that literally falls to become a bridge — either the noun or the imperative works.
  - `signs.rememberUs` is the last sign in the city; the "Ember" ending refers to "one word on one sign".
  - The big `VESPER` billboard is a proper name and is not in the resources.
- `world.goalOnward` / `world.goalFinal`: lettering above the district exit / the lighthouse door.
- `levels.signs.name` "Signs of Leaving": pun on signboards and omens; keep a double meaning if possible.
- `levels.market.name` "Clockwork Market": clockwork = wind-up mechanism.
- "The Hush" (`levels.hush.name`, `failed.erased`): a pale silent static that erases the city from the
  left. Treat it as a named phenomenon (capitalised), but translate it.
