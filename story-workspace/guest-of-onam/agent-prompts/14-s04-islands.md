# AI Studio: The Islands of Kochi (Section 04)

Part 1 is for you (setup). **Part 2A** (the scenes) and **Part 2B** (the cut-outs) are pasted into **two separate AI Studio chats**: mixing them is what made scenery leak into cut-outs last time.

---

# PART 1: Setup (for you, not for Gemini)

### Run settings
- **Model:** Gemini 3 Pro Image (Nano Banana Pro).
- **Output resolution: 2K** (4K for the scenes if offered).
- **Aspect ratio:** **16:9** in the scenes chat; per item in the cut-outs chat (most are 1:1).
- Everything else at defaults.

### Chat A (scenes): attach these in the first message
Style anchors, the same for every section:
1. `assets/s01/_style/STYLE_LOCK_overcast.png`
2. `assets/s01/_style/STYLE_LOCK_clear.png`
3. `assets/s01/keyframes/s01_key_01-city.png`
4. `assets/s01/keyframes/s01_key_06-nets.png`

Photo references from `references/s04-islands/graded/`:
5. `ref01_flooded-fields.jpg`: flooded paddy fields
6. `ref02_hyacinth-mangroves.jpg`: hyacinth and mangroves
7. `ref03_bund-road-cyclist.jpg`: the paved bund with water on both sides
8. `ref04_bund-path-tree.jpg`: a bund path with a lone tree
9. `ref05_brunch-sail.jpg`: a sail through the trees at brunch
10. `ref06_brunch-table-backwater.jpg`: the brunch table by the water
11. `ref07_inland-chinese-nets.jpg`: inland Chinese nets in the fields
12. `ref09_village-on-water.jpg`: a village house on the water
13. `ref10_dawn-canoe.jpg`: a canoe at dawn

### Chat B (cut-outs): attach
1. `STYLE_LOCK_overcast.png`  2. `STYLE_LOCK_clear.png`  3. `s01_key_01-city.png`
plus from `references/s04-islands/graded/`: `ref03_bund-road-cyclist.jpg`, `ref05_brunch-sail.jpg`, `ref10_dawn-canoe.jpg`

### How to run it
1. Paste the part with its images. Gemini makes the **first item only**.
2. Check it ("Reject if" below), then reply **`next`**, or **`redo: <what's wrong>`**.
3. In the cut-outs chat, change the aspect ratio in settings **before** typing `next` when an item says so.
4. Save each image with the exact file name shown into **`ready assets/s04/`** (create the folder).
5. If an image drifts from the style, start a fresh turn with the four style anchors re-attached rather than arguing in the same chat.

### Reject if (reply `redo`)
- It looks like a photo, a 3D render, or a different illustrator's hand from the anchors.
- Any text, letters, numbers or logos.
- A real person's face copied from a photo.
- Something listed under "added in code" is painted into the scene.
- (Cut-outs) the background isn't one flat key colour, scenery leaks in, or the object is cropped.

---

# PART 2A: paste into Chat A (scenes)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

**This section: The Islands of Kochi.** Leave the city behind and Kochi loosens into water. The landscape turns green and the roads taper into bunds, thin raised strips of earth through flooded fields, water pressing from both sides (the trail rides them on bicycles). Brunch at a countryside resort under a canopy of trees, sails drifting past. The fields are farmed for paddy and prawns in rotation. Most striking is the silence: the fishing villages seem deserted by midday, because their life happens before dawn, when the boats push out and nets are cast.

