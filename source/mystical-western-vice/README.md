# MYSTICAL WESTERN VICE

A third-person open-world game that runs in the browser. Vice is the last city before the Red Basin, a desert of buttes, a frontier town, a freight line and a gang that wants all of it. Arrive as a drifter, take a room, and decide how the basin remembers you.

**Play:** https://sergeypetrosyan-as.github.io/sergeypetrosyan-as/games/mystical-western-vice/

<img src="../../assets/cards/mystical-western-vice.gif" alt="MYSTICAL WESTERN VICE tarot card, XVI The Tower: a car drives through a frontier town at night" width="240" />

> Every character, place, vehicle, sign, sound and line of music is original and generated procedurally. No third-party game assets are used.

## The world

| Place | What is there |
|---|---|
| **Vice City** | Downtown towers, Palmwave Plaza, oceanfront hotels and a walkable beach, backstreet alleys, a parking garage with a Coyote Customs bay, a diner, a tailor, Doc Vane and a night-only arms dealer. |
| **Moonglow Motor Inn** | Your safehouse: sleep to save, heal and skip to morning or dusk; change clothes at the wardrobe. |
| **Dustwater** | A frontier crossroads with walk-in buildings: the Carved Moon Saloon, the mercantile, the gunsmith, the marshal's office and a garage. A shooting gallery out back, a duel line on Main Street. |
| **The Red Basin** | Route 19 and the Rattlesnake Loop, a freight line with three level crossings, Last Drop Fuel, the Starlite Drive-In, Calloway Ranch, Hollow Rest chapel and graveyard, the Red Hand camp at Scorpion Gulch, Blackwater oil field and the stones of Moonfall Henge. |

The clock runs a full day in 24 minutes. Weather drifts between clear skies, overcast, rain, thunderstorms, dust storms and the occasional blood moon; roads get wet and lose grip, dust cuts visibility, shops keep hours, and some things only happen after dark.

## What you can do

- **Story.** Seven missions from the first drive out of the city to the night the Red Hand comes for the plaza, with checkpoints, cinematics and world changes that stick.
- **Side jobs and activities.** A fists-only bar clearance, timed deliveries, two time-trial races, a shooting gallery, a quick-draw duel at noon, repeatable bounties, a trial at the henge, and the Nightfall Arena wave survival with a local score table.
- **Drive.** Seven vehicle types with their own handling: sports car, muscle car, sedan, taxi, pickup, buggy and marshal cruiser. Surfaces matter, cars take damage, smoke, burn and blow, and you can pull drivers out of traffic.
- **Fight.** Revolver, repeater, coach gun, fists and thrown dynamite, with drawing and holstering, cover-respecting shots, dodge rolls and drive-by fire.
- **Live among people.** Townsfolk walk the pavements, loiter, chat, greet you by reputation, flee gunfire, surrender at gunpoint and remember nothing good about it. Named characters run shops and hand out work.
- **Get in trouble.** Witnessed crimes raise heat and bring marshals; lose them, pay the fine, or respray the car.
- **Explore.** Fifteen places to discover and twenty moon shards that unlock perks.

Progress saves to this browser (autosave plus sleeping at the safehouse).

## Controls (desktop, keyboard + mouse)

| On foot | | Driving | |
|---|---|---|---|
| `W A S D` | Move | `W` / `S` | Throttle / brake and reverse |
| `Shift` | Sprint (uses stamina) | `A` / `D` | Steer |
| `Space` | Jump | `Space` | Handbrake |
| `C` | Crouch | `C` | Look back |
| `Left Alt` | Dodge roll | Left click | Fire the revolver |
| Mouse | Look / aim | `R` | Next radio station |
| Left click | Fire, or punch when holstered | `H` | Horn |
| Right click | Aim | `E` | Get out, or use a garage bay |
| `R` | Reload | | |
| `1` `2` `3` / `Q` | Choose / cycle weapon | **General** | |
| `H` | Holster or draw | `E` | Interact (hold where asked) |
| `G` | Throw dynamite | `M` / `J` | Map / journal |
| `F` | Drink a tonic | `Esc` / `P` | Pause |
| `V` | Swap camera shoulder | `Enter` | Skip dialogue or a cinematic |
| Wheel | Camera distance (`Shift` + wheel while standing: height) | `Backspace` (hold) | Abandon the current mission |

