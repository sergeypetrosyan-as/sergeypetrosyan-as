# MYSTICAL WESTERN OVERDRIVE — translator notes (`mystical-western-overdrive` namespace)

Night-time 3D arcade racer on a frontier highway. Tone: terse, confident, a little swagger; UI labels short.
The player is addressed informally (ru «ты», hy «դու»), without forms that fix the player's gender
(ru: «Ты на первом месте», not «Ты финишировал первым»). Fixed terminology: `i18n/glossary/mystical-western-overdrive.md`.

- **Proper names stay in Latin script**: the brand `Mystical Western Overdrive` (so `meta.title` is the
  same in every language; the validator warns about it, that is expected), the player `Juno` / `Juno Vael`,
  the rivals (ROOK, SABLE, CINDER and the tower codes JUN/ROK/SAB/CIN, not in these files), the track names
  (HALOGEN RUN, VIOLET DESCENT, REDLINE MERIDIAN, not in these files) and `{name}` = `Auralis` in
  `world.transitLine`. Attach grammar with a hyphen where needed (hy `Overdrive-ը`).
- **"the Spine"** is a game term (the lit, faster centre channel), translated and capitalised as a name:
  ru «Хребет» (на Хребте, по Хребту), hy «Ողնաշար». Use the same word everywhere, including the banners.
- Placeholders: `{pct}` is a pre-formatted percent including the sign ("40%", "40 %"), do not add `%`.
  `{race}`, `{lap}`, `{time}`, `{total}` (in `results.trackLine`) are pre-formatted race times "1:05.123".
  `{seconds}` is a number with one decimal; `{count}` only selects the plural form. `{km}` has 1 decimal.
  `{n}`, `{lap}`, `{total}` (in `hud.lapOf`), `{pos}`, `{place}`, `{done}`, `{next}`, `{dist}` are integers.
  `{track}` is a track name, `{difficulty}` a translated `difficulty.name.*`, `{level}` a translated
  `quality.name.*`, `{tagline}` a translated `tracks.tagline.*` (written lower-case: it follows a comma),
  `{list}` a locale-joined list of `results.bestTags.*`, `{reason}` one full sentence (`notice.no3d` / `notice.noWebgl`).
- `hud.lapOf`: `{lap}` arrives wrapped in `<b>`; keep it a single placeholder.
- Tight spaces (keep short): `hud.*` (windscreen HUD), `touch.*` (60 px round touch buttons, 1 word),
  `hud.go` (giant countdown word), `results.placeBadge` (huge number badge, max ~4 characters around `{place}`),
  `difficulty.name.*` / `quality.name.*` (segmented buttons), `setup.bend.*` (one word under a fact label).
- `hud.split` / `hud.lapTime` are followed by two spaces and a time; `hud.leader` replaces a "+1.23" gap.
- `ordinals` (4 items, place 1–4) fill `{place}` in `setup.best`; `results.finished` (4 items) are the result
  headings for place 1–4. Keep exactly 4 items in the same order.
- `world.*` is lettering painted into 3D banners and roadside signboards (regenerated on language change).
  `world.signWords.*` are short storefront words, written in CAPITALS (single word, ideally ≤ 9 letters;
  longer text is squeezed). `world.signLines` must keep exactly 5 items (the code picks one by index); item 0
  is also shown upper-cased on the 2D fallback signs. `world.gateSealed` is upper-cased on the 2D gate.
- `announce.*` is read by screen readers only (aria-live); full sentences are fine.
- `guide.tips.*`, `tutorial.steps.*` contain `<b>` / `<kbd>` markup: keep the tags and the key names
  (`W`, `S`, `A`, `D`, `B`, `Shift`, arrows) exactly — they are physical keys.
