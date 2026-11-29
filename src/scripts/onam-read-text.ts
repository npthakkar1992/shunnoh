// The Guest of Onam — Fold 1 "Arriving by water": the words, one entry per paragraph.
// Shared by the read-first layouts (option 1 painted scenes, option 2 dioramas).
// `scene` names the picture shown on the right while this paragraph is being read.
// `t` is where the paragraph sits on the fold's 0–100 timeline (drives the ambient sound).

export type Step = { scene: string; t: number; num?: string; title?: string; text: string; big?: boolean; hint?: [string, string] };

export const STEPS: Step[] = [
  {
    scene: "city", t: 0, num: "01 · The Trail", title: "Arriving <em>by water</em>",
    text: "A ride that sails you far from the city, past rafts of hyacinth and trees lining the shore, watching the scale and action of the port, close enough to feel it, far enough to be a spectator.",
  },
  { scene: "landing", t: 3, text: "It starts with landing in Kochi." },
  { scene: "street", t: 6.2, text: "Shops on heavy discounts, restaurants flaunting Onam sadya on their menus, and the streets fill with mundu-clad men and jasmine-haired women in white sarees." },
  { scene: "cabin", t: 15, text: "But the whole buzz of the city falls away the moment the water metro’s doors slide shut." },
  { scene: "hyacinth", t: 27, text: "The boat parts rafts of hyacinth, nodding their pale lilac flowers as it moves ahead.", hint: ["Brush the hyacinth aside", "Touch the hyacinth"] },
  { scene: "banks", t: 47, text: "Old trees along the banks lean so low that they touch their own reflections, and five-star properties run their lawns straight down to the water’s edge." },
  { scene: "port", t: 63, text: "But, with a turn the scene changes and the port comes on display." },
  { scene: "port", t: 70.5, text: "Cranes stand over anchored cargo ships, their scale so massive that lorry-sized containers look no bigger than a piece of candy.", hint: ["Touch a container", "Tap a container"] },
  { scene: "nets", t: 82.5, text: "And then the iconic Chinese nets appear, hanging on the shore," },
  { scene: "arrive", t: 95.5, text: "signalling you have arrived.", big: true },
];

// where each scene sits on the voyage line under the picture
export const STOPS = [
  { t: 0, label: "Kochi" }, { t: 27, label: "Hyacinth" }, { t: 47, label: "The banks" },
  { t: 63, label: "The port" }, { t: 82.5, label: "The nets" },
];

// Option 2: one gouache diorama per scene (made from agent-prompts/08-dioramas.md).
// `file` is the name in public/stories/guest-of-onam/diorama/ (written by scripts/onam-dioramas.mjs).
export const DIORAMAS = [
  { scene: "city", file: "d01-city", label: "The city jetty at Onam" },
  { scene: "cabin", file: "d02-metro", label: "The doors slide shut" },
  { scene: "hyacinth", file: "d03-hyacinth", label: "Rafts of hyacinth" },
  { scene: "banks", file: "d04-banks", label: "Trees that lean into their reflections" },
  { scene: "port", file: "d05-port", label: "The port" },
  { scene: "nets", file: "d06-nets", label: "The Chinese nets" },
];
