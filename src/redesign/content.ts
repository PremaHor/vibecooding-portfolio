/**
 * Obsah nového webu (CS / EN).
 *
 * Texty začínající `[DOPLNIT]` jsou zástupné a na webu se zobrazí zvýrazněně,
 * aby bylo jasně vidět, co je potřeba doplnit. Stačí řetězec přepsat
 * vlastním textem (bez prefixu) a zvýraznění zmizí.
 */
import type { Lang } from '../i18n/translations-critical';

export type CategoryId = 'ux' | 'grafika' | 'vyvoj' | 'foto';

export interface TimelineItem {
  period: string;
  title: string;
  text: string;
  image?: string;
}

export interface Photo {
  /** Cesta bez přípony; existuje `${src}.webp` (1400 px) a `${src}-700.webp` */
  src: string;
  w: number;
  h: number;
  series: 'mezi-nami' | 'my-day';
}

const P = '/images/photos/';
export const PHOTOS: Photo[] = [
  { src: P + 'mezi-nami-01', w: 1400, h: 1110, series: 'mezi-nami' },
  { src: P + 'my-day-01', w: 1400, h: 934, series: 'my-day' },
  { src: P + 'mezi-nami-02', w: 1400, h: 1839, series: 'mezi-nami' },
  { src: P + 'mezi-nami-03', w: 1400, h: 1050, series: 'mezi-nami' },
  { src: P + 'mezi-nami-04', w: 1400, h: 1050, series: 'mezi-nami' },
  { src: P + 'my-day-04', w: 1400, h: 2100, series: 'my-day' },
  { src: P + 'mezi-nami-05', w: 1400, h: 1050, series: 'mezi-nami' },
  { src: P + 'mezi-nami-06', w: 1400, h: 1050, series: 'mezi-nami' },
  { src: P + 'my-day-02', w: 1400, h: 947, series: 'my-day' },
  { src: P + 'mezi-nami-07', w: 1400, h: 1050, series: 'mezi-nami' },
  { src: P + 'mezi-nami-08', w: 1400, h: 1050, series: 'mezi-nami' },
  { src: P + 'my-day-03', w: 1400, h: 946, series: 'my-day' },
  { src: P + 'mezi-nami-09', w: 1400, h: 1050, series: 'mezi-nami' },
  { src: P + 'mezi-nami-10', w: 1400, h: 1050, series: 'mezi-nami' },
];

export const PHOTO_SERIES = {
  'mezi-nami': { title: 'Jsou mezi námi', year: '2024', url: 'https://www.behance.net/gallery/211392425/Jsou-mezi-nami' },
  'my-day': { title: 'My day – Time', year: '2019', url: 'https://www.behance.net/gallery/88067209/My-day-Time' },
} as const;

export interface ExtraWork {
  title: string;
  category: CategoryId;
  year: string;
  note: string;
  /** Odkaz na projekt (např. Behance) */
  url?: string;
  /** Náhled 808×632 v /public/images/graphics */
  image?: string;
}

const B = 'https://www.behance.net/gallery/';
const G = '/images/graphics/';

