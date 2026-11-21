# Agent 01: Style frames (Gemini Pro image)

**Attach:** `ref02_hyacinth-mangrove-kingfisher.jpg`, `ref05_net-with-port-behind.jpg`, `ref08_hero-net-fishermen-closeup.jpg` (from `references/s01-arriving-by-water/graded/`)

---

## Prompt (paste everything below)

You are the lead illustrator for an immersive scroll-story website called **"The Guest of Onam"**, a travel story through Kerala, India, during the Onam festival. The website is built from layered illustrations that move at different speeds as the reader scrolls (parallax). Your job right now is **not** to make final assets. It is to establish the visual style so that all future illustrations match.

The first section, "Arriving by water", is a ride on a Kochi Water Metro boat past rafts of water hyacinth with pale lilac flowers, old trees leaning into their reflections, a giant container port, and finally the Chinese fishing nets of Fort Kochi. The sky starts as silver post-monsoon overcast and clears into warm, clean light as the journey goes on.

Make **4 images**: two scenes, each in two styles.

**Scene 1: Hyacinth.** Based on the attached hyacinth/mangrove photo. A calm river under soft silver-grey sky; rafts of water hyacinth in the foreground with a few pale lilac flower spikes; a mangrove bank behind with arched roots; a small kingfisher perched on a root. Overcast, soft, quiet.

**Scene 2: Arrival at the nets.** Based on the two attached Chinese-net photos. A large Chinese fishing net in the foreground (wooden beam frame, wide pale net, rope with hanging stone counterweights, two small fishermen on the platform), a distant container port with cranes on the horizon, the sky clearing to warm afternoon light. Hopeful, "you have arrived".

**Style A: Gouache storybook.** Hand-painted gouache illustration. Flat, simplified shapes with soft painterly edges and visible dry-brush texture; subtle paper grain over everything; limited palette of 6–8 colours per scene; soft light from the upper left; no hard black outlines; gentle, warm, and quiet, like a premium illustrated children's book or a mid-century travel poster. Simplified but recognisable: the Chinese net's structure must read correctly.

**Style B: Layered paper-cut.** Layered cut-paper illustration. Every element is a flat plane of matte coloured paper with crisp clean edges; depth is shown by soft drop shadows between layers (4–6 visible depth layers); a slight paper-fibre texture; limited palette of 6–8 colours per scene; soft light from the upper left; bold, graphic, modern. Built so each layer could be separated for parallax.

**Palette guidance (both styles):** silver sky `#D6DFE6`, haze `#A1ABB2`, river slate `#5E6D66`, deep water `#314842`, bank green `#4A5F20`, hyacinth green `#81A352`, hyacinth lilac `#C9B8E8`, clearing sky blue `#8EA9D0`, warm accent gold `#C9A24A`.

**Rules:**
- Aspect ratio **16:9**, highest resolution available (4K if possible).
- **No text, letters, logos, watermarks or signatures** anywhere.
- No people facing the camera in close-up; figures are small and in profile.
- Keep compositions uncluttered, with negative space where a headline could sit (upper third).

**Deliver:**
- `s01_style-A_hyacinth.png`, `s01_style-A_nets.png`, `s01_style-B_hyacinth.png`, `s01_style-B_nets.png`
- A one-paragraph note per style describing exactly how you rendered it (brush/texture/edges/shadow/palette), written so another illustrator could reproduce it.

---

## Style lock paragraphs (for prompts 02 and 03)

After you choose, paste the matching paragraph (edited with the agent's own note if useful) into `{{STYLE_LOCK}}`:

**✅ CHOSEN (2026-11-18): Style A, gouache storybook.** The style images are `assets/s01/_style/STYLE_LOCK_overcast.png` (hyacinth/mangrove) and `STYLE_LOCK_clear.png` (nets/port), both from the Gemini app with the watermark cropped out.

**A:** *Hand-painted gouache illustration matching the two attached STYLE_LOCK images exactly (one overcast, one clearing light; same hand, same brush). Flat simplified shapes with soft painterly edges and visible dry-brush texture, subtle paper grain, limited palette, soft light from the upper left, no hard black outlines, gentle and warm.*

**B:** *Layered cut-paper illustration matching the attached STYLE_LOCK image exactly. Flat planes of matte coloured paper with crisp clean edges, a slight paper-fibre texture, limited palette, soft light from the upper left. Single isolated elements have NO drop shadow (shadows are added in code).*
