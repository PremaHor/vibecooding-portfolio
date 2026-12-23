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
    roles: ['Aplikace a UX', 'Grafika a DTP', '3D vizualizace', 'Video a fotografie'],
    lead: 'Navrhuji aplikace, grafiku a 3D vizualizace pro místa, kde se věci opravdu staví: výstavy, akce, sklady. Ve dne jsem mistr realizace na Výstavišti Flora Olomouc, takže problémy řeším tam, kde vznikají.',
    scroll: 'Scrolluj',
    location: 'Olomouc, CZ',
    portraitAlt: 'Portrét Přemysla Horáka',
  },
  about: {
    label: 'Kdo jsem',
    statement:
      'Navrhuji aplikace, grafiku a 3D vizualizace pro místa, kde se věci opravdu staví. Kreslím rozhraní, píšu kód, fotím a stavím výstavy, protože mě baví vidět, jak nápad dostává skutečný tvar.',
    body: [
      'Začínal jsem v roce 2005 jako grafik a DTP v olomoucké firmě Grapo. Do roku 2018 jsem pak pracoval ve výrobě: u velkoformátového tisku a řezacího plotru, pět let u CTP osvitu tiskových desek v Mafře a necelý rok ve scénografické dílně, kde jsme stavěli prvky pro výstavy, film i divadlo. Vím, co se s grafikou stane, když opustí obrazovku.',
      'Pak přišlo osm let v Charitě Olomouc. V Domově sv. Anežky jsem pracoval s lidmi v situacích, kde se nedá nic zahrát. Naučil jsem se poslouchat, ptát se na podstatné a nedělat věci složitější, než musí být. Z téhle praxe vznikl RiskLight.',
      'Od roku 2024 navrhuji na volné noze a od října 2026 jsem mistr realizace na Výstavišti Flora Olomouc. Jednou je to rozhraní aplikace, jindy leták, fotka nebo celý sál. Otázka zůstává stejná: komu to má sloužit a jak to udělat poctivě.',
    ],
    facts: [
      { k: 'Teď', v: 'Mistr realizace, Výstaviště Flora Olomouc · grafik na volné noze' },
      { k: 'Dělám', v: 'Aplikace a UX, grafika a DTP, 3D vizualizace, video, fotografie' },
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
      ux: { title: 'UX design', text: 'Výzkum, informační architektura, wireframy a testování.' },
      grafika: { title: 'Grafika a DTP', text: 'Vizuální identity, tiskoviny, obaly a digitální grafika.' },
      vyvoj: { title: 'Vývoj aplikací a prototypů', text: 'Funkční PWA, interní nástroje a rychlé prototypy.' },
      foto: { title: 'Fotografie', text: 'Černobílý dokument, lidé a obyčejné dny.' },
      video: { title: 'Video', text: 'Návody a ukázky aplikací.' },
      '3d': { title: '3D vizualizace', text: 'Sály a akce ve 3D dřív, než se do nich začnou nosit stoly.' },
    },
    open: 'Otevřít',
    extra: graphics('cs'),
    dtpTitle: 'Grafika a DTP',
    dtpText: 'Tiskoviny, obaly a grafika pro sítě. Letáky, které se skládají, etikety, které musí fungovat na regálu, a polepy, které se čtou za jízdy.',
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
    intro: 'Než jsem začal navrhovat aplikace, pracoval jsem jako sociální asistent v Domově sv. Anežky na Svatém Kopečku. Charita Olomouc tam poskytuje domov lidem bez domova, kteří se už sami o sebe úplně nepostarají. Ta práce mě naučila víc o designu než kterýkoli kurz: řešení, které neobstojí v obyčejném dni skutečného člověka, není řešení.',
    items: [
      { period: 'Domov sv. Anežky · 2018–2026', image: P + 'charita-01-700.webp', title: 'Sociální asistent', text: 'Každodenní podpora lidí bez domova se sníženou soběstačností: pomoc s hygienou, jídlem a doprovody k lékaři, ale hlavně čas na rozhovor. Cílem bylo udržet, co lidé ještě zvládnou sami, a kde to šlo, pomoct jim zpátky do běžného života.' },
      { period: 'Praxe', image: P + 'charita-02-700.webp', title: 'Informace, které se ztrácejí', text: 'Viděl jsem, jak se důležité informace o klientech ztrácejí mezi papíry, tabulkami a předáváním služeb. Nástroje existovaly, jen nebyly stavěné pro práci u lidí, ale u stolu.' },
      { period: 'Přechod', image: '/images/projects/5-960.webp', title: 'Z Anežky k RiskLightu', text: 'Z té zkušenosti vznikl RiskLight, aplikace pro sledování stavu a rizik klientů v reálném čase, pilotovaná s Charitou Olomouc. První projekt, ve kterém se moje dva světy potkaly v jednom produktu.', link: { to: '/project/risklight', label: 'Případová studie RiskLight' } },
    ],
    quote: 'Nejlepší rozhraní je to, kterého si člověk ve špatný den ani nevšimne.',
  },
  present: {
    label: 'Teď',
    role: 'Mistr realizace',
    place: 'Výstaviště Flora Olomouc',
    intro: 'Na Výstaviště Flora Olomouc jsem nastoupil letos na podzim. Jako mistr realizace odpovídám za to, aby se z výkresu stala skutečnost: expozice, stánky i celé výstavní plochy musí stát včas, správně a tak, aby obstály před tisíci návštěvníky.',
    duties: [
      'Realizace expozic a výstavních ploch',
      'Koordinace řemeslníků a dodavatelů',
      'Hlídání termínů, kvality a rozpočtu',
      'Rychlá rozhodnutí na místě, když plán narazí na realitu',
    ],
    stats: [
      { value: '1.', label: 'sezóna, kterou na Floře zažívám zevnitř' },
      { value: '1:1', label: 'měřítko, ve kterém se ověří každý nápad' },
      { value: '0', label: 'prostoru pro improvizaci v den otevření' },
    ],
    bridgeTitle: 'Co si z toho beru do designu',
    bridge: 'Jsem tu krátce, a to je výhoda i závazek. Ještě vidím věci, které ostatním dávno splynuly, a každý den se učím od lidí, kteří výstavy stavěli dlouho přede mnou. Stavba výstavy je UX v měřítku 1:1. Musím myslet na to, kudy lidé půjdou, kde se zastaví a co uvidí jako první. A když něco nesedí, nejde to opravit dalším commitem. Tahle disciplína mě drží při zemi i u obrazovky.',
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
      text: 'Stejný prostor je jeden týden konferencí, další koncertem, večírkem nebo výstavou. Moje práce je ta proměna mezi tím.',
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
    intro: 'Zaujalo vás něco z mé práce, máte postřeh nebo jen chcete pozdravit? Budu rád za zprávu. A pokud chystáte zajímavý projekt na pomezí designu, technologií a lidí, rád se zapojím.',
    form: {
      name: 'Jméno',
      email: 'E-mail',
      topic: 'Téma',
      topics: ['Pozdrav', 'Spolupráce', 'Dotaz k projektu', 'Fotografie', 'Něco jiného'],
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
    disciplinesTitle: 'Pět oborů, jedna otázka: komu to slouží',
    uxTitle: 'UX a aplikace',
    storyLabel: 'Příběh',
    storyTitle: 'Od charity k výstavišti',
    story: [
      { label: 'Domov sv. Anežky', text: 'Jako sociální asistent jsem se naučil poslouchat a nedělat věci složitější, než musí být.', image: '/images/photos/charita-01-700.webp', gray: true },
      { label: 'RiskLight', text: 'Z té zkušenosti vznikla aplikace pro sledování rizik klientů, pilotovaná s Charitou Olomouc.', image: '/images/projects/5-960.webp' },
      { label: 'Výstaviště Flora', text: 'Od podzimu 2026 jsem mistr realizace na Floře a stavím nástroje, které pomáhají stavět akce.', image: '/images/flora/hala-ples-800.webp' },
    ],
    storyMore: 'Celý příběh na stránce O mně',
  },
  aboutPage: {
    title: 'O mně',
    careerLabel: 'Praxe',
    careerTitle: 'Dvacet let od tiskových dat k\u00a0realizaci',
    career: [
      { years: '2026–', role: 'Mistr realizace', org: 'Výstaviště Flora Olomouc', note: 'Realizace akcí a expozic, nástroje pro sklad a stánky Octanorm, 3D vizualizace sálů.' },
      { years: '2024–', role: 'Grafický designér', org: 'Na volné noze', note: 'Identity, tiskoviny, obaly, weby a prototypy aplikací. Figma, Adobe Creative Suite, React.' },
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
    roles: ['Apps and UX', 'Graphics and print', '3D visualisation', 'Video and photography'],
    lead: 'I design apps, graphics and 3D visualisations for places where things actually get built: exhibitions, events, warehouses. By day I am site supervisor at the Flora Olomouc Exhibition Centre, so I solve problems where they start.',
    scroll: 'Scroll',
    location: 'Olomouc, CZ',
    portraitAlt: 'Portrait of Přemysl Horák',
  },
  about: {
    label: 'About',
    statement:
      'I design apps, graphics and 3D visualisations for places where things actually get built. I draw interfaces, write code, take photos and build exhibitions, because I love watching an idea take real shape.',
    body: [
      'I started in 2005 as a graphic designer and DTP operator at Grapo in Olomouc. Until 2018 I then worked in production: large-format printing and plotter cutting, five years running a CTP platesetter at Mafra and almost a year in a scenic workshop building pieces for exhibitions, film and theatre. I know what happens to graphics once they leave the screen.',
      'Then came eight years at Charita Olomouc. At Domov sv. Anežky I worked with people in situations where nothing can be faked. I learned to listen, ask about what matters and keep things no more complicated than they need to be. RiskLight grew out of that work.',
      'Since 2024 I have been designing as a freelancer, and since October 2026 I have been site supervisor at the Flora Olomouc Exhibition Centre. Sometimes it is an app interface, sometimes a flyer, a photo or a whole hall. The question stays the same: who is this for, and how do I do it honestly.',
    ],
    facts: [
      { k: 'Now', v: 'Site supervisor, Flora Olomouc Exhibition Centre · freelance designer' },
      { k: 'I do', v: 'Apps and UX, graphics and print, 3D visualisation, video, photography' },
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
      ux: { title: 'UX design', text: 'Research, information architecture, wireframes and testing.' },
      grafika: { title: 'Graphics & print', text: 'Visual identities, print, packaging and digital graphics.' },
      vyvoj: { title: 'Apps & prototypes', text: 'Working PWAs, internal tools and rapid prototypes.' },
      foto: { title: 'Photography', text: 'Black-and-white documentary, people and ordinary days.' },
      video: { title: 'Video', text: 'App walkthroughs and demos.' },
      '3d': { title: '3D visualisation', text: 'Halls and events in 3D before the first table is carried in.' },
    },
    open: 'Open',
    extra: graphics('en'),
    dtpTitle: 'Graphics & print',
    dtpText: 'Print, packaging and social graphics. Leaflets that fold, labels that have to work on a shelf, and car wraps you read at speed.',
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
    intro: 'Before I designed apps, I worked as a social care assistant at Domov sv. Anežky in Svatý Kopeček. Charita Olomouc runs it as a home for homeless people who can no longer fully look after themselves. That work taught me more about design than any course: a solution that fails on an ordinary day of a real person is not a solution.',
    items: [
      { period: 'Domov sv. Anežky · 2018–2026', image: P + 'charita-01-700.webp', title: 'Social care assistant', text: 'Daily support for homeless people with reduced self-sufficiency: help with hygiene, meals and doctor visits, but above all time to talk. The goal was to keep what people could still do themselves and, where possible, help them back into ordinary life.' },
      { period: 'Practice', image: P + 'charita-02-700.webp', title: 'Information that gets lost', text: 'I saw important information about clients get lost between paper, spreadsheets and shift handovers. The tools existed, they were just built for the desk, not for work with people.' },
      { period: 'Shift', image: '/images/projects/5-960.webp', title: 'From Anežka to RiskLight', text: 'That experience became RiskLight, an app for tracking clients’ condition and risks in real time, piloted with Charita Olomouc. The first project where my two worlds met in one product.', link: { to: '/project/risklight', label: 'RiskLight case study' } },
    ],
    quote: 'The best interface is the one nobody notices on a bad day.',
  },
  present: {
    label: 'Now',
    role: 'Site supervisor',
    place: 'Flora Olomouc Exhibition Centre',
    intro: 'I joined the Flora Olomouc Exhibition Centre this autumn. As site supervisor I make sure drawings become reality: exhibits, stands and whole exhibition areas have to stand on time, done right and ready for thousands of visitors.',
    duties: [
      'Building exhibitions and exhibition spaces',
      'Coordinating craftspeople and suppliers',
      'Keeping deadlines, quality and budget in check',
      'Quick decisions on site when the plan meets reality',
    ],
    stats: [
      { value: '1st', label: 'season I am seeing from the inside' },
      { value: '1:1', label: 'the scale where every idea gets tested' },
      { value: '0', label: 'room for improvisation on opening day' },
    ],
    bridgeTitle: 'What it brings to my design work',
    bridge: 'I have not been here long, and that is both an advantage and a commitment. I still notice things others stopped seeing years ago, and every day I learn from people who were building exhibitions long before me. Building an exhibition is UX at 1:1 scale. I have to think about where people walk, where they stop and what they see first. And when something is off, no commit will fix it. That discipline keeps me grounded at the screen too.',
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
      text: 'The same space is a conference one week and a concert, party or exhibition the next. My job is the change in between.',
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
    intro: 'Something caught your eye, you have a thought to share or just want to say hi? I will be glad to hear from you. And if you are planning an interesting project where design, technology and people meet, I would be glad to join in.',
    form: {
      name: 'Name',
      email: 'E-mail',
      topic: 'Topic',
      topics: ['Hello', 'Collaboration', 'About a project', 'Photography', 'Something else'],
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
    disciplinesTitle: 'Five fields, one question: who is it for',
    uxTitle: 'UX and apps',
    storyLabel: 'Story',
    storyTitle: 'From a care home to an exhibition centre',
    story: [
      { label: 'St Agnes Home', text: 'As a social care assistant I learned to listen and not to make things more complicated than they need to be.', image: '/images/photos/charita-01-700.webp', gray: true },
      { label: 'RiskLight', text: 'That experience led to an app for tracking client risks, piloted with Charita Olomouc.', image: '/images/projects/5-960.webp' },
      { label: 'Flora Exhibition Centre', text: 'Since autumn 2026 I have been site supervisor at Flora, building tools that help put events together.', image: '/images/flora/hala-ples-800.webp' },
    ],
    storyMore: 'The full story on the About page',
  },
  aboutPage: {
    title: 'About',
    careerLabel: 'Experience',
    careerTitle: 'Twenty years from print files to the build site',
    career: [
      { years: '2026–', role: 'Site supervisor', org: 'Flora Olomouc Exhibition Centre', note: 'Delivering events and exhibitions, tools for the Octanorm warehouse and stands, 3D hall visualisations.' },
      { years: '2024–', role: 'Graphic designer', org: 'Freelance', note: 'Identities, print, packaging, websites and app prototypes. Figma, Adobe Creative Suite, React.' },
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