function graphics(lang: 'cs' | 'en'): ExtraWork[] {
  const cs = lang === 'cs';
  return [
    { title: 'BOO', category: 'grafika', year: '2025', note: cs ? 'Identita filmového festivalu' : 'Film festival identity', url: B + '225205895/-BOO-Visual-Identity-for-a-Film-Festival', image: G + 'boo.webp' },
    { title: 'IKF Korfball', category: 'grafika', year: '2025', note: cs ? 'Vizuální identita mistrovství Evropy' : 'European Championship identity', url: B + '228383917/IKF-European-Korfball-Championship', image: G + 'korfball.webp' },
    { title: 'Devcity', category: 'grafika', year: '2025', note: cs ? 'Vizuální systém pro sítě a pitch deck' : 'Social media & pitch deck system', url: B + '230943833/Devcity-Visual-System-for-Social-Media-Pitch-Deck', image: G + 'devcity.webp' },
    { title: 'Logofolio 2025', category: 'grafika', year: '2025', note: cs ? 'Výběr log a značek' : 'Selected logos and marks', url: B + '227128051/Logofolio-2025-Bold-Clean-Crafted', image: G + 'logofolio.webp' },
    { title: 'Prague Pride', category: 'grafika', year: '2025', note: cs ? 'Ilustrace na festivalové kelímky' : 'Festival cup illustration', url: B + '222179959/design-for-the-festival-cups-for-Prague-Pride-Festival', image: G + 'pride.webp' },
    { title: 'Lukovo', category: 'grafika', year: '2025', note: cs ? 'Logo rezidence' : 'Residence logo', url: B + '222444875/Logo-design-for-Lukovo-Residence', image: G + 'lukovo.webp' },
    { title: 'Strata Pharmaceuticals', category: 'grafika', year: '2025', note: cs ? 'Vizuální směr veletržních materiálů' : 'Visual direction for trade-show materials', url: B + '224265307/Strata-Pharmaceuticals', image: G + 'strata.webp' },
  ];
}

export interface SiteContent {
  nav: { about: string; work: string; past: string; present: string; contact: string; menu: string; close: string };
  hero: {
    eyebrow: string;
    firstName: string;
    lastName: string;
    roles: string[];
    lead: string;
    scroll: string;
    location: string;
    portraitAlt: string;
  };
  about: {
    label: string;
    statement: string;
    body: string[];
    facts: { k: string; v: string }[];
  };
  work: {
    label: string;
    title: string;
    intro: string;
    all: string;
    categories: Record<CategoryId, { title: string; text: string }>;
    open: string;
    extra: ExtraWork[];
    photoTitle: string;
    photoText: string;
    photos: Photo[];
    seriesLabel: string;
  };
  past: {
    label: string;
    title: string;
    intro: string;
    items: TimelineItem[];
    quote: string;
  };
  present: {
    label: string;
    role: string;
    place: string;
    intro: string;
    duties: string[];
    stats: { value: string; label: string }[];
    bridgeTitle: string;
    bridge: string;
    imageAlt: string;
  };
  contact: {
    label: string;
    title: string;
    intro: string;
    form: {
      name: string;
      email: string;
      topic: string;
      topics: string[];
      message: string;
      submit: string;
      sending: string;
      success: string;
      successText: string;
      again: string;
      error: string;
      gdpr: string;
      required: string;
    };
    direct: string;
  };
  footer: { privacy: string; rights: string; top: string };
  placeholder: string;
}

