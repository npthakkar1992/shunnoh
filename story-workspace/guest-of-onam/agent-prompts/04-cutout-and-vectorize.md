# Agent 04: Cut-out, vectorise, rig and manifest

**Attach / give access to:** all PNGs delivered by agents 02 and 03, plus `STYLE_LOCK.png`
**Tools this agent needs:** background removal (Adobe Photoshop / Express "Remove background", or chroma-key), vectorising (Illustrator Image Trace / Adobe vectorize / vectorizer.ai), an image converter for WebP.
*Alternative: send these files to Claude in the session; it can run Adobe remove-background and vectorize directly.*

---

## Prompt (paste everything below)

You are the asset technician for an animated scroll-story website. You'll receive illustrated PNGs on flat key-colour backgrounds (`#FF00FF` magenta or `#00FF00` green). Turn them into **web-ready, animation-ready assets** and a manifest a developer can use directly.

### Step 0: Remove the Gemini app watermark
Every image has a small ✦ sparkle in the bottom-right corner. On sprites, it sits on the key colour and disappears with the background. On keyframes, skies and strips, remove it with generative fill or cropping before anything else.

### Step 1: Cut out (every sprite, strip and cloud; NOT keyframes or full skies)
- Remove the key-colour background to full transparency. Check edges at 400% zoom: **no coloured fringe/halo** (despill magenta/green edges), no leftover key pixels inside gaps (e.g. between palm fronds, inside net mesh, under crane legs).
- `s01_boat_window-frame`: the glass area becomes transparent too.
- `s01_net_mesh`: keep it semi-transparent (about 70% opacity on the mesh fill, with strands fully opaque) so water shows through.
- Trim to the content bounds + 8px padding.

### Step 2: Export rasters
For each cut-out asset:
- Master: `img/<name>.png` (full resolution, transparent)
- Web: `img/<name>.webp`, quality 85, long edge capped at **2560px** for strips and **1600px** for sprites; plus `img/<name>@1x.webp` at half that size.
- Keyframes and skies: `keyframes/<name>.webp` at 2560px, no transparency.

### Step 3: Vectorise (only this list)
These need SVG so they can be rigged or kept razor-sharp. Everything else stays raster.

| Source | Why | SVG requirements |
|--------|-----|------------------|
| `s01_river_hyacinth-flower_01…03` | flowers nod | ≤ 12 colours; group `id="stem"` and `id="bloom"` |
| `s01_river_hyacinth-leaf_01…04` | leaves sway | ≤ 8 colours |
| `s01_port_crane-base`, `s01_port_crane-boom` | boom swings, trolley slides | ≤ 10 colours; in the boom, separate group `id="trolley"` and `id="cables"` |
| `s01_net_beam-and-frame` | net dips | ≤ 8 colours; group `id="beam"`, `id="poles"` |
| `s01_net_silhouette-far_01…03` | crisp at any size | 1–2 colours |
| `s01_net_counterweights` | stones swing | group per rope: `id="rope-1"`, `id="rope-2"`, … |
| `s01_port_container_01…05`, `s01_port_candy_01…05` | flip between container and candy | ≤ 8 colours; same viewBox size for each container/candy pair |

SVG rules: simplify paths (target **< 150 KB per file**, ideally < 60 KB), no embedded rasters, no fonts, `viewBox` set, no fixed width/height, clean IDs (lowercase, hyphens). If style A (painted gouache) loses too much texture when traced, keep the PNG as the visible layer and deliver the SVG anyway; note it in the manifest.

### Step 4: Pivot points (rigging)
For each part that rotates or swings, record the **pivot point** as normalised coordinates (0–1 from the top-left of the trimmed image):
- crane boom → where it joins the crane base
- net beam-and-frame → the pivot on the platform
- net mesh → the four corner attachment points (list all four)
- hyacinth flower → base of the stem
- palms / old trees → base of the trunk
- counterweight ropes → top of each rope
- fishermen, people → feet centre

### Step 5: manifest.json
One entry per final asset:
```json
{
  "file": "img/s01_net_beam-and-frame.webp",
  "svg": "svg/s01_net_beam-and-frame.svg",
  "group": "nets",
  "layer": "near",
  "width": 1600, "height": 900,
  "pivot": { "x": 0.18, "y": 0.72 },
  "attach": { "mesh-corners": [[0.62,0.40],[0.95,0.38],[0.97,0.70],[0.66,0.74]] },
  "notes": ""
}
```
`layer` is one of: `sky`, `cloud`, `far`, `mid`, `near`, `water`, `fg`, `ui`. Use the file name to decide (strips: `far-bank` = far, `mid-bank`/`port-skyline` = mid, `mangrove-bank`/`nets-shore` = near; sprites default to `near`, door panels and window frame = `ui`).

### Deliver
```
assets/s01/img/        .png masters + .webp + @1x.webp
assets/s01/svg/
assets/s01/keyframes/
assets/s01/manifest.json
assets/s01/qa-notes.txt   (fringing you couldn't fix, files over size, SVGs that look worse than the PNG)
```
