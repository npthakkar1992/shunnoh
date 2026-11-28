# AI Studio: Walking to the Water Lilies (Section 08)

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

Photo references from `references/s08-water-lilies/graded/`:
5. `ref01_dark-road.jpg`: the dark road
6. `ref02_field-blue-hour.jpg`: the field at blue hour
7. `ref03_egrets-over-field.jpg`: egrets over the field
8. `ref04_boatman.jpg`: a boatman
9. `ref05_canoe-in-lilies.jpg`: inside the canoe
10. `ref06_sunrise-over-field.jpg`: sunrise over the field
11. `ref07_sunrise-reflection.jpg`: the sunrise reflected
12. `ref08_lily-closeup.jpg`: lilies up close
13. `ref09_lily-in-hand.jpg`: a lily in hand

### Chat B (cut-outs): attach
1. `STYLE_LOCK_overcast.png`  2. `STYLE_LOCK_clear.png`  3. `s01_key_01-city.png`
plus from `references/s08-water-lilies/graded/`: `ref03_egrets-over-field.jpg`, `ref04_boatman.jpg`, `ref08_lily-closeup.jpg`

### How to run it
1. Paste the part with its images. Gemini makes the **first item only**.
2. Check it ("Reject if" below), then reply **`next`**, or **`redo: <what's wrong>`**.
3. In the cut-outs chat, change the aspect ratio in settings **before** typing `next` when an item says so.
4. Save each image with the exact file name shown into **`ready assets/s08/`** (create the folder).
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

**This section: Walking to the Water Lilies.** The lilies are night bloomers, so the journey starts in pitch dark: village roads, phone torches on the marsh, every rustle quickening your heart, until a devotional song drifts across the marsh. Then, at the end of the road, a vast field of pink water lilies to the horizon. Not a single tourist, just boatmen waiting at the water's edge. The canoe pushes off, poling slowly through the flowers. Then the sun rises right out of the water, red and orange, and the field glows pink, the water gold. The boatman picks a couple of flowers, cool and wet, and hands them across; egrets lift off over the field.

**Light for this section:** pre-dawn blue for S1–S3; first light warming for S4; sunrise red-orange and gold for S5–S7.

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

**S1 — `s08_key_01-dark-road.png` — A pitch-dark walk through the marsh**  
A narrow village road through marshland, dense palms and reeds on both sides, puddles on the road. **Paint it in dim, readable blue pre-dawn light** (not black): the page darkens it in code and lights it with a torch beam that follows the reader's pointer. References: attachment 5.
*Added in code, leave out:* the torch beam.

**S2 — `s08_key_02-field-blue-hour.png` — There they are, as far as the eye can reach**  
A vast field of pink water lilies stretching to a line of coconut palms on the horizon, round lily pads, open patches of still water, blue-hour sky with the first pink glow. References: attachments 6, 7.
*Added in code, leave out:* the egrets.

**S3 — `s08_key_03-boatman.png` — Boatmen waiting at the water's edge**  
At the edge of the lily field at first light: an old boatman in a saffron shirt and lungi standing in his long narrow canoe, pole in hand (a simplified figure, not a portrait), two more canoes pulled up, lilies all around. References: attachment 8.

**S4 — `s08_key_04-through-lilies.png` — The canoe pushes off**  
The view from inside a canoe moving through the lilies: the painted blue-and-pink prow at the bottom of the frame, pink lilies parting on both sides, a trail of open water behind, palms far ahead. References: attachment 9.

**S5 — `s08_key_05-sunrise.png` — The sun rises right out of the water**  
The sun just risen, a red-orange disc at the far edge of the field, its light spreading across the water in gold, every lily glowing pink, palms silhouetted on the horizon. References: attachments 10, 11.
*Added in code, leave out:* the light swelling (we brighten it in code).

**S6 — `s08_key_06-lilies-in-hand.png` — Cool and wet, handed across**  
Close-up: a hand holding out two wet pink water lilies towards the viewer, droplets on the petals, the gold, sunlit field soft and out of focus behind. References: attachments 12, 13.

**S7 — `s08_key_07-egrets-field.png` — The rising sun, the endless pink, and the egrets**  
The whole field in full morning glow, pink and gold, wide sky with soft clouds, palms on the horizon, open water in the middle distance. References: attachment 6.
*Added in code, leave out:* **the egrets**: they lift off and fly across in code. Leave the sky empty.

**Start with S1 only.** After each image, wait for me to reply `next` or `redo`.

---

# PART 2B: paste into Chat B (cut-outs)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

These are the **separate moving elements for the section "Walking to the Water Lilies"**. Each one will be cut out of its background and animated in code over the painted scenes.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first three attached images exactly** (two style frames and one finished scene from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

## Rules for every cut-out (no exceptions)
1. **Exactly one object, isolated.** No scenery, water, sky, ground, horizon or shadow, and never reuse an earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, vignette or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. Facing and pose exactly as described (the code relies on it).
5. Same gouache style, brush and light as the scenes. No text, letters or logos.

## The cut-outs (one per turn; wait for `next`)

**C1 — `s08_sp_egret.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A white egret flying, **side-on, facing right**, wings raised high, legs trailing.

**C2 — `s08_sp_egret-down.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
**The same egret**, same size and facing, wings **down** (second frame of the flap).

**C3 — `s08_sp_lily.png` — aspect 1:1 — key colour green `#00FF00`**  
A single pink water lily in full bloom with one round lily pad, seen at three-quarter view from above.

**C4 — `s08_sp_canoe-poling.png` — aspect 16:9 — key colour magenta `#FF00FF`**  
A boatman standing at the back of a long narrow canoe, pushing with a long pole, **side-on, canoe pointing right**, in warm dawn light.

**Start with C1 only.** After each image, wait for me to reply `next` or `redo`.
