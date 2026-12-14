# void-survivor — translator notes

Terminology: `i18n/glossary/void-survivor.md` (keep Reserve / Bulwark Field / Detonation / Core Warden /
Shards / Vault identical everywhere, including inside other strings such as vault item descriptions).

## Placeholders
- All numbers come from the game data at runtime. Never write a number into a translation where the English
  has a placeholder (the values change per level). Keep `%`, `×` and `+` signs next to the placeholder as in English.
- `{count}` drives plural forms (CLDR categories). Every other placeholder is plain interpolation.
- `{time}` is a clock `mm:ss`; `{wave}`, `{level}`, `{tier}`, `{max}`, `{owned}`, `{total}`, `{key}` are integers.
- `{dmg}`, `{hp}`, `{heal}`, `{pct}`, `{mul}`, `{cap}`, `{luck}` in `upgrades.*.desc` / `vault.items.*.desc` are
  card values (may be decimals, e.g. 10.5 damage, luck 0.3).
- `{arena}` is an arena name from `arenas.*` (nominative). Build the sentence so it needs no case change
  (ru/hy put it in quotes after the word "arena").
- `{level}` in `settings.autoUsing` / `announce.qualityLowered` is a word from `quality.*` (Low/Medium/High).
- `{outcome}` in `announce.runEnd` is `announce.victory` or `announce.runOver`.
- `{title}` in `levelup.announce` is `levelup.announceLevel` or `levelup.chestTitle`.
- `{name}`, `{state}`, `{desc}` in `card.aria` are a card name, one of `card.state*`, and a full card description.
- `{synergy}` in `card.completes` is a name from `synergies.*`.
- `{minutes}` in `howto.win` is the run length.

## Keys with special constraints
- `hud.*` is drawn on the canvas HUD every frame: keep it short (≈ 14 characters for `hud.hull`/`hud.essence`/
  `hud.reserve`/`hud.fieldUp`/`hud.holding`/`hud.charging`; the label column widens, but long labels squeeze the bars).
  `hud.level` is an abbreviation ("Lv"). `hud.kills` is the label after the kill counter (no number inside; plural form
  agrees with the counter). `hud.release*`/`hud.hold`/`hud.stopHolding` sit next to E/Q keycaps.
- `fx.*` are short banners/pop-ups over the arena (≤ 30 characters).
- `menu.shardsInLocker` and `vault.shards` follow a number shown in bold before them ("**42** Shards in the locker"),
  so they contain no `{count}` but must agree with it.
- `touch.*` are labels on round touch buttons (≤ 8 characters).
- `howto.*` use `<b>` markup; keep the tags around the term being explained.
- Key names (WASD, E, Q, P, R, M, Space, 1–4) are physical keys: never translate or mirror them.
- `cardKind.*` are uppercase eyebrow labels on cards (CSS uppercases them in Latin/Cyrillic/Armenian).
- `upgrades.pierce.descTwin` is the Lance Beam text from level 4 (two beams).
- `vault.tiersOwned` is an aria-label for the tier ticks ("2 of 3 owned").
- `levelup.reroll`: "(4)" is the key that rerolls.
- `meta.title` is the brand and stays VOID SURVIVOR.
- Rating letters S/A/B/C/D are not translated.
