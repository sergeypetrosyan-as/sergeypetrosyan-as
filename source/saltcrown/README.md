# SALTCROWN

A 3D pirate naval combat game. Built with Three.js, TypeScript, GLSL and Web Audio; every model, texture and sound is generated in code.

```
npm --prefix source/saltcrown run dev       # http://localhost:5280
npm --prefix source/saltcrown test          # headless voyage checks
npm --prefix source/saltcrown run build     # writes games/saltcrown/
```

## Layout

| Folder | What is in it |
|---|---|
| `src/sim/` | Rules with no DOM or Three.js: waves, sailing and buoyancy, gunnery and damage, captains, weather, economy, quests. Fixed 60 Hz steps, seeded randomness. |
| `src/render/` | Ocean, sky and clouds, ships, islands, particles, cameras, post-processing. |
| `src/audio/` | Synthesised sound. |
| `src/ui/` | HUD, menus and sea chart. |

`src/sim/waves.ts` is the single source of the sea surface: the hulls float on it and the ocean shader is fed from it.

## Playing

`A`/`D` steer, `W`/`S` set sail, `Q`/`E` trim by hand (`T` returns it to the crew), `X` anchor, mouse to aim, `Space` or click to fire, `1`–`4` shot, right mouse spyglass, `C` camera, `F` port or dig, `B` board, `R` repair, `M` chart, `Tab` log, `Esc` pause.

## Rendering

Each frame draws the sky panorama, a planar mirror pass, the solid scene, the ocean (refracting the solid pass and sampling the sun's shadow map and the cloud field) and the particles, then composites: ambient occlusion and light shafts from depth, bloom, depth of field on the title, cinematic and spyglass views, edge anti-aliasing, tone mapping and grading. Quality presets in `src/render/renderer.ts` (`QUALITY`) switch these off from the top down; Low runs without shadows, mirror pass, occlusion or soft particles.

## Limits

- WebGL2 only; there is no WebGPU path.
- Reflections are a planar mirror pass plus the sky panorama, not screen-space. Shadows are one texel-snapped map around the camera, not cascades. Fog and light shafts are screen-space, not volumetric. There is no motion blur.
- Hull damage is shot holes, splinters, fire and whole masts falling; hulls do not break apart and rigging has no physics of its own.
- Buoyancy samples fifteen points of each hull; it is not a full displacement solve.
- Landing parties and the cave are not explorable on foot.
- No gamepad support.
