# AI Studio: Kayaking through the villages (Section 07)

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

Photo references from `references/s07-kayaking/graded/`:
5. `ref01_kayak-bow-open-water.jpg`: the view from the kayak
6. `ref02_kayaker-palms.jpg`: a kayaker under palms
7. `ref03_narrow-stream.jpg`: a narrow stream
8. `ref04_moored-boat-homestay.jpg`: a homestay boat
9. `ref05_ducks.jpg`: ducks by a fallen log
10. `ref07_kayaks-reflection.jpg`: kayaks and reflections
11. `ref08_sunset-kayaks.jpg`: kayaks at sunset
12. `ref09_sunset-bow.jpg`: sunset from the kayak

### Chat B (cut-outs): attach
1. `STYLE_LOCK_overcast.png`  2. `STYLE_LOCK_clear.png`  3. `s01_key_01-city.png`
plus from `references/s07-kayaking/graded/`: `ref02_kayaker-palms.jpg`, `ref05_ducks.jpg`

### How to run it
1. Paste the part with its images. Gemini makes the **first item only**.
2. Check it ("Reject if" below), then reply **`next`**, or **`redo: <what's wrong>`**.
3. In the cut-outs chat, change the aspect ratio in settings **before** typing `next` when an item says so.
4. Save each image with the exact file name shown into **`ready assets/s07/`** (create the folder).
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

**This section: Kayaking through the villages.** A few kilometres from the temple, raw, almost private backwaters. From wide, bright stretches lined by coconut groves to narrow streams through the villages: kids wave with their whole hands calling out "tata", elders sit in their courtyards watching the creek pass, a flock of ducks swims across, scattering as the kayaks slip through. Birdsong, paddle splashes, a sweet fragrance in the air. Village homes give way to coconut canopies, open water, luxury homestays with houseboats moored, narrow streams through tall grass, a tree fallen across the canal. As the sun softens and the sky changes colour, you climb out soaked.

**Light for this section:** warm late afternoon (golden, clean) for S1–S5; sunset sky in pinks, golds and blues for S6.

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

**S1 — `s07_key_01-open-water.png` — Wide, bright stretches lined by coconut groves**  
The view from a kayak: the tip of an orange kayak in the bottom centre of the frame, wide bright water ahead, banks of coconut palms on both sides, clean sky with a few clouds. References: attachments 5, 10.
*Added in code, leave out:* the paddle (it strokes in the foreground in code).

**S2 — `s07_key_02-village-canal.png` — Gliding through village life**  
A narrow canal through a village: small houses with tiled roofs close to the water on both sides, stone steps down to the water, clothes drying on a line, an elder sitting on a courtyard step watching, banana and coconut trees, dappled light. References: attachments 6, 7.
*Added in code, leave out:* the children waving (they wave from the bank in code); leave a clear spot on the left bank for them.

**S3 — `s07_key_03-ducks.png` — A flock of ducks swims across**  
A canal between thick green banks and a fallen log, calm water with soft reflections, open water in the middle of the frame. References: attachment 9.
*Added in code, leave out:* **the ducks**: they swim across and scatter in code. Leave the water empty.

**S4 — `s07_key_04-homestay.png` — Homestays with houseboats moored**  
A wider stretch of backwater: a luxury homestay among palms on the bank with a traditional houseboat (kettuvallam, curved bamboo-and-thatch roof) moored alongside, warm light. References: attachment 8.

**S5 — `s07_key_05-tall-grass.png` — Beneath a tree fallen across the canal**  
A narrow stream through tall grasses, a big tree trunk fallen across the canal just above the water ahead, leaving a low arch to slip under, green and shadowy. References: attachment 7.

**S6 — `s07_key_06-sunset.png` — The sky changes colour**  
Sunset over a wide still backwater: the sky in soft pinks, golds and blues mirrored in the water, dark silhouettes of palms on the banks, the tip of an orange kayak at the bottom. References: attachments 11, 12.
*Added in code, leave out:* the other kayaks.

**Start with S1 only.** After each image, wait for me to reply `next` or `redo`.

---

# PART 2B: paste into Chat B (cut-outs)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

These are the **separate moving elements for the section "Kayaking through the villages"**. Each one will be cut out of its background and animated in code over the painted scenes.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first three attached images exactly** (two style frames and one finished scene from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

## Rules for every cut-out (no exceptions)
1. **Exactly one object, isolated.** No scenery, water, sky, ground, horizon or shadow, and never reuse an earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, vignette or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. Facing and pose exactly as described (the code relies on it).
5. Same gouache style, brush and light as the scenes. No text, letters or logos.

## The cut-outs (one per turn; wait for `next`)

**C1 — `s07_sp_paddle.png` — aspect 16:9 — key colour magenta `#FF00FF`**  
A double-bladed kayak paddle seen from the paddler's point of view: the shaft running diagonally across the frame from bottom-left to upper-right, two orange plastic blades, wet.

**C2 — `s07_sp_kayaker.png` — aspect 16:9 — key colour magenta `#FF00FF`**  
A person in a red life jacket paddling a blue sit-on-top kayak, **exactly side-on, facing right**, paddle mid-stroke.

**C3 — `s07_sp_child-wave-up.png` — aspect 9:16 — key colour green `#00FF00`**  
A small village child (about six) standing, waving with **one whole arm raised high**, simple shorts and t-shirt, facing the viewer, face simplified.

**C4 — `s07_sp_child-wave-down.png` — aspect 9:16 — key colour green `#00FF00`**  
**The same child**, same size and pose, the waving arm now **lower, out to the side** (second frame of the wave).

**C5 — `s07_sp_duck.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A white-and-brown village duck swimming, **side-on, facing left**.

**C6 — `s07_sp_duck-flap.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
**The same duck**, wings half spread, splashing as it scatters, same size and facing.

**Start with C1 only.** After each image, wait for me to reply `next` or `redo`.
