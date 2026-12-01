import images from './practiceImages.json';

export type PracticeImageId = keyof typeof images;
export interface PracticeWork {
  slug: string;
  title: string;
  group: 'drawing' | 'collage' | 'interactive';
  image: PracticeImageId;
  /** The physical work on its own: the photo straightened and cropped to the object's edge. */
  object?: PracticeImageId;
  /** Real size, used to show the physical works at one shared scale. */
  widthCm?: number;
  alt: string;
  medium: string;
  year?: string;
  dimensions?: string;
  summary: string;
  story: string[];
  /** Short factual lines about other people's work inside this one. */
  credits?: string[];
  /** Starts at the photograph and ends at the drawing; made for playing in place and for scrubbing. */
  drawn?: string;
  source?: { image: PracticeImageId; caption: string };
  video?: { src: string; label: string; note: string };
  fullVideo?: string;
  links?: { href: string; label: string }[];
  /** The work already has its own project page, so there is no story page here. */
  projectHref?: string;
}

export const practiceWorks: PracticeWork[] = [
  {
    slug: 'baba-yagas-house', title: 'Baba Yaga’s House', group: 'drawing', image: 'baba-yaga',
    alt: 'A red wooden house transformed with white drawn patterns, a heart on the roof and clawed legs.',
    medium: 'Digital drawing over photography',
    summary: 'An ordinary wooden house grows legs.',
    story: [
      'The house in the photograph is still there. The drawing follows its roof, windows and walls until it can stand up.',
      'Partway through the recording, a pencil sketch is laid over the photograph. Then the legs arrive.',
    ],
    drawn: 'baba-yaga-drawn',
    source: { image: 'baba-yaga-source', caption: 'The house before the drawing was added.' },
  },
  {
    slug: 'interdimensional-self-portrait', title: 'Interdimensional Self Portrait', group: 'drawing',
    image: 'self-portrait', alt: 'Intricate white creatures and mirrored organic forms emerging above a photographed suspension bridge.',
    year: '2022', medium: 'Digital drawing and photographic collage', dimensions: '6399 × 10016 px',
    summary: 'A self-portrait through the world I draw, not through my face.',
    story: [
      'It began with a photograph taken in Lampang, Thailand, and no plan. Mirroring gave the drawing a structure. Then the drawing began to interrupt it, and characters appeared as I continued.',
      'Its first name was Never Ending. I thought I would keep working on it for a long time, until I reached a limit in Procreate and had to stop.',
    ],
    drawn: 'self-portrait-drawn',
    source: { image: 'self-portrait-source', caption: 'The original photograph, taken in Lampang, Thailand.' },
    fullVideo: 'self-portrait-full',
  },
  {
    slug: 'corona-silent', title: 'Corona Silent', group: 'drawing', image: 'corona-silent',
    alt: 'A Belgrade street surrounded by white drawn architecture and the keyboard of a Corona typewriter.',
    year: '2024', medium: 'Digital collage, photography and drawing', dimensions: '6007 × 8414 px',
    summary: 'A typewriter for editing Belgrade.',
    story: [
      'A Belgrade street sits above the keyboard of a Corona Silent typewriter, as if the city could be written, instructed or changed.',
      'I developed the idea in an experiment with ChatGPT as a conceptual collaborator. The photography and drawing are mine.',
    ],
    drawn: 'corona-silent-drawn',
    source: { image: 'corona-source', caption: 'The original Belgrade street photograph.' },
  },
  {
    slug: 'knife-angel', title: 'Knife Angel', group: 'drawing', image: 'knife-angel',
    alt: 'The Knife Angel sculpture in a Leith street, with a drawn crown, wings drawn on two people nearby, and white and black drawing over the buildings.',
    year: '2026', medium: 'Digital drawing over photography',
    summary: 'A memorial angel in Leith, and wings for two people nearby.',
    story: [
      'I took the photograph in September 2026, while the Knife Angel stood at the Kirkgate in Leith, Edinburgh. Around 100,000 surrendered and confiscated blades became a figure with open hands. I drew a crown for the angel and wings for two people nearby. The buildings around them began to change too.',
    ],
    credits: [
      'Sculpture: Knife Angel, the National Monument Against Violence and Aggression, by Alfie Bradley and the British Ironwork Centre.',
    ],
    links: [{ href: 'https://www.edinburgh.gov.uk/knifeangel', label: 'About the Knife Angel in Edinburgh' }],
    drawn: 'knife-angel-drawn',
    source: { image: 'knife-angel-source', caption: 'The original photograph, including the Knife Angel sculpture.' },
  },
  {
    slug: 'd59b', title: 'D59B', group: 'collage', image: 'd59b', object: 'd59b-object', widthCm: 12.5,
    alt: 'A physical collage combining a café photograph, two coffee cups, hand drawing and cut-out text about memory and duplication.',
    year: '2024–2026', medium: 'Hybrid digital and physical collage', dimensions: '18 × 12.5 cm',
    summary: 'Two identical cups. Duplication is forbidden.',
    story: [
      'It started with a photograph from D59B, a coffee shop in Belgrade. I made the digital collage in 2024 and continued it by hand in 2026, with found text and holographic pieces.',
      'Two mirrored cups grow into different things. Around them: “Don’t forget to forget”, “treat_it_as_memory, not_as_file” and “duplication_is_forbidden”. Another line asks, “Still dreaming fund the President of the Galaxy campaign?”',
      'It later connected with Do Not Become Me, my project about originality and other versions of oneself.',
    ],
    links: [
      { href: '/president/', label: 'President of the Galaxy' },
      { href: '/prototype/', label: 'Do Not Become Me' },
    ],
  },
  {
    slug: 'we-are-not-slaves', title: 'We Are Not Slaves — UNIQLO', group: 'collage', image: 'we-are-not-slaves',
    object: 'we-are-not-slaves-object', widthCm: 14.5,
    alt: 'A collaged portrait headed РАБЫ–РАБЫ with a UNIQLO logo, surrounded by strips of a shop receipt on a black sketchbook page.',
    year: '2026', medium: 'Physical collage, found print and shop receipt', dimensions: '21 × 14.5 cm',
    summary: 'A slogan about freedom meets a returns policy.',
    story: [
      'The receipt is from my first UNIQLO purchase, made on my birthday, 2 October 2026. It shares a page with a portrait headed “РАБЫ–РАБЫ”: “slaves–slaves”.',
      'The receipt brought its own lines: “Your statutory rights are not affected.” “Please keep your original receipt, as it must be presented for any return.”',
      'At the bottom, two small cut-outs, «МЫ НЕ» and «РАБЫ» (“we are not” and “slaves”), interrupt the shop’s invitation. Now it says: “Download the РАБЫ app for special benefits, news, and more!”',
    ],
    credits: ['Portrait: reproduction from Marc Klionsky’s triptych We Are Not Slaves (1989), printed in a 1991 issue of Огонёк.'],
  },
  {
    slug: 'special-delivery', title: 'Special Delivery', group: 'collage', image: 'special-delivery',
    object: 'special-delivery-object',
    alt: 'Two X-ray figures kissing, overlaid with a red service slogan, yellow Russian text about nuclear equipment and a Royal Mail logo.',
    medium: 'Physical collage, magazine and leaflet cut-outs',
    summary: 'An X-ray kiss, delivered with nuclear automation equipment.',
    story: [
      'Two X-ray figures kiss. A Royal Mail leaflet promises “To deliver a better all-round service”.',
      'And what is being delivered? The yellow cut-outs answer in Russian: «Оборудование автоматизации для ядерной техники и энергетики», “automation equipment for nuclear technology and energy”.',
    ],
    credits: [
      'X-ray image: AI-generated, cut from a Midjourney magazine.',
      'Logo and slogan: a Royal Mail leaflet.',
      'Russian text: the Soviet magazine Огонёк.',
    ],
  },
  {
    slug: 'handmade-nonsense', title: 'Handmade Nonsense', group: 'collage', image: 'handmade-stickers',
    alt: 'Eight small handmade stickers combining Bauhaus graphics, Russian newspaper fragments and holographic surfaces.',
    medium: 'Handmade collage stickers, found print and reflective finishes', dimensions: 'Various sizes · each an edition of one',
    summary: 'Soviet headlines, Bauhaus posters, Royal Mail receipts. Every sticker is an edition of one.',
    story: [
      'While staying in Georgia, I bought old Soviet magazines and newspapers. I cut them up with British covers, adverts and receipts, and sometimes add my own drawings.',
      'The holographic and glitter surfaces change as they move in the light. Some stickers still have my fingerprints in the glue.',
      'ChatGPT was a second pair of eyes for the descriptions. Some connections were there while I was making the stickers; others appeared later.',
    ],
    links: [{ href: '/overpriced/', label: 'Overpriced: a separate sticker project' }],
  },
  {
    slug: 'digital-ink-flower', title: 'Digital Ink — Flower?', group: 'interactive', image: 'flower',
    alt: 'Digital Ink on an iPad showing a flower assembled from individually coloured square ink cells.',
    year: '2026', medium: 'Experimental digital medium and iPad application', dimensions: '25 × 25 digital ink cells · screenshot 2048 × 2732 px',
    summary: 'A flower made from inks that remember where they came from.',
    story: [
      'Each coloured cell holds a digital ink made from a photograph or an existing artwork. It keeps its identity and its connection to that image.',
      'The canvas is only 25 × 25 cells. What can I make when the material is finite and already carries a memory of something else?',
    ],
    video: { src: 'digital-ink', label: 'Digital Ink in use', note: 'A screen recording of the working app, with sound · 1 min 55 s' },
    links: [{ href: '/dink/', label: 'Explore Digital Ink' }],
  },
  {
    slug: 'edinburgh-magical-map', title: 'Edinburgh Magical Map', group: 'interactive', image: 'edinburgh-map',
    alt: 'A colourful illustrated Edinburgh of interconnected creatures, mushrooms, buildings and hidden places.',
    year: '2026', medium: 'Digital illustration, interactive cartography and storytelling', dimensions: '9603 × 9481 px',
    summary: 'Another layer of Edinburgh. You can walk in.',
    story: [],
    projectHref: '/map/',
  },
];

