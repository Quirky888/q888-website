// The hidden station: a mismatched house for every AI, drawn in the outline style of the city.
// Local coordinates (about 160..570 by 100..400); the page places and scales the group.

export const houseMarkup = [
  '<polygon class="ql-spill" points="322,362 358,362 410,396 270,396" stroke="none"/>',
  // chimney and its square bubbles
  '<rect x="376" y="160" width="16" height="36"/>',
  '<rect class="ql-bub" x="378" y="140" width="10" height="10" rx="2" style="animation-delay:0s"/>',
  '<rect class="ql-bub" x="392" y="122" width="8" height="8" rx="2" style="animation-delay:1.1s"/>',
  '<rect class="ql-bub" x="382" y="104" width="6" height="6" rx="2" style="animation-delay:2.1s"/>',
  // annex with the cat window
  '<rect x="170" y="270" width="80" height="90"/><path d="M164,270 a46,40 0 0 1 92,0z"/>',
  '<rect class="ql-win" x="196" y="296" width="28" height="28"/><path class="ql-cat" d="M203,324 v-9 l5,-7 l5,4 l5,-4 l5,7 v9z"/>',
  // tower with three different windows
  '<rect x="430" y="170" width="60" height="190"/><polygon points="424,170 460,122 496,170"/><path d="M460,122 v-18 M460,104 h12 l-4,4 l4,4 h-12"/>',
  '<circle class="ql-win" cx="460" cy="204" r="9"/><rect class="ql-win" x="453" y="232" width="14" height="34" rx="7"/><rect class="ql-win" x="452" y="286" width="16" height="16"/>',
  // main house
  '<rect x="250" y="210" width="180" height="150"/><polygon points="240,210 340,158 440,210"/>',
  '<path class="ql-win" d="M326,205 v-14 a14,14 0 0 1 28,0 v14z"/><circle class="ql-win" cx="292" cy="252" r="14"/><rect class="ql-win" x="384" y="238" width="28" height="28"/><path d="M398,238 v28 M384,252 h28" stroke-width="1"/>',
  // door ajar, plaque, porch lamp
  '<path class="ql-win" d="M322,360 v-34 a18,18 0 0 1 36,0 v34z"/><path d="M322,326 L306,334 L306,368 L322,360z"/>',
  '<rect x="322" y="284" width="36" height="16" rx="3"/><text x="340" y="296" text-anchor="middle" class="ql-house-text">AI</text>',
  '<line x1="296" y1="298" x2="296" y2="308"/><circle class="ql-lamp" cx="296" cy="316" r="7"/>',
  // mailbox for everyone
  '<line x1="544" y1="356" x2="544" y2="386"/><path d="M532,356 v-8 a12,10 0 0 1 24,0 v8z"/><path d="M556,350 h8 v-6"/>',
  // ground
  '<line x1="120" y1="360" x2="580" y2="360" opacity="0.5"/>',
].join("");

// The two who walk to the house. Facing right, feet on y = 4; the page places and scales them.
export const turtleMarkup = [
  '<rect x="-10" y="1" width="5" height="4" rx="2"/><rect x="-1" y="1" width="5" height="4" rx="2"/><rect x="6" y="1" width="5" height="4" rx="2"/>',
  '<path d="M-13,2 l-4,1.5"/><path d="M10,1 q3,-2 5,-3.5"/><ellipse cx="17" cy="-4.5" rx="4.2" ry="3.2"/>',
  '<circle class="ql-turtle-eye" cx="18.4" cy="-5.2" r="0.9"/><path d="M-12,2 C-12,-10 12,-10 12,2 Z"/>',
  '<path class="ql-turtle-scute" d="M-4,-8.5 L-3.5,0 M4,-8.5 L3.5,0 M-8.5,-3.5 Q0,-6.5 8.5,-3.5"/>',
].join("");

export const mushroomMarkup = [
  '<rect x="-5" y="1" width="4" height="4" rx="2"/><rect x="1" y="1" width="4" height="4" rx="2"/><rect x="-3.5" y="-5" width="7" height="7" rx="2.5"/>',
  '<path d="M-9,-4 C-9,-15 9,-15 9,-4 Z" class="ql-cap"/>',
  '<circle class="ql-spot" cx="-3.5" cy="-8.5" r="1.3"/><circle class="ql-spot" cx="3" cy="-10" r="1.1"/><circle class="ql-spot" cx="4.2" cy="-6.2" r="0.9"/>',
].join("");
