# Agent prompts: Fold 1 asset production

Each prompt file is **self-contained**: paste the whole file into a fresh agent with the listed attachments. The agents don't need to know about each other.

## Run order

```
01 Style frames (Gemini) ──► YOU PICK A STYLE ──► 02 Scenery (Gemini) ─┐
                                                 03 Sprites (Gemini) ──┼─► 04 Cutout + vectorize ─► hand back to Claude
                                    05 Audio (any research agent) ─────┘   (can run anytime, in parallel)
```

1. **01-style-frames.md**: run first, alone. It gives you 4 frames in 2 styles. Pick one (or a mix). Save the winner as `STYLE_LOCK.png` in `assets/s01/_style/`.
2. Paste the chosen style paragraph (A or B, at the top of 01) into `{{STYLE_LOCK}}` in prompts 02 and 03. Attach `STYLE_LOCK.png` to both.
3. **02** and **03** can run as parallel agents. 03 is long; split it across 2–3 agents by group (City / River / Port / Nets) if you like. Each group is self-contained.
4. **04** takes everything from 02 + 03. *I can also do this step myself here with the Adobe tools in this session (background removal + vectorize). Your call.*
5. **05** can run at any time.

## Which model gets which prompt

**Decided 2026-11-18:** Style A (gouache). The style frames came from the Gemini app. **From now on, generate in AI Studio** (Gemini 3 Pro Image, output resolution 2K+). Its sprites matched the gouache keyframes as well as the app's did, with no watermark and no session limits. See `06-s01-asset-review-and-reruns.md`.

| Prompt | Model | Where to run it | Attach |
|--------|-------|-----------------|--------|
| **01** Style frames | Nano Banana Pro | ✅ done | — |
| **02** Scenery + keyframes | **Nano Banana Pro** | Gemini app, Pro model. One chat per Part (keyframes / strips / sky). One file per turn | Both `STYLE_LOCK_*.png` + only the 1–3 graded refs named in that row |
| **03** Sprites | **Nano Banana Pro** | Gemini app, Pro model. 2–3 chats in parallel, split by group (City+Boat / River+Birds / Port+Nets). One sprite per turn | Both `STYLE_LOCK_*.png` + the graded refs listed for that group |
| Fix-ups after 02/03 | **Nano Banana** (Flash) | Gemini app, Fast model | The image to fix + both `STYLE_LOCK_*.png`. Small edits only ("remove the flower", "flip to face left", "make the key colour flat") |
| **04** Cut-out + vectorise | **Not Gemini.** Claude (this session) with your Adobe connector, *or* Illustrator | here | The delivered PNGs |
| **05** Audio sourcing | **Gemini Pro** (text model, Deep Research on) or ChatGPT with search | Gemini app | Nothing; the prompt is enough |

Why AI Studio over the Gemini app for 01–03: it lets you choose aspect ratio and 4K, and its images don't carry the app's visible watermark. The app works, but you'll get smaller, square-ish outputs.

Why not plain Nano Banana for the main work: it's faster and cheaper but drifts in style across many images. Use it only for touch-ups once the style is locked.

**Rule for every Gemini chat:** one asset per turn. If a result drifts from the style, don't argue with it in the same chat. Start a fresh turn with `STYLE_LOCK.png` re-attached.

## The photos to attach: `references/s01-arriving-by-water/graded/`
**Always attach from `graded/`, never from `original/`.** All 9 are colour-corrected through your Adobe connector with the same settings: Adobe automatic tone, then shadows +15, highlights −15, slightly warmer, vibrance +22. ref06 and ref07 also had a teal cast neutralised. `before-after.jpg` in the same folder shows every pair side by side.

- GPS location is removed from both folders, so they're safe to upload. Your original HEICs on the Desktop still contain it.
- Logos and signage are still visible in the photos (Water Metro, High Court, MSC). The prompts already tell Gemini not to copy them.

## The style images (in `assets/s01/_style/`)
- `STYLE_LOCK_overcast.png`: the gouache hyacinth/mangrove frame (silver light)
- `STYLE_LOCK_clear.png`: the gouache nets/port frame (clearing, warm light)

Both come from the Gemini app run, with the ✦ watermark cropped out so Gemini doesn't learn to paint it into new images. Attach **both, first, in every chat** for 02, 03 and fix-ups. Together they show the same brush in both of Fold 1's lights, which an overcast-only or clear-only reference can't. The uncropped originals are kept alongside as `s01_style-A_*_gemini-app.webp`.

## Where things go

```
guest-of-onam/assets/s01/
  _style/       STYLE_LOCK.png + style frames
  _source/      raw generations as delivered (chroma backgrounds)
  keyframes/    full-scene beat compositions (layout guides)
  img/          final transparent .webp (+ .png masters)
  svg/          vectorised, rigged parts
  audio/        final sound files
  manifest.json one entry per final asset (spec in 04)
```

**Naming:** `s01_<group>_<name>_<nn>.<ext>`, lowercase, hyphens inside names.
Example: `s01_river_hyacinth-clump_03.png`.

## What I need back to build Fold 1
- [ ] `STYLE_LOCK.png` + which style you chose
- [ ] Everything in `img/`, `svg/`, `keyframes/`, `audio/`
- [ ] `manifest.json`
- [ ] Any notes on what you liked or disliked in the generations
