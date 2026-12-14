# blackout-protocol — notes for translators

See `i18n/glossary/blackout-protocol.md` for terminology. Keep Marrow, Null, WARDEN, Halcyon, Vantage,
Meridian Records, Prometheus, Carrow Reach, ALPHA/BETA and R1–R3 exactly as written.

## Length limits (tight HUD)

- `hud.cell`, `hud.light`, `hud.link`: kit row labels, ideally ≤ 7 characters (the column widens, but the panel is 440 px).
- `hud.lightHidden`, `hud.lightShadow`, `hud.lightLit`: three equal segments of a small meter, ≤ 8 characters.
- `hud.alert.*`: facility state next to the meter, ≤ 12 characters.
- `touch.*`: on-screen touch buttons 84 px wide, ≤ 10 characters.
- `world.loopTimer`, `world.offline`: drawn in CAPITALS above a camera in the 2D view; ≤ 8 characters plus the number.
- `world.looped`, `world.offlineLabel`: small 3D label above a camera, ≤ 14 characters.
- `puzzle.plateTitle`, `puzzle.plate.*`, `terminals.*`: lettering on a 256×160 px terminal screen texture;
  `puzzle.plate.*` ≤ 14 characters, `terminals.*` ≤ 26 characters.
- `hud.liftCloses`: small caption above the final countdown number.

## Placeholders

- `{n}`, `{total}`: two-digit file numbers already formatted ("01", "04").
- `{time}`, `{par}`: mm:ss times already formatted.
- `{dist}`: distance with one decimal ("3.4"); `{count}` in `hud.distance` is the same number for plural choice.
- `{cost}`, `{amount}`: energy points (integers).
- `{secs}` in `world.*`: one-decimal seconds ("5.8"); in `puzzle.plate.locked`: whole seconds.
- `{count}` in `toasts.cameraLooped`, `gridCut`, `decoyDeployed`, `terminalLockedOut`: seconds.
- `{label}`: a translated objective (`toasts.objectiveDone`, `a11y.objectiveDone`) or terminal name (`toasts.terminalComplete`, `puzzle.title`).
- `{item}`: a translated item name from `items.*`. Put it after a colon if your language needs agreement.
- `{list}`: list of missing objectives, already joined.
- `{mission}`, `{name}`: translated mission name. `{place}`, `{status}`: translated facility subtitle or "locked".
- `{rating}`: grade letter (S, A, B, C…), never translated. `{tier}`: a translated quality level (`settings.qualityLow` …).
- `{action}`: one of `hacks.*`. `{id}`: terminal letter (A, B…) or relay code (R1).

## Other notes

- `title.controls`, `help.key*`, `hud.keys`: key names (WASD, Shift, Space, Tab, E, F, Z, Esc, M…) are physical keys; do not translate them. `help.key*` and `hud.keys` contain `<kbd>` markup that must be kept.
- `missions.*.name` are mission codenames; they are shown in Title Case in lists and upper-cased automatically on the dossier stamp.
- `missions.*.objectives.<id>`: the sub-keys are the game's objective ids (`card_red`, `shardA`, `r1`…), not words — keep them.
- `missions.*.briefing` lines start with "Marrow:" — the handler speaking; keep the name, use your language's quotes.
- `epilogue.stamp` is a dateline (place + time); it is a proper name and may stay identical.
- `results.tags.*`: playstyle titles on the after-action report ("Ghost", "Decoy artist"), shown as a comma list.
- `a11y.*`: screen-reader only text.
