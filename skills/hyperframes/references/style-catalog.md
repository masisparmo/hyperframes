# Style Gallery — 51 animation styles, 14 video types

The person picks by eye, you build from numbers. Each style has a sample video in the **Style Gallery**, **http://styleanimasi.isparmo.com**, and a recipe measured from that sample in this skill. The skill never needs the gallery to be reachable.

```bash
node "<SKILLS>/hyperframes/scripts/style.mjs" --types          # video types and their styles
node "<SKILLS>/hyperframes/scripts/style.mjs" --type promo     # one type: script structure + styles
node "<SKILLS>/hyperframes/scripts/style.mjs" papercut         # one recipe, by name or number
node "<SKILLS>/hyperframes/scripts/style.mjs" --list           # all styles, one line each
```

## Choosing

1. **The person named a style or a number** ("pakai papercut", "style nomor 24", or the gallery's own prompt "Buat video pakai style-gallery no. 24 (papercut)"): take it. Names such as `kurzgesagt`, `zach-d-films`, `dan-koe` and `minecraft` still work; in what you write and deliver, use the neutral name the script prints. `kinetic-typography` is two styles: ask which, 5 (dark) or 34 (colour fields).
2. **No style named, and no brand, `DESIGN.md` or reference video:** settle the video type from the material, then offer **three** styles that suit it, different from each other, your pick first with the reason in one clause, and the gallery link to see them move. This goes in the same message as the storylines, not as an extra stop. They may also ask for a style of their own: the catalogue is a help, not a limit.
3. **A brand or reference video exists:** it decides colour and type. A catalogue style can still give the way of drawing and moving.
4. They asked for no stops: take your pick and say which.

The video type gives the script its order and shares (`script-approval.md`); `story.md` still decides what the story is.

## Using a recipe

- Write it to `STYLE.md` (`video-reference.md` §3) with **Dasar** `katalog no. <n>`, then change what the topic or brand needs: usually the accent, sometimes the ground. Then `SPEC.md`.
- The samples are 9:16, but any style works in any shape: the platform decides (`output-format.md`). Sizes are for a 1080-wide vertical frame. For 1920×1080 keep title sizes and lay the scene out wide, not a vertical column in the middle.
- **Fill the frame.** The gallery samples of styles 1 to 11 are small text blocks in the middle of an empty screen: take their palette and manner, not that layout. The subject takes at least half of the frame height, and no text is under 34 px.
- Titles sit on a quiet area, never across trees, blocks or a moving object. Captions keep clear of the app's buttons (`types/vertical.md`).
- "12 poses a second" means stepped motion: `ease: "steps(n)"`, or round the time before drawing.
- All randomness is seeded; nothing depends on the previous frame (`SKILL.md`, Contract).
- `dibangun khusus` (stick-figure, kartun-3d, map-route, breakdown, low-poly, dunia-balok, vektor-antariksa, pohon-garis): made in the gallery by another engine. Here they are built by hand, so say before starting that it takes longer and will not look identical, and offer the nearest ready style: kartun-garis, flat-kartun, peta-perjalanan, isometrik-garis, diorama-lowpoly, voxel-blok, flat-sains, or minimalistic-graphics. Read `types/3d.md` or `types/character.md` first, and prove one still before the rest.
- `berat` styles render slowly: build and check a 3 to 5 second part first.

A font marked "see add-font" is not bundled. Once the project exists:

```bash
node "<SKILLS>/hyperframes/scripts/add-font.mjs" "Patrick Hand" --project <dir>
```

Paste the printed `@font-face` into every file that uses it (Patrick Hand, Anton, Bangers, Press Start 2P, Silkscreen: free under the Open Font License).

## Not copies

A style is a way of drawing. Never reproduce a channel's, game's or maker's characters, logo, textures or name, and do not say the film is "by" or "from" them.
