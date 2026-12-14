# mystical-western-jump — notes for translators

See `i18n/glossary/mystical-western-jump.md` for terminology. Vee, Ohm and "Mystical Western" stay in Latin
script; "OHM //" at the start of each terminal text is a radio call-sign and stays as is.

- **ALL-CAPS keys** (menu buttons, HUD, `float.*`, `toast.*`, titles): keep uppercase where the script has
  case; keep them short. Buttons are ~320 px wide; aim for under 24 characters.
- `float.*` — tiny labels that pop up over the game world for one second (canvas, ~9 px). Keep under
  ~18 characters. `float.shard`: `{n}` = shards collected in this level so far, `{total}` = 3.
- `toast.oneUp` — "1-UP" = an extra life was earned (classic arcade wording). Translate the meaning ("+1 life").
- `hud.bossName` — the final boss's name, shown on its health bar and as a toast. Translated as a
  descriptive epithet, consistent with "Static" in the level texts.
- `hud.shield` / `hud.overdrive` — label next to the power-up timer bar in the HUD; very short.
- `title.progress` — one line on the title screen: `{cleared}`/`{levels}` levels cleared,
  `{shards}`/`{shardsTotal}` shards, `{tokens}`/`{tokensTotal}` arcade tokens. `title.progressBeaten` is
  appended to it (starts with " · ") once the final boss is beaten.
- `levelSelect.worldLabel` — `{n}` = world number 1–3, `{name}` = world name (already uppercased).
- `intro.world` — level card eyebrow: `{id}` = level code like "1-2", `{name}` = world name (uppercased).
- `complete.parNote` — `{par}` = target time like "1:35.0". "S rank" = the top grade; keep the letter S.
- `complete.bestTime` — column header for the best time on this level ("Best").
- `ending.stats` — `{time}` = sum of the best times of all levels (m:ss.t).
- `settings.skinRetroLocked` — dropdown option; `{tokens}` = tokens found, `{total}` = 6.
- `settings.resetConfirm` — the reset button changes to this for 3 s; a second click erases progress.
- `*.keys`, `intro.skip`, `dialog.next` contain `<kbd>` key caps: keep the tags and the key names
  (←, →, Space, Shift, E, Esc) unchanged; translate only the action words.
- `howto.*` with `<b>…</b>`: keep the bold term first, followed by its description.
- `levels.*.terminal` — Ohm's in-level messages, typed out in a dialog box; friendly and practical.
  "Static" here is the villain force (digital interference), the same word as in the boss name.
- Rank letters S/A/B/C are not in the resources and stay Latin.
