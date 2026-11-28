# AI Studio: The Boat Race (Section 10)

Part 1 is for you (setup). **Part 2A** (the scenes) and **Part 2B** (the cut-outs) are pasted into **two separate AI Studio chats**: mixing them is what made scenery leak into cut-outs last time.

The racing boats reuse the palliyodam cut-out from section 09 (`s09_sp_palliyodam.png`), so run 19 first or alongside.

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

Photo references from `references/s10-boat-race/graded/`:
5. `ref01_prows-parked.jpg`: parked prows
6. `ref03_crew-prayer.jpg`: a crew in prayer
7. `ref04_feast-boat-thoni.jpg`: the decorated feast boat
8. `ref05_kathakali-boat.jpg`: Kathakali on a boat
9. `ref06_boat-racing.jpg`: a snake boat racing
10. `ref08_race-crowd.jpg`: the crowded banks
11. `ref09_mahabali.jpg`: Mahabali in the crowd
12. `ref10_sunset-bridge.jpg`: sunset over the river

### Chat B (cut-outs): attach
1. `STYLE_LOCK_overcast.png`  2. `STYLE_LOCK_clear.png`  3. `s01_key_01-city.png`
plus from `references/s10-boat-race/graded/`: `ref02_prow-flag.jpg`

### How to run it
1. Paste the part with its images. Gemini makes the **first item only**.
2. Check it ("Reject if" below), then reply **`next`**, or **`redo: <what's wrong>`**.
3. In the cut-outs chat, change the aspect ratio in settings **before** typing `next` when an item says so.
4. Save each image with the exact file name shown into **`ready assets/s10/`** (create the folder).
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

**This section: The Boat Race.** Race day: the town barricaded, narrow paths opening down to the banks. Parked palliyodams being decorated, crews singing prayers. The opening: first the thoni (the boat carrying the Onam feast to the temple), then boats carrying Kerala's culture, Kathakali and other dances, singers and musicians. Then the race: four boats in each heat, everyone in white, the singers pumping energy, the oars following the beat and the beat following the oars; each winning crew raises its oars high. People wade into the river to cheer; Mahabali arrives, round-bellied, cane umbrella on his shoulder. The sun lowers, the sky changes colour, a cool breeze, and with the final race the Onam season ends.

**Light for this section:** hot, bright midday with towering white clouds (S1–S6); sunset, soft orange and violet (S7).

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

**S1 — `s10_key_01-paths.png` — The town barricaded, paths down to the banks**  
A narrow path between bamboo barricades leading down to the riverbank, crowds with umbrellas, the river glimpsed bright at the end, palm trees, a hot sky. References: attachment 10.

**S2 — `s10_key_02-prows.png` — Crews decorate their boats**  
Parked palliyodams along the bank, their tall black prows with brass ornaments and red flags rising against towering white clouds, oarsmen in white tying decorations, a crew standing in a circle in prayer. References: attachments 5, 6.

**S3 — `s10_key_03-culture-boats.png` — All of Kerala presented on boats**  
On the river: a decorated feast boat with a big red-and-gold umbrella and men in white, followed by a boat carrying Kathakali performers in full costume (wide white skirts, green faces, tall crowns) and dancers, crowded banks behind. References: attachments 7, 8.

**S4 — `s10_key_04-race-river.png` — The race**  
The wide river at race level, both banks packed with people under umbrellas, flags, palms, a pavilion, the water churned and bright. References: attachments 9, 10.
*Added in code, leave out:* **the racing snake boats**: four of them race across in code. Leave the water clear.

**S5 — `s10_key_05-oars-raised.png` — The winning crew raises its oars**  
Close on a snake boat at the finish line, its crew of white-clad oarsmen raising their oars high into the air in celebration, spray, the singer in the middle with arms up, crowds roaring on the bank. No photo for this one: paint it from the description.

**S6 — `s10_key_06-in-the-river.png` — Wading in to cheer, and Mahabali arrives**  
People wading waist-deep in the river to cheer and beat the heat, and among them Mahabali (a round-bellied figure in a golden crown and yellow silk with a palm-leaf umbrella on his shoulder, make-up dripping in the heat), crowds on the bank. References: attachment 11.

**S7 — `s10_key_07-sunset.png` — With the final race, Onam ends**  
Sunset over the river: soft orange, gold and violet sky, an arched bridge in silhouette, the last boats as dark shapes on glowing water, palms on the banks. References: attachment 12.

**Start with S1 only.** After each image, wait for me to reply `next` or `redo`.

---

# PART 2B: paste into Chat B (cut-outs)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

These are the **separate moving elements for the section "The Boat Race"**. Each one will be cut out of its background and animated in code over the painted scenes.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first three attached images exactly** (two style frames and one finished scene from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

## Rules for every cut-out (no exceptions)
1. **Exactly one object, isolated.** No scenery, water, sky, ground, horizon or shadow, and never reuse an earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, vignette or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. Facing and pose exactly as described (the code relies on it).
5. Same gouache style, brush and light as the scenes. No text, letters or logos.

## The cut-outs (one per turn; wait for `next`)

**C1 — `s10_sp_flag.png` — aspect 9:16 — key colour green `#00FF00`**  
A small red-and-yellow festival flag on a thin pole, as flown on a snake boat's prow.

**C2 — `s10_sp_umbrella-crowd.png` — aspect 16:9 — key colour magenta `#FF00FF`**  
A short row of spectators seen from behind, several holding up black and colourful umbrellas, simplified figures.

**Start with C1 only.** After each image, wait for me to reply `next` or `redo`.
