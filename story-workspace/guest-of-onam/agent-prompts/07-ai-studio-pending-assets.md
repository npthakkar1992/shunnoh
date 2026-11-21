# AI Studio: all pending Fold 1 assets in one chat

Part 1 is for you (setup). **Part 2 is what you paste into AI Studio.**

---

# PART 1: Setup checklist (for you, not for Gemini)

### Run settings (right-hand panel in AI Studio)
- [ ] **Model:** Gemini 3 Pro Image (Nano Banana Pro). Not 2.5 Flash Image.
- [ ] **Output resolution: 2K.** Switch to **4K** for the four "large" items marked 🔶 in Part 2.
- [ ] **Aspect ratio:** set per group. Part 2 is ordered so you only change it 4 times: **16:9 → 21:9 → 9:16 → 1:1**. Each group's heading says which.
- [ ] Temperature and everything else: leave at defaults.

### Attach once, in the first message (7 images)
From `assets/s01/_style/`:
1. `STYLE_LOCK_overcast.png`
2. `STYLE_LOCK_clear.png`

From `references/s01-arriving-by-water/graded/`:
3. `ref02_hyacinth-mangrove-kingfisher.jpg`
4. `ref04_port-cranes-ships.jpg`
5. `ref05_net-with-port-behind.jpg`
6. `ref06_row-of-nets-far.jpg`
7. `ref08_hero-net-fishermen-closeup.jpg`

### How to run it
1. Paste Part 2 with the 7 images. Gemini makes **item 1** only.
2. Check it (see "Reject if" below), then reply **`next`**. If it's wrong, reply **`redo: <what's wrong>`**.
3. When a heading says to change the aspect ratio, change it in settings **before** typing `next`.
4. Save each image with the exact file name shown in its item into `guest-of-onam/ready assets/`.

### Reject if (reply `redo`)
- Any scenery, water, sky or horizon appears behind the object. This was the main failure last time: long chats start reusing earlier images as backgrounds.
- The background isn't a flat, solid magenta or green.
- The object touches the frame edge or reaches into the bottom-right corner.
- Any text, letters or logos.
- Net parts that don't face right, or don't match the scale of the earlier net parts.

**If scenery keeps leaking in after a few redos**, start a new chat from the next item: paste Part 2 again with the same 7 images and add *"Start at item N."*

---

# PART 2: Paste everything below into AI Studio

---

You are the illustrator for an animated scroll-story website, **"The Guest of Onam"**, set in Kochi, Kerala, India, during the Onam festival. Its first section, "Arriving by water", is a ferry ride past rafts of water hyacinth, mangroves, a giant container port, and finally the Chinese fishing nets of Fort Kochi. Under silver post-monsoon cloud that clears into warm afternoon light.

I need **16 individual elements (sprites)**. Each will be cut out of its background and animated separately in code, so every image must contain **one isolated object on a flat key-colour background**.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first two attached images (STYLE_LOCK) exactly**: flat, simplified shapes with soft painterly edges, visible dry-brush texture, a limited muted palette, soft light from the upper left, no hard black outlines. Gentle, warm, storybook quality: the same hand and brush as the style images. Do not make it photorealistic or glossy.

The other five attached photos are **references for what things look like** (shapes, structure, colours of the real objects). Take only shape and detail from them, never their backgrounds or composition.

## Rules for every image (no exceptions)
1. **Exactly one object, isolated.** No scenery, no water, no sky, no horizon, no ground, no other objects, and never reuse any earlier image in this chat as a background.
2. **Perfectly flat, solid key-colour background** in the exact colour listed for the item: magenta `#FF00FF` or green `#00FF00`. No gradient, texture, paper grain, vignette, shadow or reflection on the background.
3. Object **centred, fully inside the frame with ~10% margin** on all sides. Never cropped.
4. **Keep the bottom-right 15% of the frame empty** (background colour only).
5. **Side view (profile)** unless stated. Light from the upper left.
6. **No text, letters, numbers, logos or watermarks.**
7. Highest detail the resolution allows.

## How we'll work
Generate **only item 1** now. After each image, wait. I'll reply `next` for the following item, or `redo: <note>` to fix the current one. Always use the exact item name I give.

---

