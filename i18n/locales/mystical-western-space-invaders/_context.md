# Translator notes — `mystical-western-space-invaders`

Terminology: `i18n/glossary/mystical-western-space-invaders.md`. Tone: terse arcade radio chatter;
address the player informally where the language distinguishes (ru «ты», hy «դու»).

**Case:** almost every label on this page is displayed in CAPITALS by CSS (`text-transform`). Write
every string in normal sentence case; do not type capitals yourself.

**Length:** the page is responsive down to 320 px wide. Keep these short:

- `hud.wave`, `hud.lives` — one word, ≤ 10 characters (four HUD columns of ~75 px on phones).
- `controls.fire` — the big touch button, ≤ 8 characters.
- `overlay.ready.button` — button in a 380 px card, ≤ 22 characters if possible.
- `brief.objective`, `brief.threat`, `brief.controls` and their `…Value` pairs share one row of the
  side card: ≤ 18 characters each.
- `legend.*` — footer legend under the canvas, ≤ 30 characters.

**Keys whose meaning is not obvious**

| Key | Notes |
|---|---|
| `meta.title` | Browser tab title. It is only the game's brand name and the author's name, so it usually stays identical to English (the validator's "identical" warning is expected). |
| `intro.miniGame` | Eyebrow above the title: "MINI GAME 001". `{number}` is the literal catalogue number "001" (a string, not a count). |
| `topbar.status` | Decorative status light in the header ("SYSTEM ONLINE"). |
| `topbar.soundToggle` | aria-label of the sound button; the visible text comes from `common:sound.on/off`. |
| `canvas.label` | Screen-reader description of the game canvas; mention the controls. |
| `overlay.ready.*` | Title screen card shown before the first run. |
| `overlay.won.text` | `{wave}` is the wave number just cleared (already formatted). This screen is kept for completeness; the current rules end a run only on defeat. |
| `overlay.lost.text` | `{score}` is the final score, already formatted as six digits ("000148"). |
| `overlay.keyHint` | HTML: keep the `<kbd>` tags and the arrows / A / D exactly. Translate "Space" only if your keyboards label it (ru «Пробел»). The middle dot `·` separates the two groups. |
| `legend.note` | Footer warning: the invaders must not reach the "grid" (the defended line at the bottom). |
| `brief.threatValue` | Shown in red as a stat value: an adjective agreeing with "threat level" (ru «Критический»). |
| `leaderboard.pilot` | Name shown for every saved run (runs are stored as "PILOT"; only the display is translated). Short noun. |
| `leaderboard.confirmClear` | Text of the browser's native confirm() dialog before wiping the local scores. |
| `footer.tagline` | Page footer, next to the arcade's name. |
