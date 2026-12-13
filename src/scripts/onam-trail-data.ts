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

// The edited trip photos lead each gallery (placed by what they show; the editor removed location data),
// followed by earlier picks that show something the edited set does not.
const ed = (sec: string, list: [string, string][]): Photo[] =>
  list.map(([k, alt]) => { const b = `${P}/${sec}-e${k.toLowerCase()}`; return { src: `${b}.webp`, sm: `${b}-sm.webp`, alt }; });

const PHOTOS: Record<string, Photo[]> = {
  s01: [...ed("s01", [["5AC895ED", "Chinese nets on the shore, the port cranes beyond"], ["A5839D59", "Container cranes over the harbour"], ["5EE1B361", "Old houses and a church along the water"], ["D4029664", "A Chinese net beside the red-roofed waterfront"]]),
        ...ph("s01", [[2, "Water hyacinth under mangrove roots"], [3, "Coconut palms leaning out over the bank"], [9, "A Chinese net at dusk, lit by a single lantern"]])],
  s02: [...ed("s02", [["C3EA1D32", "A painted house on a Fort Kochi corner"], ["58F13483", "St Francis Church, where Vasco da Gama was first buried"], ["771365DD", "A cyclist on a rain-washed street of old colonial houses"], ["028392C8", "A cobbled lane of low yellow houses"], ["DSC04181", "The Old Harbour Hotel under its rain trees"], ["DSC04187", "A yellow window behind banana leaves"]]),
        ...ph("s02", [[5, "A wet lane at night between old shuttered houses"], [8, "Mango fish curry with lacy appams"], [12, "The Chinese nets before dawn, reflected in still water"]])],
  s03: [...ed("s03", [["BD96D423", "The clock tower of the Paradesi synagogue"], ["E1B03BB0", "Inside the synagogue: hand-painted tiles and hanging lamps"], ["B3092FE2", "Blue shutters and a yellow front in Jew Town"], ["8847341D", "A rainy lane in Jew Town"], ["1C88B9DA", "An antique shop crowded with masks and brass lamps"], ["9672BB82", "The Mattancherry palace after the rain"]]),
        ...ph("s03", [[1, "Old spice godowns on Bazaar Road"], [5, "A window in the mural-covered corridor of the palace"]])],
  s04: [...ed("s04", [["210E903C", "Brunch by the backwater as a sail drifts past"], ["BE3B8A3A", "A tree-covered islet in the backwater"], ["DSC03736", "Fields of water hyacinth under the palms"], ["DSC03875", "A boatman pulling his canoe through the hyacinth"], ["6FDA2E45", "Palms mirrored in the still water beside a bund"]]),
        ...ph("s04", [[3, "A cyclist on a narrow bund road with water on both sides"], [7, "Small Chinese nets over the flooded fields"], [10, "A lone canoe on the backwater before dawn"]])],
  s05: [...ed("s05", [["00233D0E", "Caparisoned elephants under the pavilion at Thrikkakara"], ["E5BC529F", "The percussion ensemble at night"], ["ABD3DA64", "The wall of oil lamps lit for the evening"], ["81668004", "The Abode of Mahabali, dressed in flowers"], ["0ABB7DAE", "An elephant led through the temple grounds"], ["3CACDAAB", "The Onam feast served in long rows"], ["1F1CE032", "A banana leaf laid with the sadya"]]),
        ...ph("s05", [[12, "A huge bronze uruli in the temple kitchen"]])],
  s06: [...ed("s06", [["3E4D28C6", "The gatehouse of the Vaikom Mahadeva temple between its lamp towers"], ["IMG_2858", "Drummers leading a procession around the temple"], ["A5AC1A9F", "The temple roofs from the sand courtyard"]]),
        ...ph("s06", [[1, "Bright green paddy fields on the road to Vaikom"], [5, "The copper-roofed round shrine in its sand courtyard"], [7, "The annadanam hall, rows of people seated for the temple meal"]])],
  s07: [...ed("s07", [["57F67E2D", "The bow of a kayak pointing across open water to a line of palms"], ["5ADBA172", "A kayaker on glassy water under the evening sky"], ["E5EE5F57", "Paddling beneath tall coconut palms"], ["20C0C64B", "Ducks crossing beside a fallen tree"], ["8E70B50E", "A boat moored under the palms"]]),
        ...ph("s07", [[3, "A narrow stream under overhanging trees"]])],
  s08: [...ed("s08", [["4AE0B1BD", "A field of pink water lilies stretching to the palms"], ["ED297250", "The sun rising orange over the lily field"], ["5B1F14CB", "A lily in bloom beside the canoe at sunrise"], ["C0B21C48", "Holding a pink lily in the canoe"], ["852E541D", "The boatman who poled us through the lilies"], ["DB68D32B", "Two pink water lilies, close up"], ["EC721E70", "Birds over the lily field in the morning light"]]),
        ...ph("s08", [[10, "Lilies and lily pads under coconut palms"]])],
  s09: [...ed("s09", [["875F06F6", "Oarsmen aboard a garlanded snake boat"], ["7D11AF2F", "The Aranmula temple dressed in flowers"], ["0970E76D", "Women in kasavu sarees under a festival parasol"], ["772D4EF8", "A snake boat gliding past the far bank"], ["930E5A23", "An Aranmula metal mirror taking shape"]]),
        ...ph("s09", [[11, "The valla sadya served on a banana leaf"], [14, "An Aranmula metal mirror, held up to show its reflection"]])],
  s10: [...ed("s10", [["E0F8F304", "Oarsmen racing in front of the packed bank"], ["5639C56C", "The tall prows of snake boats pulled up on the bank"], ["3BFC4102", "Mahabali on the boat among the crowd"]]),
        ...ph("s10", [[7, "Oarsmen packed into a snake boat, seen from the prow"], [4, "The feast boat under its red canopy"], [10, "Sunset behind the arched bridge after the last race"]])],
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
