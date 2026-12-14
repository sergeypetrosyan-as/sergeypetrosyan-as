# skyhinge — notes for translators

SKYHINGE is an original card game played on a clock: two ringers hang bells on a shared twelve-hour
Dial and pull a stopped Sky toward Dawn or Dusk. Translate from `en.json`; use
`i18n/glossary/skyhinge.md` for every term. Tone: quiet, mystical, a little wry (the card lore reads
like an old bell-founders' almanac); rules text is exact and short.

## Global rules

- **Address:** Russian uses «вы» throughout (UI, rules, tutorial); Armenian uses «դու». Avoid forms that
  fix the player's gender (ru: present tense, "Первый ход ваш" rather than "Вы первым").
- **Placeholders** (`{card}`, `{owner}`, `{hour}`, `{n}`, `{count}`, `{name}`…) must stay exactly as in
  English — no more, no fewer. Numbers arrive already formatted in locale digits.
- **Plurals:** objects with `one`/`other` in English. Armenian uses `one`/`other`, Russian
  `one`/`few`/`many`/`other`; selected by `count`.
- **`{card}` inside a sentence:** card names are never declined. Russian wraps `{card}` in «» so the
  sentence works in any case («Подвесьте «{card}» на…»); Armenian also uses «{card}» and attaches
  case endings with a hyphen («{card}»-ը, «{card}»-ի). Standalone labels (card titles) have no quotes.
- **`{owner}`:** whose bell it is, already translated from `owner.*` ("your" / "Odile Varr’s" /
  "Dawn’s"). Russian puts it in parentheses after the card («{card}» ({owner}), owner = «ваш», a name,
  «Рассвет»); Armenian keeps English order with a genitive (`owner.named` = "{name}-ի").
  The game upper-cases the first letter of the sentence, so a template may start with `{owner}`.
- **`{name}`** is the rival or "Dawn"/"Dusk"; Armenian attaches articles with a hyphen ("{name}-ը").
- **Names stay as they are:** SKYHINGE (brand), Skyhinge (the great dial), Vesperhal (the city), and the
  personal names Tamsin, Odile Varr, Osk, Pell & Pell, Cindra, Sen, Ione stay in Latin script. Their
  titles are translated (Brother → Брат / Եղբայր, Ferryman, Mother, Archivist, Bellmaster).
  Descriptive names (The Harbour Chapter, The Nightwarden, choirs, cards, omens) are translated.
- **Roman numerals** (I … XII) are the hours of the Dial and appear as `{hour}` or in text ("at XII"):
  never translate or convert them.
- Russian quotes «ёлочки»; Armenian uses `։` as full stop, `.` or `՝` for the colon-like pause.
- Keys `Space`, `R`, `Esc`, `1–6` stay as written.

## Keys whose use is not obvious

| Key | Note |
|---|---|
| `meta.title` | Browser tab title; brand "SKYHINGE" stays. |
| `log.*.you` / `log.*.other`, `match.plays.you` / `.other` | The code picks `.you` when the player acts and `.other` (with `{name}`) for the rival or for Dawn/Dusk in pass-and-play. Some (`log.recast.*`) are plural objects inside. |
| `log.ownedBell`, `log.aBell`, `log.aVeiledBell` | Fragments placed into `{bell}` of `log.crack`, `log.muffle`, `log.mend`; they start lower case. |
| `cards.*.text`, `coach.*`, `rules.*` (paragraphs) | Contain trusted markup `<b>…</b>` (and `<br>` in `coach.start`). Keep the tags; bold the translated keyword (Hang/Strike/Silence triggers, Crack, Mend, Muffle, Echo, Veil, Fixed…). |
| `cards.*.text` | Rules text: use exactly the keyword names from `keywords.*.name` and the trigger words used here ("Hang:", "Strike:", "Silence:"). Cards with no rules text (plain bells) have only `name` and `lore`. |
| `keywords.*` | Name + explanation shown in "How to ring" and when inspecting a card. |
| `builder.strokeMark` | ONE letter: the column label for strokes in the deck's weight curve; must match `builder.curveNote` ("S = strokes"). |
| `match.recastMark` | Banner across a card marked for recast; ≤ 12 chars, shown upper-case. |
| `match.hubRing`, `match.hubOf` | Inside the small centre of the Dial: very short ("Ring", "of {n}"). |
| `float.*` | Words that float up from a bell for a second; ≤ 14 chars. |
| `match.nightfall`, `match.daybreak` | Small caps under the two ends of the Sky gauge. |
| `owner.*` | See `{owner}` above. |
| `open.rivalName` | Rival label "{choir} ringer"; `{choir}` is a choir name. |
| `menu.daily.sub`, `daily.vs` | Two choir names side by side; avoid prepositions that need a case. |
| `vigil.houseRule` | Bold label followed by a space and the rule text. |
| `almanac.toNext` | "{rank} · {count} XP to {next}", `{rank}`/`{next}` are rank names. |
| `decks.copyName` | Name of a copied starter deck ("{name} II"); the result is cut to 24 characters. |
| `problems.*`, `notes.*` | Messages the engine writes in English, mapped to these keys at display time. |
| `card.describe` | Screen-reader label: "{name}. {choir}, {kind}. {stats} {text}". `{stats}` may be empty. |
| `kindLabel.*` | Rarity + kind together, lower case (ru agrees the adjective with колокол / приём). |
| `settings.speeds.*` | Values of the animation speed buttons; also inserted into `pause.speed`. |
| `curtain.*` | Pass-and-play screen between turns. |
