# AI Studio: Fort Kochi (Section 02)

Part 1 is for you (setup). **Part 2A** (the scenes) and **Part 2B** (the cut-outs) are pasted into **two separate AI Studio chats**: mixing them is what made scenery leak into cut-outs last time.

Not covered by your photos, so painted from the story: S7 (the leaning tombs) and the cannon in S8. If you have any photos of them, add them to `references/s02-fort-kochi/original/` and I'll fold them in.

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

Photo references from `references/s02-fort-kochi/graded/`:
5. `ref01_graffiti-street-dusk.jpg`: street with a big mural at dusk
6. `ref03_mural-lane.jpg`: long lane beside a huge mural wall
7. `ref04_heritage-lane.jpg`: lane of old houses
8. `ref05_night-street-wet.jpg`: wet street at night
9. `ref06_heritage-house-night.jpg`: heritage house lit at night
10. `ref07_paragon-sign-night.jpg`: the restaurant's garden entrance at night
11. `ref08_fish-curry-appam.jpg`: mango fish curry and appam
12. `ref09_st-francis-church.jpg`: St Francis Church
13. `ref11_beach-boat.jpg`: the beach
14. `ref12_nets-at-dawn.jpg`: the nets at dawn

### Chat B (cut-outs): attach
1. `STYLE_LOCK_overcast.png`  2. `STYLE_LOCK_clear.png`  3. `s01_key_01-city.png`
plus from `references/s02-fort-kochi/graded/`: `ref13_cyclist-lane.jpg`, `ref12_nets-at-dawn.jpg`, `ref14_banana-fritters-tea.jpg`

### How to run it
1. Paste the part with its images. Gemini makes the **first item only**.
2. Check it ("Reject if" below), then reply **`next`**, or **`redo: <what's wrong>`**.
3. In the cut-outs chat, change the aspect ratio in settings **before** typing `next` when an item says so.
4. Save each image with the exact file name shown into **`ready assets/s02/`** (create the folder).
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

**This section: Fort Kochi.** A town that wears its history on its walls: graffiti-adorned lanes, quiet churches, leaning tombs, the empty grave of Vasco da Gama, and the nets that survive more on history than on logic. The story moves from the low golden hour through the lanes into the night (banana chips in hand, warm lights, a meal at Paragon of mango fish curry with lacy appams), then over the following days to the church, the old cemetery, the beach with the first Portuguese cannon, and the nets at dawn.

**Light for this section:** low, warm golden hour for S1–S2; dusk turning to night with warm lamps for S3–S5; soft overcast morning for S6–S8; blue hour before dawn for S9.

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

**S1 — `s02_key_01-golden-walls.png` — Golden hour: the walls catch fire**  
A street of old colour-washed houses (ochre, white, faded blue, terracotta) in the last low golden light, walls glowing, long shadows across the cobbles, a mural on one wall, tiled roofs and trees against a warm sky. References: attachments 5, 7.
*Added in code, leave out:* cyclists and crows.

**S2 — `s02_key_02-graffiti-lane.png` — The graffiti speaks louder than any plaque**  
A long cobbled lane beside a huge, joyful mural wall (sea creatures, palms, faces, bold teals and oranges, painted in our soft gouache way), old houses opposite, golden light raking along the wall. References: attachments 6, 5.

**S3 — `s02_key_03-lanes-night.png` — The lanes invite slowness; evening slides into night**  
A narrow lane lined with old shuttered houses at dusk turning to night: warm lights coming on in windows and doorways, a lamp post, the wet road holding reflections, a deep blue sky. References: attachments 8, 9, 7.
*Added in code, leave out:* the hand holding a packet of banana chips (foreground).

**S4 — `s02_key_04-paragon-path.png` — Warm lights, and a meal at Paragon**  
Night. A garden path under creepers and fairy lights leading to an old restaurant with a glowing round sign (**blank**, no lettering), warm light spilling from the doorway, people as small silhouettes inside. References: attachment 10.

