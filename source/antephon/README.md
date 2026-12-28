# ANTEPHON

A first-person psychological horror game. A salt monastery gives back every sound you make, in the same place, fourteen seconds later. Then it starts giving back sounds you have not made yet.

A scripted run that knows the way and never dies takes about ten minutes. A first visit should take a good deal longer, perhaps 30 to 45 minutes, but no one has timed that. Three endings, one of them hidden. Wear headphones.

## Run it

Development, with hot reload, on <http://localhost:5270>:

```
npm --prefix source/antephon install
npm --prefix source/antephon run dev
```

Production build, written to `games/antephon/`:

```
npm --prefix source/antephon run build
npm --prefix source/antephon run preview
```

The built game must be served over HTTP; opening `index.html` from disk will not work.

It needs a desktop browser with WebGL 2, a keyboard and a mouse. Everything is generated while loading, which takes about 7 to 15 seconds.

## Controls

All keys can be changed in Settings.

| Action | Default |
|---|---|
| Move | W A S D |
| Look | Mouse |
| Knock with the hammer | Left click |
| Stop your ears | Hold right click |
| Use, read, hold to draw a stop | E |
| Go quietly | Hold C |
| Run | Hold Shift |
| Shutter the lamp | F |
| Papers | J |
| Pause, skip the opening | Esc |

Progress saves at each checkpoint in `localStorage` (`antephon.save`, `antephon.meta`, `antephon.settings`).

## Options worth knowing

- **The house is: Merciful / Just / Strict** changes how well things hear and how long you have to pay a debt.
- **Balanced hearing** restores the left ear. **Sound captions** name each sound and its side.
- **Quality** and **Adaptive resolution** trade sharpness for speed.
- Head movement and camera shake start at zero when the system asks for reduced motion.

## Where things are

| Folder | Holds |
|---|---|
| `src/world` | The place: one distance field that is meshed, lit, walked on, heard through and navigated |
| `src/render` | Materials, post-processing, sculpted bodies |
| `src/audio` | Synthesis and the 3D sound engine |
| `src/game` | Player, sound returns, creatures, chapters, scenes, all text (`story.ts`) |
| `src/ui` | Menus, captions, prompts |

`GAME_DESIGN_DOCUMENT.md` explains the design and contains full spoilers. `DEVELOPMENT_LOG.md` records what is finished, how it was tested and what is not done.
