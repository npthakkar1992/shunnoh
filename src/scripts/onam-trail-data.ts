// The Guest of Onam — the trail page (read-first): one screen per section, real trip photos, a map up front.
// The story text for sections 02–10 comes from onam-sections-data.ts (beats joined back into paragraphs).

import { SECTIONS } from "./onam-sections-data";

const P = "/stories/guest-of-onam/photos";

// ── The map: the illustrated map (ready assets/s00/s00_map-clean.png, 848×1264) with pins drawn over it in code ──
// Positions are in the overlay's own units: x 0–100 across, y 0–149 down. Each pin sits just under its little illustration.
export const MAP = { src: "/stories/guest-of-onam/s00/s00_map-clean.webp", sm: "/stories/guest-of-onam/s00/s00_map-clean-sm.webp", w: 100, h: 149.06 };

export type Place = { id: string; name: string; at: [number, number]; side: "l" | "r"; line: string; first: string };
export const PLACES: Place[] = [
  { id: "ernakulam", name: "Ernakulam", at: [49, 36.5], side: "r", line: "Landing in Kochi, and Thrikkakara, the temple where Onam is said to have begun.", first: "t01" },
  { id: "fort-kochi", name: "Fort Kochi", at: [30.5, 59.5], side: "r", line: "The water metro, the Chinese nets, Mattancherry and the islands.", first: "t02" },
  { id: "vaikom", name: "Vaikom", at: [69, 77.5], side: "r", line: "An ancient Shiva temple, and kayaking through the villages.", first: "t06" },
  { id: "changanassery", name: "Changanassery", at: [52, 119.5], side: "r", line: "A dark walk to a field of pink water lilies at sunrise.", first: "t08" },
  { id: "aranmula", name: "Aranmula", at: [80, 132.5], side: "l", line: "The snake boats, the feast, and the race that ends the season.", first: "t09" },
];

export const FACTS = [
  { k: "When", v: "Aug – Sept", note: "Based on Onam" },
  { k: "Places visited", v: "Ernakulam, Fort Kochi, Vaikom, Changanassery and Aranmula" },
  { k: "How long", v: "9 days, 8 nights" },
];

// ── The ten screens ──
export type Photo = { src: string; sm: string; alt: string };
export type Scene = { src: string; sm: string };
export type Stop = { id: string; num: string; place: string; placeId: string; title: string; summary: string; tease: string; scene: Scene; paras: string[]; photos: Photo[] };

// One painted scene per section (the best of the gouache version) and a line to go with it, for the ten-scene preview.
const G = "/stories/guest-of-onam";
const sc = (f: string): Scene => ({ src: `${G}/${f.slice(0, 3)}/${f}.webp`, sm: `${G}/${f.slice(0, 3)}/${f}-sm.webp` });
const PREVIEW: Record<string, { scene: Scene; tease: string }> = {
  s01: { scene: sc("s01_key_06-nets"), tease: "The city falls away as the water metro sails past hyacinth, leaning trees and the port, until the Chinese nets appear." },
  s02: { scene: sc("s02_key_02-graffiti-lane"), tease: "A town that wears its history on its walls: graffiti-adorned lanes, quiet churches, and nets that survive more on history than on logic." },
  s03: { scene: sc("s03_key_05-clock-tower-dusk"), tease: "Narrow lanes of antiques and spice lead you to the country’s oldest synagogue." },
  s04: { scene: sc("s04_key_02-bund-road"), tease: "Thin strips of raised road through flooded fields, and lazy brunches by the backwaters as the sails drift past." },
  s05: { scene: sc("s05_key_02-elephants"), tease: "The temple believed to be the birthplace of Onam, alive with lamps, flowers, gold-crowned elephants and a feast days in the making." },
  s06: { scene: sc("s06_key_02-gate"), tease: "A temple that holds both Shiva and Vishnu in the same breath, its rituals carried out every single day, as they have been for ages." },
  s07: { scene: sc("s07_key_01-open-water"), tease: "Gliding through tranquil backwaters and village canals, kids waving, ducks crossing your way." },
  s08: { scene: sc("s08_key_05-sunrise"), tease: "A pitch-dark walk through the marsh ends with the sun rising out of the water over a field of pink lilies." },
  s09: { scene: sc("s09_key_03-welcome"), tease: "Snake boats rowed to a song, a feast of more than sixty dishes, and the town’s iconic metal mirrors." },
  s10: { scene: sc("s10_key_05-oars-raised"), tease: "Over fifty snake boats take to the river, in a race fuelled by a song." },
};

// The trip photos, in the order Barnali numbered them for each section (scripts/onam-trail-photos.mjs).
const n = (sec: string, alts: string[]): Photo[] =>
  alts.map((alt, i) => { const b = `${P}/${sec}-n${String(i + 1).padStart(2, "0")}`; return { src: `${b}.webp`, sm: `${b}-sm.webp`, alt }; });

