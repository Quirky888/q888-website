import images from './practiceImages.json';

export type PracticeImageId = keyof typeof images;
export interface PracticeWork {
  slug: string;
  title: string;
  group: 'drawing' | 'collage' | 'interactive';
  image: PracticeImageId;
  alt: string;
  medium: string;
  year?: string;
  dimensions?: string;
  summary: string;
  story: string[];
  source?: { image: PracticeImageId; caption: string };
  video?: { src: string; label: string; note: string };
  fullVideo?: string;
  links?: { href: string; label: string }[];
}

export const practiceWorks: PracticeWork[] = [
  {
    slug: 'interdimensional-self-portrait', title: 'Interdimensional Self Portrait', group: 'drawing',
    image: 'self-portrait', alt: 'Intricate white creatures and mirrored organic forms emerging above a photographed suspension bridge.',
    year: '2022', medium: 'Digital drawing and photographic collage', dimensions: '6399 × 10016 px',
    summary: 'A self-portrait through the world I draw, rather than through my physical appearance.',
    story: [
      'I began with a photograph taken in Lampang, Thailand. The drawing developed without a predetermined outcome. Mirroring and symmetry offered a structure, then the growing drawing began to interrupt it. Characters and hidden forms appeared as I continued.',
      'Its first name was Never Ending. I thought I would keep working on it for a long time, until I reached a limit in Procreate and had to stop. That earlier name still appears on some of the process files.',
      'The finished work became Interdimensional Self Portrait because it is part of me. The portrait is held in the imagined reality I made around the photograph.'
    ],
    source: { image: 'self-portrait-source', caption: 'The original photograph, taken in Lampang, Thailand.' },
    video: { src: 'self-portrait', label: 'Drawing process · 30 seconds', note: 'An accelerated recording from the original drawing session. Intermediate states belong to the process, not to separate finished works.' },
    fullVideo: 'self-portrait-full',
  },
  {
    slug: 'corona-silent', title: 'Corona Silent', group: 'drawing', image: 'corona-silent',
    alt: 'A Belgrade street surrounded by white drawn architecture and the keyboard of a Corona typewriter.',
    year: '2024', medium: 'Digital collage, photography and drawing', dimensions: '6007 × 8414 px',
    summary: 'A vintage typewriter becomes an interface to an alternative Belgrade.',
    story: [
      'A photograph of a Belgrade street becomes the setting for a fictional interface based on a Corona Silent typewriter. The keyboard sits below the city, placing an everyday street inside a system that could be written, instructed or changed.',
      'I developed the concept through an experiment with ChatGPT as a conceptual collaborator. Photography and my drawing bring magic, technology and the possibility of a programmable reality into one image.'
    ],
    source: { image: 'corona-source', caption: 'The original Belgrade street photograph.' },
    video: { src: 'corona-silent', label: 'Drawing process · 30 seconds', note: 'The recorded development of the drawing around the photograph.' },
  },
  {
    slug: 'baba-yagas-house', title: 'Baba Yaga’s House', group: 'drawing', image: 'baba-yaga',
    alt: 'A wooden house transformed with white drawn creatures, an ornate roof and a large clawed leg.',
    medium: 'Digital drawing over photography',
    summary: 'A photographed wooden house takes on another life through drawing.',
    story: [
      'The wooden house in the original photograph remains visible inside the drawing. An altered roof, small creatures and a clawed leg let an ordinary building take on the character of Baba Yaga’s house.',
      'The source photograph and process recording show how much of this second world grows from the shape of the building already there. The drawing continues beyond its walls into the surrounding darkness.'
    ],
    source: { image: 'baba-yaga-source', caption: 'The house before the drawing was added.' },
    video: { src: 'baba-yaga', label: 'Drawing process · 30 seconds', note: 'A short recording of the photograph becoming part of the drawing.' },
  },
  {
    slug: 'knife-angel', title: 'Knife Angel', group: 'drawing', image: 'knife-angel',
    alt: 'A photographed Knife Angel sculpture and street scene with white drawn wings, faces and altered buildings.',
    medium: 'Digital drawing over photography',
    summary: 'Another drawn layer around a photographed sculpture and the people beside it.',
    story: [
      'The photograph holds a sculpture, buildings and people sharing a public space. White lines extend the architecture, add faces and place another set of wings around a person in the foreground.',
      'The original sculpture remains part of the photographed scene. My contribution is the drawing and its relationship to that scene; the source image is shown alongside the finished work so the transformation can be followed.'
    ],
    source: { image: 'knife-angel-source', caption: 'The original street photograph, including the existing Knife Angel sculpture.' },
    video: { src: 'knife-angel', label: 'Drawing process · 30 seconds', note: 'The drawing developing around the existing scene.' },
  },
  {
    slug: 'd59b', title: 'D59B', group: 'collage', image: 'd59b',
    alt: 'A physical collage combining a café photograph, two coffee cups, hand drawing and cut-out text about memory and duplication.',
    year: '2024–2026', medium: 'Hybrid digital and physical collage', dimensions: '18 × 12.5 cm',
    summary: 'A café photograph develops through digital drawing, then physical collage, into different versions of itself.',
    story: [
      'The starting photograph was taken at D59B coffee shop in Belgrade. I made the digital collage in 2024, then continued it with physical materials in 2026. Photography, drawing, found text and holographic elements now occupy the same object.',
      'Two mirrored coffee cups develop into different forms. “Don’t forget to forget” and the text about duplication bring memory and individuality into that relationship: repetition provides a beginning, while each version acquires a different life.',
      'The work also connects with Do Not Become Me, my ongoing exploration of identity, originality and alternative versions of oneself. This connection became part of the work’s developing history; it is not a claim that the later project was the original intention in 2024.'
    ],
    links: [{ href: '/prototype/', label: 'Do Not Become Me' }],
  },
  {
    slug: 'we-are-not-slaves', title: 'We Are Not Slaves — UNIQLO', group: 'collage', image: 'we-are-not-slaves',
    alt: 'A collaged portrait from We Are Not Slaves beside an original UNIQLO receipt on a black sketchbook page.',
    year: '2026', medium: 'Physical collage, found print and shop receipt', dimensions: '21 × 14.5 cm',
    summary: 'A historical slogan meets the receipt from my first UNIQLO purchase.',
    story: [
      'A reproduction from Marc Klionsky’s 1989 triptych We Are Not Slaves, published in a 1991 issue of Ogonyok, shares a page with the receipt from my first UNIQLO purchase. I made that purchase on my birthday, 2 October 2026.',
      'The historical phrase enters a personal record of buying something. The receipt keeps a precise trace of an ordinary transaction beside a much larger statement about freedom. Their meeting opens a question about consumption and independence; it is not intended as criticism of the brand itself.'
    ],
  },
  {
    slug: 'special-delivery', title: 'Special Delivery', group: 'collage', image: 'special-delivery',
    alt: 'A monochrome mother-and-child image overlaid with service advertising, Russian technical text and a Royal Mail label.',
    medium: 'Physical collage and found printed material',
    summary: 'An intimate image meets the language of service, equipment and delivery.',
    story: [
      'An image of a mother and child is interrupted by “TO DELIVER A BETTER ALL-ROUND SERVICE”, fragments of Russian technical advertising and a Royal Mail label. The original languages remain visible together on the same surface.',
      '“Delivery” can be read through the postal label, the service promise and the image of a child. That relationship is a reading of the assembled work. The fragments keep enough of their previous contexts for more than one interpretation to remain possible.'
    ],
  },
  {
    slug: 'handmade-nonsense', title: 'Handmade Nonsense', group: 'collage', image: 'handmade-stickers',
    alt: 'Eight small handmade stickers combining Bauhaus graphics, Russian newspaper fragments and holographic surfaces.',
    medium: 'Handmade collage stickers, found print and reflective finishes', dimensions: 'Various sizes; unique physical objects',
    summary: 'Different histories, languages and materials meet in small, one-off objects.',
    story: [
      'While staying in Georgia, I bought old Soviet magazines and newspapers. Their language and imagery meet material from other places and periods: a British magazine cover, an advertisement, a Bauhaus graphic or a postal receipt can all enter the same sticker.',
      'I cut, rearrange and layer the printed fragments, sometimes adding my own drawings. Holographic and glitter finishes change as the object moves in the light. Some stickers retain my fingerprints in adhesive residue: small physical traces that cannot be repeated in quite the same way.',
      'The handmade originals are intended as unique objects, each an edition of one. They form a separate part of my practice from Overpriced, the luxury sticker project.',
      'The accompanying descriptions developed in conversation with ChatGPT as a second pair of eyes. Some connections were present during making; others appeared afterwards. The original Russian text stays in each work, with translations here so the wordplay can travel.'
    ],
    links: [{ href: '/overpriced/', label: 'Overpriced: a separate sticker project' }],
  },
  {
    slug: 'digital-ink-flower', title: 'Digital Ink — Flower?', group: 'interactive', image: 'flower',
    alt: 'Digital Ink on an iPad showing a flower assembled from individually coloured square ink cells.',
    year: '2026', medium: 'Experimental digital medium and iPad application', dimensions: '25 × 25 digital ink cells · screenshot 2048 × 2732 px',
    summary: 'An image made from digital inks that retain an identity and a history.',
    story: [
      'Each coloured cell contains a digital ink transformed from a photograph or an existing artwork. The ink retains an identity, provenance and a connection with the image it came from, rather than becoming an anonymous colour value.',
      'Flower? uses a 25 × 25 cell canvas. The limited grid is part of the experiment: what can I make when the material is finite and already carries the memory of something else?',
      'Digital Ink is both an artwork and a working iPad application. The recording below documents the actual interface and its behaviour. The project page explains the wider system and links to the application.'
    ],
    video: { src: 'digital-ink', label: 'Application demonstration · 1 minute 55 seconds', note: 'The original screen recording, optimised for web playback. This is documentation of the functioning application.' },
    links: [{ href: '/dink/', label: 'Explore Digital Ink' }],
  },
  {
    slug: 'edinburgh-magical-map', title: 'Edinburgh Magical Map', group: 'interactive', image: 'edinburgh-map',
    alt: 'A colourful illustrated Edinburgh of interconnected creatures, mushrooms, buildings and hidden places.',
    year: '2026', medium: 'Digital illustration, interactive cartography and storytelling', dimensions: '9603 × 9481 px',
    summary: 'An additional layer of Edinburgh, entered through places, characters and stories.',
    story: [
      'The map connects the existing city with an imagined layer of reality. Characters, places and stories grow around Edinburgh’s geography and history, letting a familiar place be encountered differently.',
      'The illustration is one way into the project. The interactive map allows visitors to explore individual locations and follow the stories associated with them. Its geography becomes a way of moving between the real city and the world I imagine within it.'
    ],
    links: [{ href: '/map/', label: 'Enter the interactive map' }],
  },
];