const cs: SiteContent = {
  nav: { about: 'O mně', work: 'Portfolio', past: 'Charita', present: 'Flora', contact: 'Kontakt', menu: 'Menu', close: 'Zavřít' },
  hero: {
    eyebrow: 'Osobní portfolio · 2026',
    firstName: 'Přemysl',
    lastName: 'Horák',
    roles: ['UX design', 'Grafika', 'Aplikace & prototypy', 'Fotografie'],
    lead: 'Navrhuji a stavím digitální věci, fotím a ve dne dávám dohromady výstavy na Floře Olomouc. Spojuje to jedno: rád věci dotahuji od nápadu až do reality.',
    scroll: 'Scrolluj',
    location: 'Olomouc, CZ',
    portraitAlt: 'Portrét Přemysla Horáka',
  },
  about: {
    label: '01 — Kdo jsem',
    statement:
      'Jsem designér a tvůrce, který se nebojí ušpinit si ruce. Kreslím rozhraní, píšu kód, fotím a stavím výstavy, protože mě baví vidět, jak nápad dostává skutečný tvar.',
    body: [
      'K designu jsem nepřišel rovnou. Roky jsem pracoval v terénních sociálních službách, s lidmi v situacích, kde se nedá nic zahrát. Naučil jsem se poslouchat, ptát se na podstatné a nedělat věci složitější, než musí být.',
      'Dnes dělám totéž v jiném materiálu. Jednou je to rozhraní aplikace, jindy plakát, fotka nebo expozice pro tisíce návštěvníků. Obor se mění, otázka zůstává stejná: komu to má sloužit a jak to udělat poctivě.',
    ],
    facts: [
      { k: 'Teď', v: 'Mistr realizace, Výstaviště Flora Olomouc' },
      { k: 'Dělám', v: 'UX, grafika, aplikace a prototypy, fotografie' },
      { k: 'Nástroje', v: 'Figma, React, TypeScript, AI nástroje, foťák' },
      { k: 'Dříve', v: 'Terénní sociální služby, Charita Olomouc' },
    ],
  },
  work: {
    label: '02 — Portfolio',
    title: 'Vybraná práce',
    intro: 'Projekty rozdělené podle toho, jakou roli jsem v nich hrál. Některé patří do více kategorií, grafika vede na Behance.',
    all: 'Vše',
    categories: {
      ux: { title: 'UX design', text: 'Výzkum, informační architektura, wireframy a testování.' },
      grafika: { title: 'Grafika', text: 'Vizuální identity, tiskoviny a digitální grafika.' },
      vyvoj: { title: 'Vývoj aplikací a prototypů', text: 'Funkční PWA, interní nástroje a rychlé prototypy.' },
      foto: { title: 'Fotografie', text: 'Černobílý dokument, lidé a obyčejné dny.' },
    },
    open: 'Otevřít',
    extra: graphics('cs'),
    photoTitle: 'Fotografie',
    photoText: 'Fotím černobíle a nejradši lidi, kteří se před objektivem nepředvádějí. Série Jsou mezi námi vznikla v době, kdy jsem pracoval v sociálních službách. My day – Time je tichý deník jednoho dne poskládaný z hodin, kalendářů a drobností.',
    photos: PHOTOS,
    seriesLabel: 'Celé série na Behance',
  },
  past: {
    label: '03 — Minulost',
    title: 'Roky v charitě',
    intro: 'Než jsem začal navrhovat aplikace, chodil jsem za lidmi domů, na ulici i tam, kam se běžně nechodí. Terénní sociální práce mě naučila víc o designu než kterýkoli kurz: řešení, které neobstojí v obyčejném dni skutečného člověka, není řešení.',
    items: [
      { period: 'Terén', image: P + 'charita-01', title: 'Charita Olomouc', text: 'Terénní sociální služby. Každodenní práce s lidmi, kteří potřebují oporu, ne další formulář. Rozhovory, doprovody a hledání cesty tam, kde se zdánlivě žádná nenabízí.' },
      { period: 'Praxe', image: P + 'charita-02', title: 'Systémy, které v terénu nefungují', text: 'Viděl jsem, jak se důležité informace ztrácejí mezi papíry, tabulkami a telefonáty. Nástroje existovaly, jen nebyly stavěné pro práci mimo kancelář.' },
      { period: 'Přechod', image: P + 'charita-03', title: 'Z terénu k RiskLightu', text: 'Z té zkušenosti vznikl RiskLight, aplikace pro práci s klienty a riziky přímo v terénu. První projekt, ve kterém se moje dva světy potkaly v jednom produktu.' },
    ],
    quote: 'Nejlepší rozhraní je to, kterého si člověk ve špatný den ani nevšimne.',
  },
  present: {
    label: '04 — Současnost',
    role: 'Mistr realizace',
    place: 'Výstaviště Flora Olomouc',
    intro: 'Na Výstavišti Flora Olomouc odpovídám za to, aby se z výkresu stala skutečnost. Expozice, stánky i celé výstavní plochy musí stát včas, správně a tak, aby obstály před tisíci návštěvníků.',
    duties: [
      'Realizace expozic a výstavních ploch',
      'Koordinace řemeslníků a dodavatelů',
      'Hlídání termínů, kvality a rozpočtu',
      'Rychlá rozhodnutí na místě, když plán narazí na realitu',
    ],
    stats: [
      { value: '3', label: 'sezóny Flory: jaro, léto, podzim' },
      { value: '1:1', label: 'měřítko, ve kterém se ověří každý nápad' },
      { value: '0', label: 'prostoru pro improvizaci v den otevření' },
    ],
    bridgeTitle: 'Co si z toho beru do designu',
    bridge: 'Stavba výstavy je UX v měřítku 1:1. Musím myslet na to, kudy lidé půjdou, kde se zastaví a co uvidí jako první. A když něco nesedí, nejde to opravit dalším commitem. Tahle disciplína mě drží při zemi i u obrazovky.',
    imageAlt: 'Výstaviště Flora Olomouc',
  },
  contact: {
    label: '05 — Kontakt',
    title: 'Napište mi',
    intro: 'Zaujalo vás něco z mé práce, máte postřeh nebo jen chcete pozdravit? Budu rád za zprávu.',
    form: {
      name: 'Jméno',
      email: 'E-mail',
      topic: 'Téma',
      topics: ['Pozdrav', 'Dotaz k projektu', 'Fotografie', 'Něco jiného'],
      message: 'Zpráva',
      submit: 'Odeslat zprávu',
      sending: 'Odesílám…',
      success: 'Díky, zpráva dorazila.',
      successText: 'Děkuji, ozvu se.',
      again: 'Napsat další',
      error: 'Zprávu se nepodařilo odeslat. Zkuste to prosím znovu nebo napište přímo na e-mail.',
      gdpr: 'Odesláním souhlasíte se zpracováním údajů za účelem odpovědi.',
      required: 'povinné',
    },
    direct: 'Nebo rovnou na e-mail',
  },
  footer: { privacy: 'Ochrana soukromí', rights: 'Všechna práva vyhrazena', top: 'Nahoru' },
  placeholder: 'Doplnit',
};

