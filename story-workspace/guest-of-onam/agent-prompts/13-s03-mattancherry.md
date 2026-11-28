# AI Studio: Mattancherry, Jew Town (Section 03)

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

Photo references from `references/s03-mattancherry/graded/`:
5. `ref01_bazaar-road-godowns.jpg`: the godown street
6. `ref02_old-warehouse.jpg`: an old warehouse front
7. `ref03_palace-exterior.jpg`: Mattancherry Palace
8. `ref05_palace-mural-corridor.jpg`: the palace's mural corridor
9. `ref06_synagogue-clock-tower.jpg`: the synagogue clock tower lane
10. `ref07_synagogue-interior.jpg`: synagogue interior
11. `ref08_synagogue-tiles.jpg`: the blue-and-white tiles
12. `ref09_jew-town-lane-dusk.jpg`: Jew Town lane
13. `ref10_antique-shopfront.jpg`: antique shopfront

### Chat B (cut-outs): attach
1. `STYLE_LOCK_overcast.png`  2. `STYLE_LOCK_clear.png`  3. `s01_key_01-city.png`
plus from `references/s03-mattancherry/graded/`: `ref11_antique-figures.jpg`, `ref12_masks-wall.jpg`

### How to run it
1. Paste the part with its images. Gemini makes the **first item only**.
2. Check it ("Reject if" below), then reply **`next`**, or **`redo: <what's wrong>`**.
3. In the cut-outs chat, change the aspect ratio in settings **before** typing `next` when an item says so.
4. Save each image with the exact file name shown into **`ready assets/s03/`** (create the folder).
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

**This section: Mattancherry, Jew Town.** From Fort Kochi the road runs into Mattancherry, where the past lives in the present. The lanes still smell of the spices that built the place: old godowns still in business, the air thick with pepper, ginger and cardamom. The town grew around the king's palace, now a museum. At the end of the lane stands the country's oldest active synagogue: hand-painted tiles, golden crowns and copper plates. At dusk, past the clock tower, a corridor of antique shops: carved animal faces, masks, brass lamps, wooden chests, ceramic jars.

**Light for this section:** humid afternoon just after rain (wet stones, soft light) for S1–S4; dusk with warm shop light and lanterns for S5–S6.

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

**S1 — `s03_key_01-spice-road.png` — The lanes still smell of spice**  
A street of tall old godowns with wooden shutters and faded yellow and white walls; at the open doors, jute sacks of spices stacked high and heaps of black pepper, dried ginger and green cardamom spread on mats; a wooden handcart; wet road, soft light. References: attachments 5, 6.
*Added in code, leave out:* the drifting spice haze.

**S2 — `s03_key_02-palace.png` — The town built around the palace**  
Mattancherry Palace: a white two-storey Kerala building with a steep tiled roof and small windows, a lawn with rain puddles, the ornate arched gateway beside it, big trees, soft light after rain. References: attachment 7.

**S3 — `s03_key_03-palace-murals.png` — Inside the palace**  
A palace corridor with warm ochre walls covered in old Kerala murals (paint them as soft, flowing figures and patterns, nothing legible), heavy wooden window shutters open to green outside, polished floor. References: attachment 8.

**S4 — `s03_key_04-synagogue.png` — The oldest active synagogue in the country**  
The interior of the Paradesi Synagogue: a floor of blue-and-white hand-painted Chinese tiles, many glass chandeliers and coloured glass lamps hanging from the ceiling, a brass rail around the central raised platform, a gilded ark at the far wall, soft daylight from tall windows. References: attachments 10, 11.
*Added in code, leave out:* the glimmer on the hanging lamps.

**S5 — `s03_key_05-clock-tower-dusk.png` — At dusk, glance up at the clock tower**  
Synagogue Lane at dusk: looking up the narrow lane to the white clock tower with its tiled cap, old houses on both sides with lanterns just lit, wet paving reflecting the warm light, a deep blue sky. References: attachments 9, 12.

**S6 — `s03_key_06-antique-corridor.png` — A corridor of antique shops**  
A corridor of antique shops at dusk: open fronts crowded with carved wooden masks, carved animal faces, clusters of brass lamps hanging, wooden chests, big ceramic jars and painted figures, warm light spilling onto the wet street. References: attachment 13.
*Added in code, leave out:* a few hanging brass lamps that sway, and the small objects listed in the cut-outs.

**Start with S1 only.** After each image, wait for me to reply `next` or `redo`.

---

# PART 2B: paste into Chat B (cut-outs)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

These are the **separate moving elements for the section "Mattancherry, Jew Town"**. Each one will be cut out of its background and animated in code over the painted scenes.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first three attached images exactly** (two style frames and one finished scene from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

## Rules for every cut-out (no exceptions)
1. **Exactly one object, isolated.** No scenery, water, sky, ground, horizon or shadow, and never reuse an earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, vignette or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. Facing and pose exactly as described (the code relies on it).
5. Same gouache style, brush and light as the scenes. No text, letters or logos.

## The cut-outs (one per turn; wait for `next`)

**C1 — `s03_sp_mask.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A carved and painted wooden Kerala mask (Kathakali-style face, green face paint, red lips, ornate headdress), facing the viewer.

**C2 — `s03_sp_animal-face.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A carved wooden elephant head wall-hanging, painted in faded colours, facing the viewer.

**C3 — `s03_sp_brass-lamps.png` — aspect 9:16 — key colour magenta `#FF00FF`**  
A cluster of three brass hanging oil lamps on chains, hanging straight down, chains running to the top of the frame.

**C4 — `s03_sp_ceramic-jar.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A large old glazed ceramic storage jar (bharani), brown-green glaze, front view.

**C5 — `s03_sp_wooden-chest.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
An old wooden chest with brass corner fittings, three-quarter view.

**Start with C1 only.** After each image, wait for me to reply `next` or `redo`.
