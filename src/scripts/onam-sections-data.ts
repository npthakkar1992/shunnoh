// The Guest of Onam — sections 02–10: the words (from the story document), which painting goes with each
// beat, and what moves in each painting. Read by OnamStorySection.astro (markup) and onam-read-sections.ts (motion).
//
// Positions:
//   anchor "scene" (default): x / y / w are % of the painting, so the element moves with the painting as it pans.
//   anchor "panel": x / y in % of the visible picture, w in % of its height (cqh).
// Life timing `at: [from, to]` is a fraction of the time that painting is on screen (0 = it appears, 1 = it leaves).

export type Life =
  | { t: "fly"; src: string; frames?: string; w: number; from: [number, number]; to: [number, number]; at?: [number, number]; flip?: boolean; flap?: number; anchor?: "scene" | "panel" }
  | { t: "boat"; src: string; w: number; from: [number, number]; to: [number, number]; at?: [number, number]; flip?: boolean; oars?: number; wake?: boolean }
  | { t: "rise"; src: string; w: number; x: number; y: number; at?: [number, number]; anchor?: "scene" | "panel" }
  | { t: "swing"; src: string; w: number; x: number; y: number; anchor?: "scene" | "panel" }
  | { t: "parasols"; srcs: string[][]; w: number; xs: number[]; y: number }
  | { t: "doors"; left: string; right: string; x0: number; x1: number; y0: number; y1: number; at?: [number, number] }
  | { t: "torch" }
  | { t: "warm"; color?: string; to?: number; at?: [number, number] }
  | { t: "steam"; xs: number[]; y: number }
  | { t: "shimmer"; x: number; y: number; r: number }
  | { t: "paddle"; src: string }
  | { t: "wave"; up: string; down: string; w: number; x: number; y: number }
  | { t: "ducks"; src: string; flap: string; w: number; y: number; n: number }
  | { t: "sadya"; leaf: string; dishes: { src: string; x: number; y: number; w: number }[] }
  // birds that fly on their own clock once the painting is on screen (not tied to scrolling), looping with pauses
  | { t: "flock"; up: string; down: string; birds: { from: [number, number]; via: [number, number]; to: [number, number]; w: number; dur: number; delay: number; flip?: boolean }[] };

export type Scene = { img: string; alt: string; life?: Life[]; focus?: number; sound?: string };
export type Beat = { scene: string; text: string; para?: boolean; hint?: string };
export type Section = { id: string; num: string; title: string; summary: string; scenes: Record<string, Scene>; beats: Beat[] };

const A = "/stories/guest-of-onam";
const EGRET = { up: `${A}/s08/s08_sp_egret.webp`, down: `${A}/s08/s08_sp_egret-down.webp` };

