# MYSTICAL WESTERN TANKS: OVERDRIVE — translator notes (`mystical-western-tanks` namespace)

3D arena tank shooter against bots. Tone: punchy military-arcade with a frontier flavour (riders vs outlaws).
Almost every HUD/menu label is written in CAPITALS in English; keep that style where your script has case
(the `.btn` buttons are also uppercased by CSS). The player is addressed politely and gender-neutrally
(ru «вы», hy «դուք»). Fixed terminology: `i18n/glossary/mystical-western-tanks.md`.

## Proper names (not in these files, never translate)
- Brand: `MYSTICAL WESTERN TANKS: OVERDRIVE` / `MYSTICAL WESTERN TANKS` (`meta.title` is identical everywhere).
- Hull models `HORNET`, `VANGUARD`, `BASTION` (they appear inside `controls.tips.3` — keep them in Latin).
- Arenas `MYSTICAL WESTERN DOCKS`, `VOID COMPLEX` (arrive in `{arena}`); `VOID` inside `signs.lab` is the
  arena tag painted on the wall — keep it.
- Bot callsigns (KESTREL, RIVET, …) and the `BOT` tag (`hud.botTag`, also inside `menu.deviceNote`): keep `BOT`
  in Latin so bots are always recognisable.

## Translated equipment
Weapon names (`weaponNames.*`), abilities (`abilityNames.*`), paints, upgrades, modes, difficulties and roles
are descriptive and are translated. `NOVA` in "NOVA ROCKETS" is a model name: keep it as a quoted name
(ru «НОВА», hy «ՆՈՎԱ»). `controls.tips.2` must use the same wording as `weaponNames.nova` / `weaponNames.rail`.

## Length limits (approximate, in Latin-width characters)
- `hud.*`, `weaponState.*`, `abilityState.*`, `controlPoint.*`: ≤ 18 — small bars/meters.
- `chips.*`: ≤ 24, single line pills. `scoreboard.kills/deaths/assists`: 1–2 letters (column headers;
  `*Full` is the tooltip). `stats.*`: ≤ 16 (92 px label column).
- `garage.tabs.*`: ≤ 12 (four tabs share 430 px). `setup.teamTag/ffaTag`, `garage.*` states: ≤ 22.
- `signs.*`: painted on a wall plank; long text is shrunk automatically, but keep ≤ 16.
- `modeNames.*`, `banner.*`, `streak.*`: ≤ 24.

## Placeholders
- `{mode}` translated mode name; `{arena}` arena proper name; `{ability}` translated ability name;
  `{name}` a tank callsign; `{team}` = `teams.riders` / `teams.outlaws`; `{effect}` = `upgradeEffects.*`.
- `{seconds}`, `{level}`, `{max}`, `{rank}`, `{total}`, `{limit}`, `{score}`, `{xp}`, `{need}`, `{fps}`,
  `{damage}/{armor}/{speed}/{reload}` (upgrade levels 0–5) are integers.
- `{cost}`, `{amount}`, `{credits}`, `{value}` (in `units.*`) and `{step}` are pre-formatted numbers
  (locale digits). `{number}` in `signs.*` is a two-digit string like "07" — keep it as is.
- `setup.minutes`: `{count}` = 5, 8 or 10 (minutes); plural object.
- `results.ridersScore` / `results.outlawsScore` are shown as "RIDERS 12 — 9 OUTLAWS": the score sits next to
  the dash, so put `{score}` at the end of the first and at the start of the second.
- ◆ is the credits symbol; `CR` (`profile.creditsShort`) is its short label.

## Markup
`respawn.hint`, `tutorial.steps.*`, `settings.muteAll`, `controls.tips.*`, `lock.hint` contain `<kbd>`, `<b>`
or `<i>`; keep the tags (and the `class` attributes on `<b>` in `controls.tips.2`). Key names inside `<kbd>`
(W, A, S, D, Shift, Space, Tab, Esc, R, M) are physical keys — do not translate them.

## Other
- `hud.fireKey` "LMB" = left mouse button (ru «ЛКМ», hy «ՄՁԿ»).
- `weaponState.cycling` = the short pause between heavy shots (not a reload); `venting` = dumping heat.
- `profile.defaultCallsign` is the default player name "PILOT"; players with a custom callsign keep it.
- `fatal.*` and `loading.contextLost` are technical error messages; keep browser names as is.
