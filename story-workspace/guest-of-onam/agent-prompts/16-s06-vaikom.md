# AI Studio: Vaikom (Section 06)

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

Photo references from `references/s06-vaikom/graded/`:
5. `ref01_paddy-fields.jpg`: paddy fields
6. `ref02_temple-gatehouse.jpg`: the gatehouse with lamp towers
7. `ref03_inner-corridor-lamps.jpg`: the corridor with lamps
8. `ref04_courtyard.jpg`: the sandy courtyard
9. `ref05_shrine-roof.jpg`: the shrine's tiered roof
10. `ref06_procession-video.jpg`: the circling procession
11. `ref07_annadanam-hall.jpg`: the annadanam hall

### Chat B (cut-outs): attach
1. `STYLE_LOCK_overcast.png`  2. `STYLE_LOCK_clear.png`  3. `s01_key_01-city.png`

### How to run it
1. Paste the part with its images. Gemini makes the **first item only**.
2. Check it ("Reject if" below), then reply **`next`**, or **`redo: <what's wrong>`**.
3. In the cut-outs chat, change the aspect ratio in settings **before** typing `next` when an item says so.
4. Save each image with the exact file name shown into **`ready assets/s06/`** (create the folder).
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

**This section: Vaikom.** A temple revered by devotees of both Shiva and Vishnu, so old it blurs myth and history. An hour from Kochi, past paddy fields and backwater bridges. Men play drums and shehnai at the gate; inside, the courtyard and the shrine raised among lamps. Three times a day the temple closes: musicians circle the temple with a long line of devotees behind, round and round, then the sanctum is closed slowly, step by step, so grand it feels like a festival. By midday everyone gathers for the annadanam, a full meal on a banana leaf.

**Light for this section:** bright, warm late morning to midday, clean blue sky with white clouds; dim, lamp-lit inside the shrine area (S3, S5).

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

**S1 — `s06_key_01-road.png` — Past paddy fields and backwater bridges**  
A road running between bright green paddy fields, a low backwater bridge ahead, coconut palms, wide clean sky. References: attachment 5.

**S2 — `s06_key_02-gate.png` — Drums and shehnai at the gate**  
The temple gatehouse with its sloping tiled roofs and white pillars, two tall brass lamp towers (deepasthambham) standing either side, musicians in white mundu with drums and a shehnai at the gate, devotees entering. References: attachment 6.

**S3 — `s06_key_03-shrine.png` — The shrine stands tall, raised among the diyas**  
Inside the courtyard: the round shrine with its tall copper-tiled conical roof, walls lined with small brass lamps, a dark doorway lit only by flickering flames, the sandy angan around it. References: attachments 7, 8, 9.
*Added in code, leave out:* the flicker.

**S4 — `s06_key_04-procession.png` — Round and round the temple**  
The musicians circling the temple on the sandy courtyard, bare-chested men in white mundu, one carrying a palm-leaf umbrella, a long line of devotees following them along the wall, the long tiled roofs behind. References: attachment 10.

**S5 — `s06_key_05-sanctum-doors.png` — The closing of the sanctum**  
Looking into the sanctum doorway from the front: a deep wooden doorframe with brass fittings, rows of oil lamps glowing inside, the space dark and gold. No photo for this one: paint it from the description.
*Added in code, leave out:* **the two door panels**: they close in code. Paint the doorway open.

**S6 — `s06_key_06-annadanam.png` — Everyone waits for the annadanam**  
A long hall with people seated on the floor in two rows facing each other, banana leaves in front of them, servers walking between with steel buckets, ceiling fans, light from the side. References: attachment 11.

**Start with S1 only.** After each image, wait for me to reply `next` or `redo`.

---

# PART 2B: paste into Chat B (cut-outs)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

These are the **separate moving elements for the section "Vaikom"**. Each one will be cut out of its background and animated in code over the painted scenes.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first three attached images exactly** (two style frames and one finished scene from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

## Rules for every cut-out (no exceptions)
1. **Exactly one object, isolated.** No scenery, water, sky, ground, horizon or shadow, and never reuse an earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, vignette or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. Facing and pose exactly as described (the code relies on it).
5. Same gouache style, brush and light as the scenes. No text, letters or logos.

## The cut-outs (one per turn; wait for `next`)

**C1 — `s06_sp_door-left.png` — aspect 9:16 — key colour magenta `#FF00FF`**  
The **left** leaf of a heavy temple sanctum door: dark polished wood with rows of brass studs and a brass ring handle near its right edge, seen straight on.

**C2 — `s06_sp_door-right.png` — aspect 9:16 — key colour magenta `#FF00FF`**  
The matching **right** leaf (mirror of the left: handle near its left edge), same size, seen straight on.

**Start with C1 only.** After each image, wait for me to reply `next` or `redo`.
