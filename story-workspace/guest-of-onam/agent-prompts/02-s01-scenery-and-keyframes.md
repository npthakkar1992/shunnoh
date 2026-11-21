# Agent 02: Fold 1 scenery strips + beat keyframes (Gemini Pro image)

**Run in:** Gemini app (Pro model, image creation), one chat per Part.
**Attach first, every turn:** `STYLE_LOCK_overcast.png` + `STYLE_LOCK_clear.png` (from `assets/s01/_style/`). Then add only the 1–3 graded photos the row's "Reference photos" column names, from `references/s01-arriving-by-water/graded/`. Too many photos at once dilutes the style.
**Before pasting:** replace `{{STYLE_LOCK}}` with paragraph A from 01.
**Watermark:** the app puts a small ✦ in the bottom-right corner. Leave it; Claude removes it in step 04.

---

## Prompt (paste everything below)

You are producing illustration assets for a scroll-story website, **"The Guest of Onam"** (Kerala, India, during the Onam festival). Section 1, "Arriving by water", is a sideways voyage: the reader rides a Kochi Water Metro boat while the world scrolls past. Assets are layered at different depths and moved in code, so **they must be separate, clean, and consistent**.

**Style (mandatory for every image):** {{STYLE_LOCK}}

**Story of the section, in order:** (1) busy Kochi city at Onam: sale banners, sadya boards, men in white mundu, women in white sarees with jasmine in their hair, auto-rickshaws → (2) the boat doors close and the city falls silent → (3) a river under silver post-monsoon overcast with rafts of water hyacinth (pale lilac flowers) → (4) old trees and coconut palms leaning so low they touch their reflections; resort lawns sloping to the water; clouds start to thin → (5) the river turns, revealing a giant container port: towering cranes, cargo ships, containers so small by comparison they look like candy → (6) under clearing warm sky, the Chinese fishing nets of Fort Kochi line the shore: you have arrived.

The light changes across the section: **silver overcast (beats 1–3) → thinning cloud (4) → clear warm afternoon (5–6).**

### Part 1: Beat keyframes (layout guides)
Full, finished compositions, one per beat, showing the whole scene as the reader would see it. Leave the **upper third calm** for headline text. Aspect **16:9, 4K**.

| File | Beat | Light | Reference photos |
|------|------|-------|------------------|
| `s01_key_01-city.png` | Kochi street at Onam, seen from the jetty | overcast | ref01 |
| `s01_key_02-doors.png` | Inside the boat: two sliding doors almost closed, a sliver of city between them | overcast, interior | ref01 |
| `s01_key_03-hyacinth.png` | Boat's bow parting hyacinth rafts | silver overcast | ref02 |
| `s01_key_04-trees.png` | Leaning trees/palms with mirror reflections, a resort lawn | thinning cloud | ref03, ref02 |
| `s01_key_05-port.png` | Port reveal: cranes and ships huge, our boat small | clearing | ref04, ref05 |
| `s01_key_06-nets.png` | Row of Chinese nets; hero net in front, dipping | clear warm afternoon | ref05–ref08 |

### Part 2: Horizontal scenery strips (for parallax)
Long horizontal bands that sit at a specific depth. Each strip contains **only the land/structures**. The sky above and the water below must be a **flat solid key colour** so they can be removed. Aspect **21:9, 4K**. Left and right edges should fade or end naturally so strips can be placed one after another.

| File | Content | Light | Key colour |
|------|---------|-------|------------|
| `s01_strip_city-skyline.png` | Low Kochi skyline by the water: tiled roofs, an old apartment block, a jetty shed, Onam lights/flags | overcast | `#00FF00` |
| `s01_strip_far-bank-overcast.png` | Distant flat green bank, a thin line of trees, very low contrast | overcast | `#FF00FF` |
| `s01_strip_far-bank-clear.png` | Same bank, warmer and clearer | clear | `#FF00FF` |
| `s01_strip_mid-bank-trees.png` | Mid-distance bank with large old trees and leaning palms bending over the water; a resort lawn with a few loungers | thinning cloud | `#FF00FF` |
| `s01_strip_mangrove-bank.png` | Near bank of mangroves with arched roots at the waterline | overcast | `#FF00FF` |
| `s01_strip_port-skyline.png` | Container port silhouette: 4–5 cranes, 2 cargo ships, container stacks; **no brand names or letters** | clearing | `#00FF00` |
| `s01_strip_nets-shore.png` | Shoreline of 5–7 Chinese nets on wooden platforms, rocks, trees on the right | clear warm | `#00FF00` |

### Part 3: Sky and clouds
- `s01_sky_overcast.png` and `s01_sky_clear.png`: full-frame sky only (no land), 16:9 4K, painted in style. Used as backdrops that crossfade.
- `s01_cloud_overcast_01…05.png`: individual cloud shapes, varied sizes, on flat `#00FF00`. 1:1 or 3:2, 2K.
- `s01_cloud_fair_01…05.png`: lighter, fluffier fair-weather clouds, on flat `#00FF00`.

### Composition (keyframes)
Build every keyframe from **clearly separated depth planes**: far bank, mid bank, water and a foreground band (e.g. hyacinth), with a calm, open area in the centre or upper third. Each plane will later become its own parallax layer, so avoid elements that overlap across planes. Keep the painterly gouache detail of the style images; only the layout should be this clean.

### Accuracy (Chinese nets)
The counterweight stones hang on ropes at the **landward/platform end** of the beam, never from the tip of the seaward boom over the water. The net is pale and see-through.

### Rules for every image
- **No text, letters, numbers, logos, brand names or watermarks.** The real photos show "MSC", "Water Metro" and "High Court" signage; do NOT reproduce them.
- Key-colour backgrounds must be **perfectly flat and uniform** (no gradient, texture, grain or shadow on the key colour), and the key colour must not appear inside the subject.
- No drop shadows cast onto the key-colour background.
- Consistent light from the upper left across all images.
- Horizon line at the same height (about 62% from the top) in all strips and keyframes, so layers align.
- Generate at the highest resolution available.

### Deliver
All files named exactly as above, plus a short `notes.txt` listing any file you regenerated more than 3 times or are unhappy with.
