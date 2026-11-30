# TIDEWRIT — Ledger of the Long Ebb

A 3D open-world economic drama on a tidal shelf where the sea is the clock, the map and the money.

Twice a day the Slow Sea leaves the Shelf and comes back. While it is gone, the salt pans, the kelp beds
and a drowned quarter of the old town stand bare; when it returns, the Causeway shuts, the Low Rows
stand in water on their stilts, and anything left on the flats is lost. Every wage, rent, loan and price
on the Shelf is written against that tide.

You are Ione Vask. Your mother died owing the Sluice Bank four hundred marks. She left you a stilt house,
the lien on it, and her name — which here is a kind of money, because on the Shelf a person can issue
notes the way a bank can, if anyone will take them.

## Run it

```
npm install
npm run dev          # http://localhost:5210
npm run test:sim     # headless 60-day check of the economy (Node 23.6+)
npm run build        # typecheck, then bundle to ../../games/tidewrit
```

## Controls

| Key | Action |
| --- | --- |
| W A S D / arrows | Walk; steer the mudskate |
| Shift | Run |
| Space | Jump |
| Mouse | Look (click the view to capture the pointer) |
| E | Use, talk; hold to rake, cut or salvage |
| F | Board / leave the mudskate |
| Tab | The Book (ledger, almanac, markets, houses, people, map, journal, satchel) |
| M / J / L | Map / Journal / Ledger |
| Esc | Close a panel; pause |

## What is simulated

Everything below is computed, not scripted. It runs without rendering and is covered by `test/sim.test.ts`.

- **The tide** (`src/sim/tide.ts`): a 12.4-hour tide under a 7-day spring–neap cycle, plus storm surge.
  The same function drives the water plane, the wet line on the mud, where NPCs can walk, what each
  enterprise can produce, and what every property is worth.
- **Four markets** with their own stock and prices. Price is a pure function of scarcity and the price
  level, and large orders move it. The Causeway floods, so the Rakers' Yard and the town drift apart
  until carriers (or you) close the gap.
- **Thirteen enterprises and 42 people.** Firms buy inputs, produce only when the tide allows, pay wages
  and rent, borrow, pay dividends, hire, fire, poach workers and go bankrupt. People earn, pay tax and
  rent, eat, save, drink, and remember what you did to them.
- **Three kinds of money.** Coin; Sluice scrip, which floats against coin with the Bank's reserves and
  confidence (and can suffer a run); and your own paper, whose rate is your reputation.
- **A bank** that creates credit, sets its rate from its reserve ratio, insures houses against flood and
  can fail; **a Tide-Reeve** who tithes trade, taxes wages and deeds, keeps the sea wall, pays the dole
  and borrows when short.
- **Property** valued from rent, condition, the interest rate and how often the sea will reach the sill.
- **A trade ship** that is the Shelf's only source of new coin, and stops buying when prices rise too far.

## Layout

```
src/core      small shared helpers (rng, noise, events)
src/sim       the economy and society: pure TypeScript, no DOM, no three.js
src/world     terrain, sea, sky, buildings, plants, collision (procedural; no asset files)
src/entities  the player, the mudskate, the camera, NPC bodies
src/story     missions, dialogue, cinematics
src/game      the frame loop, input, saves, post-processing; `api.ts` is the UI/audio contract
src/ui        HUD, menus, panels and the Book (DOM over the canvas)
src/audio     synthesised ambience, effects and music (Web Audio)
```

The interface and audio layers only see `GameApi` (`src/game/api.ts`); the simulation knows nothing
about rendering.

## Honest limits

- Graphics are stylised and fully procedural. There are no authored models, photographic textures,
  global illumination or motion-captured animation; characters are simple jointed figures.
- The story has six chapters, three side favours, seven hidden ledger pages and three endings. It is a
  foundation, not a long campaign.
- Interiors are limited to the Weir gallery; other buildings are used from their doors and counters.
- Saves live in the browser's local storage (one autosave and three manual slots).
