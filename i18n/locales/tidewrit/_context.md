# tidewrit — notes for translators

TIDEWRIT is a 3D open-world economic drama on a tidal shelf. Translate from `en.json`; use
`i18n/glossary/tidewrit.md` for every term. Tone: weathered, plain, dry; people speak in short sentences.

## Global rules

- **Placeholders** (`{amount}`, `{place}`, `{clock}`…) must stay exactly as in English — no more, no fewer.
  The game formats all numbers itself (locale digits and grouping); do not write units next to `{amount}`
  unless English does ("{amount} marks").
- **Plurals**: objects with `one`/`other` in English. Armenian uses `one`/`other`, Russian
  `one`/`few`/`many`/`other`. Selected by `count`; the form must still contain `{count}` where English does.
- **Names stay in Latin script** (characters, coined places such as Sluicegate, Drycrown, Emberwell,
  Halloran, Mott, Kiln Row, The Slack Water, Tallow & Crumb, Wick & Render). Descriptive names are
  translated (the Sluice Bank, Rakers' Yard, Low Rows Quay, The Vask House → «Дом Vask», «Vask-ների տուն»).
- Russian uses «ёлочки» for quotes; dialogue lines that English wraps in `"…"` are spoken by an NPC — use
  «…» in Russian and «…» in Armenian. Armenian uses `։` as full stop, `՝`, `՞`, `՛` per normal orthography.
- Key names (E, F, Tab, Esc, Space) are not in the strings; never add them in translation except where
  English already names them (`toasts.welcome`, `toasts.mudskate`).

## Keys whose use is not obvious

| Key | Note |
|---|---|
| `meta.title` | Browser tab title; brand "TIDEWRIT" stays. |
| `news.*` | **Templates matched against saved English news.** Keep every placeholder; `{place}`/`{names}` arrive already translated, numbers already formatted. Shown in the notice board, ticker and gossip. |
| `results.*` | Feedback for a player action (toast). `{good}` = good name (capitalised), `{goodLower}` = same in lower case, `{units}` = "3 sacks" (from `goods.*.units`), `{amount}` = "3 sacks of brine salt" (from `goods.*.amount`), `{place}` = market/plot name. |
| `goods.*.amount` / `.units` | Plural phrases used inside `results.*`; must work after "Bought …", "Sold …": Russian in accusative («3 мешка соли»). |
| `goods.*.unit` | Shown after "/" in the market table ("/ sack"): short, singular. |
| `places.*` | Site names by site id; also used for news and saved names. `places.emptySuffix` is appended to a stored plot name ("(empty)"). |
| `firms.*.name` / `.blurb` | Business names (houses). Names that are proper (Tallow & Crumb) stay. |
| `owners.*` | Who holds a deed/share/note: player ("you"), bank, reeve, public. |
| `roles.*`, `traits.*`, `goals.*`, `memory.*` | Fragments in the People tab line `people.line` "{role} · {house} · {trait} · wants {goal}". Goals follow "wants"; traits are adjectives (lower case). |
| `social.intro.<trait>` | NPC first greeting; `{role}`, `{name}` (full Latin name), `{first}` (first name). |
| `social.memory.<kind>` | Arrays: lines an NPC may say about one memory; keep the same number of items. |
| `social.work.*`, `social.gossip.*` | `{when}`, `{time}` are game-formatted times ("day 3, 14:20"); `{news}` is a translated news line; `{goal}` from `goals.*`. |
| `dlg.*` | Conversations. Keys ending in a player choice are buttons (≤ ~90 chars); lines in quotes are NPC speech. `dlg.hints.*` are small cost hints beside a choice. |
| `lore.*` | Readable objects. `lore.bell.text` is followed by `lore.bell.nextHigh`/`nextLow` in a new paragraph. |
| `missions.<id>.objectives` | Arrays; keep the item count and order. |
| `pages.<id>` | The mother's ledger pages: `title`, `where` (where it was found), `text` (paragraphs split by blank lines). |
| `endings.<kind>` | End-of-story title and text. |
| `loading.*` | Loading-screen steps; short. |
| `cine.intro1…4` | Intro cinematic captions, one line each (≤ 70 chars). |
| `districts.*` | Shown in the HUD under the compass; ≤ 20 chars. |
| `hud.compass.*` | One/two letters (compass points). |
| `hud.hint*`, `hud.holdToSkip` | Text after a key cap; keep the leading space and the " · " separators. |
| `hud.hw`, `hud.lw` | Two-letter tide-gauge marks (high/low water). |
| `prompts.*` | Interaction prompt beside a key cap (≤ 45 chars). `prompts.gleanLeft` = "{action} · N left". |
| `toasts.*` | Short notifications (≤ 110 chars). |
| `ctx.short.*` | Very short market names for a narrow column (≤ 6 chars). |
| `ctx.tender.*Short` | Tender word after a price in a tooltip ("5 for 12.4 coin"). |
| `ctx.market.quote` | "{n} for {price} {tender}" — `{n}` is 1 or 5. |
| `ledger.lines.*` | Balance-sheet line labels. |
| `ledger.flooded`, `ctx.plot.behindRent`, `almanac.sillBy` | Appended suffixes; keep the leading " — ", ", " or " · ". |
| `people.dayShort` | Compact day stamp "d3" in lists (≤ 4 chars + number). |
| `charts.*` | Drawn on a small canvas: keep very short. `charts.metresShort` = "{n}m" on the axis. |
| `time.when` | "day {day}, {clock}"; `{clock}` is 24-hour "14:05". |
| `time.spanHours` | "{h} h {m}" — a duration in hours and minutes. |
| `menu.slotInfo` | Save slot line: in-game day, clock and net worth. |
| `settings.quality_*` | Values of the graphics quality selector. |
| `controls.*` | Action names beside key caps in "How it is played". |
