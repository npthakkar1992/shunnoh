# Agent 03: Fold 1 sprites and animatable parts (Gemini Pro image)

**Run in:** Gemini app (Pro model, image creation), one chat per group.
**Attach first, every turn:** `STYLE_LOCK_overcast.png` + `STYLE_LOCK_clear.png` (from `assets/s01/_style/`), then the graded photos listed for that group (from `references/s01-arriving-by-water/graded/`).
**Before pasting:** replace `{{STYLE_LOCK}}` with paragraph A from 01. This prompt is long: you can split it into one agent per group (City / Boat / River / Port / Nets / Birds). The header + "Rules" must go with every split.

---

## Prompt (paste everything below)

You are producing **individual illustrated elements (sprites)** for a scroll-story website, **"The Guest of Onam"** (Kerala, India, Onam festival). Section 1, "Arriving by water", is a ride on a Kochi Water Metro boat past water hyacinth, leaning trees, a giant container port and the Chinese fishing nets of Fort Kochi. Each element you make will be cut out and **animated individually in code** (bobbing, nodding, swinging, dipping), so every element must be **isolated, complete, and on a flat key-colour background**.

**Style (mandatory for every image):** {{STYLE_LOCK}}

### Rules (apply to every image)
1. **One element per image**, centred, fully inside the frame with ~10% margin. Never cropped.
2. **Flat, perfectly uniform key-colour background**, as listed per item (`#FF00FF` magenta or `#00FF00` green). No gradient, texture, grain, ground plane, reflection or cast shadow on the background. The key colour must not appear in the subject.
3. **Side view (profile)** unless stated. Light from the upper left.
4. **No text, letters, numbers, logos, flags with writing, or watermarks.** Banners and boards are left blank (text is added in code).
5. Where an item says **"parts"**, make each part a separate image in the same scale and angle, so they fit together exactly.
6. Highest resolution available. Default aspect 1:1 unless stated.
7. **Keep the bottom-right corner of the frame empty key colour** (the element must not reach into the bottom-right 15% of the image).
8. Match the gouache texture of the style images, but **no paper-grain texture on the key-colour background**. The background stays perfectly flat.

### Group 1: City at Onam (ref01)
| File | Description | Key |
|------|-------------|-----|
| `s01_city_man-mundu_01`, `_02` | Kerala man in white mundu and a light shirt, walking; one with a shopping bag | `#00FF00` |
| `s01_city_woman-saree_01`, `_02` | Woman in a white-and-gold kasavu saree with jasmine in her hair, walking; one holding a child's hand | `#00FF00` |
| `s01_city_auto-rickshaw` | Kerala auto-rickshaw, side view, 3:2 | `#FF00FF` |
| `s01_city_banner-blank_01`, `_02` | Festive cloth sale banner strung between poles, **blank**, marigold and red, 3:1 | `#00FF00` |
| `s01_city_sadya-board-blank` | Small restaurant board on an easel with a banana-leaf motif, **blank** | `#00FF00` |
| `s01_city_pookalam` | Small Onam flower carpet (pookalam), **top-down view** | `#00FF00` |
| `s01_city_marigold-garland` | Hanging marigold garland, 3:1 | `#00FF00` |

### Group 2: The boat (ref01)
| File | Description | Key |
|------|-------------|-----|
| `s01_boat_water-metro-side` | Modern electric passenger ferry, long side view: white upper body with large dark windows, lilac-violet lower hull, a flowing blue wave graphic along the side. **No logo, no lettering, no registration numbers.** 21:9 | `#00FF00` |
| `s01_boat_wake` | Foamy white wake trail behind a boat, side view, 21:9 | `#FF00FF` |
| `s01_boat_door-panel-left`, `-right` | **Parts.** The boat's interior sliding door panels, seen straight-on from inside: brushed metal frame, tall glass panel. 9:16 | `#FF00FF` |
| `s01_boat_window-frame` | Interior boat window seen straight-on from inside, rounded corners, frame only. **The glass area must be filled with the key colour.** 16:9 | `#FF00FF` |

