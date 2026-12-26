/**
 * Obsah nového webu (CS / EN).
 *
 * Texty začínající `[DOPLNIT]` jsou zástupné a na webu se zobrazí zvýrazněně,
 * aby bylo jasně vidět, co je potřeba doplnit. Stačí řetězec přepsat
 * vlastním textem (bez prefixu) a zvýraznění zmizí.
 */
import type { Lang } from '../i18n/translations-critical';

export type CategoryId = 'ux' | 'grafika' | 'vyvoj' | '3d' | 'video' | 'foto';

export interface TimelineItem {
  period: string;
  title: string;
  text: string;
  /** Plná cesta k obrázku */
  image?: string;
  link?: { to: string; label: string };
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

const D = '/images/dtp/';

export interface DtpItem {
  /** cesta bez přípony, existuje -700.webp a .webp */
  src: string;
  w: number;
  h: number;
  title: string;
  note: string;
  year: string;
}

function dtp(lang: 'cs' | 'en'): DtpItem[] {
  const cs = lang === 'cs';
  return [
    { src: D + 'eeree-dl', w: 1400, h: 1127, title: 'eeree', note: cs ? 'Skládaný DL leták pro značku ponožkobot' : 'Folded DL leaflet for a sock-shoe brand', year: '2024' },
    { src: D + 'eeree-banner', w: 1080, h: 1080, title: 'eeree', note: cs ? 'Kampaň na sociální sítě' : 'Social media campaign', year: '2024' },
    { src: D + 'jpk-dl', w: 1400, h: 1127, title: 'JPK Ski School', note: cs ? 'DL leták lyžařské školy a půjčovny' : 'DL leaflet for a ski school and rental', year: '2024' },
    { src: D + 'kamono-dl', w: 1400, h: 1187, title: 'Kamono', note: cs ? 'DL leták kamenických výrobků' : 'DL leaflet for stone products', year: '2024' },
    { src: D + 'racex-brozura', w: 1400, h: 933, title: 'RaceX', note: cs ? 'Brožura pro obce' : 'Brochure for municipalities', year: '2025' },
    { src: D + 'monicar', w: 1400, h: 988, title: 'Autoškola Monicar', note: cs ? 'Logo a polep vozu' : 'Logo and car wrap', year: '2025' },
    { src: D + 'chotebor', w: 1400, h: 767, title: 'Pivovar Chotěboř', note: cs ? 'Návrh etikety na plechovku' : 'Can label design', year: '2025' },
    { src: D + 'akinu', w: 1400, h: 2320, title: 'Akinu', note: cs ? 'Návrh obalů pamlsků pro zvířata' : 'Pet treat packaging design', year: '2024' },
    { src: D + 'yomax', w: 1400, h: 627, title: 'Yomax', note: cs ? 'Plachta a piktogramy výroby' : 'Fence banner and production pictograms', year: '2024' },
    { src: D + 'justfreedive', w: 1400, h: 933, title: 'Just Free Dive', note: cs ? 'Merch a aplikace loga' : 'Merch and logo applications', year: '2025' },
    { src: D + 'vceliste', w: 1400, h: 1450, title: 'Včeliště', note: cs ? 'Obálka e-booku' : 'E-book cover', year: '2025' },
    { src: D + 'bosonozka', w: 1400, h: 875, title: 'Bosonožka', note: cs ? 'Grafika pro sociální sítě e-shopu' : 'Social graphics for an online shop', year: '2025' },
  ];
}

export interface VideoItem {
  src: string;
  poster: string;
  title: string;
  note: string;
  year: string;
  /** odkaz na související case study */
  link?: string;
}

function videos(lang: 'cs' | 'en'): VideoItem[] {
  const cs = lang === 'cs';
  return [
    {
      src: '/videos/navod-konfigurator.mp4',
      poster: '/images/video/navod-konfigurator.webp',
      title: cs ? 'Konfigurátor stánků Octanorm: návod' : 'Octanorm stand configurator: walkthrough',
      note: cs
        ? 'Výukové video ke všem funkcím konfigurátoru. Od přihlášení a založení akce přes stánky v rastru až po plán stavby a 3D vizualizaci.'
        : 'A tutorial covering every feature of the configurator, from signing in and creating an event to stands on the grid, the build plan and the 3D view.',
      year: '2026',
      link: '/project/octanorm-konfigurator',
    },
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
    dtpTitle: string;
    dtpText: string;
    dtp: DtpItem[];
    videoTitle: string;
    videoText: string;
    videos: VideoItem[];
    videoLinkLabel: string;
    page: { label: string; title: string; intro: string; more: string; items: string; external: string; teaserTitle: string; teaserIntro: string; viewAll: string; dtpCardNote: string; vizCardNote: string };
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
    more: { label: string; to: string };
    caseStudy: { label: string; title: string; text: string; cta: string; to: string; image: string; imageAlt: string };
    gallery: { label: string; title: string; text: string; photos: { src: string; alt: string; caption: string }[] };
    visuals: {
      label: string;
      title: string;
      text: string;
      play: string;
      explore: string;
      exploreHint: string;
      reset: string;
      items: { title: string; note: string; poster: string; video?: string; interactive?: boolean }[];
    };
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
  home: {
    ctaWork: string;
    ctaContact: string;
    disciplinesLabel: string;
    disciplinesTitle: string;
    uxTitle: string;
    storyLabel: string;
    storyTitle: string;
    story: { label: string; text: string; image: string; gray?: boolean }[];
    storyMore: string;
  };
  aboutPage: { title: string; careerLabel: string; careerTitle: string; career: { years: string; role: string; org: string; note: string }[] };
  placeholder: string;
}

const cs: SiteContent = {
  nav: { about: 'O mně', work: 'Práce', past: 'Charita', present: 'Flora', contact: 'Kontakt', menu: 'Menu', close: 'Zavřít' },
  hero: {
    eyebrow: 'Osobní portfolio · 2026',
    firstName: 'Přemysl',
    lastName: 'Horák',
    roles: ['Aplikace pro provoz', 'Vedení realizace', '3D vizualizace', 'Grafika a DTP'],
    lead: 'Vedu realizaci na Výstavišti Flora Olomouc a ==pro provoz stavím aplikace==: sklad, zakázky, stánky, 3D plány sálů. Dvacet let jsem pracoval v tisku, výrobě a sociálních službách, takže vím, kde se v provozu ztrácí čas, a umím pro to postavit nástroj.',
    scroll: 'Scrolluj',
    location: 'Olomouc, CZ',
    portraitAlt: 'Portrét Přemysla Horáka',
  },
  about: {
    label: 'Kdo jsem',
    statement:
      'Vedu lidi v provozu a stavím nástroje, které jim práci zjednoduší. Rozeberu, jak se věci opravdu dělají, navrhnu rozhraní, napíšu kód a ověřím to v hale nebo ve skladu.',
    body: [
      'Začínal jsem v roce 2005 jako grafik a DTP v olomoucké firmě Grapo. Do roku 2018 jsem pak pracoval ve výrobě: u velkoformátového tisku a řezacího plotru, pět let u CTP osvitu tiskových desek v Mafře a necelý rok ve scénografické dílně, kde jsme stavěli prvky pro výstavy, film i divadlo. Vím, co se s grafikou stane, když opustí obrazovku.',
      'Pak přišlo osm let v Charitě Olomouc. V Domově sv. Anežky jsem se staral o lidi, kteří se už sami o sebe úplně nepostarají. Naučil jsem se poslouchat a nedělat věci složitější, než musí být. Z téhle práce vznikl RiskLight.',
      'Od roku 2024 navrhuji na volné noze, od října 2026 jsem mistr realizace na Výstavišti Flora Olomouc. Vedle toho stavím aplikace a automatizace pro menší firmy, třeba AdCalc, CRM s kalkulací zakázek, které si koupila reklamní firma REKLY, a dělám letáky, obaly a loga.',
    ],
    facts: [
      { k: 'Teď', v: 'Mistr realizace, Výstaviště Flora Olomouc · aplikace a grafika na volné noze' },
      { k: 'Dělám', v: 'Vedení realizace, aplikace pro provoz, automatizace, 3D vizualizace, grafika a DTP' },
      { k: 'Nástroje', v: 'Figma, React, TypeScript, AI nástroje, foťák' },
      { k: 'Dříve', v: 'Polygrafie a reklamní výroba, scénografie, Charita Olomouc' },
    ],
  },
  work: {
    label: 'Portfolio',
    title: 'Vybraná práce',
    intro: 'Projekty rozdělené podle toho, jakou roli jsem v nich hrál. Některé patří do více kategorií.',
    all: 'Vše',
    categories: {
      ux: { title: 'UX design', text: 'Interní nástroje pro sklad, zakázky a realizaci. Od rozboru provozu po aplikaci, kterou tým opravdu používá.' },
      grafika: { title: 'Grafika a DTP', text: 'Loga, letáky, obaly, etikety, polepy aut a grafika pro sítě.' },
      vyvoj: { title: 'Vývoj aplikací a prototypů', text: 'Aplikace a prototypy pro provoz: sklad, kalkulace zakázek, konfigurátor stánků.' },
      foto: { title: 'Fotografie', text: 'Černobílý dokument. Většinou lidé, kteří se před objektivem nepředvádějí.' },
      video: { title: 'Video', text: 'Návody a ukázky aplikací.' },
      '3d': { title: '3D vizualizace', text: 'Sály a akce ve 3D dřív, než se do nich začnou nosit stoly.' },
    },
    open: 'Otevřít',
    extra: graphics('cs'),
    dtpTitle: 'Grafika a DTP',
    dtpText: 'Letáky, obaly, etikety, polepy a grafika pro sítě. Data pro tisk připravuju tak, jak jsem je léta sám přebíral v tiskárně.',
    dtp: dtp('cs'),
    videoTitle: 'Video',
    videoText: 'Návody a ukázky, ve kterých je vidět, jak moje aplikace fungují v praxi.',
    videos: videos('cs'),
    videoLinkLabel: 'Case study',
    page: { label: 'Práce', title: 'Práce', intro: 'Aplikace, grafika, 3D vizualizace, video a fotografie. Vyberte obor, nebo si projděte všechno.', more: 'Další obory', items: 'položek', external: 'Behance', teaserTitle: 'Vybraná práce', teaserIntro: 'Šest věcí, na které jsem nejvíc hrdý. Zbytek najdete na stránce Práce.', viewAll: 'Celé portfolio', dtpCardNote: 'Letáky, obaly, polepy a grafika pro sítě', vizCardNote: 'Sály a akce ve 3D, jeden si můžete projít' },
    photoTitle: 'Fotografie',
    photoText: 'Fotím černobíle a nejradši lidi, kteří se před objektivem nepředvádějí. Série Jsou mezi námi vznikla v Domově sv. Anežky, kde jsem pracoval jako sociální asistent. My day – Time je tichý deník jednoho dne poskládaný z hodin, kalendářů a drobností.',
    photos: PHOTOS,
    seriesLabel: 'Celé série na Behance',
  },
  past: {
    label: 'Dříve',
    title: 'Roky v charitě',
    intro: 'V letech 2018 až 2026 jsem pracoval jako sociální asistent v Domově sv. Anežky na Svatém Kopečku. Charita Olomouc tam poskytuje domov lidem bez domova, kteří se už sami o sebe úplně nepostarají. Hodně z toho, jak dnes navrhuju, mám odtud: nástroj, který nejde použít ve spěchu a s plnýma rukama, nikdo používat nebude.',
    items: [
      { period: 'Domov sv. Anežky · 2018–2026', image: P + 'charita-01-700.webp', title: 'Sociální asistent', text: 'Každodenní podpora lidí bez domova se sníženou soběstačností: pomoc s hygienou, jídlem a doprovody k lékaři, ale hlavně čas na rozhovor. Cílem bylo udržet, co lidé ještě zvládnou sami, a kde to šlo, pomoct jim zpátky do běžného života.' },
      { period: 'Praxe', image: P + 'charita-02-700.webp', title: 'Informace, které se ztrácejí', text: 'Důležité informace o klientech se ztrácely mezi papíry, tabulkami a předáváním služeb. Systémy existovaly, jenže se v nich pracovalo u počítače, a ne u klienta.' },
      { period: 'Přechod', image: '/images/projects/5-960.webp', title: 'Z Anežky k RiskLightu', text: 'Z té zkušenosti vznikl RiskLight, aplikace pro sledování stavu a rizik klientů, kterou sdílí celý tým. Poprvé jsem tu použil design a kód na problém, který jsem znal z vlastní práce.', link: { to: '/project/risklight', label: 'Případová studie RiskLight' } },
    ],
    quote: 'Navrhuju pro špatný den: spěch, únava a telefon v jedné ruce.',
  },
  present: {
    label: 'Teď',
    role: 'Mistr realizace',
    place: 'Výstaviště Flora Olomouc',
    intro: 'Na Výstaviště Flora Olomouc jsem nastoupil v říjnu 2026. Jako mistr realizace vedu tým, který ročně připraví přes 300 výstav a akcí. Odpovídám za to, aby expozice, stánky i celé sály stály včas, podle výkresu a bezpečně dřív, než přijdou první návštěvníci.',
    duties: [
      'Realizace expozic a výstavních ploch',
      'Vedení týmu realizace: směny, rozdělení a kontrola práce',
      'Koordinace řemeslníků a dodavatelů',
      'Hlídání termínů, kvality a BOZP',
      'Řešení na místě, když něco nesedí s výkresem',
    ],
    stats: [
      { value: '300+', label: 'výstav a akcí ročně' },
      { value: '4', label: 'lidé v týmu realizace' },
      { value: '0', label: 'prostoru pro improvizaci v den otevření' },
    ],
    bridgeTitle: 'Co si z toho beru do designu',
    bridge: 'Na Floře jsem krátce a pořád se učím od lidí, kteří tu výstavy stavějí roky. Z grafiky si sem nesu cit pro to, kudy lidé půjdou a co uvidí jako první. Zpátky k obrazovce si odnáším respekt k tomu, že chyba v sále se nedá opravit kliknutím.',
    imageAlt: 'Hala Výstaviště Flora Olomouc připravená na ples',
    more: { label: 'Sklad Octanorm a 3D vizualizace z Flory', to: '/prace?obor=3d' },
    caseStudy: {
      label: 'Případová studie',
      title: 'Sklad Octanorm',
      text: 'První věc, kterou jsem na Floře potřeboval pochopit, byl sklad výstavního systému Octanorm. Tak jsem pro něj postavil aplikaci: hlídá tisíce dílů, výdejky a vratky na akce a spočítá, kolik stánků z toho, co máme, opravdu postavíme.',
      cta: 'Číst případovou studii',
      to: '/project/octanorm-sklad',
      image: '/images/projects/octanorm-960.webp',
      imageAlt: 'Aplikace Sklad Octanorm: 3D náhled typového stánku',
    },
    gallery: {
      label: 'Z haly',
      title: 'Jedna hala, pokaždé jiná',
      text: 'Stejná hala je jeden týden konferencí, další koncertem nebo výstavou. Já mám na starosti přestavbu mezi tím.',
      photos: [
        { src: '/images/flora/hala-konference', alt: 'Konferenční uspořádání se stoly a pódiem', caption: 'Konference' },
        { src: '/images/flora/hala-koncert-pred', alt: 'Prázdná hala s řadami židlí před koncertem', caption: 'Koncert · před' },
        { src: '/images/flora/hala-koncert', alt: 'Koncert v plné hale', caption: 'Koncert · během' },
        { src: '/images/flora/hala-party-pred', alt: 'Hala nasvícená do modra před večírkem', caption: 'Večírek · před' },
        { src: '/images/flora/hala-party', alt: 'Světelná show při večírku', caption: 'Večírek · během' },
        { src: '/images/flora/hala-z-podia', alt: 'Pohled z pódia do hlediště', caption: 'Z pódia' },
        { src: '/images/flora/hala-lego-pred', alt: 'Stavba výstavy, stoly a podia', caption: 'Výstava · stavba' },
        { src: '/images/flora/hala-lego', alt: 'Výstava plná návštěvníků', caption: 'Výstava · otevřeno' },
      ],
    },
    visuals: {
      label: 'Vizualizace',
      title: 'Prostor dřív, než se postaví',
      text: 'Než se do pavilonu začnou nosit stoly, chci vidět, jak bude akce fungovat. Kolik lidí se vejde, kudy půjdou a kde bude volný průchod. Proto si akce předem stavím ve 3D a provedu jimi kolegy i organizátory.',
      play: 'Přehrát',
      explore: 'Spustit 3D',
      exploreHint: 'Tažením otočíte, kolečkem přiblížíte',
      reset: 'Výchozí pohled',
      items: [
        { title: 'Ples Mezi květy', note: 'Pavilon A · návrh plesu · 540 míst v přízemí, 72 stolů na galerii', poster: '/images/flora/ples-poster.webp', video: '/videos/ples-mezi-kvety.mp4' },
        { title: 'Adventní setkání seniorů', note: 'Pavilon B · průlet 3D vizualizací · 75 stolů, 300 míst', poster: '/images/flora/advent-poster.webp', video: '/videos/advent-pavilon-b.mp4' },
        { title: 'Projděte si sál sami', note: 'Pavilon B · interaktivní 3D model adventního setkání', poster: '/images/flora/advent-shora.webp', interactive: true },
      ],
    },
  },
  contact: {
    label: 'Kontakt',
    title: 'Napište mi',
    intro: 'Vedete sklad, zakázky nebo akce v tabulkách a na papírech? Napište, podívám se, co jde zjednodušit. Rád pomůžu i s grafikou nebo 3D vizualizací.',
    form: {
      name: 'Jméno',
      email: 'E-mail',
      topic: 'Téma',
      topics: ['Aplikace pro provoz', 'Spolupráce', 'Dotaz k projektu', 'Grafika nebo 3D', 'Něco jiného'],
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
  home: {
    ctaWork: 'Moje práce',
    ctaContact: 'Napište mi',
    disciplinesLabel: 'Co dělám',
    disciplinesTitle: 'Na čem pracuju',
    uxTitle: 'Aplikace pro provoz',
    storyLabel: 'Příběh',
    storyTitle: 'Od charity k výstavišti',
    story: [
      { label: 'Domov sv. Anežky', text: 'Jako sociální asistent jsem se naučil poslouchat a nedělat věci složitější, než musí být.', image: '/images/photos/charita-01-700.webp', gray: true },
      { label: 'RiskLight', text: 'Z té zkušenosti vznikla aplikace pro sledování rizik klientů, kterou sdílí celý tým.', image: '/images/projects/5-960.webp' },
      { label: 'Výstaviště Flora', text: 'Od podzimu 2026 jsem mistr realizace na Floře a stavím nástroje, které pomáhají stavět akce.', image: '/images/flora/hala-ples-800.webp' },
    ],
    storyMore: 'Celý příběh na stránce O mně',
  },
  aboutPage: {
    title: 'O mně',
    careerLabel: 'Praxe',
    careerTitle: 'Dvacet let od tiskových dat k\u00a0realizaci',
    career: [
      { years: '2026–', role: 'Mistr realizace', org: 'Výstaviště Flora Olomouc', note: 'Vedení týmu realizace, 300+ akcí a expozic ročně, nástroje pro sklad a stánky Octanorm, 3D vizualizace sálů.' },
      { years: '2024–', role: 'Aplikace a grafika', org: 'Na volné noze', note: 'Aplikace a automatizace pro firmy (AdCalc: CRM a kalkulace prodané firmě REKLY), identity, tiskoviny a obaly. React, Firebase, Figma, Adobe.' },
      { years: '2018–2026', role: 'Pracovník v sociálních službách', org: 'Charita Olomouc', note: 'Domov sv. Anežky. Dokumentace, rizikové situace, každodenní práce s klienty. Odtud vznikl RiskLight.' },
      { years: '2017–2018', role: 'Tiskař', org: 'SLAM.cz, Olomouc', note: 'Velkoformátový tisk, příprava dat, barevnost, laminace, řezání a kašírování.' },
      { years: '2012–2017', role: 'Obsluha CTP osvitové jednotky', org: 'Mafra, Olomouc', note: 'Příprava a kontrola dat k osvitu, tiskové desky pro ofsetový tisk, kalibrace a údržba.' },
      { years: '2011–2012', role: 'Technický pracovník ve scénografii', org: 'Scenografie s.r.o., Praha', note: 'Výroba a instalace scénických prvků pro výstavy, film a divadlo.' },
      { years: '2009–2011', role: 'Tiskař', org: 'Spyron, Praha', note: 'Řezací plotr, POS materiály a polepy, data v Illustratoru a InDesignu.' },
      { years: '2007–2009', role: 'Tiskař', org: 'Studio 66, Praha', note: 'Velkoformátový tisk od přípravy dat po dokončovací práce.' },
      { years: '2005–2006', role: 'Grafik a DTP', org: 'Grapo, Olomouc', note: 'Návrhy a data pro billboardy, bannery a polepy, RIP a tisk.' },
    ],
  },
  placeholder: 'Doplnit',
};

const en: SiteContent = {
  nav: { about: 'About', work: 'Work', past: 'Charity', present: 'Flora', contact: 'Contact', menu: 'Menu', close: 'Close' },
  hero: {
    eyebrow: 'Personal portfolio · 2026',
    firstName: 'Přemysl',
    lastName: 'Horák',
    roles: ['Apps for operations', 'Event delivery', '3D visualisation', 'Graphics and print'],
    lead: 'I run event delivery at the Flora Olomouc Exhibition Centre and ==build apps for operations==: warehouse, jobs, stands, 3D hall plans. Twenty years in print, production and social care taught me where operations lose time, and I can build the tool that fixes it.',
    scroll: 'Scroll',
    location: 'Olomouc, CZ',
    portraitAlt: 'Portrait of Přemysl Horák',
  },
  about: {
    label: 'About',
    statement:
      'I lead people in operations and build tools that make their work simpler. I look at how things are really done, design the interface, write the code and test it in the hall or the warehouse.',
    body: [
      'I started in 2005 as a graphic designer and DTP operator at Grapo in Olomouc. Until 2018 I then worked in production: large-format printing and plotter cutting, five years running a CTP platesetter at Mafra and almost a year in a scenic workshop building pieces for exhibitions, film and theatre. I know what happens to graphics once they leave the screen.',
      'Then came eight years at Charita Olomouc. At Domov sv. Anežky I cared for people who can no longer fully look after themselves. I learned to listen and not to make things more complicated than they need to be. RiskLight grew out of that work.',
      'Since 2024 I have been designing as a freelancer, and since October 2026 I have been site supervisor at the Flora Olomouc Exhibition Centre. Alongside that I build apps and automations for smaller businesses, such as AdCalc, a CRM with job quoting that the ad production company REKLY bought, and make flyers, packaging and logos.',
    ],
    facts: [
      { k: 'Now', v: 'Site supervisor, Flora Olomouc Exhibition Centre · freelance apps and graphics' },
      { k: 'I do', v: 'Event delivery, apps for operations, automation, 3D visualisation, graphics and print' },
      { k: 'Tools', v: 'Figma, React, TypeScript, AI tools, camera' },
      { k: 'Before', v: 'Print and sign production, scenic workshop, Charita Olomouc' },
    ],
  },
  work: {
    label: 'Work',
    title: 'Selected work',
    intro: 'Projects grouped by the role I played. Some belong to more than one category.',
    all: 'All',
    categories: {
      ux: { title: 'UX design', text: 'Internal tools for warehouse, jobs and event delivery. From mapping the process to an app the team actually uses.' },
      grafika: { title: 'Graphics & print', text: 'Logos, flyers, packaging, labels, vehicle graphics and social media visuals.' },
      vyvoj: { title: 'Apps & prototypes', text: 'Apps and prototypes for operations: a warehouse, job quoting, a stand configurator.' },
      foto: { title: 'Photography', text: 'Black-and-white documentary. Mostly people who do not perform for the camera.' },
      video: { title: 'Video', text: 'App walkthroughs and demos.' },
      '3d': { title: '3D visualisation', text: 'Halls and events in 3D before the first table is carried in.' },
    },
    open: 'Open',
    extra: graphics('en'),
    dtpTitle: 'Graphics & print',
    dtpText: 'Flyers, packaging, labels, vehicle graphics and social visuals. I prepare print files the way I used to receive them in the print shop for years.',
    dtp: dtp('en'),
    videoTitle: 'Video',
    videoText: 'Walkthroughs and demos that show how my apps work in practice.',
    videos: videos('en'),
    videoLinkLabel: 'Case study',
    page: { label: 'Work', title: 'Work', intro: 'Apps, graphics, 3D visualisation, video and photography. Pick a field or browse everything.', more: 'More fields', items: 'items', external: 'Behance', teaserTitle: 'Selected work', teaserIntro: 'Six things I am most proud of. The rest is on the Work page.', viewAll: 'All work', dtpCardNote: 'Leaflets, packaging, car wraps and social graphics', vizCardNote: 'Halls and events in 3D, one you can walk through' },
    photoTitle: 'Photography',
    photoText: 'I shoot black and white, mostly people who are not performing for the lens. Jsou mezi námi (They are among us) was taken at Domov sv. Anežky, where I worked as a social care assistant. My day – Time is a quiet diary of a single day, pieced together from clocks, calendars and small things.',
    photos: PHOTOS,
    seriesLabel: 'Full series on Behance',
  },
  past: {
    label: 'Before',
    title: 'Years in charity',
    intro: 'From 2018 to 2026 I worked as a social care assistant at Domov sv. Anežky in Svatý Kopeček. Charita Olomouc runs it as a home for homeless people who can no longer fully look after themselves. A lot of how I design comes from there: a tool you cannot use in a hurry with your hands full will not get used.',
    items: [
      { period: 'Domov sv. Anežky · 2018–2026', image: P + 'charita-01-700.webp', title: 'Social care assistant', text: 'Daily support for homeless people with reduced self-sufficiency: help with hygiene, meals and doctor visits, but above all time to talk. The goal was to keep what people could still do themselves and, where possible, help them back into ordinary life.' },
      { period: 'Practice', image: P + 'charita-02-700.webp', title: 'Information that gets lost', text: 'Important information about clients got lost between paper, spreadsheets and shift handovers. The systems existed, but you used them at a computer, not with the client.' },
      { period: 'Shift', image: '/images/projects/5-960.webp', title: 'From Anežka to RiskLight', text: 'That experience became RiskLight, an app for tracking clients’ condition and risks that the whole team shares. It was the first time I used design and code on a problem I knew from my own work.', link: { to: '/project/risklight', label: 'RiskLight case study' } },
    ],
    quote: 'I design for a bad day: rush, tiredness and a phone in one hand.',
  },
  present: {
    label: 'Now',
    role: 'Site supervisor',
    place: 'Flora Olomouc Exhibition Centre',
    intro: 'I joined the Flora Olomouc Exhibition Centre in October 2026. As site supervisor I lead the team that sets up more than 300 exhibitions and events a year. I make sure exhibitions, stands and whole halls stand on time, to the drawing and safely before the first visitors arrive.',
    duties: [
      'Building exhibitions and exhibition spaces',
      'Leading the delivery team: shifts, assigning and checking work',
      'Coordinating craftspeople and suppliers',
      'Keeping deadlines, quality and safety in check',
      'Solving things on site when they do not match the drawing',
    ],
    stats: [
      { value: '300+', label: 'exhibitions and events a year' },
      { value: '4', label: 'people in the delivery team' },
      { value: '0', label: 'room for improvisation on opening day' },
    ],
    bridgeTitle: 'What it brings to my design work',
    bridge: 'I have not been at Flora long and I am still learning from people who have built exhibitions here for years. From graphic design I bring a sense of where people will walk and what they see first. Back at the screen I take with me respect for the fact that a mistake in a hall cannot be fixed with a click.',
    imageAlt: 'Flora Olomouc hall set up for a ball',
    more: { label: 'Octanorm Warehouse and 3D visualisations from Flora', to: '/prace?obor=3d' },
    caseStudy: {
      label: 'Case study',
      title: 'Octanorm Warehouse',
      text: 'The first thing I needed to understand at Flora was the warehouse of the Octanorm exhibition system. So I built an app for it: it tracks thousands of parts, issue and return slips for events, and calculates how many stands we can actually build from what we have.',
      cta: 'Read the case study',
      to: '/project/octanorm-sklad',
      image: '/images/projects/octanorm-960.webp',
      imageAlt: 'Octanorm Warehouse app: 3D preview of a standard stand',
    },
    gallery: {
      label: 'From the hall',
      title: 'One hall, never the same',
      text: 'The same hall is a conference one week and a concert or an exhibition the next. I am in charge of the changeover in between.',
      photos: [
        { src: '/images/flora/hala-konference', alt: 'Conference layout with tables and stage', caption: 'Conference' },
        { src: '/images/flora/hala-koncert-pred', alt: 'Empty hall with rows of chairs before a concert', caption: 'Concert · before' },
        { src: '/images/flora/hala-koncert', alt: 'Concert in a full hall', caption: 'Concert · during' },
        { src: '/images/flora/hala-party-pred', alt: 'Hall lit blue before a party', caption: 'Party · before' },
        { src: '/images/flora/hala-party', alt: 'Light show during a party', caption: 'Party · during' },
        { src: '/images/flora/hala-z-podia', alt: 'View from the stage into the audience', caption: 'From the stage' },
        { src: '/images/flora/hala-lego-pred', alt: 'Exhibition build-up, tables and platforms', caption: 'Exhibition · build-up' },
        { src: '/images/flora/hala-lego', alt: 'Exhibition full of visitors', caption: 'Exhibition · open' },
      ],
    },
    visuals: {
      label: 'Visualisations',
      title: 'The space before it is built',
      text: 'Before the first table is carried into a pavilion, I want to see how the event will work: how many people fit, where they will walk and where the aisles stay clear. So I build events in 3D first and walk colleagues and organisers through them.',
      play: 'Play',
      explore: 'Launch 3D',
      exploreHint: 'Drag to rotate, scroll to zoom',
      reset: 'Reset view',
      items: [
        { title: 'Mezi květy ball', note: 'Pavilion A · ball layout · 540 seats downstairs, 72 tables in the gallery', poster: '/images/flora/ples-poster.webp', video: '/videos/ples-mezi-kvety.mp4' },
        { title: 'Advent gathering for seniors', note: 'Pavilion B · 3D fly-through · 75 tables, 300 seats', poster: '/images/flora/advent-poster.webp', video: '/videos/advent-pavilon-b.mp4' },
        { title: 'Walk the hall yourself', note: 'Pavilion B · interactive 3D model of the advent gathering', poster: '/images/flora/advent-shora.webp', interactive: true },
      ],
    },
  },
  contact: {
    label: 'Contact',
    title: 'Say hello',
    intro: 'Running a warehouse, jobs or events on spreadsheets and paper? Get in touch and I will look at what can be made simpler. Happy to help with graphics or 3D visualisation too.',
    form: {
      name: 'Name',
      email: 'E-mail',
      topic: 'Topic',
      topics: ['Apps for operations', 'Collaboration', 'About a project', 'Graphics or 3D', 'Something else'],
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
  home: {
    ctaWork: 'My work',
    ctaContact: 'Get in touch',
    disciplinesLabel: 'What I do',
    disciplinesTitle: 'What I work on',
    uxTitle: 'Apps for operations',
    storyLabel: 'Story',
    storyTitle: 'From a care home to an exhibition centre',
    story: [
      { label: 'St Agnes Home', text: 'As a social care assistant I learned to listen and not to make things more complicated than they need to be.', image: '/images/photos/charita-01-700.webp', gray: true },
      { label: 'RiskLight', text: 'That experience led to an app for tracking client risks that the whole team shares.', image: '/images/projects/5-960.webp' },
      { label: 'Flora Exhibition Centre', text: 'Since autumn 2026 I have been site supervisor at Flora, building tools that help put events together.', image: '/images/flora/hala-ples-800.webp' },
    ],
    storyMore: 'The full story on the About page',
  },
  aboutPage: {
    title: 'About',
    careerLabel: 'Experience',
    careerTitle: 'Twenty years from print files to the build site',
    career: [
      { years: '2026–', role: 'Site supervisor', org: 'Flora Olomouc Exhibition Centre', note: 'Leading the delivery team, 300+ events and exhibitions a year, tools for the Octanorm warehouse and stands, 3D hall visualisations.' },
      { years: '2024–', role: 'Apps and graphics', org: 'Freelance', note: 'Apps and automations for businesses (AdCalc: CRM and quoting sold to REKLY), identities, print and packaging. React, Firebase, Figma, Adobe.' },
      { years: '2018–2026', role: 'Social services worker', org: 'Charita Olomouc', note: 'Domov sv. Anežky. Records, risk situations, daily work with clients. RiskLight grew out of this.' },
      { years: '2017–2018', role: 'Printer', org: 'SLAM.cz, Olomouc', note: 'Large-format printing, file prep, colour, lamination, cutting and mounting.' },
      { years: '2012–2017', role: 'CTP platesetter operator', org: 'Mafra, Olomouc', note: 'Preparing and checking files for exposure, offset printing plates, calibration and maintenance.' },
      { years: '2011–2012', role: 'Scenic technician', org: 'Scenografie s.r.o., Prague', note: 'Building and installing scenic pieces for exhibitions, film and theatre.' },
      { years: '2009–2011', role: 'Printer', org: 'Spyron, Prague', note: 'Plotter cutting, POS materials and vinyl graphics, files in Illustrator and InDesign.' },
      { years: '2007–2009', role: 'Printer', org: 'Studio 66, Prague', note: 'Large-format printing from file prep to finishing.' },
      { years: '2005–2006', role: 'Graphic designer and DTP', org: 'Grapo, Olomouc', note: 'Designs and files for billboards, banners and vehicle graphics, RIP and print.' },
    ],
  },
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
