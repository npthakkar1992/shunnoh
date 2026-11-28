# AI Studio: Arriving by water: two new opening scenes (Fold 1 additions)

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

Photo references from `references/s01-arriving-by-water/graded/`:
5. `ref10_kochi-airport.jpg`: Kochi airport and its Kerala-style roofs
6. `ref11_market-street-rain.jpg`: a market street after rain
7. `ref12_shophouse-street.jpg`: old shop-houses with awnings
8. `ref13_women-kasavu-sarees.jpg`: women in cream kasavu sarees
9. `ref15_pookalam-shopfront.jpg`: a pookalam at a shop entrance

### Chat B (cut-outs): attach
1. `STYLE_LOCK_overcast.png`  2. `STYLE_LOCK_clear.png`  3. `s01_key_01-city.png`

### How to run it
1. Paste the part with its images. Gemini makes the **first item only**.
2. Check it ("Reject if" below), then reply **`next`**, or **`redo: <what's wrong>`**.
3. In the cut-outs chat, change the aspect ratio in settings **before** typing `next` when an item says so.
4. Save each image with the exact file name shown into **`ready assets/s01/`** (create the folder).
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

**This section: Arriving by water: two new opening scenes.** The section now opens with "It starts with landing in Kochi, a city that owns its present as much as its past. It's that time of the year when the city is in full action: shops on heavy discounts, restaurants flaunting Onam sadya on their menus, and the streets fill with mundu-clad men and jasmine-haired women in white sarees." These two scenes come **before** the existing city-jetty painting (attachment 3) and must feel like the same day.

**Light for this section:** silver post-monsoon overcast, soft and even, the ground still wet from rain (the same light as attachment 3).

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

**S1 — `s01_key_00a-landing.png` — Landing in Kochi**  
Kochi airport seen from the edge of the apron: the long terminal with its stacked, sloping Kerala-style tiled roofs, a wet runway, rows of coconut palms behind, a monsoon sky just starting to break. Calm and wide; the sky above the runway is open. References: attachment 5.
*Added in code, leave out:* the aeroplane (it lands across the sky in code). Leave the sky above the runway empty.

**S2 — `s01_key_00b-city-onam.png` — The city in full Onam swing**  
A busy Ernakulam street of old two-storey shop-houses with tiled roofs and awnings. Shopfronts hung with new mundus, kasavu sarees and children's clothes; bright **blank** sale banners and bunting; marigold garlands; a pookalam at one doorway. A small restaurant with a large **blank** board beside its door (we write "Onam sadya" on it in code). Men in white mundu, women in cream-and-gold sarees with jasmine in their hair, a couple of yellow-and-black auto-rickshaws parked. Wet road reflecting colours. References: attachments 6, 7, 8, 9.
*Added in code, leave out:* the moving auto-rickshaw. Parked autos are fine.

**Start with S1 only.** After each image, wait for me to reply `next` or `redo`.

---

# PART 2B: paste into Chat B (cut-outs)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

These are the **separate moving elements for the section "Arriving by water: two new opening scenes"**. Each one will be cut out of its background and animated in code over the painted scenes.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first three attached images exactly** (two style frames and one finished scene from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

## Rules for every cut-out (no exceptions)
1. **Exactly one object, isolated.** No scenery, water, sky, ground, horizon or shadow, and never reuse an earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, vignette or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. Facing and pose exactly as described (the code relies on it).
5. Same gouache style, brush and light as the scenes. No text, letters or logos.

## The cut-outs (one per turn; wait for `next`)

**C1 — `s01_sp_aeroplane.png` — aspect 16:9 — key colour magenta `#FF00FF`**  
A white passenger jet seen **exactly side-on**, facing **left**, landing gear down, nose slightly raised as if about to touch down. Plain white with a soft grey belly, **no airline name, logo, stripes or flags**.

**Start with C1 only.** After each image, wait for me to reply `next` or `redo`.
