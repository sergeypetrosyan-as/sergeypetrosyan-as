---
paths:
  - "design/**"
  - "tools/**"
---

# Design system and artwork

`design/19_mystical-western/README.md` defines the palette, type and motifs; `tools/profile-art/README.md` defines the image pipeline.

- Colours come from `palette.mjs`. After changing it, run `node design/19_mystical-western/build-tokens.mjs`. Games import both modules, so a palette change means rebuilding every game that uses it.
- The `.d.mts` files are written by hand: update them with the `.mjs` they describe.
- A card scene has one main motion, a first frame that works as a still, and a last frame that flows into the first.
- Text rasterises differently per platform, so a full `npm run build` in `profile-art` changes images you did not touch. Generate only the group you need (`node src/build.mjs hero|footer|static|cards|posters`) and keep only the files you meant to change.
