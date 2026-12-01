// The faint city under the Q-Line map: a schematic, slightly mythical Edinburgh.
// Drawn once at build time as SVG markup; the page script only reveals it.
// Absolute map coordinates, 680 x 560.

function wave(y: number, amp: number): string {
  let d = `M0,${y} q10,${-amp} 20,0`;
  for (let x = 20; x < 680; x += 20) d += " t20,0";
  return `<path d="${d}"/>`;
}

const RIVER = "M20,340 C110,320 100,250 160,200 S200,110 222,70";
const ROAD = "M285,232 C340,252 400,292 470,340";

function mushroom(x: number, y: number, s: number): string {
  return (
    `<rect x="${x - 4 * s}" y="${y}" width="${8 * s}" height="${14 * s}" rx="2" fill="none"/>` +
    `<path d="M${x - 15 * s},${y} a${15 * s},${13 * s} 0 0 1 ${30 * s},0z" fill="none"/>` +
    `<circle cx="${x - 5 * s}" cy="${y - 6 * s}" r="${2.2 * s}" fill="none"/>` +
    `<circle cx="${x + 6 * s}" cy="${y - 4 * s}" r="${1.8 * s}" fill="none"/>`
  );
}

/** Magic, outline only: the castle on chicken legs, the flame, the fish, the saucer. */
export function cityMagic(): string {
  let h = '<g class="ql-city-stroke ql-city-magic" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" fill="none">';
  h += `<g stroke="#7fa9c4" stroke-width="1.4">${wave(24, 5)}${wave(44, 5)}${wave(62, 5)}</g>`;
  h += '<ellipse cx="540" cy="46" rx="28" ry="8"/><path d="M526,44 a14,14 0 0 1 28,0z"/><path d="M90,30 a14,14 0 1 0 0,28 a10,10 0 1 1 0,-28z"/>';
  h += `<path d="${RIVER}" stroke-width="12"/><path class="ql-city-bgstroke" d="${RIVER}" stroke-width="10.6"/><path d="${RIVER}" stroke-width="1" stroke-dasharray="3 6"/>`;
  h += '<ellipse cx="105" cy="288" rx="16" ry="8"/><path d="M121,288 l12,-8 v16z"/><circle class="ql-city-dot" cx="97" cy="286" r="2"/>';
  h += '<ellipse cx="250" cy="236" rx="78" ry="18"/>';
  h += '<path d="M228,206 v22 l-10,6 M228,228 v8 M228,228 l8,6 M272,206 v22 l-10,6 M272,228 v8 M272,228 l8,6" stroke-width="2"/>';
  h += '<rect x="215" y="150" width="70" height="56"/><rect x="205" y="135" width="18" height="71"/><rect x="277" y="128" width="18" height="78"/><polygon points="203,135 214,114 225,135"/><polygon points="275,128 286,105 297,128"/><polygon points="225,150 250,126 275,150"/><rect x="240" y="168" width="10" height="14"/><rect x="256" y="168" width="10" height="14"/>';
  h += `<path d="${ROAD}" stroke-width="11"/><path class="ql-city-bgstroke" d="${ROAD}" stroke-width="9.6"/><path d="${ROAD}" stroke-width="1" stroke-dasharray="4 5"/>`;
  h += '<rect x="470" y="336" width="24" height="18"/><polygon points="468,336 482,318 496,336"/>';
  h += '<path d="M395,238 Q440,205 485,238z"/><path d="M440,228 q-18,-6 -14,-24 q4,-12 14,-36 q10,24 14,36 q4,18 -14,24z"/><path d="M440,224 q-8,-4 -6,-14 q3,-8 6,-18 q4,10 6,18 q2,10 -6,14z"/>';
  h += '<path d="M505,440 Q545,350 590,400 Q615,380 640,440z"/><circle class="ql-city-dot" cx="560" cy="408" r="3"/><circle class="ql-city-dot" cx="574" cy="408" r="3"/><path d="M558,420 q9,6 18,0"/>';
  h += mushroom(320, 352, 1.2) + mushroom(60, 330, 1) + mushroom(612, 272, 1.1) + mushroom(80, 205, 0.9) + mushroom(405, 425, 1);
  return `${h}</g>`;
}
