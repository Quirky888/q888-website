// Q-Line: the metro map of q888.space. This file is the single source for the map.
//
// To add a page: add one entry to `stations` (pick a line, a spot on it, a label side)
// and, if the line needs to reach the new spot, extend that line's `paths`.
// `npm run build` fails when a public page is neither here nor in `unmappedRoutes`,
// so the map cannot quietly fall behind the site.
//
// Coordinates live in a 680 x 520 space. Keep lines on 0, 45 and 90 degrees.

export type LabelSide = "r" | "l" | "a" | "b" | "bl";
export type StationStatus = "open" | "building";

export interface QLine {
  id: string;
  name: string;
  /** What this line is about, in a few plain words. */
  theme: string;
  color: string;
  /** One line for the service board when nothing is closed. A closed station writes its own notice. */
  statusNote?: string;
  /** Solid track segments. A line may branch, so it can have several. */
  paths: [number, number][][];
  /** Dashed segments for stations that are not open yet. */
  buildingPaths?: [number, number][][];
  /** Where the line name sits on the map. */
  badge: { x: number; y: number; width: number };
}

export interface QStation {
  id: string;
  line: string;
  name: string;
  /** Shorter text drawn on the map when the full name is too wide. */
  label?: string;
  x: number;
  y: number;
  side: LabelSide;
  /** Absent while the page does not exist yet. */
  href?: string;
  status?: StationStatus;
  /** The station of the page the map lives on: "you are here", not a link. */
  current?: boolean;
  note: string;
}

export const lines: QLine[] = [
  {
    id: "spore",
    name: "Spore",
    theme: "Practice: drawings, books and the artist file",
    color: "#4fa36b",
    statusNote: "Organic growth within acceptable limits.",
    paths: [[[340, 260], [200, 260], [140, 200], [140, 140]]],
    badge: { x: 190, y: 140, width: 58 },
  },
  {
    id: "infocigan",
    name: "Infocigan",
    theme: "The market of artefacts",
    color: "#c9962e",
    statusNote: "Financial gravity may vary.",
    paths: [
      [[340, 260], [480, 260], [540, 200], [540, 150]],
      [[480, 260], [540, 320], [540, 420]],
    ],
    badge: { x: 540, y: 118, width: 84 },
  },
  {
    id: "layers",
    name: "Layers",
    theme: "Ideas, research and the three layers",
    color: "#7b5fc4",
    statusNote: "All three layers operational.",
    paths: [
      [[340, 260], [340, 105], [300, 65], [220, 65]],
      // A short side spur: the station of this map itself.
      [[340, 180], [280, 180]],
    ],
    buildingPaths: [[[220, 65], [140, 65]]],
    badge: { x: 140, y: 36, width: 68 },
  },
  {
    id: "ink",
    name: "Ink",
    theme: "Digital Ink and its small print",
    color: "#3e7bd1",
    statusNote: "Finite ink. Indefinite journeys.",
    paths: [
      [[340, 260], [340, 390], [300, 430], [300, 470]],
      // A long spur for Contact, which lives on the homepage and sits far out by the river.
      // It crosses itself once: a small roller-coaster loop on the way.
      [[340, 290], [310, 290], [285, 315], [170, 315], [153, 332], [170, 349], [200, 349], [200, 298], [100, 298]],
    ],
    badge: { x: 300, y: 498, width: 46 },
  },
];

export const home = { id: "home", name: "Home", href: "/", x: 340, y: 260, note: "The interchange. Every line starts here." };

