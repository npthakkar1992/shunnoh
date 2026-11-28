# AI Studio: Aranmula, where Onam ends (Section 09)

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

Photo references from `references/s09-aranmula/graded/`:
5. `ref01_temple-decorated.jpg`: the decorated temple entrance
6. `ref02_snake-boat-arriving.jpg`: a snake boat arriving
7. `ref06_ghat-steps.jpg`: the ghat steps
8. `ref07_thalapoli-umbrella.jpg`: the welcome with umbrella
9. `ref08_thalapoli-plates.jpg`: women with lamp plates
10. `ref10_vallasadya-table.jpg`: the vallasadya spread
11. `ref12_kannadi-craftsman.jpg`: the mirror craftsman
12. `ref13_kannadi-furnace.jpg`: the workshop furnace
13. `ref14_kannadi-mirror.jpg`: a finished mirror

### Chat B (cut-outs): attach
1. `STYLE_LOCK_overcast.png`  2. `STYLE_LOCK_clear.png`  3. `s01_key_01-city.png`
plus from `references/s09-aranmula/graded/`: `ref04_snake-boat-crew.jpg`, `ref05_prow-close.jpg`, `ref08_thalapoli-plates.jpg`

### How to run it
1. Paste the part with its images. Gemini makes the **first item only**.
2. Check it ("Reject if" below), then reply **`next`**, or **`redo: <what's wrong>`**.
3. In the cut-outs chat, change the aspect ratio in settings **before** typing `next` when an item says so.
4. Save each image with the exact file name shown into **`ready assets/s09/`** (create the folder).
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

**This section: Aranmula, where Onam ends.** The last of the Onam celebrations belong to Aranmula: its temple (consecrated by Arjuna, Krishna as charioteer), its river and the palliyodams, the snake boats rowed to the beat of a song, their oarsmen honoured as Krishna's companions. The day before the race the temple is decorated with flowers and thalams (welcoming plates); at the ghat the palliyodams arrive one after another, long and slender, prows rising high, oarsmen singing. Each crew is met by its hosts: garlands, the thalapoli welcome with lamps and percussion. Then the vallasadya, over sixty dishes, each one sung for. And in the lanes behind the temple, the Aranmula kannadi: a metal mirror cast and polished by a few families who keep the alloy secret.

**Light for this section:** bright, hot midday with big white clouds (S1–S4); the dim, smoky light of a workshop (S5–S6).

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

**S1 — `s09_key_01-temple.png` — The temple in full swing**  
The temple entrance decorated for its guests: a carved gateway hung with flowers, rows of thalams (brass plates with lamps, rice, flowers and coconuts) set out on the ground, a queue of people in white and cream traditional dress, red-tiled roofs. References: attachment 5.

**S2 — `s09_key_02-ghat.png` — The palliyodams arrive**  
The river ghat at Aranmula: wide stone steps crowded with people in white, the broad green-brown river, trees and red temple roofs on the bank, bright clouds. References: attachments 6, 7.
*Added in code, leave out:* **the snake boats**: they glide in along the river in code. Leave the river clear.

**S3 — `s09_key_03-welcome.png` — Garlands and thalapoli**  
The welcome on the ghat: oarsmen in white mundu wearing marigold garlands, women in cream-and-gold sarees carrying brass plates with lit lamps (thalapoli), a big decorated orange umbrella, drummers, festive and crowded. References: attachments 8, 9.

**S4 — `s09_key_04-vallasadya.png` — Sixty dishes, each one sung for**  
The vallasadya hall: long tables covered with banana leaves heaped with dozens of dishes, oarsmen in white seated and singing, red-and-white striped pillars, a brass lamp at the head of the table. References: attachment 10.

**S5 — `s09_key_05-workshop.png` — The kannadi workshop**  
A small, dim workshop with soot-stained walls: clay moulds stacked on the floor, a little furnace with a fire, metal discs and tools, a craftsman seated on the floor polishing a mirror on a stone (simplified figure). References: attachments 11, 12.

**S6 — `s09_key_06-mirror.png` — The finished mirror**  
Close-up of a finished Aranmula mirror in an ornate brass frame held up in a hand, its metal surface reflecting soft blurred light (no recognisable reflection), the workshop dim behind. References: attachment 13.
*Added in code, leave out:* the shimmer that sweeps across it.

**Start with S1 only.** After each image, wait for me to reply `next` or `redo`.

---

# PART 2B: paste into Chat B (cut-outs)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

These are the **separate moving elements for the section "Aranmula, where Onam ends"**. Each one will be cut out of its background and animated in code over the painted scenes.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first three attached images exactly** (two style frames and one finished scene from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

## Rules for every cut-out (no exceptions)
1. **Exactly one object, isolated.** No scenery, water, sky, ground, horizon or shadow, and never reuse an earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, vignette or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. Facing and pose exactly as described (the code relies on it).
5. Same gouache style, brush and light as the scenes. No text, letters or logos.

## The cut-outs (one per turn; wait for `next`)

**C1 — `s09_sp_palliyodam.png` — aspect 21:9 — key colour magenta `#FF00FF`**  
A palliyodam (Aranmula snake boat) **exactly side-on, prow on the right**: very long, black hull rising to a tall ornate prow with a brass ornament and a small flag, rows of oarsmen in white mundu and white head cloths seated along its length, and a few singers standing in the middle. **No oars** (we draw the oars in code so they can row).

**C2 — `s09_sp_oar.png` — aspect 9:16 — key colour magenta `#FF00FF`**  
A single long, narrow wooden oar (paddle) for a snake boat, held vertical, dark wood.

**C3 — `s09_sp_garland.png` — aspect 1:1 — key colour green `#00FF00`**  
A thick marigold garland (orange and yellow) hanging in a U, with a few green leaves.

**C4 — `s09_sp_thalam.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
A round brass thalam plate seen at three-quarter view, with a small lit lamp, rice grains, flowers and a coconut on it.

**Start with C1 only.** After each image, wait for me to reply `next` or `redo`.
