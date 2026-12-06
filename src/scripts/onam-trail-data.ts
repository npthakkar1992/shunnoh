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

const ph = (sec: string, list: [number, string][]): Photo[] =>
  list.map(([n, alt]) => { const b = `${P}/${sec}-ref${String(n).padStart(2, "0")}`; return { src: `${b}.webp`, sm: `${b}-sm.webp`, alt }; });

const PHOTOS: Record<string, Photo[]> = {
  s01: ph("s01", [[8, "A Chinese fishing net and its crew on the shore at Fort Kochi"], [2, "Water hyacinth under mangrove roots"], [3, "Coconut palms leaning out over the bank"], [4, "Container cranes standing over cargo ships at the port"], [9, "A Chinese net at dusk, lit by a single lantern"]]),
  s02: ph("s02", [[3, "A long painted wall along a cobbled lane in Fort Kochi"], [5, "A wet lane at night between old shuttered houses"], [8, "Mango fish curry with lacy appams"], [9, "St Francis Church, where Vasco da Gama was first buried"], [12, "The Chinese nets before dawn, reflected in still water"]]),
  s03: ph("s03", [[9, "A rain-washed lane in Jew Town at dusk"], [1, "Old spice godowns on Bazaar Road"], [5, "A window in the mural-covered corridor of the palace"], [6, "The clock tower of the Paradesi synagogue"], [10, "An antique shop crowded with brass lamps and carved figures"]]),
  s04: ph("s04", [[6, "Brunch on a table under the trees beside the backwater"], [2, "Water hyacinth and mangroves under a monsoon sky"], [3, "A cyclist on a narrow bund road with water on both sides"], [7, "Small Chinese nets over the flooded fields"], [10, "A lone canoe on the backwater before dawn"]]),
  s05: ph("s05", [[2, "Caparisoned elephants lined up at Thrikkakara temple"], [7, "A wall of oil lamps glowing at night"], [8, "The decorated corner where Mahabali is welcomed"], [10, "Rows of people eating the Onam feast off banana leaves"], [12, "A huge bronze uruli in the temple kitchen"]]),
  s06: ph("s06", [[2, "The gatehouse of the Vaikom Mahadeva temple under piled clouds"], [1, "Bright green paddy fields on the road to Vaikom"], [5, "The copper-roofed round shrine in its sand courtyard"], [7, "The annadanam hall, rows of people seated for the temple meal"]]),
  s07: ph("s07", [[1, "The bow of a kayak pointing across open water to a line of palms"], [3, "A narrow stream under overhanging trees"], [5, "A flock of ducks on the water beside a fallen tree"], [8, "A kayaker on glassy water under a sunset sky"]]),
  s08: ph("s08", [[2, "A field of pink water lilies stretching to a line of palms"], [6, "The sun rising orange over the lily field"], [8, "Two pink water lilies, close up"], [10, "Lilies and lily pads under coconut palms"]]),
  s09: ph("s09", [[2, "A snake boat arriving at the ghat at Aranmula"], [1, "The Aranmula temple dressed in flowers"], [11, "The valla sadya served on a banana leaf"], [14, "An Aranmula metal mirror, held up to show its reflection"]]),
  s10: ph("s10", [[7, "Oarsmen packed into a snake boat, seen from the prow"], [1, "The tall prows of parked snake boats"], [4, "The feast boat under its red canopy"], [9, "Mahabali among the crowd by the river"], [10, "Sunset behind the arched bridge after the last race"]]),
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
