# ANTEPHON — Game Design Document

*ante* (before) + *phonē* (sound). First-person acoustic horror. 30–45 minutes, one sitting, three endings.

## 1. The idea in one paragraph

You are inside a salt monastery built to store the last words of the dying. Salt never lets a sound go: whatever you do is **returned** to the same spot fourteen seconds later, and the thing that walks the galleries cannot tell the return from the original. Your past is a decoy, a key and a danger. Then, deeper in, the salt begins to return sounds that *nobody has made yet* — in your voice, with your hammer — and something comes to collect the ones that are never made.

## 2. Pillars

1. **You are your own monster.** Every threat is attracted, delayed or created by something the player did.
2. **A rule, then its inverse.** Silence is safety (Galleries). Silence is death (Nave). The past answers (Galleries). The future asks (Cochlea). Hearing is your only sense (all). Hearing is how he gets in (Precentor).
3. **The knock is one verb.** The same button is sonar, key, lure, shield, payment and the final decision.
4. **No scream stingers.** Dread is built from anticipation the player can calculate: *in six seconds that corridor is going to sound like me.*

## 3. World

**The Reverberatory at Low Quill**, a salt working converted in 1911 by the Antiphonal Brothers. Families paid to have a dying relative carried down to speak a last sentence into a niche. Every year, on the day, the salt gives it back.

**What the Brothers believed:** salt remembers.
**What is true:** salt has no *order*. It returns sounds without regard to whether they have happened. The first proof came in 1913, when a niche returned the last words of a man who was upstairs eating breakfast.

**What they did about it:** Precentor **Osric Thole** kept a second ledger, *Returned, Not Yet Said*. A sound that has been returned but is never made leaves a hole the shape of a person, and the hole gets up and walks. So the Brothers began to make sure the words were said. They fetched the people. They arranged the circumstances. They called it *completing the entry*.

**The Toll** is what an unpaid sound looks like from the inside.

The floor plan of the Reverberatory is an inner ear: canal (Landing and Listening Gallery), chambers (Galleries, Nave), cochlea (the Ante-Gallery spiral) and, at the centre, the one room lined so that the salt cannot hear.

## 4. Characters

- **Maud Vesterling**, 46, a *sounder*: she taps rock and hears what is behind it. Deaf in the left ear since 1951 and has told no one. In 1953, at the Harrow Deep fall, she was asked whether anyone was alive behind the rock. She heard a knock, three, one, two. It is not in the code book and she could not swear she had heard it, because swearing would have meant explaining the ear. She said: *Nothing.* Eleven men were left, one of them her brother **Teodor**. She never speaks in the game. Speaking is a sound.
- **Osric Thole**, Precentor. He heard his own last word in 1913 and has spent the rest of his life declining to say it.
- **Teodor Vesterling**, who invented a private knock with his sister when they were children: *dig*. It is in three pieces, and Maud has made herself forget it.
- **The one who is always a little ahead**, with a lamp.

## 5. Mystery and revelations

1. Someone has kept the lamps lit. Someone with a lamp knocks 3–1–2 at the end of the gallery and is not there when you arrive.
2. The voices in the niches are dated *before* the deaths.
3. Your name is in the ledger, with the true count of your knocks, steps and deaths, in ink from 1931.
4. The figure with the lamp was you. You stand behind the same grille and watch yourself arrive — the game replays the route you actually walked.
5. The body hanging inside the Toll wears your coat.
6. The Dead Room shares a wall with Harrow Deep, 1953. The knocking you failed to report was not the men. It was you, here, now. You must decide whether to make it.

## 6. Mechanics (all implemented)

| Mechanic | What the player does | What it does to them |
|---|---|---|
| **The Return** | Every step, knock and door is stored and replayed in place 14 s later, as a real sound that creatures hear | Lay decoys, hold doors for yourself, cover your silences; panic comes back too |
| **Sounding** | Knock to send a visible wave through the salt: light, sonar, detection of hollow walls | It is the loudest thing you can do |
| **Horns** | Doors open to what is *returned*, not to what is said: delay locks, timed runs, and unison locks that need you and your past self together | Puzzles are choreography with yourself |
| **Stopping your ears** | Cover them: the Precentor's song cannot take you | You hear nothing else, and he walks when you are not listening |
| **The Ante** | Deep in, golden sounds arrive first. Make them, there, in that number, before they lapse | Unpaid sounds call the Toll to exactly where you are |
| **The Deaf Ear** | The left side of the mix is genuinely muffled. Turn your head to listen | Given back once, at the end |
| **Dying is laid down** | Each death leaves a recurring echo in the place it happened. Creatures go to it | It can save you. It is also in the ledger |

## 7. Creatures

**The Toll.** A ribcage grown into a bell, carried mouth-down on four over-long human arms. Inside, upside down, bound, hangs a person: the clapper. Blind. *Logic: it is looking for the sound it is missing.* Patrols, stops, lowers the bell to the floor to listen, investigates, searches, hunts. It is fooled by Returns three times; after that it has learned the delay and goes to where you went **after** the sound.

**The Congregation.** Salt-grown worshippers in the Nave. They stand still for sound and cross the room in silence, and they do it while you look. *Logic: they were promised a service and are looking for whoever stopped it.*

**The Precentor.** A vestment sewn from ledger pages with nothing in it but a ruff of throats like organ pipes. His song turns your head and then your feet. Stop your ears and he comes closer. *Logic: he needs someone else to say his word.*

**The Later.** You.

## 8. Places

Landing (oxblood felt, enamel rules) → Listening Gallery → Galleries of Last Words (a loop of cells) → Nave (salt columns like throats, a brine mirror, an organ) → Scriptorium → the Slype → the Cochlea → the Dead Room. The Slype comes out behind the grille you passed in the first five minutes.

## 9. Endings

- **PAID** — knock three, one, two. History holds. Maud finally knows.
- **IN ARREARS** — make no sound. The entry stays open, and it gets up and walks. The player walks it.
- **UNSAID** (secret) — knock *dig*, assembled from three hidden rooms. The young woman on the other side knows that one.

## 10. Art direction

Banded rose, ivory and rust salt; verdigris brass; oxblood felt; amber lamplight. Colour carries meaning and is never decorative: **pale blue** is a sound now, **violet** a sound returned, **gold** a sound owed. No blood, no gore.

## 11. Sound direction

No continuous music. Everything is synthesized: modal impacts for knocks and bells, formant voices for the dead, generated impulse responses per room. The motif is a rhythm, 3–1–2. The Dead Room has no reverb, no ambience and no Return: the quietest place in the game is the climax.

## 12. Technical approach

No native engine is installed on the target machine and the repository ships web games, so: Three.js + TypeScript + Vite, with the generic parts replaced. The world is one signed distance field, meshed with surface nets and light-baked (shadows and occlusion) in workers at load. The same field gives collision, line of sight, sound occlusion and creature navigation, so what you see is exactly what the creatures know. Creatures are sculpted in the same way. Custom pipeline: shadowed lamp, analytic volumetric scattering, ambient occlusion, bloom, depth of field, adaptive exposure and resolution.
