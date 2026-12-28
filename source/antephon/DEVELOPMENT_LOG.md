# ANTEPHON development log

Contains spoilers. Last updated 28 December 2026.

## State

Playable from New Game to all three endings.

| System | State |
|---|---|
| World, collision, navigation, line of sight | Done |
| Returns, knocking, horn doors, felt, brine | Done |
| The Toll, the Congregation, the Precentor, the Later | Done |
| Chapters, puzzles, nine checkpoints, saves | Done |
| Opening, three deaths, three endings, playable epilogue | Done |
| Menus, settings, rebinding, captions, papers | Done |
| Synthesised audio, occlusion, reverb, deaf left ear | Done; checked by code and browser errors, not by ear |
| Localisation into the arcade's fifteen languages | **Not done.** English only |
| Hub listing, artwork card, sitemap | **Not done** |
| Gamepad and touch | Not supported |

## Stages

1. **Concept.** Chose a rule over a monster: every sound returns after fourteen seconds. Doors, creatures, puzzles and story all follow from it.
2. **Foundation.** One distance field drives meshing, baked light, collision, hearing and pathfinding.
3. **Slice, then the whole game.** Landing, Galleries, Nave, Scriptorium, Slype, Cochlea, Dead Room.
4. **Picture.** Three passes on palette, exposure and fog; bodies resculpted until the person hanging in the bell could be read.
5. **Testing.** Below.

## Faults found by playing it, and fixed

- The player could not leave the lift. Where two spaces met, the joined field understated the room available, and doorways that looked open were shut. Collision now tests the rim of the body. Every joint was then checked.
- The corridor to the Slype was cut in two for navigation.
- The organ dais was too high to step on, so the third stop could not be reached.
- A bookcase stood across the third secret room.
- Creatures planned routes through furniture.
- Fetching the reed led the Toll into a dead end with the player. The slab now closes behind you, and you lift it when you choose.
- The Toll could hear breath and take hold through a closed door.
- Running past the Toll carried no risk, and lures were often out of its hearing.
- Esc during the opening paused the game, because browsers use Esc to release the mouse.
- Sound occlusion was recomputed for every voice on every frame. Game logic in the Galleries fell from 13.4 ms to 0.8 ms a frame.

## Tests

Run in headless Edge on Intel integrated graphics, by a scripted player unless noted.

- **Route:** every chapter in order, and all three endings, with death switched off. Later chapters started from saves.
- **Creatures, death on:** the Toll, the Congregation, an unpaid debt and the Precentor each kill a careless player. Hiding in felt survived 8 of 8. Paying debts correctly survived 3 of 3.
- **Galleries, death on:** ignoring the Toll died 10 of 10. A crude cautious player finished 5 of 12.
- **Real mouse and keyboard:** menus, rebinding, skip, walking, looking, knocking, pausing, papers, resizing, quitting, and Continue after a reload.
- **Speed at 1920 by 1080:** Medium held 60 frames a second in four places. High ran at 50 to 53.

## Not tested

- No person has played it start to finish. Pacing, fear, difficulty and hint clarity are judgements, not findings.
- Nobody has listened to the audio mix.
- Firefox, Safari, macOS and discrete graphics cards.

## Next

1. Play it with headphones; tune the Toll and the Precentor from that.
2. Move text into `i18n/` in fifteen languages. `CLAUDE.md` requires this before the game joins the arcade. Signs drawn into textures and spoken lines need it too.
3. Add the hub entry, card and sitemap.
