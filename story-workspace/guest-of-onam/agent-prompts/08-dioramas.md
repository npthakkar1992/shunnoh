# AI Studio: six gouache dioramas for Fold 1 (option 2)

> **On hold (2026-11-21): do not run.** Option 2 is moving to a single diorama that stays while elements come and go. This prompt will be rewritten for that.

Part 1 is for you (setup). **Part 2 is what you paste into AI Studio.**

These are the pictures for option 2 of the read-first layout (`/stories/guest-of-onam/option-2/`): one miniature diorama per beat, sitting on the right while the text is read on the left. The page is already built and shows a placeholder block for each one until its image arrives.

---

# PART 1: Setup checklist (for you, not for Gemini)

### Run settings (right-hand panel in AI Studio)
- [ ] **Model:** Gemini 3 Pro Image (Nano Banana Pro).
- [ ] **Aspect ratio: 1:1.** All six are square.
- [ ] **Output resolution: 2K** (4K if offered; 2K is enough).
- [ ] Everything else at defaults.

### Attach once, in the first message (8 images)
From `assets/s01/_style/`:
1. `STYLE_LOCK_overcast.png`
2. `STYLE_LOCK_clear.png`

From `assets/s01/keyframes/` (our own paintings of each beat; the dioramas should feel like the same places):
3. `s01_key_01-city.png`
4. `s01_key_02-doors.png`
5. `s01_key_03-hyacinth.png`
6. `s01_key_04-trees.png`
7. `s01_key_05-port.png`
8. `s01_key_06-nets.png`

If AI Studio lets you add more, also attach from `references/s01-arriving-by-water/graded/`: `ref01_water-metro-at-jetty.jpg`, `ref04_port-cranes-ships.jpg`, `ref08_hero-net-fishermen-closeup.jpg`.

### How to run it
1. Paste Part 2 with the images. Gemini makes **D1** only.
2. Check it (see "Reject if"), then reply **`next`**. If it's wrong, reply **`redo: <what's wrong>`**.
3. Save each image with the exact file name shown into **`story-workspace/guest-of-onam/ready assets/dioramas/`** (create the folder).
4. When D1 looks right, it becomes the anchor: from D2 on, if one drifts in angle or block size, reply `redo: match D1's camera angle and block size exactly`.

### Reject if (reply `redo`)
- It looks like a glossy 3D render or a photo. It must look **painted** (gouache, like the style images), even though it is a 3D-looking object.
- The camera angle or the block's size and position differ from D1. All six must line up so they can swap in place.
- The water is not along the **front-left** edge (the code moves boats and ripples there).
- Anything other than pure white around the block: no sky, horizon, gradient, frame or floor.
- Any text, letters, numbers, signs or logos.
- The block touches the image edge.

---

# PART 2: Paste everything below into AI Studio

---

You are the illustrator for a scroll-story website, **"The Guest of Onam"**, set in Kochi, Kerala, India, during the Onam festival. Its first section, "Arriving by water", is a short ferry ride: from the festive city jetty, onto the water metro, past rafts of water hyacinth and mangroves, along banks where old trees lean over the water and resort lawns run to the edge, past a giant container port, and finally to the Chinese fishing nets of Fort Kochi. The sky is silver post-monsoon overcast at the start and clears into warm afternoon light by the end.

I need **six square images, one per stop**. Each is a **miniature diorama**: a compact square block of that place, cut out of the world and floating on white, like a hand-made model. Think of the popular "3D square miniature diorama with a geological cross-section" posters of cities, but **painted in gouache**, not rendered.

## Style (mandatory for every image)
Hand-painted **gouache illustration matching the first two attached images (STYLE_LOCK) exactly**: simplified shapes with soft painterly edges, visible dry-brush texture, a limited, muted, natural palette, soft light from the upper left, no hard black outlines. Gentle, warm, storybook quality. **Not** photorealistic, **not** a glossy 3D render, **not** plastic or toy-like.

Attachments 3–8 are our own paintings of each stop. Each diorama should clearly be **the same place as its painting**: same buildings, boats, trees, colours and mood, rebuilt as a small model seen from above.

