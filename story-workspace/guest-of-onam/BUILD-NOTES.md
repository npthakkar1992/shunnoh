# The Guest of Onam — build notes

## See it locally
The page lives inside the Shunnoh Astro site at **/stories/guest-of-onam**.

```bash
cd shunnoh && npm run dev
```
Then open http://localhost:4321/stories/guest-of-onam/

Nothing is committed or deployed. The page also carries `noindex`.

## Where things are (all under `shunnoh/`)
| File | What it is |
|---|---|
| `src/pages/stories/guest-of-onam.astro` | The page: opening, Fold 1 scenes, captions (all the copy is here) |
| `src/styles/onam.css` | Layout and look. Sizes and positions of every moving piece |
| `src/scripts/onam-fold1.ts` | The scroll timeline (0–100) and interactions |
| `src/scripts/onam-audio.ts` | Sound. Synthesised stand-ins + the real boat rumble |
| `scripts/onam-assets.mjs` | Converts art from `guest-of-onam/assets/s01` to WebP in `public/stories/guest-of-onam/s01` |
| `public/stories/guest-of-onam/` | Web-ready art (4 MB) and audio |

New art: drop PNGs into `guest-of-onam/assets/s01/img` (or `keyframes`), add the name to the list in `scripts/onam-assets.mjs`, run `node scripts/onam-assets.mjs` from `shunnoh/`.

## Fold 1 timeline (scroll position 0–100)
| Range | Scene | What happens |
|---|---|---|
| 0–14 | City | Painted jetty pans; people and an auto cross the foreground |
| 12–26 | Cabin | We step back through the doorway; the doors slide shut (15.5–18.6); zoom into the river-side window |
| 24–46 | Hyacinth | Rafts drift past and move away from the pointer; a kingfisher darts across (36–40) |
| 43–62 | Banks | Leaning trees, a canoe; ripples follow the pointer on the water |
| 59–81 | Port | A cargo ship passes in front; hover or tap its containers to turn them into candy |
| 78–95 | Nets, close | The net dips into the water and rises (83–92) |
| 92–100 | Arrived | The wide painted view of the nets |

In the browser console, `__onam.go(40)` jumps to any position (dev only).

## Known gaps in this first pass
- **Sound is mostly synthesised** (city murmur, horns, door chime, ship horn, waves). Only the boat rumble is a real recording. Not yet listened to by a human: levels and character need a pass, and real ambience should replace the synth.
- Net rig: counterweight stones and the second fisherman aren't used yet; the net is a rigid image (it rotates, it doesn't deform).
- Crane sprites, far-net silhouettes, sale banner, pookalam-in-scene, tug wake and the boat wake are not used yet.
- Sprites generated at 1K (net frame, hull) are slightly soft on large screens.
- The old `astro-dev` preview config can't start from the Claude app (macOS blocks its launcher from the Desktop folder). `astro-attach` attaches to a server that is already running.

---

## Living-painting test: the nets (2026-11-18)
**http://localhost:4321/stories/guest-of-onam/nets-living/**. The first version is untouched at /stories/guest-of-onam/ for comparison.

How it works: one painting (keyframe 06), split into layers, animated in a single WebGL shader (Three.js).
| File | What it is |
|---|---|
| `scripts/onam-living-prep.mjs` | Builds the layers from the painting + Adobe masks (in `guest-of-onam/assets/s01/living/`) |
| `public/stories/guest-of-onam/living/nets_plate.webp` | The painting with the main net painted out |
| `.../nets_net.webp` | The main net + poles as its own layer (same frame), so it can rotate |
| `.../nets_depth.png` | R = near/far (for camera parallax), G = hyacinth zone |
| `.../nets_fx.png` | R = water, G = foliage, B = sky (which effect applies where) |
| `src/scripts/onam-living.ts` | Renderer, scroll choreography, procedural birds, pointer ripples |
| `src/pages/stories/guest-of-onam/nets-living.astro` | The test page |

What moves: water flow + sun glints, pointer and click ripples, a splash when the net touches the water, hyacinth that bobs and parts from the pointer, foliage sway in gusts, slow cloud drift, a depth-parallax camera move from the port to the nets, the net dipping and rising (pivoting on the platform, fading under the waterline), egret flocks and a circling kite with real wingbeats, one shared grade + grain.

Dev: `__living.go(50)` jumps to the dip; `__living.flock()` sends a flock of egrets.

---

## 3D scene test: the nets rebuilt to move (2026-11-18)
**http://localhost:4321/stories/guest-of-onam/nets-scene/**. The other two versions stay for comparison.

