# AI Studio: The Thiruvonam at Thrikkakara (Section 05)

Part 1 is for you (setup). **Part 2A** (the scenes) and **Part 2B** (the cut-outs) are pasted into **two separate AI Studio chats**: mixing them is what made scenery leak into cut-outs last time.

The cut-outs C5–C10 build the feast on screen: the leaf is laid, then each dish lands on it as the reader scrolls. Keep them all at the same scale (as if photographed on one leaf).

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

Photo references from `references/s05-thrikkakara/graded/`:
5. `ref01_gate-tower-elephant.jpg`: the gate tower with an elephant
6. `ref02_elephants-line.jpg`: the line of caparisoned elephants
7. `ref04_elephant-caparison.jpg`: the gold forehead plate up close
8. `ref05_nadaswaram-player.jpg`: a nadaswaram player
9. `ref06_lamp-wall-dusk.jpg`: the lamp-lined wall at dusk
10. `ref08_mahabali-corner.jpg`: Mahabali's corner
11. `ref09_crowd.jpg`: the lit courtyard crowd
12. `ref10_feast-rows.jpg`: the feast rows
13. `ref12_kitchen-uruli.jpg`: a giant uruli in the kitchen

### Chat B (cut-outs): attach
1. `STYLE_LOCK_overcast.png`  2. `STYLE_LOCK_clear.png`  3. `s01_key_01-city.png`
plus from `references/s05-thrikkakara/graded/`: `ref02_elephants-line.jpg`, `ref05_nadaswaram-player.jpg`, `ref10_feast-rows.jpg`

### How to run it
1. Paste the part with its images. Gemini makes the **first item only**.
2. Check it ("Reject if" below), then reply **`next`**, or **`redo: <what's wrong>`**.
3. In the cut-outs chat, change the aspect ratio in settings **before** typing `next` when an item says so.
4. Save each image with the exact file name shown into **`ready assets/s05/`** (create the folder).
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

**This section: The Thiruvonam at Thrikkakara.** Thrikkakara, the temple where Onam is said to have begun. On the eve of Thiruvonam the roads glow with lights; a procession of elephants steps out, foreheads covered in gleaming gold, mahouts holding the muthukuda (bright embroidered parasols). Drums, pipes and cymbals build until the sound is felt in the chest. The walls are lit with rows of lamps; Mahabali's corner is heaped with flowers like a room prepared for a returning guest; the courtyard hums with people in crisp, shiny clothes. The next day the temple feeds more than 20,000 people: banana leaves in rows, an enormous kitchen working for days, huge urulis scraped clean.

**Light for this section:** dusk sliding into a warm, lamp-lit night for S1–S6 (deep blue sky, gold and orange light); bright, hazy midday under the feast sheds for S7–S8.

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

**S1 — `s05_key_01-lit-roads.png` — The roads glow**  
The road to the temple at dusk: the tall gateway tower strung with lights and marigolds, lamps along the walls, people streaming in, a deep blue evening sky. References: attachments 5, 9.

**S2 — `s05_key_02-elephants.png` — Elephants, foreheads in gold**  
Inside the temple grounds at dusk: a row of five elephants standing side by side, each wearing a gleaming gold nettipattam (forehead caparison) and bells, a mahout seated high on each back, **hands raised but holding nothing**, drummers in front, lamps and crowd around. References: attachments 6, 7.
*Added in code, leave out:* **the parasols (muthukuda)**: they are raised and twirled above the mahouts in code.

**S3 — `s05_key_03-percussion.png` — Drums, pipes and cymbals**  
A line of temple musicians in white mundu: chenda drummers with drums slung at the hip, nadaswaram pipers, cymbal players, mid-performance, the lit temple and crowd behind, warm light. References: attachment 8.

**S4 — `s05_key_04-lamp-walls.png` — Walls lit with rows of lamps**  
Night: the long temple wall lined with hundreds of tiny oil lamps in rows (vilakkumadam), garlands of marigold above, the glow reflecting on the stone path, deep blue night sky. References: attachment 9.
*Added in code, leave out:* the flicker (we animate the flames' glow).

**S5 — `s05_key_05-mahabali-corner.png` — A room prepared for a returning guest**  
Mahabali's abode in the temple: a small open shrine with a red-tiled roof on carved wooden pillars, heaped with flowers and marigold garlands, brass lamps lit, a flower carpet in front, warm light. References: attachment 10.

**S6 — `s05_key_06-courtyard.png` — More people means warmth, not crowding**  
The temple courtyard at night full of people in crisp, shiny traditional clothes (cream kasavu, silk, white mundu), faces small and simplified, lamps and strings of light overhead, warm and joyful. References: attachment 11.

**S7 — `s05_key_07-feast-rows.png` — Feeding 20,000 as equals**  
Midday under huge open sheds: very long rows of tables laid with banana leaves, people seated shoulder to shoulder, servers in white mundu walking the rows with buckets, hazy light through the roof. References: attachment 12.

**S8 — `s05_key_08-kitchen.png` — The kitchen, at work for days**  
The enormous temple kitchen: giant bronze urulis set over wood fires, cooks stirring with long wooden paddles, steam and smoke rising into the light, stacks of vessels. References: attachment 13.
*Added in code, leave out:* the rising steam.

**Start with S1 only.** After each image, wait for me to reply `next` or `redo`.

---

# PART 2B: paste into Chat B (cut-outs)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

These are the **separate moving elements for the section "The Thiruvonam at Thrikkakara"**. Each one will be cut out of its background and animated in code over the painted scenes.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first three attached images exactly** (two style frames and one finished scene from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

## Rules for every cut-out (no exceptions)
1. **Exactly one object, isolated.** No scenery, water, sky, ground, horizon or shadow, and never reuse an earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, vignette or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. Facing and pose exactly as described (the code relies on it).
5. Same gouache style, brush and light as the scenes. No text, letters or logos.

## The cut-outs (one per turn; wait for `next`)

**C1 — `s05_sp_muthukuda-red.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A temple muthukuda parasol seen from the front, raised on its pole: tiered, embroidered and sequinned in **red and gold** with hanging tassels and mirror-work, pole running to the bottom of the frame.

**C2 — `s05_sp_muthukuda-green.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
The same kind of muthukuda in **green and gold**, same size and shape as the previous one.

**C3 — `s05_sp_muthukuda-purple.png` — aspect 1:1 — key colour green `#00FF00`**  
The same kind of muthukuda in **purple and silver**, same size and shape.

**C4 — `s05_sp_nilavilakku.png` — aspect 9:16 — key colour magenta `#FF00FF`**  
A tall brass nilavilakku (Kerala oil lamp) with five small flames, front view.

**C5 — `s05_sp_banana-leaf.png` — aspect 16:9 — key colour magenta `#FF00FF`**  
An empty fresh banana leaf seen **exactly from above**, its tip pointing left, glossy green with its central rib.

**C6 — `s05_sp_rice.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A mound of red-brown Kerala matta rice, seen from above (as it sits on a leaf).

**C7 — `s05_sp_papadam.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A single round crisp papadam, pale gold with blisters, seen from above.

**C8 — `s05_sp_chips.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A small heap of golden banana chips and a few pieces of dark sharkara upperi (jaggery-coated chips), seen from above.

**C9 — `s05_sp_pickle-banana.png` — aspect 1:1 — key colour green `#00FF00`**  
A dab of red mango pickle and a small ripe yellow banana, seen from above, side by side.

**C10 — `s05_sp_payasam.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A small steel cup of creamy brown payasam with cashews and raisins on top, seen from above.

**Start with C1 only.** After each image, wait for me to reply `next` or `redo`.
