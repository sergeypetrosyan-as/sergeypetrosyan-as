# MYSTICAL WESTERN VICE — translator notes (`mystical-western-vice` namespace)

Open-world neon western in 3D: a coastal city (Vice City), a haunted desert basin (the Red Basin), a story
campaign against the Red Hand gang, side jobs, races, duels, a shooting gallery, bounties and the Nightfall
Arena wave mode. Tone: dry frontier noir — short, laconic sentences, a little gallows humour. Characters
speak plainly; the townsfolk lines (`npc.*`) are one-liners shouted or muttered in the street.
The player is addressed politely and gender-neutrally in UI text (ru «вы», hy «դուք»). In dialogue the
characters may use whatever register suits them (Kane and the gang say «ты» / «դու»).
Fixed terminology: `i18n/glossary/mystical-western-vice.md`.

## Proper names — keep in Latin script
- Places: Vice / Vice City, the Red Basin, Dustwater, Palmwave Plaza, Moonglow (Motor Inn), Last Drop Fuel,
  Starlite, Calloway Ranch, Hollow Rest, Scorpion Gulch, Blackwater (Field), Moonfall (Henge), Route 19,
  Rattlesnake Loop, Main Street, Midnight Diner. Add a common noun in your language when the grammar needs
  one («ранчо Calloway», «Calloway ագարակ»), never transliterate.
- People: Juno (Reyes), Marshal Ines Calder, Rosa Calloway, Ezekiel Marrow, Silas Kane, Doc (Hollis) Vane,
  Mama Orla, Big Lou, Eddie, Whisper, Ada Brandt, Madame Odile, Hollis Pratt, Fingers.
- The gang: **Red Hand** stays Latin everywhere (ru «боец Red Hand», hy «Red Hand-ի մարտիկ»).
- Brands and shop signs: Solara GT, Coyote Customs, IRON & POWDER, LUMEN TAILORS, THE CARVED MOON SALOON,
  DUSTWATER MERCANTILE, DOC VANE. Descriptive shop titles (`shops.dealer.title`, `shops.marshal.title`,
  `shops.wardrobe.title`) are translated.
- Not in these files at all: vehicle names, radio station names, bounty targets (`{name}`), zone names
  (`{zone}`), neon/world signs painted in the 3D scene.

## Translated
Mission and activity titles (`missions.<id>.title`), weapon names (`weapons.*`), enemy types (`enemies.*`),
perks, standings, shop items. `stats.bestGallery/bestRaceLoop/bestRaceCity/bestArena` must quote the same
titles as `missions.gallery/race_loop/race_city/arena.title`; `activities.trigger.*` and `records.title`
refer to the same names too.

## Case and length
- Strings written in CAPITALS in English (banners, HUD labels, `.btn` buttons, tabs, `end.*`, `waves.*`,
  `hud.*`, `pickups.*`, `enemies.*`, `weapons.*.name/short`) stay in capitals where your script has case.
  Buttons and tabs are also uppercased by CSS, so mixed case there is harmless.
- `hud.*`, `pickups.*`, `hud.duel.*`: ≤ 20 Latin-width characters (small HUD plates).
- `weapons.*.short`: ≤ 12 (weapon slots). `map.legend.*`: ≤ 14. `records.waveShort`: 1–3 letters + number.
- `banners.*`, `waves.*`, `end.*Title`: ≤ 28 — large centred banner type.
- `prompts.*`: one line above the interact key, ≤ 40. `toasts.*`: ≤ 70, one or two lines.
- `objectives.*`, `missions.*.obj.*`: the objective panel, ≤ 60.
- `missions.*.lines.*`, `cast.*.smallTalk.*`: subtitles, ≤ 160; typed out letter by letter.
- `npc.*`: speech bubbles over heads, ≤ 50.

## Placeholders
- `{cash}`, `{stake}` arrive already formatted with the dollar sign (`$150`). In `missions.*.reward` /
  `summary` some amounts are bare numbers written after a literal `$` (`${top}`, `${bottle}`, `${sweep}`,
  `${min}`, `${stake}`): keep the `$` immediately before the brace.
- `{count}` drives the plural form; `{n}` is a pre-formatted number or `a / b` fraction (no plural).
- `{name}` — a character or vehicle name (Latin); `{title}` — a translated mission title; `{place}` — a
  translated bounty site (`missions.bounty.sites.*`, written as a place phrase, lower case);
  `{zone}` — a proper place name; `{reason}` — a full sentence/phrase from `pause.cantSave.*`,
  `journal.*` or `missions.fail.*`; `{colour}` — a translated paint name; `{percent}` — formatted percent;
  `{from}`/`{to}`/`{time}` — clock times like 07:00; `{when}` — a formatted date; `{gold}`/`{par}` — seconds.
- `{day}`, `{wave}`, `{ms}`, `{level}`, `{h}`, `{m}` — numbers.

## Markup
`lock.text` and `shop.keysHint` contain `<kbd>` key caps: keep the tags and the key names inside them.
Key names in the controls panel (`keys.*`) are translated; letter keys (WASD, E, F, G, H…) are not in the files.

## Arrays
`loading.tips`, `npc.<kind>`, `cast.<id>.smallTalk` and `perks` are arrays: keep the same number of
items in the same order (the game picks one at random by index).