Built in Three.js so near things move for real instead of being warped images:
| File | What it is |
|---|---|
| `src/scripts/onam-scene.ts` | The scene: sky shader, reflective water (Three's `Reflector` + custom waves/ripples/glints), wooden rigs, cloth-simulated nets, swinging counterweights, drips, trees, hyacinth, fishermen, birds, painterly (Kuwahara) post-process + grade |
| `src/scripts/onam-figures.ts` | Jointed fishermen (walk + haul poses) and the egret/kite drawings |
| `scripts/onam-scene-prep.mjs` | Cuts the still, far pieces from the painting: `public/stories/guest-of-onam/scene/` (port strip, trees, 2 hyacinth rafts) |
| `src/pages/stories/guest-of-onam/nets-scene.astro` | The test page |

Tuning knobs (all in `onam-scene.ts`): camera path in the `tl.fromTo(cam…)` block (separate values for portrait); dip depth `dip: 0.38`; net slack `this.rest … * 1.3`; water colours `cDeep/cMid/cHor`; painterly strength `R` (Kuwahara radius); fog `THREE.Fog(HAZE, 140, 900)`.
Dev: `__scene.go(46)` jumps to the dip; `__scene.flock()` sends egrets.

---

## Fold 1 rebuilt as one 3D journey (2026-11-18)
**http://localhost:4321/stories/guest-of-onam/fold1/**. This is the new direction; the earlier test pages stay for reference.

The boat travels west along one river (the city is 900 m east of the nets); scroll position T = 0–100 drives the camera along keyframes in `main.ts`.
| T | Beat | Built from |
|---|---|---|
| 0–12 | City jetty at Onam | `fold1/city.ts`: quay, painted facades, jetty shed, bunting + marigolds on verlet ropes, autos, a walking crowd (mundu / saree figures) |
| 12–22 | Doors slide shut, window opens | DOM overlay in `fold1.astro` (`#doors`, `#window`), timed in `main.ts` |
| 22–46 | Hyacinth | `fold1/river.ts`: 90 floating rafts pushed by the bow and the pointer, palms + painted trees on the bank, a kingfisher dart (`birds.ts`) |
| 46–62 | Banks | `river.ts`: procedural leaning palms (swaying fronds, real reflections), lawn, loungers, a drifting canoe |
| 62–82 | The turn to the port | `fold1/port.ts`: 5 cranes with swinging containers, moored ships, a passing ship + tug with wakes; hover its containers → candy |
| 82–100 | The nets | `fold1/nets.ts`: three cloth nets, the hero dips (84–89), rises with fish flipping in it (close-up 90–95), fishermen haul a real rope |
Shared: `fold1/core.ts` (renderer, sky with overcast→clear light score, reflective water with ripples + boat wakes, painterly pass, helpers).
Dev: `__fold.go(72)` jumps; `__fold.flock()` sends egrets.

## Fold 1 richness pass (2026-11-18, later)
Feedback was that the 3D journey read like an old phone game. Same sequence, far more detail and a different renderer setup.

| File | What it adds |
|---|---|
| `fold1/textures.ts` | Canvas-painted textures so no surface is a flat colour: plaster, roof tiles, wood, stone, steel, foliage, grass, palm fronds, shop-house facades, ship deckhouses, ship hulls (plating, rust runs, draught marks, a name) |
| `fold1/flora.ts` | Coconut palms with swaying fronds, mangroves on prop roots, shade trees, bushes, banana plants |
| `fold1/core.ts` | 4× MSAA, soft shadows that follow the camera, a brush-stroke layer on every material (`paint()`), light that shifts with the weather, new water and sky, a generalised Kuwahara paint filter, a quality governor |
| `fold1/city.ts` | Tiled shop-houses with painted shopfronts, jetty shed, bunting and marigold strings on ropes, moored boats, a crowd of about 35 |
| `fold1/river.ts` | Mangrove bank, 130 hyacinth rafts, canoe; resort with hotel block, villas, pool, two jetties with launches, loungers, leaning palms |
| `fold1/port.ts` | Lattice cranes with working trolleys, ships with painted hulls, rails, deck lines and names, tug, yard stacks |
| `fold1/nets.ts` | A real headland with boulders, palms and scrub; two more rope pullers; painted fish |
| `fold1.astro` | Metro doors rebuilt in CSS with a true opening, so the jetty is visible through the glass as they shut |

Camera path change: the boat now rounds the north tip of the nets' headland (keys at T 72, 78.5, 81.6) instead of cutting through it. The passing ship's lane moved to z = -196.

Lessons worth keeping
- `patch` is a reserved word in GLSL; using it as a variable silently breaks the water shader (water renders as flat sky colour).
- Regular sine waves on water become corduroy stripes at grazing angles. Fade each wave band by the size of a pixel on the water (`fwidth`), and confine wake rings to a band around their front.
- `IcosahedronGeometry` has no shared vertices, so `computeVertexNormals()` gives facets. Canopies use radial normals instead.
- Billboards use alpha test, so a soft edge fade becomes a ruled line. The cut is wobbled in the shader.
- Speed: the paint filter and the water loops were the cost, not triangles. Resolution cap 1.5×, filter radius 3 with a 1.4 px step, 18 wakes and 12 ripples. Measured 48–57 fps at 1440×810 in the app's browser pane.
- Dev handle: `__fold.go(T)` jumps the timeline; `__fold.renderer.info` gives draw calls.

Still rough: tree canopies are rounded masses rather than leafy silhouettes; the crowd is small drawn figures; sound is synthesised apart from the boat rumble; not yet run on a real phone.

## Read-first layout: options 1 and 2 (2026-11-21)
Text scrolls in the left column; the picture on the right stays pinned and changes as each paragraph crosses the reading line (on phones the picture pins on top and the text scrolls below). The paragraph being read is full ink; the others rest lighter. A gold voyage line under the picture tracks the trip.

| Page | What's on the right |
|---|---|
| `/stories/guest-of-onam/option-1/` | The existing gouache paintings, choreographed per paragraph: pans, clouds and garland at the jetty, the doors closing, hyacinth you can brush aside, a canoe, a kite and tug, a ship whose containers turn to candy, the net dipping |
| `/stories/guest-of-onam/option-2/` | One gouache diorama per stop. Each rises into place as its paragraph arrives; boats sail along the water edge, birds cross, rafts drift, cloud shadows pass, ripples answer the pointer, touching the ship pops out candy. The last beat lays all six stops out as one trail with the boat sailing through |

Files: `src/styles/onam-read.css` (layout), `src/scripts/onam-read-text.ts` (the words and diorama list), `src/scripts/onam-read-core.ts` (scroll engine: reading line, scene switching, voyage, sound), `src/scripts/onam-read-paint.ts` (option 1), `src/scripts/onam-read-diorama.ts` (option 2).

**Option 2's diorama art is not made yet.** Run `agent-prompts/08-dioramas.md` in AI Studio, save the six PNGs to `ready assets/dioramas/`, then run `node scripts/onam-dioramas.mjs`. The page picks them up automatically; until then each stop shows a placeholder block at the exact angle and size the prompt asks for. The motion paths assume the water runs along each block's front-left edge, as the prompt specifies; once real art is in, the positions in `LIFE` (in `onam-read-diorama.ts`) and `SHIP` may need small nudges.

Dev handle on both pages: `__read.go(n, part)` jumps to paragraph n (0-based).

### Option 1, revision 2 (2026-11-21, after review)
- **The whole fold pins.** One timeline (0–100) is scrubbed by scroll. On the left the passage builds up sentence by sentence (each word fades and sharpens in) and stays; the sentence being read is full ink, earlier ones a shade softer. The last sentence lands at 87; 87–100 is a hold so the whole passage can be read before the page moves on. Sentences run as continuous prose in five paragraphs; the type scales with screen height so the full passage fits on a laptop. On phones, the picture pins on top and the text slides up as it grows.
- **No frame:** the picture's edges dissolve into the page.
- **Removed:** the clouds, the port kite, the candy on the containers, the "touch a container" hint, the composite rig of the net dip (it read as pieces floating). The nets beat is now the nets painting itself: the view leans in towards the nets as a kite crosses, then steps back into warm light for "you have arrived".
- **Birds flap:** the kingfisher and kite are each cut into body and wing layers (CSS clip-paths in `onam-read.css`, `.bird--kf`, `.bird--kite`) and the wings beat.
- **Canoe in the water:** its keel is hidden below the waterline, a faint reflection sits under it, and it leaves a wake from stern and bow while it moves.
- **Containers sit on the deck** (the hull's deck line measured at 40.6% up the image) in tight stacks.
- Kept: the voyage line under the picture with the water metro moving left to right.

Option 2 is paused until option 1 is locked. Its next concept (from the same review): one diorama that stays, with elements arriving and leaving as the text builds up, instead of a new diorama per paragraph. **So the six-diorama prompt (08) should not be run yet**; it will be rewritten for a single diorama.