/** Works with a story page under /selected-practice/. */
export const storyWorks = practiceWorks.filter(work => !work.projectHref);

// The archive's titles are working titles, not newly asserted official names.
export const stickerStories = [
  ['Consumer Goods', '«ТОВАРЫ ШИРПОТРЕБА» / «ул. Ленина, 50»', '“Mass-consumption goods, 50 Lenin Street.” An advert for mass-produced goods becomes an edition of one.'],
  ['Funny / Not', '«СМЕШНО» / «не»', 'The big word says “funny”. The tiny one says “not”.'],
  ['A Cure for Doublethink', '«ПРЕМЬЕРА РУБРИКИ: ЛЕКАРСТВО ОТ ДВОЕМЫСЛИЯ» / «Отдел морали и писем» / «ДВА СЛОВА О СЛУЖБЕ VP»', '“New column: A Cure for Doublethink.” “Department of Morality and Letters.” “Two words about the VP service.” In the source, VP was a public-opinion service. Orwell arrived after the glue.'],
  ['Playing Presidents', '«Мы в солдатики играли — Президентов выбирали. А они летят на съезд. Может, там их Hitler съест.»', '“We played toy soldiers, we elected presidents. Now they’re flying to a congress. Maybe Hitler will eat them there.” In Russian, съезд (congress) rhymes with съест (will eat). Hitler’s name came from a BBC history podcast flyer.'],
  ['Sad Senior Foreman', '«ГРУСТНЫЙ» / «старший мастер цеха № 7» / «бывший член КПСС»', '“Sad. Senior foreman of workshop No. 7. Former member of the Communist Party.” An invented Soviet biography for a cut-up cover portrait from The List, October 2026.'],
  ['A Rouble Tomorrow', '«сегодня за рубль ничего не дают, а завтра будут давать в морду.»', '“Today a rouble gets you nothing; tomorrow it’ll get you a punch in the face.” In Russian, one verb, давать, does both jobs.'],
  ['Certificate of Creativity', '«Творчество» / “Certificate of Posting”', 'Творчество means “creativity”. Next to it, a postal receipt starts to look like official proof.'],
  ['Dunduk Style', '«Дундук — это стиль, а не диагноз»', '“Being a dunduk is a style, not a diagnosis.” A dunduk is an affectionate word for a fool. It grew from a friend’s joke. Later we noticed that the end of диагноз can read as 03, the Soviet ambulance number.'],
  ['Best Day of AI Time', '“Best Day Of All Time” / «СУМЕРКИ» / «КГБ в 1969»', 'One thin strip, and “All Time” can also read as “AI Time”. The strip says “twilight”; the label says “KGB in 1969”.'],
  ['Bauhaus, Founded by Khrushchev', '“BAUHAUS” / “FOUNDED” / «ХРУЩЕВ»', 'An impossible design history: Bauhaus, founded by Khrushchev, with help from a Latvian lottery label.'],
  ['Comtek ’91: Don’t', '“Comtek ’91 delivers the Soviet Union” / “Don’t”', 'A computer advert from 1991 makes a promise. One word answers it.'],
  ['Present / Anti-Soviet?', '“PRESENT” / «АНТИСОВЕТЧИК?»', '“Anti-Soviet?” The question mark stays, next to lettering from a Bauhaus exhibition.'],
  ['Payment for Pieces of Truth', '«ПЛАТА ЗА КУСОЧКИ ПРАВДЫ» / “FIND SUPPORT FROM NOVEMBER”', '“Payment for little pieces of truth.” Support is available from November.'],
  ['Luxury Trading Enterprise', '«ПРЕДПРИЯТИЕ ТОРГОВЛИ» / “luxury” / «А ДЕНЕЖКИ ВРОЗЬ»', '“Trading enterprise. Luxury. But keep the money separate.”'],
  ['We Are Open', '«МЫ ОТКРЫТЫ» / «МЕФИСТОФЕЛЬСТВО ЦЕНЗУРЫ»', '“We are open”, beside “the Mephistophelianism of censorship”.'],
  ['This Is Interesting (Not So)', '“THIS IS INTERESTING” / “NOT SO…”', 'The smallest text argues with the largest.'],
].map(([title, inscription, story], index) => ({
  id: `sticker-${index + 1}`,
  title, inscription, story, image: `sticker-${String(index + 1).padStart(2, '0')}` as PracticeImageId,
}));
