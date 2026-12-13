# SKYHINGE — Bells of the Stalled Dusk

![Card XX, Judgement: a bell swings in a tower whose clock holds its hand at twelve](../../arcade/media/skyhinge-card.webp)

An original card game played on a clock. **[Play it in the arcade](https://sergeypetrosyan-as.github.io/sergeypetrosyan-as/games/skyhinge/)**.

Nine hundred years ago the sky over the bell-city of Vesperhal stopped turning, an hour before dark. On the Skyhinge, the great dial above the city, two ringers hang bells and pull the Sky between them: one toward Dawn, one toward Dusk.

## The idea

There is no mana and no life total. **Time is the only resource, and position on a shared clock is the whole board.**

- The Dial has twelve hours. The **Hand** starts on XII and moves one hour at the end of *every* turn, whoever's turn it was. The bell on that hour **strikes** and pulls the Sky toward its owner by its **Tone**, costing one **Temper**.
- On your turn you do one thing: **hang a bell**, **play a stroke**, **recast** up to 3 cards, or just **let the Hand move**.
- A bell must hang at least its **Weight** hours ahead of the Hand. Light bells strike soon; heavy bells are strong but have to wait, and your rival can see them coming.
- Win at once by pulling the Sky all the way to your end (±12), or hold it on your side when Midnight tolls for the third time (the **Reckoning**).
- Every revolution has an **omen** that bends one rule, and you always see the next one.

Bells strike for their owner no matter whose turn it is, so every decision is about *when*: hang where the Hand arrives on your rival's turn, crack their heavy bell before the Hand reaches it, pull the Hand back to strike your best hour twice, or push it past theirs.

### Five foundries

| Choir | Plays like |
|---|---|
| **Emberfoundry** | Cracks rival bells before they can strike |
| **Lanternglass** | Fragile, bright, veiled bells that answer each other across the Dial |
| **Harbour Chapter** | Heavy, fixed, mended iron that outlasts the night |
| **Quickchime** | Moves the Hand itself: recoil, skip, sweep, stall |
| **The Unsung** | Plain bells every deck can use |

45 cards (36 bells, 9 strokes) plus one token, in three rarities. Decks are 16 cards, at most two copies of a card and one of a masterwork.

## Modes

- **First lesson**: a stacked tutorial night with a coach.
- **The Long Vigil**: eight named rivals, each with their own deck and house rule (fixed omens, a head start on the Sky, bells already hanging). Clearing a night pays filings and a card.
- **Open Ringing**: any of your decks against any foundry at three levels.
- **Daily Toll**: the same borrowed decks, deal and omens for every player on a date; first win of the day pays extra and builds a streak.
- **Two Ringers**: pass-and-play on one device, with a curtain that hides hands between turns.
- **Foundry**: browse and inspect every card, cast new copies with filings, build and save decks.
- **Almanac**: records, win rates per level, 13 honours, and cosmetic dial finishes.

Filings come only from playing. Every card can be cast with them, and the Vigil awards cards too. Nothing can be bought with money.

## The AI

Three levels, same rules, same information as a human:

- The AI never sees your hand, your deck order or your veiled bells. Before every decision it re-deals the unknowns from what you have shown (`determinize` in `src/ai/ai.ts`).
- It scores each legal move by letting the Dial run forward and reading where the Sky ends up and what metal is still hanging.
- **Novice** looks 4 hours ahead, misjudges, and sometimes just hangs something. **Ringer** reads a full revolution ahead. **Warden** also deals you several plausible hands and avoids moves you could punish.
- It runs in a Web Worker so the board never stutters.

## Architecture

```
src/
├── engine/     pure, deterministic rules: no DOM, no globals
│   ├── types.ts      GameState, Action, events, card definition shape
│   ├── engine.ts     createMatch, validate, legalActions, applyAction → { state, frames }
│   ├── cards.ts      the collection: data plus effect hooks written against an Fx interface
│   ├── omens.ts      revolution rules
│   ├── decks.ts      foundry decks and deck validation
│   └── rng.ts        seeded RNG whose whole state is one integer inside GameState
├── ai/         decision making (ai.ts), Web Worker (worker.ts) and its client
├── meta/       campaign, daily challenge, progression/economy (pure) and storage
├── audio/      synthesised bells, drone score and wind: no audio files
├── ui/         DOM views: match board, screens, cards, SVG card art, sky backdrop
└── styles/
```

- `applyAction` never mutates its input and validates every action, so the UI, the AI and a future server share one code path. With `record = true` it returns every event with the state right after it; the board animates those frames, so what you see is exactly what the rules did.
- A match is replayable from its config and its action list. That is also the shape a network layer would send.
- Card effects only call `Fx` operations (`crack`, `mend`, `pull`, `move`, `echo`, …). A new card is a new entry in `cards.ts`, never an engine change.

## Develop

```bash
npm ci
npm run dev        # http://localhost:5220
npm test           # 83 tests: rules, every card, AI, progression
npm run sim        # balance: AI-vs-AI matrix across the four foundry decks
npm run build      # type-check, then write the bundle to ../../games/skyhinge
```

## Balance

`npm run sim 60 medium` (Ringer vs Ringer, 60 nights per pairing, alternating who goes first):

| | vs Ember | vs Lumen | vs Ballast | vs Quick |
|---|---|---|---|---|
| **Overall** | Ember 51.8% | Lumen 52.0% | Ballast 46.5% | Quick 49.8% |

First player wins 52.7% of decided nights. About a third of nights end early at Daybreak or Nightfall; the rest go to the Reckoning. Warden beats Ringer about 69% of the time and Novice about 84%; Ringer beats Novice about 85%.

## Known limitations

- Single device only. The engine is ready for a server (pure, serialisable, validated actions), but there is no online play.
- Card art is generated SVG: an emblem in a choir-shaped bell, not illustrated scenes.
- Progress is saved in `localStorage` and lives on one browser.