### Group 3: River life (ref02, ref03)
| File | Description | Key |
|------|-------------|-----|
| `s01_river_hyacinth-clump_01…06` | Floating rafts of water hyacinth, glossy round leaves, varied sizes (small tuft to wide raft). 3 with lilac flower spikes, 3 without. Slight 3/4 top view | `#FF00FF` |
| `s01_river_hyacinth-flower_01…03` | **Parts.** A single pale lilac hyacinth flower spike on its stem, upright, with nothing else | `#00FF00` |
| `s01_river_hyacinth-leaf_01…04` | **Parts.** Single hyacinth leaf with its bulbous stem, different angles | `#FF00FF` |
| `s01_river_palm-leaning_01…03` | Coconut palm leaning strongly over water (trunk curving out to the right), full tree, 9:16 | `#FF00FF` |
| `s01_river_old-tree-leaning_01`, `_02` | Large old broad-canopy tree leaning low over the water, branches nearly touching it, 4:3 | `#FF00FF` |
| `s01_river_canoe` | Small black wooden country canoe, empty, 3:1 | `#00FF00` |

### Group 4: Port (ref04, ref05)
| File | Description | Key |
|------|-------------|-----|
| `s01_port_crane-base` | **Parts.** Ship-to-shore container crane: the tall A-frame legs and machinery house only, **without the horizontal boom**. Steel blue. 9:16 | `#FF00FF` |
| `s01_port_crane-boom` | **Parts.** The long horizontal boom of the same crane, matching scale, with the trolley and dangling cables. 21:9 | `#FF00FF` |
| `s01_port_cargo-ship-hull` | Large cargo ship, side view, dark hull with red waterline, bridge tower at the stern, **empty deck, no containers, no lettering**. 21:9 | `#00FF00` |
| `s01_port_container_01…05` | Single shipping container, side view, one each in: rust `#B5552E`, ochre `#D19A3A`, teal `#2E6E73`, slate blue, white. **No lettering.** 3:1 | `#FF00FF` |
| `s01_port_container-stack` | A stack of mixed containers, 4 high × 6 wide, side view, 3:1 | `#FF00FF` |
| `s01_port_candy_01…05` | **The playful twist:** a twist-wrapped toffee candy, the same proportions as a shipping container, wrapper in each of the 5 container colours, with a hint of corrugated ridges in the wrapper. 3:1 | `#00FF00` |
| `s01_port_tugboat` | Small harbour tugboat, side view, 3:2 | `#00FF00` |

### Group 5: Chinese nets (ref05, ref06, ref07, ref08)
These get rigged so the net dips into the water and rises. **All parts must be at the same scale and angle (side view).**
| File | Description | Key |
|------|-------------|-----|
| `s01_net_platform` | **Parts.** The wooden jetty platform on stilts, with the vertical posts and rocks at the base. 21:9 | `#FF00FF` |
| `s01_net_beam-and-frame` | **Parts.** The cantilever: the long main beam pivoting on the platform, with the four bowed poles spreading out from its tip, **no net mesh**. 16:9 | `#FF00FF` |
| `s01_net_mesh` | **Parts.** The net only: a large pale, semi-transparent-looking square net sagging between four pole tips, as if hanging. 16:9 | `#FF00FF` |
| `s01_net_counterweights` | **Parts.** A row of ropes with hanging round river stones (the counterweights), 9:16 | `#00FF00` |
| `s01_net_fisherman_01`, `_02` | Small fisherman in a lungi and shirt walking along a beam, side view; one with arms out for balance, 9:16 | `#00FF00` |
| `s01_net_silhouette-far_01…03` | Simplified distant Chinese net silhouettes, low detail, single colour, 16:9 | `#FF00FF` |

### Group 6: Birds (ref02, ref06, ref07)
| File | Description | Key |
|------|-------------|-----|
| `s01_bird_kingfisher-perched` | White-throated kingfisher (bright turquoise back, chestnut body, white throat, red beak) perched on a root | `#FF00FF` |
| `s01_bird_kingfisher-flying` | Same kingfisher in flight, wings open | `#FF00FF` |
| `s01_bird_kite-flying_01`, `_02` | Brahminy kite (chestnut body, white head) gliding, two wing positions | `#00FF00` |
| `s01_bird_crow` | Indian house crow perched, side view | `#00FF00` |

### Deliver
- All files as **PNG**, named exactly as above (`.png`), in folders by group.
- A short `notes.txt`: anything you couldn't make match the style, and any part sets that don't line up perfectly.