export const SECTIONS: Section[] = [
  // ------------------------------------------------------------------ 02 Fort Kochi
  {
    id: "s02", num: "02 · The Trail", title: "Fort <em>Kochi</em>",
    summary: "A town that wears its history on its walls, weaving graffiti-adorned lanes, quiet churches, leaning tombs, and an empty grave of Vasco da Gama. A fishing town known for its nets, nets that survive more on history than on logic.",
    scenes: {
      walls: { img: "s02_key_01-golden-walls", alt: "Old colour-washed houses of Fort Kochi glowing in the low golden light" },
      graffiti: { img: "s02_key_02-graffiti-lane", alt: "A cobbled lane beside a huge, joyful mural wall" },
      lanes: { img: "s02_key_03-lanes-night", alt: "A narrow lane of shuttered houses as the evening turns to night", sound: "s02-night-lane" },
      paragon: { img: "s02_key_04-paragon-path", alt: "A garden path under fairy lights to the restaurant", sound: "s02-night-lane", life: [{ t: "warm", color: "rgba(255,190,110,0.5)", to: 0.4, at: [0.1, 0.9] }] },
      curry: { img: "s02_key_05-fish-curry-appam", alt: "Mango fish curry with lacy appams", sound: "s02-night-lane", life: [{ t: "steam", xs: [46, 49], y: 44 }] },
      church: { img: "s02_key_06-st-francis", alt: "St Francis Church, where Vasco da Gama was first buried" },
      tombs: { img: "s02_key_07-leaning-tombs", alt: "The old cemetery, its tombs weathered and leaning" },
      cannon: { img: "s02_key_08-beach-cannon", alt: "The old cannon by Fort Kochi beach" },
      nets: { img: "s02_key_09-nets-dawn", alt: "A Chinese net lit with small lamps before dawn", sound: "s02-nets-dawn",
        life: [{ t: "boat", src: `${A}/s02/s02_sp_fisherman-canoe-dawn.webp`, w: 20, from: [76, 86], to: [36, 86], at: [0, 1], flip: true, wake: true }] },
    },
    beats: [
      { scene: "walls", text: "Fort Kochi is a fishing town with a fort’s bones and a port’s memory, a museum town still holding its histories alive. As you step off in the low golden hour, the walls washed in fading colours catch fire," },
      { scene: "graffiti", text: "and the graffiti on them speaks louder than any plaque. It is as if the houses themselves are telling their stories of the rulers who’ve passed through." },
      { scene: "lanes", text: "The lanes invite slowness. With a packet of banana chips in hand, strolling through the narrow lanes lined with old shuttered houses, the evening slides into the night." },
      { scene: "paragon", text: "As the warm lights come on, the walls reveal another side of their beauty, the one best paired with a meal at Paragon:" },
      { scene: "curry", text: "tangy mango fish curry with fluffy, lacy appams, a taste your buds will keep chasing." },
      { scene: "church", para: true, text: "Over the following days, Fort Kochi reveals its older layers. Its quietly standing churches, one of which once held the grave of Vasco da Gama." },
      { scene: "tombs", text: "The old cemetery, its tombs weathered and leaning." },
      { scene: "cannon", text: "The beach, with the first Portuguese cannon standing as a reminder that before this place was a postcard, it was a fort." },
      { scene: "nets", text: "And the Chinese nets, still standing strong along the shore, surviving more on history rather than the math of catch." },
    ],
  },
  // ------------------------------------------------------------------ 03 Mattancherry
  {
    id: "s03", num: "03 · The Trail", title: "Mattancherry, <em>Jew Town</em>",
    summary: "Narrow lanes lined with antiques and wooden masks with spice still thick in the air, lead you to the country’s oldest synagogue, whispering its history once shaped by the palace nearby.",
    scenes: {
      spice: { img: "s03_key_01-spice-road", alt: "Old spice godowns with sacks of pepper, ginger and cardamom" },
      palace: { img: "s03_key_02-palace", alt: "Mattancherry Palace and its ornate gateway" },
      murals: { img: "s03_key_03-palace-murals", alt: "A palace corridor of old murals" },
      synagogue: { img: "s03_key_04-synagogue", alt: "Inside the Paradesi Synagogue: blue-and-white tiles and glass chandeliers" },
      tower: { img: "s03_key_05-clock-tower-dusk", alt: "The synagogue clock tower at dusk" },
      antiques: { img: "s03_key_06-antique-corridor", alt: "A corridor of antique shops at dusk",
        life: [{ t: "swing", src: `${A}/s03/s03_sp_brass-lamps.webp`, w: 22, x: 12, y: -6, anchor: "panel" }] },
    },
    beats: [
      { scene: "spice", text: "From Fort Kochi, the road runs on into Mattancherry, Jew Town, where the past lives on in the present. The lanes still smell of the history that once built the place; spices. The old godowns still in business making the air thick enough to taste: the bite of black pepper, the sharpness of ginger, and the sweetness of cardamom." },
      { scene: "palace", text: "The whole town built around the palace of the king back then," },
      { scene: "murals", text: "now a museum." },
      { scene: "synagogue", text: "And at the end of the lane stands the oldest active synagogue in the country. Walking over its hand-painted tiles, past the golden crowns and copper plates once presented by kings as royal privileges and trade permissions, makes you drift into the past." },
      { scene: "tower", text: "At dusk, as you step out, glance up at the clock tower and look ahead," },
      { scene: "antiques", text: "there lies a corridor of antique shops. Carved animal faces, antique masks, clusters of brass lamps, wooden chests, ceramic jars, the kind of visual that shouts of its past that no camera can do justice to." },
    ],
  },
  // ------------------------------------------------------------------ 04 Islands
  {
    id: "s04", num: "04 · The Trail", title: "The Islands <em>of Kochi</em>",
    summary: "It’s when the landscape turns green and roads taper into thin strips of raised land through the flooded fields lined with coconut groves. These bunds guide your way to lazy brunch spots by the backwaters, roofed by trees, where time passes as you watch the sails drift past.",
    scenes: {
      green: { img: "s04_key_01-green", alt: "Flooded fields, water hyacinth and coconut palms" },
      brunch: { img: "s04_key_03-brunch", alt: "Brunch under the trees beside the backwater",
        life: [{ t: "boat", src: `${A}/s04/s04_sp_sailboat.webp`, w: 6, from: [74, 50], to: [44, 50], at: [0, 1] }] },
      bund: { img: "s04_key_02-bund-road", alt: "A narrow bund road with water pressing from both sides" },
      fields: { img: "s04_key_04-fields-nets", alt: "Flooded prawn fields with small inland nets" },
      village: { img: "s04_key_05-silent-village", alt: "A quiet fishing village at midday" },
      dawn: { img: "s04_key_06-before-dawn", alt: "The backwater before dawn",
        life: [{ t: "boat", src: `${A}/s04/s04_sp_fisherman-casting.webp`, w: 16, from: [30, 78], to: [44, 78], at: [0, 1], flip: true, wake: true }] },
    },
    beats: [
      { scene: "green", text: "Leave the city behind, and Kochi loosens into water. On its outskirts, backwaters stop being something to look at and become the ground itself." },
      { scene: "brunch", text: "Brunch at a countryside resort on the banks here is its own kind of treat: a canopy of trees, sunlight filtering through and sails drifting past in the distance." },
      { scene: "bund", para: true, text: "The island roads here, flanked by coconut groves, narrow into a bund (a raised ribbon of earth) just wide enough to ride along, with water pressing from both sides." },
      { scene: "fields", text: "These flooded fields are farmed for paddy and prawns in rotation, a fact as charming as the scenery itself." },
      { scene: "village", text: "But what stands out the most is the silence. These fishing villages seem deserted by midday." },
      { scene: "dawn", text: "Their life happens before dawn, when boats push out, nets are cast, and the shore fills with voices and the smell of the catch, all before the sun is up." },
    ],
  },
  // ------------------------------------------------------------------ 05 Thrikkakara
  {
    id: "s05", num: "05 · The Trail", title: "The <em>Thiruvonam</em>",
    summary: "The temple that is believed to be the legendary birthplace of Onam, the palace, the capital of King Mahabali’s ancient kingdom, truly comes to life during these ten days. Every corner sparkles with lamps and blooms with flowers, as if it’s actually hosting a guest. Its grand celebration is a spectacle of elaborate gold-crowned elephant processions, and chest-thumping music, all of it building to a community feast so massive that it takes days for the kitchen to put together.",
    scenes: {
      roads: { img: "s05_key_01-lit-roads", alt: "The road to Thrikkakara temple glowing with lights", sound: "s05-courtyard" },
      elephants: { img: "s05_key_02-elephants", alt: "Elephants in gold caparisons, mahouts high on their backs", sound: "s05-procession",
        life: [{ t: "parasols", w: 10.5, y: 48, xs: [24.3, 37.6, 51.1, 65.3, 78.9], srcs: [
          [`${A}/s05/s05_sp_muthukuda-red.webp`, `${A}/s05/s05_sp_muthukuda-green.webp`, `${A}/s05/s05_sp_muthukuda-purple.webp`]] }] },
      music: { img: "s05_key_03-percussion", alt: "Drummers, pipers and cymbal players", sound: "s05-procession" },
      lamps: { img: "s05_key_04-lamp-walls", alt: "Temple walls lined with rows of oil lamps", sound: "s05-temple-night" },
      mahabali: { img: "s05_key_05-mahabali-corner", alt: "Mahabali’s corner heaped with flowers and garlands", sound: "s05-courtyard" },
      courtyard: { img: "s05_key_06-courtyard", alt: "The temple courtyard full of people in crisp, shiny clothes", sound: "s05-courtyard" },
      feast: { img: "s05_key_07-feast-rows", alt: "Long rows of banana leaves at the Onam feast", sound: "s05-kitchen" },
      kitchen: { img: "s05_key_08-kitchen", alt: "Giant urulis on wood fires in the temple kitchen", sound: "s05-kitchen", life: [{ t: "steam", xs: [36, 48, 60], y: 50 }] },
      sadya: { img: "s05_key_07-feast-rows", alt: "", sound: "s05-kitchen", life: [{ t: "sadya", leaf: `${A}/s05/s05_sp_banana-leaf.webp`, dishes: [
        { src: `${A}/s05/s05_sp_rice.webp`, x: 55, y: 60, w: 21 }, { src: `${A}/s05/s05_sp_chips.webp`, x: 22, y: 44, w: 13 },
        { src: `${A}/s05/s05_sp_pickle-banana.webp`, x: 37, y: 38, w: 13 }, { src: `${A}/s05/s05_sp_papadam.webp`, x: 75, y: 38, w: 16 },
        { src: `${A}/s05/s05_sp_payasam.webp`, x: 86, y: 62, w: 12 }] }] },
    },
    beats: [
      { scene: "roads", text: "Far from Fort Kochi, beyond the edge of the main city, lies Thrikkakara, the temple where Onam is said to have begun. And on the eve of Thiruvonam (the main day of Onam), it comes to life: the roads leading in glow with lights, flowers everywhere, and the beats of instruments fill the air." },
      { scene: "elephants", text: "As evening falls, a procession of elephants steps out, huge and slow, foreheads covered in gleaming gold, mahouts perched high on their backs holding the muthukuda (a brightly coloured, embroidered ceremonial parasol)." },
      { scene: "music", text: "The temple thumps with music: the beat of drums, the piercing call of pipes, and the clash of cymbals, all build together until the sound is not just heard but felt in the chest." },
      { scene: "lamps", text: "The temple walls are lit with rows of diyas, flickering their warm glow into the darkness." },
      { scene: "mahabali", text: "One corner, marked as the abode of Mahabali, the king who comes home, is lit and decorated with heaps of flowers and garlands, glowing like a room prepared for a returning guest." },
      { scene: "courtyard", text: "The temple hums with people dressed in shiny, crisp clothes, and here more people doesn’t mean crowding, but warmth and joy." },
      { scene: "feast", para: true, text: "The next day, the temple serves its great Onam feast. It is considered not just a meal but the blessing of the Lord, feeding more than 20,000 people as equals, just as the king once did in his reign." },
      { scene: "kitchen", text: "The enormous kitchen is a spectacle in itself, at work for days in advance." },
      { scene: "sadya", text: "On the feast day, banana leaves are laid in rows and filled with rice, curries, pickles, crisp papadam, and at the very end, the payasam, sweet, warm and creamy. The food is served for hours, until the huge urulis (the cooking vessels) are scraped clean." },
    ],
  },
  // ------------------------------------------------------------------ 06 Vaikom
  {
    id: "s06", num: "06 · The Trail", title: "<em>Vaikom</em>",
    summary: "A temple that holds both Shiva and Vishnu in the same breath. A temple of Shiva, believed to have been consecrated by Vishnu himself, standing at the very spot Shiva chose. So old that it blurs the line between myth and history, still following its rituals, religiously, some so grand they feel like festivals, yet carried out every single day, just as they have for ages.",
    scenes: {
      road: { img: "s06_key_01-road", alt: "A road through paddy fields to a backwater bridge" },
      gate: { img: "s06_key_02-gate", alt: "The temple gate, lamp towers and drummers", sound: "s06-procession" },
      shrine: { img: "s06_key_03-shrine", alt: "The round shrine raised among lamps", life: [{ t: "warm", color: "rgba(255,170,80,0.55)", to: 0.35, at: [0.2, 0.8] }] },
      procession: { img: "s06_key_04-procession", alt: "Musicians circling the temple, devotees following", sound: "s06-procession" },
      doors: { img: "s06_key_05-sanctum-doors", alt: "The sanctum doorway, lit by lamps", sound: "s06-procession",
        life: [{ t: "doors", left: `${A}/s06/s06_sp_door-left.webp`, right: `${A}/s06/s06_sp_door-right.webp`, x0: 41.2, x1: 58.8, y0: 29, y1: 87, at: [0.25, 0.85] }] },
      annadanam: { img: "s06_key_06-annadanam", alt: "People seated in rows for the annadanam" },
    },
    beats: [
      { scene: "road", text: "Have you heard of a temple revered by both Shiva and Vishnu devotees? That is the Vaikom Sree Mahadev temple. A 1,500 years old temple, though its mythological origins trace it back to the Treta Yuga, as a shrine to Shiva said to have been consecrated by Vishnu himself. An hour from Kochi, past paddy fields and backwater bridges, you reach this ancient temple." },
      { scene: "gate", text: "The angan (courtyard) surrounds it, and the sanctum sits at its centre. Men stand at the gate playing drums and shehnai, the sound readying you for what’s inside." },
      { scene: "shrine", text: "Walk in, and the shrine stands tall, raised among the diyas, where the dark room is just lit with flickering lamps. It doesn’t just demand your attention, it holds it." },
      { scene: "procession", para: true, text: "The temple closes three times a day, and each closing is ceremonial, the three shifts marking different purposes of the deity, each with its own set of rituals. A group of musicians strikes up, drums, cymbals and pipes all at once, and begins to circle the temple, followed by a long line of devotees, round and round, many times over." },
      { scene: "doors", text: "Then comes the ritual of closing the sanctum, slow and deliberate, step by step, so grand it feels like a special occasion. It is not. It happens every day, three times a day." },
      { scene: "annadanam", para: true, text: "As the doors close, people start gathering, doesn’t matter if it’s weekend or weekday. By midday, the temple grounds are full, everyone waiting for the annadanam, the prasad, a full meal served on a banana leaf. It is believed that Shiva once disguised himself as a devotee here and came to eat the meal, and ever since, sponsoring meals here has been considered a revered act: a meal meant not just for the body but also for the divine." },
    ],
  },
  // ------------------------------------------------------------------ 07 Kayaking
  {
    id: "s07", num: "07 · The Trail", title: "Kayaking <em>through the villages</em>",
    summary: "You glide through the tranquil backwaters of Kerala, past mangroves, palms, and flocks of ducks crossing your way. It is almost like trespassing into the village life, kids waving, elders relaxing, with nothing but the sound of birds, water and simple silence around you.",
    scenes: {
      open: { img: "s07_key_01-open-water", alt: "From the kayak: wide bright water lined with coconut groves", sound: "s07-open", life: [{ t: "paddle", src: `${A}/s07/s07_sp_paddle.webp` }] },
      canal: { img: "s07_key_02-village-canal", alt: "A narrow canal through a village, an elder on the steps", sound: "s07-open",
        life: [{ t: "wave", up: `${A}/s07/s07_sp_child-wave-up.webp`, down: `${A}/s07/s07_sp_child-wave-down.webp`, w: 4.2, x: 20, y: 62 }] },
      ducks: { img: "s07_key_03-ducks", alt: "A quiet canal by a fallen log", sound: "s07-ducks", life: [{ t: "ducks", src: `${A}/s07/s07_sp_duck.webp`, flap: `${A}/s07/s07_sp_duck-flap.webp`, w: 6, y: 70, n: 6 }] },
      homestay: { img: "s07_key_04-homestay", alt: "A homestay with a houseboat moored alongside", sound: "s07-open",
        life: [{ t: "boat", src: `${A}/s07/s07_sp_kayaker.webp`, w: 14, from: [16, 80], to: [62, 80], at: [0, 1], wake: true }] },
      grass: { img: "s07_key_05-tall-grass", alt: "A narrow stream beneath a fallen tree", sound: "s07-open" },
      sunset: { img: "s07_key_06-sunset", alt: "Sunset over the backwater from the kayak" },
    },
    beats: [
      { scene: "open", text: "A few kilometres from the temple, serene backwaters await. Away from the city crowd and the usual touristy kayaking, this stretch is raw and rustic, almost private." },
      { scene: "canal", text: "From wide, bright stretches lined by coconut groves with stronger currents, to narrow streams through the villages, you navigate the mesh-like canals, gliding so close through the village life of Kerala that you feel part of it. Kids wave with their whole hands calling out “tata,” elders sit in their courtyard watching the creek pass by," },
      { scene: "ducks", text: "when a flock of ducks swims across the path, scattering as your kayaks slip through." },
      { scene: "homestay", para: true, text: "The backwaters run green, silently through the palms and mangroves, with just the sounds of birdsong and paddle splashes, and a sweet fragrance hanging in the air (apparently from the flowers of a tree called the ‘suicide’ tree). The landscape changes every hundred metres: village homes give way to coconut canopies, then to open water perfect for basking in the sun. Luxury homestays with houseboats moored alongside" },
      { scene: "grass", text: "give way to narrow streams through tall grasses, slipping beneath a tree fallen across the canal." },
      { scene: "sunset", para: true, text: "As the sun softens and the sky changes colour, you climb out soaked, in water and in everything else. The calm, so deep, the immersion so complete, that it takes a while to come back to the outer world." },
    ],
  },
  // ------------------------------------------------------------------ 08 Water lilies
  {
    id: "s08", num: "08 · The Trail", title: "Walking <em>to the Water Lilies</em>",
    summary: "An eerie, pitch-dark walk through the marsh, guided only by a distant devotional song, ends in a surprise. Witnessing the sun rise straight out of the water, turning a field full of pink lilies into gold. With the sky changing its colour, the lilies get brighter, and the whole scene blooms right in front of you.",
    scenes: {
      road: { img: "s08_key_01-dark-road", alt: "A dark village road through the marsh", life: [{ t: "torch" }] },
      field: { img: "s08_key_02-field-blue-hour", alt: "A vast field of pink water lilies at blue hour", sound: "s08-field",
        life: [{ t: "flock", ...EGRET, birds: [
          { from: [-8, 30], via: [30, 20], to: [70, 24], w: 4.5, dur: 11, delay: 1 },
          { from: [-14, 36], via: [26, 26], to: [62, 31], w: 3.6, dur: 13, delay: 3.5 }] }] },
      boatman: { img: "s08_key_03-boatman", alt: "A boatman waiting at the water’s edge", sound: "s08-field" },
      through: { img: "s08_key_04-through-lilies", alt: "From the canoe, pushing through the lilies", sound: "s08-field" },
      sunrise: { img: "s08_key_05-sunrise", alt: "The sun rising out of the water over the lily field", sound: "s08-sunrise", life: [{ t: "warm", color: "rgba(255,150,60,0.6)", to: 0.5, at: [0.05, 0.7] }] },
      hand: { img: "s08_key_06-lilies-in-hand", alt: "A hand offering two wet pink lilies", sound: "s08-morning" },
      egrets: { img: "s08_key_07-egrets-field", alt: "The lily field in full morning glow", sound: "s08-morning",
        life: [{ t: "flock", ...EGRET, birds: [
          { from: [26, 70], via: [40, 46], to: [72, 16], w: 5.5, dur: 9, delay: 0.5 },
          { from: [44, 74], via: [56, 52], to: [92, 22], w: 4.8, dur: 10, delay: 2.2 },
          { from: [16, 72], via: [26, 50], to: [52, 20], w: 4.2, dur: 11, delay: 4.5 },
          { from: [60, 72], via: [70, 54], to: [104, 30], w: 3.8, dur: 10, delay: 6.5 }] }] },
    },
    beats: [
      { scene: "field", text: "After the immersive experiences of the villages, there is one more nature trail that can’t be missed during this time: the famous water lilies. Further on, deeper and farther from Vaikom, sits a quiet, vast field of water lilies, far away from tourists. Hardly known, barely findable even on Google Maps, it’s the Paral bund of Changanassery." },
      { scene: "road", para: true, text: "The lilies are night bloomers, folding shut as the sky brightens, so the journey starts when it is still pitch dark outside. The village roads are dark, a little lonely, and quite eerie. The phone torches barely light the way through marshland stretching on both sides. Even the softest rustle pumps your heart faster. And that’s when you hear the Suprabhatam by P Susheela playing at a distance across the marsh, a lull that comforts you through the trail.", hint: "Move your torch" },
      { scene: "field", text: "The lilies stay a secret until the very end of the road. Then, all at once, there they are: a massive stretch of water lilies, all around, as far as the eye can reach." },
      { scene: "boatman", text: "Not a single tourist. Just a couple of boatmen waiting at the water’s edge. The sky changes colour by the minute, and below it lies this vast pink stretch of flowers with white egrets lifting off and flying across them in patches." },
      { scene: "through", para: true, text: "With the sun yet to rise, your canoe pushes off, with no one else in sight. The boatman poles slowly through the flowers, leaving a trail behind." },
      { scene: "sunrise", text: "Then the sun rises, right out of the water, red, orange, and the light floods the whole field. Every flower seems to come alive, glowing in pink, the water turns to gold around them. The kind of moment that blooms in your chest." },
      { scene: "hand", text: "The boatman leans over, picks a couple of flowers, cool and wet, and hands them across." },
      { scene: "egrets", text: "The light grows brighter, and so does the view: the rising sun, the endless pink, and the egrets. For a while there is nothing to do but sit in the boat, soak in the sun, and simply look, not to capture it on camera but to hold it somewhere closer." },
    ],
  },
  // ------------------------------------------------------------------ 09 Aranmula
  {
    id: "s09", num: "09 · The Trail", title: "Aranmula, <em>Where Onam Ends</em>",
    summary: "A town where the Onam celebration takes its last bow, where villages own snake boats that are rowed to the beats of a song sung by the oarsmen. Here, these oarsmen are considered the Lord’s companions, treated to elaborate meals of more than sixty dishes, where each dish is not asked for but sung for. It’s a town that has etched its name globally for its meals and its iconic metal mirrors. Welcome to Aranmula.",
    scenes: {
      temple: { img: "s09_key_01-temple", alt: "Aranmula temple decorated with flowers and welcome plates", sound: "s09-welcome" },
      ghat: { img: "s09_key_02-ghat", alt: "The river ghat at Aranmula, crowded with people in white", sound: "s09-boat-song",
        life: [{ t: "boat", src: `${A}/s09/s09_sp_palliyodam.webp`, w: 54, from: [-30, 79], to: [52, 79], at: [0, 0.85], oars: 13, wake: true }] },
      welcome: { img: "s09_key_03-welcome", alt: "Oarsmen garlanded and welcomed with lamps", sound: "s09-welcome" },
      sadya: { img: "s09_key_04-vallasadya", alt: "The vallasadya: tables of banana leaves heaped with dishes", sound: "s09-sadya" },
      workshop: { img: "s09_key_05-workshop", alt: "A kannadi craftsman polishing a mirror" },
      mirror: { img: "s09_key_06-mirror", alt: "A finished Aranmula mirror in its brass frame", life: [{ t: "shimmer", x: 65, y: 49, r: 13 }] },
    },
    beats: [
      { scene: "temple", text: "Onam does not end on Thiruvonam. Across Kerala, the celebrations carry on for days, and the last of them belong to Aranmula, to its temple, its river, and the snake boat race that brings the season to a close. This is the temple consecrated by Arjuna, worshipping Krishna in his charioteer form, and the chariots of the temple are the renowned snake boats; the palliyodams. Villages along the riverbanks of the temple own these palliyodams and take part in a boat race that is powered by a song, and the oarsmen here are considered the companions of Krishna himself." },
      { scene: "temple", para: true, text: "The day before the race, the temple is in full swing, decorated with flowers and thalams (welcoming plates) to greet its guests; the oarsmen. Men and women dress in traditional clothes, and queue outside the sanctum. At its core, the deity stands at the top of a short flight of stairs lined with lamps, human-sized, adorned in gold, in all his glory." },
      { scene: "ghat", para: true, text: "Down at the ghat, the river is alive. The palliyodams arrive one after another, long and slender, their prows rising high, the oarsmen singing to the beat of the oars." },
      { scene: "welcome", text: "Each crew is met by its hosts, the families sponsoring its feast that afternoon: the vallasadya. The oarsmen are garlanded, and the families perform thalapoli, a welcoming ritual accompanied by traditional percussion music." },
      { scene: "sadya", para: true, text: "After the welcome comes the vallasadya, the meal where the oarsmen are treated and fed like the companions of Lord Krishna, where dishes are not asked for but sung for. It is an elaborate meal of over sixty dishes, first served to the Lord and then to the guests, starting and ending with a song." },
      { scene: "workshop", para: true, text: "Aranmula has made its name in Kerala’s craftsmanship with the Aranmula kannadi, a metal mirror discovered by chance, again tied to the temple, an art guarded by only a few families. As you walk into one of the small shops, a few pieces will be on display, but the craftsmen will be at work behind the scenes, in small homes and workshops with stained walls and piles of old mirror frames." },
      { scene: "mirror", text: "A craftsman smilingly and proudly takes you around the workshop, through the alloy preparation, the casting, the polishing, right up to the finished mirror. What remains secret is just the exact proportion of tin and copper that makes the alloy." },
      { scene: "ghat", para: true, text: "As the day fades, the town prepares for the boat race the next morning. The oarsmen are not professional athletes but shopkeepers, artisans, and other villagers, participating for joy rather than a fierce competition. On the day of the race, the whole town pauses: around fifty-two boats race, each representing a village." },
    ],
  },
  // ------------------------------------------------------------------ 10 The boat race
  {
    id: "s10", num: "10 · The Trail", title: "The <em>Boat Race</em>",
    summary: "Over fifty massive snake boats take to the river, each carrying 50-60 oarsmen. A race fuelled by a song, where the oars follow the beat and the beat follows the oars. Where men are not in jerseys but in traditional white mundu, singing and clapping, rowing the boats that are considered the vehicles of the Lord himself.",
    scenes: {
      paths: { img: "s10_key_01-paths", alt: "A path between barricades down to the riverbank", sound: "s10-race" },
      prows: { img: "s10_key_02-prows", alt: "Crews decorating the tall prows of their snake boats", sound: "s10-prayer" },
      culture: { img: "s10_key_03-culture-boats", alt: "The feast boat and a boat of Kathakali performers", sound: "s10-culture" },
      race: { img: "s10_key_04-race-river", alt: "The river packed with spectators on race day", sound: "s10-race",
        life: [
          { t: "boat", src: `${A}/s09/s09_sp_palliyodam.webp`, w: 36, from: [-34, 71], to: [104, 71], at: [0.02, 1], oars: 12, wake: true },
          { t: "boat", src: `${A}/s09/s09_sp_palliyodam.webp`, w: 43, from: [-42, 80], to: [118, 80], at: [0, 0.92], oars: 13, wake: true },
          { t: "boat", src: `${A}/s09/s09_sp_palliyodam.webp`, w: 52, from: [-52, 92], to: [96, 92], at: [0.04, 1], oars: 14, wake: true },
        ] },
      oars: { img: "s10_key_05-oars-raised", alt: "The winning crew raising their oars", sound: "s10-race" },
      river: { img: "s10_key_06-in-the-river", alt: "People wading in the river to cheer, Mahabali among them", sound: "s10-race" },
      sunset: { img: "s10_key_07-sunset", alt: "Sunset over the river, the last boats on the water" },
    },
    beats: [
      { scene: "paths", text: "On the race day, the town is barricaded with narrow paths that open down to the banks." },
      { scene: "prows", text: "The parked palliyodams prepare for the event, with crews decorating the hoods of their boats and singing prayers before the race begins. Boats keep arriving, oarsmen bare-chested in white mundu, towels wrapped tight against the heat, sweat and sunburn already showing, but hymns still pulsing through the air." },
      { scene: "culture", text: "Then with the national anthem, the event begins: first the thoni (the boat that carries the Onam feast to the temple), then come boats carrying Kerala’s culture on the water: Kathakali and other dance forms performed in groups with singers and musicians, all of Kerala presented on boats." },
      { scene: "race", para: true, text: "Then the race. Four boats in each heat. There are no blue or red teams. Everyone is in white, with the same energy. The singers in each boat pump that energy with song and beat, and the rowers row to it. The songs were written by poets sitting on the boats themselves, so the beat follows the oars and the oars follow the beat, each driving the other." },
      { scene: "oars", text: "As each heat crosses the finish line, the winning crew raises its oars high into the air." },
      { scene: "river", para: true, text: "The air is always thick with excitement; people wade into the river up to their waists to beat the heat and cheer for their boats. And amid all, Mahabali arrives, round-bellied, heavy, his make-up dripping in the heat, and his cane umbrella resting on his shoulder, cheering the crowd." },
      { scene: "sunset", text: "The sun eventually lowers and softens, the sky changes colour, a cool breeze comes off the river, the race going on till it gets dark, and with the final race, the Onam season officially comes to an end." },
    ],
  },
];
