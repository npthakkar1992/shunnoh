# The Guest of Onam — Creative Direction

*Living document. Page-wide tone first, then one direction block per fold. Fold 1 is fully specified; the rest are placeholders to fill as photos arrive.*

---

## 1. The idea in one line

**The reader is the guest.** Like Mahabali, they arrive by water, are welcomed through Kerala at its prime, and leave with the last boat at Aranmula. The page opens on water (the Water Metro) and closes on water (the palliyodams). Every fold in between is one stop on that homecoming.

## 2. The light score (the page's backbone)

Each fold owns a *light*, so scrolling the page feels like living through the trail. This is what gives each fold its own theme while keeping one story.

| # | Fold | Light / time | Feeling | Signature colour |
|---|------|--------------|---------|------------------|
| 0 | Opening | Wet earth drying in sun | Anticipation | Kasavu cream + gold |
| 1 | Arriving by water | Post-monsoon overcast **clearing to sun** | Leaving the noise | Silver-sage → river blue |
| 2 | Fort Kochi | Low golden hour → warm night lights | Slowness | Faded wall pastels on fire |
| 3 | Mattancherry | Dusk, interior shadow, spice haze | Drifting into the past | Pepper black, turmeric, brass |
| 4 | Islands of Kochi | Dappled midday under canopy | Silence | Paddy green, coconut shade |
| 5 | Thiruvonam | Night, lamps, gold | Chest-thumping joy | Diya amber on black, elephant gold |
| 6 | Vaikom | Dark sanctum lit by flame | Held attention | Oil-lamp orange, laterite red |
| 7 | Kayaking | Bright afternoon → soft sunset | Immersion | Backwater green, sky pink |
| 8 | Water Lilies | **Pitch dark → sunrise** (emotional peak) | Blooming in the chest | Black → lily pink → gold |
| 9 | Aranmula | Bright festive day, flowers, brass | Hospitality | Marigold, white mundu, bell metal |
| 10 | The Boat Race | Hard noon → sunset → dark | Exhilaration, then farewell | White, river brown, sunset |

The page darkens twice (Thiruvonam/Vaikom, then the lilies) and ends in darkness after the final race: *the guest has left*.

## 3. Page-wide design system (proposal; approve or change)

**This is a Shunnoh story.** It's built inside the existing Shunnoh Astro site (as its own route, e.g. `/stories/guest-of-onam`) and inherits Shunnoh's typography and base colours. The story adds its own accents on top.

**The frame: kasavu.** The cream-and-gold border of the Onam saree/mundu is the page's chrome: Shunnoh parchment grounds, a thin gold border that runs along the page edges and separates folds. The illustrations live inside this frame.

- From Shunnoh: Parchment `#F5F0E8`, Ink `#1A1714`, Stone `#8A8175`, Terracotta `#B8704B` (brand accent, used for links and labels)
- Story accent: Kasavu gold `#C9A24A`
- Each fold adds its own 4–6 colour palette, **sampled from your Lightroom-graded photos**

**Illustration style:** one style across all folds, decided in the style-frame round (Agent 01). Two candidates:
- **A. Gouache storybook:** painted flat shapes, soft edges, paper grain. Close to Fiaba Mia's warmth.
- **B. Layered paper-cut:** crisp cut-paper planes with soft drop shadows. Built for parallax depth. Close to Dairy Food's boldness.