The game captures the mouse (Pointer Lock) while you play. If the browser refuses or you alt-tab, it pauses and shows a prompt.

## How it is built

TypeScript, Three.js and Vite; all audio is synthesized with Web Audio.

- **World.** The level design is data (`world/WorldMap.ts`); generators build geometry around it. Static meshes are merged per material and scatter is instanced in spatial chunks. Collision is axis-aligned boxes in a uniform grid with a 2 m navigation grid and a shared BFS flow field for pursuers.
- **Sky and weather.** A keyframed day palette bent by blended weather drives the sky shader, sun and moon, fog, exposure and shared uniforms that time-aware materials read (lit windows, lamps, wet ground, wind sway).
- **Rendering.** Bloom, a finishing pass (grade, light shafts, speed blur, vignette), pooled point lights reassigned to the nearest lamps, two-layer pooled particles, camera-relative rain and dust.
- **Simulation.** Fixed sub-steps of at most 1/60 s. Systems share one context object; the orchestrator (`game/Game.ts`) wires them and owns only phases and the frame loop.
- **Gameplay.** Missions are ordered steps with checkpoints (`missions/`); interactions go through one provider-based framework (`game/Interactions.ts`); shops are data (`game/Shops.ts`).
- **Interface.** DOM HUD and menus behind a typed contract (`ui/UiApi.ts`): minimap and pause map drawn from the same world data, shop and dialogue overlays, native `<dialog>` confirms.

### Performance

- Quality presets from **Low** to **Ultra** scale resolution, shadows, bloom, light shafts, particles, traffic, crowd size and pooled lights. Adaptive resolution steps the render scale down when frame time stays above 25 ms.
- Distant townsfolk think and animate at a third of the rate; far cars are not drawn; camps and crowds exist only near the player.
- Measured on an Intel integrated GPU at 1280×720, High preset with shadows: about 12 ms per frame.

## Project structure

```
source/mystical-western-vice/
├── index.html              # Shell: HUD + menus markup
├── vite.config.ts          # Relative base, builds into ../../games/mystical-western-vice
└── src/
    ├── main.ts             # WebGL check, staged boot
    ├── game/               # Orchestrator, context, rules, shops, wanted, save, HUD sync
    ├── world/              # Map data, generators, collision, sky and weather, props, train
    ├── characters/         # Procedural articulated rig and animation
    ├── player/             # Controller, combat, camera
    ├── npc/                # Townsfolk brain, named cast, lines
    ├── enemies/            # Hostile types, steering AI, camps
    ├── vehicles/           # Car models, driving physics, fleet, traffic
    ├── weapons/            # Weapon data, projectiles, explosives
    ├── missions/           # Mission runner, steps, story, activities, encounters
    ├── effects/            # Particles, one-shot effects, post-processing, ambience
    ├── audio/              # Music, ambience, loops and SFX
    ├── ui/                 # HUD, menus, map
    └── styles/main.css
```

## Local development

Requires Node.js 18+.

```bash
cd source/mystical-western-vice
npm install
npm run dev          # http://localhost:5199
npm run typecheck    # strict TypeScript
npm run build        # type-checks, then writes the static site to ../../games/mystical-western-vice/
npm run preview      # serves the production build
```

## Deployment (GitHub Pages)

This repository is published by GitHub Pages straight from the **`main` branch, `/` (root)**, so the built bundle is committed:

1. `npm run build` writes the production bundle to `games/mystical-western-vice/`. `base: './'` keeps every asset URL relative, so it works under the `/sergeypetrosyan-as/` project subpath.
2. Commit the updated `games/mystical-western-vice/` folder together with the source.

The workflow `.github/workflows/mystical-western-vice-build.yml` type-checks and builds the game on every change to it, and warns if the committed bundle is stale. It deliberately does **not** deploy.

## Known limitations

- **Desktop only.** It needs a keyboard, a mouse and Pointer Lock.
- **Local saves.** Progress and the arena table live in this browser's `localStorage`.
- The terrain is flat; buttes and cliffs are obstacles, not climbable ground.
- Enemies and marshals travel on foot; only traffic and one scripted truck drive.
- Vehicles return to their spawn points on load, and tuning upgrades apply to every car rather than one garage of owned cars.
- Integrated GPUs may run below 60 FPS above 1080p; adaptive resolution and the lower presets trade sharpness for frame rate.
