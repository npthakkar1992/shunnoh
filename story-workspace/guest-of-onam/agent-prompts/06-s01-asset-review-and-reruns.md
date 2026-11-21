# Fold 1: asset review (2026-11-18) + re-run prompts

> **UPDATE (re-run batch from AI Studio): all 16 received and accepted.** Fold 1 assets are now complete: 57 cut-outs in `assets/s01/img/`. The broken earlier versions of kingfisher-flying, kite_02, hyacinth-leaf_01, crane-base, crane-boom and ship hull are moved to `assets/s01/_source/superseded/`.
> - All 16 came back at **1K** despite the 2K/4K setting. The net beam-and-frame, net mesh, platform, ship hull and crane base were upscaled 2× locally. They'll look slightly soft on large retina screens. If that shows in the build, regenerate those 5 once AI Studio's resolution setting is confirmed working.
> - Small notes, no redo needed: the net mesh came out more opaque than asked (it gets made see-through in code); fisherman_02 wears a headband that fisherman_01 doesn't (invisible at on-screen size).

**Received:** 57 of 88 requested files. **Cut out and ready:** 44 in `assets/s01/img/` (transparent PNG, trimmed, watermark removed). The 6 keyframes are copied to `assets/s01/keyframes/`.

## Status by group

| Group | Status |
|---|---|
| Keyframes (6) | ✅ All 6, consistent gouache. These become the scene plates (see "What I'll do instead" below) |
| City (9 of 10) | ✅ All usable. banner_02 not needed: I'll mirror and recolour banner_01 |
| Boat (5/5) | ✅ door-panel-left didn't match the right one (a round porthole door vs a glass door), so I replaced it with a mirrored copy of the right panel |
| Port (14/14) | ✅ All usable, but generated at 1K (1376×768). Containers and candies are fine at that size; crane and ship hull are small. See optional re-runs |
| Birds (4 of 5 usable) | ⚠️ kingfisher-perched, kite_01 and crow are good. **kingfisher-flying and kite-flying_02 have the nets scene painted behind them**, so they're unusable |
| River (6 of 18) | ⚠️ canoe, clump_01, clump_04, flower_01, old-tree_01 and palm_01 are good. **hyacinth-leaf_01 has the nets scene behind it**. The other variants weren't generated; I can make variety by flipping, scaling and tinting in code |
| Nets (1 of 9) | ❌ Only counterweights arrived (and they're good). **Platform, beam-and-frame, mesh, 2 fishermen and 3 far silhouettes are missing.** This is the hero moment of Fold 1 |
| Strips (2 of 7 usable) | ⚠️ city-skyline and mid-bank-trees are good. far-bank-overcast and far-bank-clear are broken (one is a copy of the nets keyframe). mangrove-bank, port-skyline and nets-shore are missing |
| Clouds (3 of 5 fair) | ⚠️ 05 is clean, 01 and 03 were cropped clean. 02 and 04 have scenery behind them. Overcast clouds are missing |
| Skies (0 of 2) | Missing |

### What I'll do instead of re-running (no action needed from you)
- **Missing or broken strips:** I'll split the 6 keyframes into depth layers (sky / far bank / mid bank / water / foreground) and use those as the parallax backdrops. They already match perfectly, which separately generated strips never quite do.
- **Skies and overcast clouds:** painted gradients in code (sampled from the keyframes), plus greyed copies of the fair clouds.
- **Hyacinth, palm and tree variants:** flips, scale, rotation and slight colour shifts of the ones we have.

### Style note
The city people, the auto and the birds came out more detailed and realistic than the softer gouache of the keyframes. At the small sizes they'll appear on screen this is fine, and I'll soften them slightly in code (a light blur and grain) so they sit in the painted world.

---

## Where to run the re-runs: **AI Studio** (decided 2026-11-18)
Side-by-side checks show the AI Studio sprites (port group, counterweights) match the gouache keyframes **as well as or better than** the app sprites: flatter painted forms and visible brush streaks, where the app's hyacinth and auto-rickshaw look glossier and more realistic. AI Studio also has no visible watermark and no session limits. Two settings matter:
- **Model:** Gemini 3 Pro Image (Nano Banana Pro), not 2.5 Flash.
- **Output resolution: set 2K (or 4K) in the run settings.** The port batch came back at 1K (1376×768) because this was left at the default. Aspect ratio as each row says.

Everything below ("fresh chat", attachments, one file per turn) applies the same way in AI Studio.

## Why some images had the nets scene behind them
That chat reused its previous output as context. The fix: **start a fresh chat for the re-runs**, attach only the two style images plus the listed photos, and keep the "no scenery" line below.

---

## Re-run prompt A: Chinese nets (required)
**Fresh AI Studio chat, Gemini 3 Pro Image, 2K.** Attach `STYLE_LOCK_overcast.png`, `STYLE_LOCK_clear.png`, `ref05`, `ref08` (from `graded/`). Paste below, then ask for **one file per turn by name**.

> You are producing individual illustrated parts for an animated website about Kochi, Kerala. Style: hand-painted gouache illustration matching the two attached STYLE_LOCK images exactly (soft painterly edges, dry-brush texture, warm light from the upper left, no black outlines).
>
> These parts make up ONE Chinese fishing net (see the attached photos) that will be rigged and animated: the cantilever pivots and the net dips into the water. **All parts must be at the same scale and the same side-on angle, facing right (net out over the water on the right)**, so they fit back together exactly.
>
> **Rules for every image:** one part only, centred, fully in frame with 10% margin. **Isolated object only: no scenery, no water, no sky, no horizon, no other objects.** Perfectly flat, uniform key-colour background as listed, with no gradient, texture, shadow or reflection on it. Keep the bottom-right 15% of the frame empty. No text or logos.
>
> | File | Part | Key |
> |---|---|---|
> | `s01_net_platform` | The wooden jetty platform on stilts, with posts, and a few rocks at the base. 21:9 | `#FF00FF` |
> | `s01_net_beam-and-frame` | The cantilever only: the long main beam, with four bowed poles spreading from its tip. **No net mesh, no ropes with stones.** 16:9 | `#FF00FF` |
> | `s01_net_mesh` | The net only: a large pale, see-through square net sagging between four corner points, as if hanging from pole tips. 16:9 | `#FF00FF` |
> | `s01_net_fisherman_01` | Small Kerala fisherman in a lungi and vest, side view, walking along a beam | `#00FF00` |
> | `s01_net_fisherman_02` | Same fisherman, arms out for balance, mid-step | `#00FF00` |
> | `s01_net_silhouette-far_01`, `_02`, `_03` | A distant Chinese net on its platform, simplified, low detail, single muted blue-grey colour, each a slightly different angle. 16:9 | `#FF00FF` |

## Re-run prompt B: three replacements (required)
**Fresh chat, Pro model.** Attach both style images + `ref02` (kingfisher, hyacinth) + `ref06` (kites). Same "Rules for every image" as above.

> | File | Description | Key |
> |---|---|---|
> | `s01_bird_kingfisher-flying` | White-throated kingfisher (bright turquoise back and wings, chestnut head and body, white throat, red beak) in flight, wings open, side view | `#FF00FF` |
> | `s01_bird_kite-flying_02` | Brahminy kite (chestnut body, white head and chest) gliding, wings in a different position from a flat glide | `#00FF00` |
> | `s01_river_hyacinth-leaf_01` | A single water hyacinth leaf: glossy round leaf on its swollen spongy stem. Just the leaf | `#FF00FF` |

## Re-run prompt C: higher-resolution port pieces (optional, recommended)
These three appear large during the "scale" moment of the port reveal. They came back at 1K; ask for **high resolution**. Fresh chat, Pro model, both style images + `ref04`.

> `s01_port_crane-base`, `s01_port_crane-boom`, `s01_port_cargo-ship-hull`: same descriptions as in prompt 03, same rules as above, highest resolution available.

## Optional: more variety
2 more hyacinth clumps (`_02` a small single tuft, `_03` a long thin raft) would make the river richer than flips alone. Use the same chat as prompt B.

---

## When they're back
Drop them into `guest-of-onam/ready assets/` with the same names. I'll cut them out the same way.