**Type (Shunnoh's):** Cormorant Garamond for headlines and story text (italic for the hero one-liners), DM Sans for small labels, and **Malayalam script as ornament** for key words (ഓണം, പള്ളിയോടം, സദ്യ) set large and faint behind headlines.

**Guide motif (progress indicator):** Mahabali's ola-kuda (palm-leaf umbrella) moves along a thin trail line at the edge of the screen, showing where you are on the trail. At the very end it's seen on the shoulder of Mahabali at the race.

**Text rhythm per fold:** (1) place name, large; (2) the italic one-liner as the hero line; (3) the long write-up broken into short captions pinned to the moments they describe, never one block. Practical info lives in a separate "Practical Guide" at the end, not inside the story.

**Sound:** a one-time "Step in — sound on" gate at the opening (browsers need a tap before audio). Ambient sound per fold, crossfading between folds. A mute toggle is always visible. Everything must work silently too.

---

## 4. Fold 1 — Arriving by water (full direction)

### What the photos actually say
Your Kochi photos are **overcast, silver, monsoon-soft**, not a bright sunny day. Snake boats don't appear (they belong to Aranmula). So I'm proposing a direction that uses that honestly and still gets you the bright, cheerful feeling:

> **The sky clears as you travel.** The fold starts under silver post-monsoon cloud (the city, the jetty, the port). As the boat moves, the clouds thin and the light warms, so you arrive at the nets in clean light. This literally performs the page's first line: *"wet earth drying in the sun."*

The snake boats + oarsmen's song are saved for the finale (folds 9–10). That makes the arrival and the farewell mirror each other.

### Beats (scroll sequence)

The fold is a **pinned, sideways voyage**: vertical scroll drives the world past a boat that stays roughly centred. About 5–6 screen-heights of scroll.

| Beat | Scroll | What you see | Interaction | Sound |
|------|--------|--------------|-------------|-------|
| **1a. The city** | 0–10% | Kochi at Onam: sale banners, sadya boards, mundu-clad men, jasmine-haired women in white sarees, autos. Busy, layered, slightly chaotic | Elements bob gently on the cursor | City bed: chatter, auto horns, temple bells far off |
| **1b. Doors slide shut** | 10–18% | Two Water Metro door panels slide in from the sides and close over the city. Window frame opens onto water | Scroll *is* the door | Door chime + pneumatic hiss; city muffles to near-silence (low-pass) |
| **2. Hyacinth** | 18–40% | River under silver sky. Rafts of hyacinth with pale lilac flowers. The boat's bow parts them | **Cursor/touch pushes hyacinth away**; flowers nod as the wake passes | Soft engine hum, water lapping at the hull |
| **3. Leaning trees** | 40–55% | Old trees and palms leaning so low they touch their own reflections; resort lawns running to the water. Clouds begin to thin | Reflections **ripple under the cursor** | Birds; a kingfisher call (the kingfisher is a hidden easter egg) |
| **4. The turn → the port** | 55–78% | Camera swings; scale shift. Cranes tower, cargo ships fill the frame | Cranes **swing and lift a container** with scroll. Hover a stack and containers become **wrapped candies** (from the copy line about lorry-sized containers looking like candy) | Distant clanks, a long ship's horn at the reveal |
| **5. The nets — arrived** | 78–100% | Sky now clear and warm. A row of Chinese nets along the shore; the hero net dips into the water and rises nearly empty ("more on history than on logic") | The **net dips with scroll**; the fishermen walk the beam as counterweight | Gulls/kites, creak of the wooden beam |
| **Hand-off** | — | Light slides from clear afternoon toward the golden hour of Fort Kochi (fold 2) | — | Crossfade into fold 2 |

### Fold 1 palette (sampled from your photos; refine after Lightroom)

| Role | Hex | Source |
|------|-----|--------|
| Silver sky | `#D6DFE6` | ref05 / ref08 |
| Haze | `#A1ABB2` | ref05 |
| River slate | `#5E6D66` | ref01 |
| Deep water | `#314842` | ref04 |
| Clearing sky | `#8EA9D0` → `#B9D7FB` | ref03 |
| Bank green | `#4A5F20` | ref02 |
| Hyacinth leaf | `#81A352` / `#94B466` | ref02 |
| Hyacinth flower | `#C9B8E8` (lilac) | ref02, eyeballed |
| Metro violet | `#9B7FC4` (accent) | ref01, eyeballed |
| Container rust / ochre / teal | `#B5552E` / `#D19A3A` / `#2E6E73` | ref04, eyeballed |
| Kasavu gold (arrival light) | `#C9A24A` | page system |

### Photo → element map

| Ref | What we borrow |
|-----|----------------|
| ref01 water metro at jetty | The boat (side view), jetty roof. **Drop the logo and text.** |
| ref02 hyacinth / mangrove | Hyacinth clumps, lilac flowers, mangrove roots, kingfisher |
| ref03 leaning palms | Leaning palm silhouettes, canoe, clearing-sky colour |
| ref04 port | Cranes, cargo ships, container stacks. **Drop the MSC branding.** |
| ref05 net + port | The key composition for the "turn": net in front, port behind |
| ref06 / ref07 rows of nets | Far layer of net silhouettes, birds |
| ref08 hero net close-up | Hero net structure: beam, net, rope-and-stone counterweights, fishermen |
| ref09 dusk net with lantern | **Not fold 1.** Used for the hand-off into Fort Kochi's evening |

### Copy on screen (from your write-up)
- Hero line: *A ride that sails you far from the city, past rafts of hyacinth and trees lining the shore…*
- Beat captions: lifted directly from paragraph 2 of the write-up, one sentence per beat.

---

## 5. Folds 2–10

*To fill as you send photos and thoughts. Same template: what the photos say → beats → interactions → sound → palette → photo-to-element map.*

## 6. Open decisions

1. ~~Style~~: **A, gouache storybook** (decided 2026-11-18). Style images are in `assets/s01/_style/`.
2. ~~Phone video~~: received (`IMG_6119.mov`, 15s, shot through the Water Metro window panning across the port). Its audio is extracted to `assets/s01/audio/_raw/`. It's mostly low engine/hull rumble (up to 75% of the energy is below 200 Hz), with louder moments at about 0s, 6s and 13.5s. That rumble suits the **river bed under beats 2–4**, filtered and looped; it isn't a city sound. The window glare streak in the footage is also a nice visual detail for the boat-window frame (beat 1b).
3. ~~Typography~~: Shunnoh's fonts (decided).
4. ~~Shunnoh piece~~: yes, built inside the Shunnoh Astro site (decided).

---

## Direction update (2026-11-21): read-first layout, gouache version as the base

**Decisions**
- The 3D version (`/stories/guest-of-onam/fold1/`, code in `src/scripts/fold1/`) is **not being pursued**. Kept in the repo for reference only.
- The **gouache illustration version** (`/stories/guest-of-onam/`, code in `src/scripts/onam-fold1.ts` + `src/styles/onam.css`) is the base to build on.
- Feedback from Barnali: the gouache version was a good start, but it was so immersive that she (and readers) forgot to read the text.

**Layout to build next: scrollytelling with the text in charge**
- Two columns on desktop: the story text scrolls normally in the **left** column; the visual is **sticky on the right**.
- As each paragraph scrolls into reading position, the visual on the right evolves to that beat (city jetty → doors shut → hyacinth → leaning trees and resorts → the port → the nets). Animations stay, but they support the paragraph being read rather than take over the screen.
- Same pattern for every later section (Fort Kochi, Mattancherry, islands, Thiruvonam, Vaikom, kayaking, water lilies, Aranmula, boat race).
- Phone: the visual sits as a band on top (or between paragraphs) with the text below; to be designed.

**Visual style being considered**
- Reference: Airbnb's "Dream it. Book it." campaign art. That look is an **isometric 3D diorama**, also called a "floating island" or "miniature world" render: a small self-contained world cut out as a block, seen from a raised three-quarter angle, edges falling away to nothing, soft gradient backdrop, warm tilt-shift lighting.
- Idea: one diorama per beat, painted in the existing gouache style, sitting in the right column and changing as the text advances.

**Versions in this repo**
| Page | Approach | Status |
|---|---|---|
| `/stories/guest-of-onam/` | Gouache keyframes + cut-out sprites, scroll-scrubbed | Base for next round |
| `/stories/guest-of-onam/nets-living/` | "Living painting" of one gouache image | Reference |
| `/stories/guest-of-onam/nets-scene/` | 3D test of the nets | Not pursued |
| `/stories/guest-of-onam/fold1/` | Full 3D journey | Not pursued |

**Assets**: `assets/s01/img/` (57 transparent gouache cut-outs), `assets/s01/keyframes/` (painted scene backdrops), `assets/s01/_style/` (style locks), `ready assets/` (raw Gemini outputs), `references/` (graded trip photos, location data removed), `agent-prompts/` (the Gemini / AI Studio prompts that made them). Web-ready WebPs used by the pages are in `public/stories/guest-of-onam/`.