## Group A: Chinese fishing net parts (aspect ratio 16:9)
Items 1–2 and 8 are parts of **one Chinese fishing net** (see the net photos), to be reassembled and animated so the cantilever pivots and the net dips into the water. **All net parts must be at the same scale and side-on angle, with the net reaching out to the RIGHT over the (absent) water.** The real structure: a wooden platform on stilts; a long main beam pivoting on it; four long bowed poles spreading from the beam's tip; a large pale net hanging between the four pole tips; ropes with round stone counterweights at the **shore/platform end** of the beam (never at the net end).

**1. `s01_net_beam-and-frame`** 🔶 (use 4K): Background **magenta #FF00FF**. Only the cantilever: the long main beam and the four bowed poles spreading from its tip, weathered wood, lashed joints. **No net mesh, no ropes with stones, no platform.**

**2. `s01_net_mesh`**: Background **magenta #FF00FF**. Only the net: a large, pale, see-through square fishing net sagging between four corner points, as if hanging from pole tips. Thin strands visible, very light. Same scale as item 1.

**3. `s01_net_silhouette-far_01`**: Background **magenta #FF00FF**. A distant Chinese net on its small platform, simplified, low detail, **one flat muted blue-grey colour**, net raised high.

**4. `s01_net_silhouette-far_02`**: As item 3, net half-lowered, slightly different angle.

**5. `s01_net_silhouette-far_03`**: As item 3, net lowered almost to the waterline, a slightly smaller structure.

## Group B: Birds (still 16:9)
**6. `s01_bird_kingfisher-flying`**: Background **magenta #FF00FF**. White-throated kingfisher in flight, wings open: bright turquoise-blue back and wings, chestnut-brown head and belly, crisp white throat and chest, large red beak. Side view, flying right.

**7. `s01_bird_kite-flying_02`**: Background **green #00FF00**. Brahminy kite gliding: chestnut-brown body and wings, white head and chest, wings slightly raised (not flat). Side/under view, flying left.

> **→ Change aspect ratio to 21:9 now.**

## Group C: Wide pieces (aspect ratio 21:9)
**8. `s01_net_platform`** 🔶 (use 4K): Background **magenta #FF00FF**. The Chinese net's wooden jetty platform: a deck on wooden stilts, a few vertical posts, a pile of large rocks at the base on the left (shore side). Same scale and angle as the net parts in Group A. **No beam, no net.**

**9. `s01_port_crane-boom`**: Background **magenta #FF00FF**. The long horizontal lattice boom of a steel-blue ship-to-shore container crane, side view, with the trolley under it and a few cables hanging down. **Only the boom: no legs or tower.**

**10. `s01_port_cargo-ship-hull`** 🔶 (use 4K): Background **green #00FF00**. Large cargo ship, side view: dark charcoal hull with a red waterline, white bridge tower at the stern (left), **empty flat deck, no containers, no lettering or names**.

> **→ Change aspect ratio to 9:16 now.**

## Group D: Tall pieces (aspect ratio 9:16)
**11. `s01_port_crane-base`** 🔶 (use 4K): Background **magenta #FF00FF**. The same steel-blue ship-to-shore container crane as item 9, side view, matching its scale: the tall A-frame legs and the machinery house on top, **without the long horizontal boom**. Tall and imposing.

**12. `s01_net_fisherman_01`**: Background **green #00FF00**. Small Kerala fisherman, slim, in a checked lungi and a vest, bare feet, walking right along a beam (beam not shown). Side view, full body.

**13. `s01_net_fisherman_02`**: Background **green #00FF00**. The same fisherman, arms stretched out for balance, mid-step.

> **→ Change aspect ratio to 1:1 now.**

## Group E: Water hyacinth (aspect ratio 1:1)
**14. `s01_river_hyacinth-leaf_01`**: Background **magenta #FF00FF**. A single water hyacinth leaf: a glossy, rounded green leaf on its swollen, spongy pale-green stalk. Just this one leaf.

**15. `s01_river_hyacinth-clump_02`**: Background **magenta #FF00FF**. A small single floating tuft of water hyacinth, 4–6 glossy round leaves, one pale lilac flower spike. Slight top-down 3/4 view.

**16. `s01_river_hyacinth-clump_03`**: Background **magenta #FF00FF**. A long, thin floating raft of water hyacinth (much wider than tall), dense leaves, two or three pale lilac flower spikes. Slight top-down 3/4 view.

---

**Start now with item 1: `s01_net_beam-and-frame`.**
