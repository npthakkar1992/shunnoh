# Agent 05: Fold 1 sound design sourcing

**Agent type:** any agent with web browsing (ChatGPT, Gemini, Claude). If it can also edit audio (e.g. a code agent with ffmpeg), it can do the "Prepare" step too; otherwise you or Claude can do that step.
**Best source first:** if you have phone videos from the Water Metro ride, the Fort Kochi shore or the city, send them to Claude. Their real audio beats any library sound.

---

## Prompt (paste everything below)

You are a sound designer sourcing ambient audio for section 1 of an immersive scroll-story website about Kerala, India, during the Onam festival. Section 1, "Arriving by water", moves from a busy Kochi street → a passenger ferry's doors closing → a quiet river with floating water hyacinth → trees and birds along the bank → a container port → the Chinese fishing nets of Fort Kochi. Sounds play softly in the background and crossfade as the reader scrolls. **No music in this section.**

### Find these sounds

| ID | What | Length / type | Notes |
|----|------|---------------|-------|
| `s01_city-bed` | Busy South Indian street: crowd chatter (ideally Malayalam or any South Indian language), auto-rickshaw engines and horns, distant temple bells | 60s+ loopable bed | Avoid recognisable music or announcements |
| `s01_door-close` | Modern ferry/metro sliding doors closing: chime + pneumatic hiss + soft thud | one-shot, 1–3s | |
| `s01_river-bed` | Inside/on a slow electric boat: low soft engine hum + water lapping against the hull | 60s+ loopable bed | Calm, not a loud diesel engine |
| `s01_birds-bank` | Tropical riverbank birdsong, light | 30s+ loop | Kerala/South India recordings preferred |
| `s01_kingfisher-call` | White-throated kingfisher call | one-shot | Check xeno-canto.org, *Halcyon smyrnensis* |
| `s01_port-bed` | Distant container port: metal clanks, machinery hum, far-off reversing beeps | 30s+ loop | Distant, never harsh |
| `s01_ship-horn` | One long, deep cargo ship horn, heard from a distance | one-shot | |
| `s01_shore-bed` | Shoreline: small waves on rocks, wind, gulls or kites calling, occasional wooden creak | 60s+ loop | |
| `s01_beam-creak` | Heavy wooden beam creaking under load + rope strain | one-shot, 2–4s | Plays when the net dips |

### Sources and licensing (strict)
- **Allowed:** Freesound.org with **CC0 or CC-BY** only (no "NonCommercial"), Pixabay Sound Effects, xeno-canto.org recordings marked **CC-BY or CC-BY-SA** (no "NC"), Sonniss GDC bundles.
- **Not allowed:** BBC Sound Effects (non-commercial licence), YouTube rips, anything with unclear licence.
- For every sound, record: title, URL, author, licence, and the exact credit line required.

### Prepare (only if you can edit audio)
- Trim, fade in/out 200 ms, and make beds **seamlessly loopable** (crossfade the loop point).
- Mono is fine for one-shots; beds in stereo.
- Normalise: beds to about **-23 LUFS**, one-shots to about **-18 LUFS**.
- Export as **.mp3 at 160 kbps** (and `.m4a` AAC if possible). Keep each bed under 1.5 MB.

### Deliver
- `assets/s01/audio/<ID>.mp3` for each item you could prepare
- `assets/s01/audio/sources.md`: a table of ID → title, URL, author, licence, credit line, and whether it's prepared or just a link
- If something couldn't be found with a clean licence, say so; don't substitute something unlicensed.
