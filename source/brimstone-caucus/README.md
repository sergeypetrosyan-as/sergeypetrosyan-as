# BRIMSTONE CAUCUS — Ballots Are Cast in Blood

![Card XI, Justice: two silhouetted candidates square up under a blood moon](../../arcade/media/brimstone-caucus-card.webp)

An original 3D fighting game. **[Play it in the arcade](https://sergeypetrosyan-as.github.io/sergeypetrosyan-as/games/brimstone-caucus/)**.

In the cursed territory of Perdition Flats nobody trusts a ballot box, so every election is settled by ritual combat. Eight candidates, four haunted venues, one Kingmaker pulling the strings.

**A work of satire.** Every candidate is fictional and stands for an archetype of power (the governor who never leaves, the tycoon, the populist, the diplomat, the spymaster, the revolutionary, the tech baron, the kingmaker). None is a likeness of a real person. Finishers are supernatural and bloodless: opponents are cast in bronze, filed as paperwork, redacted, or carried off by a crowd.

## The candidates

| Candidate | Style | Closing argument |
|---|---|---|
| **Augustus Vane**, The Perpetual Governor | Heavy sabre, long reach, slow to turn | Monument |
| **Barnaby Crowe**, The Golden Handshake | Brawler, hits like a foreclosure | Liquidation |
| **Sister Calliope Rook**, Voice of the Multitude | Mid-range zealot with a very loud opinion | Carried by the Base |
| **Lucien Thorne**, The Quiet Treaty | Fencer, longest reach, punishes mistakes | Signed and Sealed |
| **Mr. Ash**, The Listener | Fast knife work, strikes from where you are not looking | Redacted |
| **Marisol Vega**, La Chispa | Relentless rushdown with a machete and a short temper | Never Look Back |
| **Dr. Ezra Coil**, The Patent King | Keep-away with lightning | Terms of Service |
| **Mother Hollis**, The Kingmaker | Puppeteer: pulls you in, then hits from elsewhere | Puppet Government |

Mother Hollis is sealed until the Campaign Trail is cleared once.

## Fighting

- Fixed 60 Hz simulation with hitstop, slow motion and a super freeze; 3D movement with sidesteps and dashes.
- Light and heavy strings, a lunge (toward + heavy), a launcher (away + heavy) with air juggles, grabs, two specials and a 100-meter ultimate per fighter.
- Block, chip damage, armour, counter hits, combo scaling, and a parry if you block in the last few frames.
- On the deciding round a beaten opponent is left dazed: land the special or ultimate button nearby to make your closing argument.

| | Player 1 | Player 2 |
|---|---|---|
| Move / sidestep | W A S D | Arrows |
| Light, heavy | J, K | Numpad 1, 2 (or , .) |
| Special, ultimate | L, U | Numpad 3, 6 (or / ') |
| Grab | I | Numpad 4 (or M) |
| Block | Left Shift or H | Numpad 5 or Right Shift |
| Dodge | Space | Numpad 0 (or N) |

Gamepads work for both players; phones and tablets get an on-screen stick and buttons.

## Modes

- **Campaign Trail**: seven debates up a ladder that ends with the Kingmaker, scored and ranked, with an ending per candidate.
- **Debate**: one match against the machine at four difficulty levels.
- **Local Versus**: two players on one keyboard or two pads.
- **Rehearsal**: training room with refilling health and meter and a dummy that stands, guards or fights back.

## How it is built

TypeScript, Three.js and Vite; no external art or audio files. Fighters are procedural rigs animated from hand-written key poses, arenas are built in code, and every sound and all music is synthesized with Web Audio. Post-processing: bloom, depth of field in cinematics, a colour grade with film grain. Strings live in `i18n/locales/brimstone-caucus/` in 15 languages.

```
npm install
npm run dev      # http://localhost:5240
npm run build    # type-checks, then writes ../../games/brimstone-caucus/
```

## Honest limits

The characters are stylized low-detail figures, not photoreal models, and there is no motion capture or recorded voice. The audio is entirely synthesized. Online play is not included.