export const stations: QStation[] = [
  // Spore
  { id: "selected-practice", line: "spore", name: "Selected Practice", x: 270, y: 260, side: "a", href: "/selected-practice/", note: "Drawings over photographs, collages, stickers and an altered book." },
  { id: "ogonek", line: "spore", name: "Ogonek", x: 200, y: 260, side: "b", href: "/ogonek/", note: "The altered book, with its own reader." },
  { id: "bureaucracy", line: "spore", name: "Bureaucracy", x: 140, y: 200, side: "l", href: "/bureaucracy/", note: "The artist CV and practice dossier." },
  { id: "earth-cv", line: "spore", name: "Earth CV", x: 140, y: 140, side: "l", href: "/bureaucracy/#earth", note: "The plain, printable version of the CV." },

  // Infocigan
  { id: "overpriced", line: "infocigan", name: "Overpriced Stickers", label: "Overpriced", x: 410, y: 260, side: "a", href: "/overpriced/", note: "Conceptual stickers where price is part of the work." },
  { id: "president", line: "infocigan", name: "President of the Galaxy", label: "President", x: 480, y: 260, side: "bl", href: "/president/", note: "A campaign artwork. Its constitution is one stop over on Layers." },
  { id: "narmail", line: "infocigan", name: "Nar-Mail Express", label: "Nar-Mail", x: 540, y: 200, side: "r", href: "/narmail/", note: "Two-headed cat couriers deliver messages between incompatible realities." },
  { id: "qbag", line: "infocigan", name: "Q-Bag", x: 540, y: 150, side: "r", href: "/qbag/", note: "Experiment 001 in Creative Afterlife: bring a container back and keep using it." },
  { id: "afterlife", line: "infocigan", name: "Afterlife Contract", label: "Afterlife", x: 540, y: 320, side: "r", href: "/afterlife/", note: "Premium eternity paperwork." },
  { id: "aero", line: "infocigan", name: "Aero", x: 540, y: 370, side: "r", href: "/aero/", note: "A sticker that claims an aerodynamic advantage through belief." },
  { id: "dyno", line: "infocigan", name: "Dyno Milk", x: 540, y: 420, side: "r", href: "/dyno/", note: "Genetically resurrected dairy, priced on purpose." },

  // Layers
  { id: "map", line: "layers", name: "Edinburgh Magical Map", label: "Map", x: 340, y: 205, side: "r", href: "/map/", note: "An interactive map of the city with its myths added." },
  { id: "q-line", line: "layers", name: "Q-Line", x: 280, y: 180, side: "l", href: "/q-line/", current: true, note: "The metro of this site. Every page is a station and every line a theme. Pick one and ride." },
  { id: "narrative-reset", line: "layers", name: "Narrative Reset", x: 340, y: 155, side: "r", href: "/narrative-reset/", note: "A proposal that continuing stories may reconsider their direction." },
  { id: "do-not-become-me", line: "layers", name: "Do Not Become Me", x: 340, y: 105, side: "r", href: "/prototype/", note: "A local-first contact protocol, rehearsed." },
  { id: "constitution", line: "layers", name: "Intergalactic Constitution", label: "Constitution", x: 300, y: 65, side: "r", href: "/constitution/", note: "A constitutional research archive that runs from Layer 1 to Layer 3." },
  { id: "research", line: "layers", name: "Research", x: 220, y: 65, side: "a", href: "/research/", note: "Artificial Entelechy, Adaptive Competence, Human Code." },
  { id: "square-bubbles", line: "layers", name: "Square Bubbles", x: 140, y: 65, side: "b", href: "/square-bubbles/", status: "building", note: "The vocabulary of the Q888 universe. Under construction." },

  // Ink
  { id: "contact", line: "ink", name: "Contact", x: 100, y: 298, side: "a", href: "/#contact", note: "Email and collaboration. Say hello." },
  { id: "dink", line: "ink", name: "Digital Ink", label: "Dink", x: 340, y: 320, side: "r", href: "/dink/", note: "The iPad app where every photo becomes one finite Smart Ink." },
  { id: "copyright", line: "ink", name: "Copyright, Licensing & Ethical Use", label: "Copyright", x: 340, y: 390, side: "r", href: "/copyright/", note: "Who owns the artwork and how it may be used." },
  { id: "privacy", line: "ink", name: "Privacy", x: 300, y: 430, side: "l", href: "/privacy/", note: "How Digital Ink treats your data." },
  { id: "terms", line: "ink", name: "Terms", x: 300, y: 470, side: "r", href: "/terms/", note: "The terms of using Digital Ink." },
];

// The hidden station. It is drawn on the map but never rendered as a link:
// the address is read by the script only when a visitor reaches the house.
export const hiddenStation = {
  id: "ai",
  href: "/ai/",
  x: 150,
  y: 470,
  /** Dotted approach from the last station of the Ink line. */
  from: [300, 470] as [number, number],
};

// Pages that belong to a station but are not stations themselves: arriving from one of
// them puts "you are here" on the station. Sub-routes of a station (such as
// /selected-practice/<work>/) need no entry; they are matched by prefix.
export const routeAliases: Record<string, string> = {
  "/ogonek-reader/": "ogonek",
};

// Public pages that are deliberately not stations. Dynamic routes and redirects
// do not need listing.
export const unmappedRoutes: string[] = [
  "/", // Home is the interchange
  "/ogonek-reader/", // part of Ogonek
  "/copyright/version-1-0/", // part of Copyright
  "/cv/", // redirects to /bureaucracy/
];