**Light for this section:** bright, washed post-monsoon midday with big white clouds for S1–S5; deep blue pre-dawn for S6.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first four attached images exactly** (two style frames and two finished scenes from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

The other attached photos are **references for what things look like**. Take shapes, structure, colours and arrangement from them, never their exact framing or anyone's face.

## Rules for every scene (no exceptions)
1. **Aspect 16:9, wide.** Keep the main subject inside the **middle 60% of the width**: the page shows each scene through a near-square window and slowly pans across it, so the sides must be calm continuation (more street, more water, more sky), never the only place something important happens.
2. **The photos are references for what the place looks like** (buildings, boats, light, colours, how things are arranged). Don't copy a photo's framing slavishly, and **never copy a real person's face**: people are small, simplified gouache figures, never portraits.
3. **No text anywhere:** no letters, numbers, writing on signs, banners or boats, no logos, no watermarks. Signboards and banners are blank or carry abstract painted marks.
4. **Leave out what is "added in code"** for that scene (listed per scene). Those elements are painted separately and move on the page; if they are also in the scene, they appear twice.
5. One scene per turn. Never reuse an earlier image in this chat as the background of a new one: every scene is its own place.
6. Same hand, palette and level of detail across all scenes in this chat.

## The scenes (one per turn; wait for `next`)

**S1 — `s04_key_01-green.png` — The landscape turns green**  
Wide flooded fields with young paddy and floating water hyacinth, clumps of mangrove and lines of coconut palms, mirror-still water, big white clouds. References: attachments 5, 6.

**S2 — `s04_key_02-bund-road.png` — A ribbon of earth, water on both sides**  
A narrow paved bund road running straight into the distance, raised just above water on both sides, a low wall on one side, coconut palms and a single leaning tree, bright midday. References: attachments 7, 8.
*Added in code, leave out:* the cyclist riding along the bund.

**S3 — `s04_key_03-brunch.png` — Brunch under the trees, sails drifting past**  
Under a canopy of old trees at a backwater resort: a round table with coffee, fruit and a small vase of flowers in the dappled shade, the wide bright water beyond, a far shore of palms. References: attachments 9, 10.
*Added in code, leave out:* the sailboats drifting across the water.

**S4 — `s04_key_04-fields-nets.png` — Paddy and prawns in rotation**  
Flooded prawn fields divided by low bunds, with small inland Chinese nets on stilts and poles standing in the water, coconut palms around, soft clouds. References: attachment 11.

**S5 — `s04_key_05-silent-village.png` — Deserted by midday**  
A quiet fishing village at midday: a wooden canoe pulled up among water hyacinth, a small house on the water's edge, nets hung to dry on poles, no people, heavy stillness. References: attachment 12.

**S6 — `s04_key_06-before-dawn.png` — Their life happens before dawn**  
The same kind of backwater before dawn: deep blue sky with a thin pale band at the horizon, still water, the dark shapes of palms and a far shore. References: attachment 13.
*Added in code, leave out:* the fishermen and canoes (they push out in code).

**Start with S1 only.** After each image, wait for me to reply `next` or `redo`.

---

# PART 2B: paste into Chat B (cut-outs)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

These are the **separate moving elements for the section "The Islands of Kochi"**. Each one will be cut out of its background and animated in code over the painted scenes.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first three attached images exactly** (two style frames and one finished scene from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

## Rules for every cut-out (no exceptions)
1. **Exactly one object, isolated.** No scenery, water, sky, ground, horizon or shadow, and never reuse an earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, vignette or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. Facing and pose exactly as described (the code relies on it).
5. Same gouache style, brush and light as the scenes. No text, letters or logos.

## The cut-outs (one per turn; wait for `next`)

**C1 — `s04_sp_cyclist.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A young man riding an old black bicycle, **exactly side-on, facing right**, relaxed, shirt and shorts.

**C2 — `s04_sp_sailboat.png` — aspect 1:1 — key colour green `#00FF00`**  
A small sailboat with one tall triangular sail in faded white, red and navy panels, seen side-on, sail filled, a tiny figure at the tiller.

**C3 — `s04_sp_fisherman-casting.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A fisherman standing in a narrow canoe, mid-throw of a round cast net (the net opening in the air), **side-on, canoe pointing right**, painted in pre-dawn blue with a faint warm rim light.

**C4 — `s04_sp_egret.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A white egret in flight, **side-on, facing left**, wings raised.

**C5 — `s04_sp_egret-down.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
**The same egret**, same size and facing, wings **down** below the body (second frame of the flap).

**Start with C1 only.** After each image, wait for me to reply `next` or `redo`.
