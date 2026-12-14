# ghost-signal — notes for translators

GHOST SIGNAL is a cyberpunk-noir detective game. Translate from `en.json`; `hy.json` and `ru.json` are
finished reference translations. Terminology: `i18n/glossary/ghost-signal.md` (use it for every term).

## Global rules

- **Times are evidence.** Every `HH:MM` / `HH:MM:SS` time and item number (2207, M-9114) must appear unchanged.
  Do not convert to 12-hour clocks. Quantities ("0.4 seconds", "2.4 million", "90,000") keep their value but are
  written the language's way (ru 0,4 · 2,4 миллиона · 90 000; zh 240万 · 9万). Times computed by the
  game (slot windows, claim spans, timestamps) are inserted through placeholders and formatted by the game.
- **Names stay in Latin script**: Mara Quill, Teodor Brisk, Linnea Voss, Ottoline Pell, Dr. Anselm Roque,
  Noor Halvard ("Halvard:" introduces the Inspector's aside), Ilse Voss, Halcyon, Corvane, Kestrel Bay,
  Undertow / UNDERTOW, The Sump Lantern, Echo Ward, ICE. "Mystical Western" is this repository's word for the
  glowing (neon) street sign; keep it as a name.
- Printed log lines quoted inside prose ("V. VOSS in 21:58", "L. VOSS, M-9114 …", "HALCYON, MEMORIES KEPT")
  are on-screen records; they may stay in Latin with the sentence around them translated.
- Tone: terse, dry noir. Halvard's lines are one-line aphorisms. Use your language's quotation marks.

## Keys whose use is not obvious

| Key | Note |
|---|---|
| `meta.title` | Brand, stays "GHOST SIGNAL". |
| `case.name` | Case title shown in the header and on evidence tags; ~25 characters max. |
| `case.intro` | Array: three title-screen paragraphs; keep three items. |
| `case.notices.notOpen` | `{place}` = a translated location name (`case.locations.*.name`). |
| `case.chapters.N.close` | Shown above the next night's brief. Chapter 3 has none. |
| `case.slots.*` | Names of the six timeline slots; short (≤ 20 chars). |
| `case.hotspots.*.label` | Short labels on the scene image and in the room list (≤ 30 chars). |
| `case.revelations.*.title` | All-caps in English; the game converts it to sentence case for display. |
| `endings.*.title` | Same: all caps, shown in sentence case. `endings.*.body` is an array of paragraphs. |
| `endings.aftermath.*` | Epilogue lines chosen by the player's decisions; `wrong.<id>` only when that person was wrongly charged. |
| `rules.R1…R7.name` | Rule names, short (≤ 20 chars); also shown in lower case inside `ui.flags.confirmed`. |
| `rules.claim.*` | Templates assembled by the game. `{who}` = a Latin name, `{place}` = a location name or `rules.places.*`, `{span}` = `rules.span` ("23:40–23:46"), `{time}` = "23:42", `{sound}` = `rules.sounds.*`, `{event}` = `rules.events.*`, `{item}` = `rules.items.*`. Prefer "Name: place, time" forms that need no case agreement. |
| `rules.versus` | "{a} vs {b}", two evidence titles, used in a toast. |
| `rules.travelGap` | `{gap}`, `{need}` are minutes (numbers). The game capitalises the first letter and adds a full stop. |
| `dialogue.<person>.nodes.*` | What the person says; `dialogue.<person>.choices.*` are the Inspector's options (buttons, keep under ~110 chars). |
| `dialogue.tone.*` | Bracketed tag appended to some choices: "(pressure)", "(rapport)". |
| `dialogue.leave` | The "end interview" choice shared by all four interviews. |
| `ui.board.openConflicts`, `ui.board.links` | Plural objects whose forms must contain `{n}` (the number is shown bold); `count` only selects the form. |
| `ui.flags.*` | Small stamps/badges; keep very short. `ui.flags.confirmed`: `{rule}` = rule name in lower case, `{id}` = "R3". |
| `ui.contra.hardKind/softKind` | `{kind}` = `ui.kinds.*` in lower case. |
| `ui.chapter.nightWord.1-3` | Ordinal word inserted into `ui.chapter.title` ("Night {word}: {title}") and `ui.chapter.begin`; restructure both templates as your grammar needs. |
| `ui.scene.cam` | Burned-in camera label "Cam 3"; ≤ 8 chars. `ui.photo.*` are tiny captions drawn into images (≤ 18 chars); `{who}` = initials like "MQ". |
| `ui.title.caseLine` | `{case}` = `case.name`, `{date}` = the in-game date (3 November 2091) formatted by the game for your locale. |
| `ui.help.keys.*Keys` | Key names shown in `<kbd>`; translate words ("to", "in an interview"), keep key names (Tab, Shift, Enter, Space, Esc, M, ?). |
| `ui.conclude.culprits.none` | The only culprit answer that is not a person's name. |
| `ui.sound.muteAria` | "(M)" is the keyboard shortcut; keep it. |