// The archive's titles are working titles, not newly asserted official names.
export const stickerStories = [
  ['Consumer Goods', '«ТОВАРЫ ШИРПОТРЕБА» / «ул. Ленина, 50»', '“Mass-consumption goods” / “50 Lenin Street.” A sparkling surface and glamorous stewardess carry the plain language of everyday retail. An advertisement for mass-produced goods becomes an edition of one.'],
  ['Funny / Not', '«СМЕШНО» / «не»', 'Смешно means “funny”; не means “not”. The large word arrives first, then a tiny fragment reverses it. The reversal is the joke.'],
  ['A Cure for Doublethink', '«ЛЕКАРСТВО ОТ ДВОЕМЫСЛИЯ» / «Отдел морали и писем»', '“A Cure for Doublethink” sits beside a “Department of Morality and Letters”. The Orwell connection appeared after making. VP in the source referred to a public-opinion service; a later reading as Vladimir Putin belongs to interpretation, not to the original article.'],
  ['Playing Presidents', '«Мы в солдатики играли — Президентов выбирали…»', '“We played with toy soldiers, elected presidents…” An assembled nursery-rhyme about politics is interrupted by the name Hitler from a BBC history podcast flyer. The resulting verse is a collage of fragments, not a verified quotation.'],
  ['Sad Senior Foreman', '«ГРУСТНЫЙ» / «старший мастер цеха № 7» / «бывший член КПСС»', '“Sad”, “Senior foreman of workshop No. 7”, “Former member of the CPSU.” A cut-apart portrait from The List, October 2026, acquires an invented Soviet biography. The labels describe the new character, not the person on the cover.'],
  ['A Rouble Tomorrow', '«сегодня за рубль ничего не дают, а завтра будут давать в морду.»', '“Today you get nothing for a rouble; tomorrow you’ll get a punch in the face.” The verb давать means “give” and can also mean “hit”. A Bauhaus centenary graphic frames an economic joke that becomes a threat.'],
  ['Certificate of Creativity', '«Творчество» / “Certificate of Posting”', 'Творчество means “creativity”. Beside it, a postal receipt begins to look like certification of creative activity. Royal Mail and Resident Rewards become parts of an imaginary cultural bureaucracy.'],
  ['Dunduk Style', '«Дундук — это стиль, а не диагноз»', '“Being a dunduk is a style, not a diagnosis.” Дундук is an affectionate word for a fool. The phrase grew from a friend’s joke and an August 2025 conversation. Only later did we notice that the final letters of диагноз can read as 03, the Soviet ambulance number.'],
  ['Best Day of AI Time', '“Best Day Of All Time” / «СУМЕРКИ» / «КГБ в 1969»', 'A thin strip changes how “All” reads, leaving both “All Time” and “AI Time” on the same surface. The Russian fragments say “twilight” and “KGB in 1969”; they do not refer to a specific historical event.'],
  ['Bauhaus, Founded by Khrushchev', '“BAUHAUS” / “FOUNDED” / «ХРУЩЕВ»', 'Russian political language and a Latvian lottery label interrupt Bauhaus typography, proposing an impossible design history. This fictional attribution belongs to the collage; the actual Bauhaus was founded by Walter Gropius.'],
  ['Comtek ’91: Don’t', '“Comtek ’91 delivers the Soviet Union” / “Don’t”', 'The added “Don’t” interrupts the promise of a Soviet computer advertisement. Drawn creatures, stars and arrows bring another world into the printed one. 1991 is the date of the source material, not the collage.'],
  ['Present / Anti-Soviet?', '“PRESENT” / «АНТИСОВЕТЧИК?»', '“Anti-Soviet person?” shares a surface with Bauhaus exhibition lettering. The question mark keeps the phrase open instead of assigning a fixed political identity.'],
  ['Payment for Pieces of Truth', '«ПЛАТА ЗА КУСОЧКИ ПРАВДЫ»', '“Payment for little pieces of truth.” Next to “FIND SUPPORT FROM”, truth begins to sound like a material that can be cut apart and paid for.'],
  ['Luxury Trading Enterprise', '«ПРЕДПРИЯТИЕ ТОРГОВЛИ» / “luxury” / «А ДЕНЕЖКИ ВРОЗЬ»', '“Trading enterprise”, “luxury”, and “but keep the money separate”. Ordinary commercial scraps acquire another kind of value inside a one-off object.'],
  ['We Are Open', '«МЫ ОТКРЫТЫ» / «МЕФИСТОФЕЛЬСТВО ЦЕНЗУРЫ»', '“We are open” meets a phrase about the devilish quality of censorship. An invitation and a restriction occupy the same surface.'],
  ['This Is Interesting (Not So)', '“THIS IS INTERESTING” / “NOT SO…”', 'The smallest text interrupts the largest claim. Hand-drawn lettering, arrows and dots continue around a reflective surface.'],
].map(([title, inscription, story], index) => ({
  title, inscription, story, image: `sticker-${String(index + 1).padStart(2, '0')}` as PracticeImageId,
}));