## The block (identical in all six images; this matters most)
1. **Camera:** a raised three-quarter view, about 35° down, with **one corner of the square block pointing straight down toward the viewer** (the top surface reads as a diamond).
2. **Placement:** the block is centred and about **84% of the image width**. Its top surface spans from about 8% to 92% across. Its left and right corners sit at about **40% down**, its back corner at about **16% down**, its front corner at about **64% down**. The two visible side walls drop to about **84% down** at the front corner.
3. **Cross-section on the two side walls:** a thin line of grass and topsoil at the top, then Kerala **laterite** (rusty red-orange, porous), then darker clay, with a few rounded stones. Wherever water touches the edge, the water is **cut cleanly** too and shows as a translucent green-grey layer in the wall, with a few hyacinth roots or weeds hanging in it.
4. **Water always runs along the front-left edge** of the top surface (between the left corner and the front corner), filling roughly the front-left third. Land and the main subject sit on the back and right.
5. **Background:** pure flat white `#FFFFFF`. Only a soft grey contact shadow directly under the block. No sky, horizon, floor, gradient, vignette or frame.
6. **Scale:** people are tiny (no taller than about 3% of the image). No text, letters, numbers, signs or logos anywhere.

## The six images (one per turn; wait for `next`)

**D1 — `d01-city.png` — The city jetty at Onam** (overcast silver light)
The Ernakulam boat jetty during Onam. A wooden jetty on stilts runs out into the water on the front-left; a ticket shed with a sloped terracotta-tile roof and ochre posts. Behind it, a short row of old two-storey shop-houses with tiled roofs, wooden shutters and awnings. Marigold garlands and orange-and-yellow triangle bunting strung between the buildings. A small crowd in white mundu and cream kasavu sarees with gold borders, two yellow-and-black auto-rickshaws, a round flower pookalam on the jetty floor. The purple-and-white Kochi water metro boat moored at the end of the jetty. A few coconut palms at the back corner. Match attachment 3.

**D2 — `d02-metro.png` — The doors slide shut** (overcast silver light)
A block that is mostly water: water fills the whole front-left half and wraps around the front corner. In the middle of the water, the purple-and-white Kochi water metro boat heading towards the right, a short white wake behind it. **Its roof is cut away** like a dollhouse so we see inside: rows of teal seats, a few seated passengers, the sliding doors closed. On the back-right corner, a narrow sliver of the city jetty with marigold bunting, already behind us. Match attachment 4 for the boat's interior.

**D3 — `d03-hyacinth.png` — Rafts of hyacinth** (overcast silver light, a little brighter)
Calm green-grey river water across the front-left half, dotted with **floating rafts of water hyacinth**: glossy round leaves and pale lilac flower spikes. On the back-right, a clump of **mangroves** standing on arching, tangled prop roots in the shallows, a kingfisher (bright blue and orange) perched on one root. A small dark wooden canoe drifting near the hyacinth. In the cut water wall, hyacinth roots trail down. Match attachment 5.

**D4 — `d04-banks.png` — Trees that lean into their reflections** (clouds breaking, first warm light)
Still water on the front-left with clear reflections. The back-right is a smooth green **resort lawn running straight down to the water's edge** with a low stone edge, two or three white single-storey villas with terracotta-tile roofs and warm-lit windows, sun loungers and thatched umbrellas. **Old rain trees and coconut palms lean low over the water**, their crowns almost touching their reflections. Match attachment 6.

**D5 — `d05-port.png` — The port** (clear, warm afternoon light)
The container port at Vallarpadam. Water on the front-left with a small tug and the little purple water metro passing. Along the back-right, a concrete quay with **two or three blue ship-to-shore container cranes** (lattice legs, long booms reaching over the water) and **one large cargo ship moored alongside, stacked with colourful containers** (rust red, mustard yellow, teal, blue, white). Stacks of containers on the quay behind. The ship and cranes should feel huge next to the tiny water metro, while still fitting inside the block. Match attachment 7.

**D6 — `d06-nets.png` — The Chinese nets of Fort Kochi** (clear, warm late-afternoon light)
The Fort Kochi shoreline. On the front-left, open water. Standing at the water's edge on wooden platforms on stilts: **one big Chinese fishing net**, its tall wooden cantilever arms and ropes rising against the white, the pale net hanging and just touching the water, with **two smaller nets** beyond it. Counterweight stones hanging on ropes, two fishermen on the main platform. On the land behind: rocks along the shore, coconut palms and a big rain tree, a strip of path. Match attachment 8 and the photos of the nets.

---

**Start with D1 only.** After each image, wait for me to reply `next` or `redo`.