const en: SiteContent = {
  nav: { about: 'About', work: 'Work', past: 'Charity', present: 'Flora', contact: 'Contact', menu: 'Menu', close: 'Close' },
  hero: {
    eyebrow: 'Personal portfolio · 2026',
    firstName: 'Přemysl',
    lastName: 'Horák',
    roles: ['UX design', 'Graphic design', 'Apps & prototypes', 'Photography'],
    lead: 'I design and build digital things, take photos, and by day I put together exhibitions at Flora Olomouc. One thread runs through it all: I like taking ideas all the way into reality.',
    scroll: 'Scroll',
    location: 'Olomouc, CZ',
    portraitAlt: 'Portrait of Přemysl Horák',
  },
  about: {
    label: '01 — About',
    statement:
      'I am a designer and maker who is not afraid to get his hands dirty. I draw interfaces, write code, take photos and build exhibitions, because I love watching an idea take real shape.',
    body: [
      'I did not come to design directly. For years I worked in outreach social services, with people in situations where nothing can be faked. I learned to listen, ask about what matters and keep things no more complicated than they need to be.',
      'Today I do the same in a different material. Sometimes it is an app interface, sometimes a poster, a photo or an exhibition for thousands of visitors. The field changes, the question stays: who is this for, and how do I do it honestly.',
    ],
    facts: [
      { k: 'Now', v: 'Site supervisor, Flora Olomouc Exhibition Centre' },
      { k: 'I do', v: 'UX, graphic design, apps and prototypes, photography' },
      { k: 'Tools', v: 'Figma, React, TypeScript, AI tools, camera' },
      { k: 'Before', v: 'Outreach social services, Charita Olomouc' },
    ],
  },
  work: {
    label: '02 — Work',
    title: 'Selected work',
    intro: 'Projects grouped by the role I played. Some belong to more than one category; graphic work links to Behance.',
    all: 'All',
    categories: {
      ux: { title: 'UX design', text: 'Research, information architecture, wireframes and testing.' },
      grafika: { title: 'Graphic design', text: 'Visual identities, print and digital graphics.' },
      vyvoj: { title: 'Apps & prototypes', text: 'Working PWAs, internal tools and rapid prototypes.' },
      foto: { title: 'Photography', text: 'Black-and-white documentary, people and ordinary days.' },
    },
    open: 'Open',
    extra: graphics('en'),
    photoTitle: 'Photography',
    photoText: 'I shoot black and white, mostly people who are not performing for the lens. Jsou mezi námi (They are among us) comes from my years in social services. My day – Time is a quiet diary of a single day, pieced together from clocks, calendars and small things.',
    photos: PHOTOS,
    seriesLabel: 'Full series on Behance',
  },
  past: {
    label: '03 — Past',
    title: 'Years in charity',
    intro: 'Before I designed apps, I visited people at home, on the street and in places most never go. Outreach social work taught me more about design than any course: a solution that fails on an ordinary day of a real person is not a solution.',
    items: [
      { period: 'Field', image: P + 'charita-01', title: 'Charita Olomouc', text: 'Outreach social services. Daily work with people who need support, not another form. Conversations, accompanying people and finding a way where none seemed to exist.' },
      { period: 'Practice', image: P + 'charita-02', title: 'Systems that fail in the field', text: 'I saw important information get lost between paper, spreadsheets and phone calls. The tools existed, they just were not built for work outside the office.' },
      { period: 'Shift', image: P + 'charita-03', title: 'From the field to RiskLight', text: 'That experience became RiskLight, an app for working with clients and risks right in the field. The first project where my two worlds met in one product.' },
    ],
    quote: 'The best interface is the one nobody notices on a bad day.',
  },
  present: {
    label: '04 — Present',
    role: 'Site supervisor',
    place: 'Flora Olomouc Exhibition Centre',
    intro: 'At the Flora Olomouc Exhibition Centre I make sure drawings become reality. Exhibits, stands and whole exhibition areas have to stand on time, done right and ready for thousands of visitors.',
    duties: [
      'Building exhibitions and exhibition spaces',
      'Coordinating craftspeople and suppliers',
      'Keeping deadlines, quality and budget in check',
      'Quick decisions on site when the plan meets reality',
    ],
    stats: [
      { value: '3', label: 'Flora seasons: spring, summer, autumn' },
      { value: '1:1', label: 'the scale where every idea gets tested' },
      { value: '0', label: 'room for improvisation on opening day' },
    ],
    bridgeTitle: 'What it brings to my design work',
    bridge: 'Building an exhibition is UX at 1:1 scale. I have to think about where people walk, where they stop and what they see first. And when something is off, no commit will fix it. That discipline keeps me grounded at the screen too.',
    imageAlt: 'Flora Olomouc Exhibition Centre',
  },
  contact: {
    label: '05 — Contact',
    title: 'Say hello',
    intro: 'Something caught your eye, you have a thought to share or just want to say hi? I will be glad to hear from you.',
    form: {
      name: 'Name',
      email: 'E-mail',
      topic: 'Topic',
      topics: ['Hello', 'About a project', 'Photography', 'Something else'],
      message: 'Message',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Thanks, your message arrived.',
      successText: 'I will get back to you soon.',
      again: 'Write another',
      error: 'The message could not be sent. Please try again or e-mail me directly.',
      gdpr: 'By sending you agree to your data being processed in order to reply.',
      required: 'required',
    },
    direct: 'Or e-mail me directly',
  },
  footer: { privacy: 'Privacy', rights: 'All rights reserved', top: 'Back to top' },
  placeholder: 'To do',
};

export const SITE_CONTENT: Record<Lang, SiteContent> = { cs, en };

/** Řetězec je zástupný text, který je potřeba doplnit. */
export function isPlaceholder(text: string): boolean {
  return /^\[(DOPLNIT|TODO)\]/.test(text) || /\[XX\]/.test(text);
}

export function stripPlaceholder(text: string): string {
  return text.replace(/^\[(DOPLNIT|TODO)\]\s*/, '');
}