**S5 — `s02_key_05-fish-curry-appam.png` — Mango fish curry with lacy appams**  
A close, top-down view of a restaurant table: a bowl of orange-red mango fish curry with curry leaves, a plate of two lacy, golden-edged appams, white plates, a glass of water, warm light on dark wood. References: attachment 11.
*Added in code, leave out:* rising steam.

**S6 — `s02_key_06-st-francis.png` — The quiet church that once held Vasco da Gama's grave**  
St Francis Church: a white facade with a stepped, curved gable, small arched windows and a tiled roof, a neat lawn and a dark stone memorial in front, big rain trees, a soft overcast morning. References: attachment 12.

**S7 — `s02_key_07-leaning-tombs.png` — The old cemetery, its tombs weathered and leaning**  
The old Dutch cemetery of Fort Kochi: laterite walls and a heavy gate, rows of weathered tombstones and small obelisks leaning at angles in green grass, moss and lichen, a large old tree, soft overcast light. No photo for this one: paint it from the description.

**S8 — `s02_key_08-beach-cannon.png` — Before it was a postcard, it was a fort**  
Fort Kochi beach: a rusted old Portuguese cannon resting on a stone plinth near the sand, the sea beyond, a fishing boat pulled up, Chinese nets and a cargo ship far off, crows on the rocks. References: attachment 13.
*Added in code, leave out:* flying crows.

**S9 — `s02_key_09-nets-dawn.png` — The nets, still standing strong**  
Blue hour before dawn on the Fort Kochi shore: a Chinese fishing net on its wooden platform, small lamps glowing on it, its reflection in still water, the sky deep blue with the first pale light, a ship's lights far away. References: attachment 14.
*Added in code, leave out:* the fisherman in his canoe on the water.

**Start with S1 only.** After each image, wait for me to reply `next` or `redo`.

---

# PART 2B: paste into Chat B (cut-outs)

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**: a trail through Kerala, India, during the Onam festival, from Kochi to the snake-boat race at Aranmula. Each section of the page pairs the text on the left with a painted scene on the right that changes as the reader scrolls; a few small elements are painted separately and moved in code.

These are the **separate moving elements for the section "Fort Kochi"**. Each one will be cut out of its background and animated in code over the painted scenes.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first three attached images exactly** (two style frames and one finished scene from the first section of this same story): simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush in every image. **Not** photorealistic, not glossy, not 3D, not anime, not a vector graphic.

## Rules for every cut-out (no exceptions)
1. **Exactly one object, isolated.** No scenery, water, sky, ground, horizon or shadow, and never reuse an earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, vignette or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. Facing and pose exactly as described (the code relies on it).
5. Same gouache style, brush and light as the scenes. No text, letters or logos.

## The cut-outs (one per turn; wait for `next`)

**C1 — `s02_sp_cyclist.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
An old man in a shirt and white mundu riding an old black bicycle with a red plastic crate tied behind the seat, **exactly side-on, facing left**, one foot down on the pedal.

**C2 — `s02_sp_crow.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
An Indian house crow in flight, **side-on, facing left**, wings raised high.

**C3 — `s02_sp_crow-down.png` — aspect 1:1 — key colour magenta `#FF00FF`**  
**The same crow** in flight, same size and facing, wings **down** below the body (the second frame of the flap).

**C4 — `s02_sp_banana-chips-hand.png` — aspect 1:1 — key colour green `#00FF00`**  
A hand (from the bottom of the frame, light brown skin, wrist only) holding a clear plastic packet of golden-yellow Kerala banana chips, slightly crinkled, **no label or writing**.

**C5 — `s02_sp_fisherman-canoe-dawn.png` — aspect 16:9 — key colour magenta `#FF00FF`**  
A fisherman standing in a narrow wooden canoe, pushing with a long pole, seen **side-on, canoe pointing left**, painted in dim blue pre-dawn light (silhouette-like, with a little warm rim light).

**Start with C1 only.** After each image, wait for me to reply `next` or `redo`.