const PHOTOS: Record<string, Photo[]> = {
  // no. 1 (the nets with the port beyond) is shown last in the Islands of Kochi instead; no. 5 (container cranes) is left out, both at Barnali's request
  s01: n("s01", ["", "Old houses and a church along the water", "A Chinese net beside the red-roofed waterfront", "A tree-covered islet in the backwater"]).slice(1),
  s02: n("s02", ["A painted house on a Fort Kochi corner", "St Francis Church, where Vasco da Gama was first buried", "A cyclist on a rain-washed street of old colonial houses", "A yellow window behind banana leaves", "The Old Harbour Hotel under its rain trees", "A cobbled lane of low yellow houses"]),
  s03: n("s03", ["The clock tower of the Paradesi synagogue", "An antique shop crowded with masks and brass lamps", "The Mattancherry palace after the rain", "A rainy lane in Jew Town", "Blue shutters and a yellow front in Jew Town", "Inside the synagogue: hand-painted tiles and hanging lamps"]),
  s04: [...n("s04", ["Palms mirrored in the still water beside a bund", "Brunch by the backwater as a sail drifts past", "A boatman pulling his canoe through the hyacinth", "Fields of water hyacinth under the palms"]),
        n("s01", ["Chinese nets on the shore, the port cranes beyond"])[0]],
  s05: n("s05", ["Caparisoned elephants under the pavilion at Thrikkakara", "An elephant led through the temple grounds", "The wall of oil lamps lit for the evening", "The Abode of Mahabali, dressed in flowers", "The percussion ensemble at night", "The Onam feast served in long rows"]),
  s06: n("s06", ["The gatehouse of the Vaikom Mahadeva temple between its lamp towers", "Drummers leading a procession around the temple", "The temple roofs from the sand courtyard"]),
  s07: n("s07", ["A kayaker on glassy water under the evening sky", "The bow of a kayak pointing across open water to a line of palms", "A boat moored under the palms", "Paddling beneath tall coconut palms", "Ducks crossing beside a fallen tree"]),
  s08: n("s08", ["A lily in bloom beside the canoe at sunrise", "Birds over the lily field in the morning light", "Holding a pink lily in the canoe", "A field of pink water lilies stretching to the palms", "The boatman who poled us through the lilies", "Two pink water lilies, close up", "The sun rising orange over the lily field"]),
  s09: n("s09", ["Oarsmen aboard a garlanded snake boat", "A snake boat gliding past the far bank", "The vallasadya served on a banana leaf", "An Aranmula metal mirror taking shape", "The Aranmula temple dressed in flowers", "Women in kasavu sarees under a festival parasol"]),
  s10: n("s10", ["Oarsmen racing in front of the packed bank", "The tall prows of snake boats pulled up on the bank", "Mahabali on the boat among the crowd"]),
};

const strip = (s: string) => s.replace(/<[^>]+>/g, "");
const TAG: Record<string, [string, string]> = {
  s02: ["Fort Kochi", "fort-kochi"], s03: ["Fort Kochi", "fort-kochi"], s04: ["Fort Kochi", "fort-kochi"], s05: ["Ernakulam", "ernakulam"],
  s06: ["Vaikom", "vaikom"], s07: ["Vaikom", "vaikom"], s08: ["Changanassery", "changanassery"], s09: ["Aranmula", "aranmula"], s10: ["Aranmula", "aranmula"],
};

const first: Stop = {
  id: "t01", num: "01", place: "Ernakulam", placeId: "ernakulam", title: "Arriving by water",
  summary: "A ride that sails you far from the city, past rafts of hyacinth and trees lining the shore, watching the scale and action of the port, close enough to feel it, far enough to be a spectator.",
  paras: [
    "It starts with landing in Kochi, a city that owns its present as much as its past. It’s that time of the year when the city is in full action, shops on heavy discounts, restaurants flaunting Onam sadya on their menus, and the streets fill with mundu-clad men and jasmine-haired women in white sarees.",
    "But the whole buzz of the city falls away the moment the water metro’s doors slide shut, starting the miraculously aesthetic journey. The boat parts rafts of hyacinth, nodding their pale lilac flowers as it moves ahead. Old trees along the banks lean so low that they touch their own reflections, and five-star properties run their lawns straight down to the water’s edge. But, with a turn the scene changes and the port comes on display. Cranes stand over anchored cargo ships, their scale so massive that lorry-sized containers look no bigger than a piece of candy. And the iconic Chinese nets appear, hanging on the shore, signalling you have arrived.",
  ],
  photos: PHOTOS.s01, ...PREVIEW.s01,
};

export const STOPS: Stop[] = [
  first,
  ...SECTIONS.map((s): Stop => {
    const paras: string[] = [];
    for (const b of s.beats) { if (b.para || !paras.length) paras.push(b.text); else paras[paras.length - 1] += " " + b.text; }
    return { id: `t${s.id.slice(1)}`, num: s.id.slice(1), place: TAG[s.id][0], placeId: TAG[s.id][1], title: strip(s.title), summary: s.summary, paras, photos: PHOTOS[s.id], ...PREVIEW[s.id] };
  }),
];

const S0 = "/stories/guest-of-onam/s00";
export const HERO = {
  alt: "Onam on a Kerala backwater: a snake boat on the river, a pookalam being laid on the bank, Mahabali, a Kathakali dancer and a tiger dancer",
  natural: { src: `${S0}/s00_landing-natural.webp`, sm: `${S0}/s00_landing-natural-sm.webp` },
  phone: { src: `${S0}/s00_landing-natural-phone.webp`, sm: `${S0}/s00_landing-natural-phone-sm.webp` },
};
