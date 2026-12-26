export interface Project {
  id: number;
  slug: string;
  /** Jen v Playgroundu: detail projektu existuje, ale v ukázkách práce (Práce, úvod, „Další projekt“) se neukazuje. */
  playgroundOnly?: boolean;
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  /** Listing / work grid thumbnail */
  image: string;
  /** Actual width in px of `image` (last srcset width); omit for 1200 */
  imageWidth?: number;
  /** Actual height in px of `image` (img dimensions hint); omit for 800 */
  imageHeight?: number;
  /** Work grid only: override image path (e.g. full screenshot with `thumbObjectFit: 'contain'`) */
  thumbImage?: string;
  thumbImageWidth?: number;
  thumbImageHeight?: number;
  /** Work grid `img` object-fit; default `cover` */
  thumbObjectFit?: 'cover' | 'contain';
  /**
   * When false, listing/detail/next-project images use only `src` (no `-640`/`-960` in srcset).
   * Use when the main file is replaced often so the browser never picks stale responsive derivatives.
   */
  useResponsiveImageVariants?: boolean;
  /** Optional full-width hero on project detail (e.g. full-page screenshot) */
  detailImage?: string;
  /** Intrinsic pixel size of `detailImage` (for layout / CLS); optional */
  detailImageWidth?: number;
  detailImageHeight?: number;
  /** Render a smaller, centered preview on project detail instead of full-width hero */
  compactDetailPreview?: boolean;
  tags: string[];
  /** Kategorie portfolia (nový web): ux | grafika | vyvoj | foto */
  categories: ('ux' | 'grafika' | 'vyvoj' | '3d' | 'video' | 'foto')[];
  year: string;
  client: string;
  role: string;
  quote?: string;
  galleryImages?: { src: string; alt: string }[];
  /** When true, gallery thumbnails are hidden on detail page and only lightbox is used (e.g. opened from hero). */
  hideGalleryPreviewGrid?: boolean;
  /** Pás s ikonou aplikace a animací z přihlašovací obrazovky (zatím jen Konfigurátor Octanorm) */
  appIntro?: { icon: string; name: string; caption: { cs: string; en: string } };
  /** YouTube video ID (embed), e.g. MC0M3jmvmBE from youtu.be/... */
  youtubeVideoId?: string;
  notionCaseStudyUrl?: string;
  /** Keys map to `t.project.websiteLinkLabels` */
  websiteUrls?: {
    labelKey:
      | 'risklightLanding'
      | 'risklightPwa'
      | 'dduOriginalWeb'
      | 'dduRedesignPreview'
      | 'arborisDemo'
      | 'trhnisiLiveDemo';
    url: string;
  }[];
}

export function getImageSrcSet(imagePath: string, intrinsicWidth?: number): string {
  const pathOnly = imagePath.split('?')[0];
  const base = pathOnly.replace(/\.(webp|jpg|jpeg|png)$/i, '');
  const w = intrinsicWidth ?? 1200;
  return `${base}-640.webp 640w, ${base}-960.webp 960w, ${imagePath} ${w}w`;
}

export function getProjectImageSrcSet(
  project: Pick<Project, 'useResponsiveImageVariants'>,
  imagePath: string,
  intrinsicWidth?: number,
): string | undefined {
  if (project.useResponsiveImageVariants === false) return undefined;
  return getImageSrcSet(imagePath, intrinsicWidth);
}

export { CONTACT_EMAIL } from './constants';

/** Bump po výměně `arboris.webp` / přegenerování `arboris-card.webp` (cache prohlížeče/CDN). */
const ARBORIS_ASSET_V = '6';
const ARBORIS_IMAGE = `/images/projects/arboris.webp?v=${ARBORIS_ASSET_V}`;
/** Hero výřez (~40 % výšky) jen pro náhled v mřížce a „další projekt“. */
const ARBORIS_CARD_IMAGE = `/images/projects/arboris-card.webp?v=${ARBORIS_ASSET_V}`;

export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: "risklight",
    categories: ['ux', 'vyvoj'],
    title: "RiskLight",
    category: "PWA",
    description: "Mobilní aplikace pro sledování stavu a rizik klientů, kterou sdílí celý tým. Navrhl a naprogramoval jsem ji sám.",
    fullDescription: "RiskLight je aplikace pro organizace, které pracují s lidmi a sledují jejich stav, priority a rizika v čase. Navrhl a vyvinul jsem ji sám, od rozhovorů s kolegy přes UX/UI design až po vývoj v Reactu a Supabase.",
    image: "/images/projects/5.webp",
    tags: ["React", "TypeScript", "Supabase", "Tailwind", "Figma"],
    year: "2025",
    client: "Vlastní projekt",
    role: "End-to-End (UX, UI, Dev, Produkt)",
    youtubeVideoId: "MC0M3jmvmBE",
    notionCaseStudyUrl:
      "https://utopian-biology-d74.notion.site/Case-study-RiskLight-2eca0be69d5d803db31cdb1abcf06bad?pvs=143",
    websiteUrls: [
      { labelKey: 'risklightLanding', url: 'https://risklight.cz' },
      { labelKey: 'risklightPwa', url: 'https://risklight.app' },
    ],
  },
  {
    id: 9,
    slug: "octanorm-sklad",
    categories: ['ux', 'vyvoj'],
    title: "Sklad Octanorm",
    category: "Interní nástroj",
    description:
      "Webová aplikace pro sklad dílů Octanorm na Výstavišti Flora Olomouc: evidence dílů, výdejky a vratky na akce a výpočet dílů pro typové stánky s 3D náhledem.",
    fullDescription:
      "Sklad Octanorm drží přehled o tisících dílů výstavního systému a spočítá, kolik stánků z nich postavíme.",
    image: "/images/projects/octanorm.webp",
    imageWidth: 1600,
    imageHeight: 900,
    tags: ["Next.js", "React 19", "TypeScript", "Tailwind", "Firebase", "Cloud Functions", "ExcelJS"],
    year: "2026",
    client: "Výstaviště Flora Olomouc",
    role: "Analýza provozu, UX/UI, vývoj (Next.js, Firebase)",
    galleryImages: [
      { src: "/images/projects/octanorm.webp", alt: "Konstrukce: 3D náhled typového stánku 3b se zázemím" },
      { src: "/images/projects/octanorm-pudorys.webp", alt: "Konstrukce: půdorys stánku" },
      { src: "/images/projects/octanorm-kusovnik.webp", alt: "Kusovník a počet stánků, které jde ze skladu postavit" },
      { src: "/images/projects/octanorm-typove.webp", alt: "Typové stánky Výstaviště Flora Olomouc" },
      { src: "/images/projects/octanorm-sklad.webp", alt: "Katalog dílů ve skladu" },
      { src: "/images/projects/octanorm-navod.webp", alt: "Návod k aplikaci" },
    ],
  },
  {
    id: 10,
    slug: "octanorm-konfigurator",
    appIntro: {
      icon: "/images/projects/konfigurator-ikona.svg",
      name: "Konfigurátor stánků",
      caption: {
        cs: "Ikona aplikace a animace z přihlašovací obrazovky: v rastru pavilonu se samy staví stánky, než se přihlásíte.",
        en: "App icon and the login screen animation: booths build themselves on the hall grid while you sign in.",
      },
    },
    categories: ['ux', 'vyvoj'],
    title: "Konfigurátor stánků Octanorm",
    category: "Prototyp aplikace",
    description:
      "Prototyp konfigurátoru stánků Octanorm pro Výstaviště Flora Olomouc: zákres do rastrů pavilonů, kusovník porovnaný se skladem, 3D náhled a plán stavby.",
    fullDescription:
      "Konfigurátor převádí přání klienta na zákres v pavilonu, seznam dílů a plán stavby pro každý stánek.",
    image: "/images/projects/konfigurator.webp",
    imageWidth: 1600,
    imageHeight: 1000,
    tags: ["HTML", "JavaScript", "three.js", "Canvas", "localStorage"],
    year: "2026",
    client: "Výstaviště Flora Olomouc (prototyp)",
    role: "Analýza provozu, UX/UI, vývoj (HTML, JavaScript, three.js)",
    galleryImages: [
      { src: "/images/projects/konfigurator.webp", alt: "3D náhled pavilonu s rozmístěnými stánky a kusovník akce" },
      { src: "/images/projects/konfigurator-material.webp", alt: "Zákres stánků do rastru pavilonu A a porovnání materiálu se skladem" },
      { src: "/images/projects/konfigurator-3d.webp", alt: "3D náhled: ostrovní, čelní a řadové stánky v pavilonu" },
      { src: "/images/projects/konfigurator-plan.webp", alt: "Plán stavby: přehled pavilonu se všemi stánky" },
      { src: "/images/projects/konfigurator-stanek.webp", alt: "Plán stavby: list jednoho stánku s rozměry, čely a materiálem" },
    ],
  },
  {
    id: 2,
    slug: "adcalc",
    categories: ['vyvoj'],
    title: "AdCalc",
    category: "CRM na míru, prodané klientovi",
    description:
      "CRM a kalkulační nástroj na míru, který si koupila reklamní firma REKLY: kalkulace z ceníku, sdílené zakázky podle fáze, adresář s prioritami pro návratnost klientů, archiv hotových a PDF připravené k odeslání, jedna data pro celý tým.",
    fullDescription:
      "AdCalc pokrývá životní cyklus zakázky od nezávazné nabídky po výrobu, sdílený ceník ve Firebase, adresář napojený na zakázky a tisknutelné PDF bez interních řádků.",
    image: "/images/projects/addcalc.webp",
    tags: ["React 19", "TypeScript", "Vite", "Tailwind", "Motion", "Firebase", "jsPDF"],
    year: "2026",
    client: "REKLY",
    role: "Produktová logika, UI/UX, frontend, Firebase, PDF",
    youtubeVideoId: "nuMND8cJNhE",
  },
  {
    id: 3,
    slug: "kviz-pwa",
    playgroundOnly: true,
    categories: ['vyvoj'],
    title: "Kvíz PWA",
    category: "PWA",
    description:
      "Česká progresivní webová aplikace pro generování kvízů z konfigurace. Otázky připravuje LLM na serveru; klient je lehký průvodce a přehrávač.",
    fullDescription:
      "Kvíz PWA spojuje průvodce nastavením, strukturované generování přes Gemini a PWA nasazení na Vercel.",
    image: "/images/projects/kviz.webp",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind",
      "PWA",
      "Zustand",
      "Gemini API",
      "Vercel",
      "Edtech",
    ],
    year: "2026",
    client: "Vlastní projekt",
    role: "Fullstack (UI + API)",
    youtubeVideoId: "v_upqf3a-zA",
  },
  {
    id: 4,
    slug: "ddu-olomouc",
    categories: ['ux', 'grafika'],
    title: "DDÚ Olomouc",
    category: "Redesign webu",
    description: "Redesign webu Dětského diagnostického ústavu v Olomouci. Přehledný a přístupný web pro instituci, která pečuje o děti a mládež.",
    fullDescription: "Redesign webu DDÚ Olomouc přináší novou vizuální identitu a přehlednější strukturu informací.",
    image: "/images/projects/ddu-olomouc.webp",
    tags: ["HTML", "CSS", "Responsive Design", "WCAG"],
    year: "2026",
    client: "DDÚ Olomouc",
    role: "Developer & Designer",
    quote: "Rodiče a pedagogové hledají na webu hlavně služby, dokumenty a kontakt. Podle toho jsem web postavil.",
    websiteUrls: [
      { labelKey: 'dduOriginalWeb', url: 'https://www.dduolomouc.cz/' },
      { labelKey: 'dduRedesignPreview', url: 'https://ddu-olomouc-web.vercel.app/' },
    ],
  },
  {
    id: 5,
    slug: "decision-balance",
    playgroundOnly: true,
    categories: ['ux', 'vyvoj'],
    title: "Decision Balance",
    category: "Koncept",
    description: "Koncept mobilní aplikace pro rozhodování: možnosti, kritéria s vahami a výsledek v kabátě fantasy hry.",
    fullDescription: "Decision Balance je koncept mobilní aplikace pro podporu rozhodování.",
    image: "/images/projects/backround.webp",
    tags: ["React Native", "TypeScript", "Custom Fantasy UI"],
    year: "2026",
    client: "Vlastní koncept",
    role: "Kreativní UX/UI & Developer",
    galleryImages: [
      { src: "/images/projects/DB1.webp", alt: "Decision Balance, DB1" },
      { src: "/images/projects/DB2.webp", alt: "Decision Balance, DB2" },
    ],
  },
  {
    id: 6,
    slug: "arboris",
    playgroundOnly: true,
    categories: ['grafika', 'vyvoj'],
    title: "Arboris",
    category: "Ukázkový web",
    description:
      "Koncept jednostránkového webu pro prémiové dřevostavby: hero, hodnoty, galerie realizací, proces a kontaktní CTA. České rozhraní, responzivní layout s důrazem na čitelnost a přístupnost; značka Arboris je ukázková.",
    fullDescription:
      "Arboris propojuje prémiový vizuální úvod, sekci hodnot, galerii realizací, proces spolupráce a výzvu ke kontaktu na jedné stránce.",
    image: ARBORIS_CARD_IMAGE,
    imageWidth: 1440,
    imageHeight: 1766,
    detailImage: ARBORIS_IMAGE,
    detailImageWidth: 1440,
    detailImageHeight: 4414,
    useResponsiveImageVariants: false,
    tags: [
      "React 19",
      "TypeScript",
      "Vite",
      "Motion",
      "CSS Modules",
      "A11y",
      "Vercel",
    ],
    year: "2026",
    client: "Vlastní koncept",
    role: "UI, frontend, CZ copy",
    websiteUrls: [{ labelKey: "arborisDemo", url: "https://bez-nazvu.vercel.app/" }],
  },
  {
    id: 7,
    slug: "trhnisi",
    playgroundOnly: true,
    categories: ['ux', 'vyvoj'],
    title: "TrhniSi",
    category: "Směnný marketplace",
    description:
      "Koncept mobilního tržiště, kde se věci a služby vyměňují, ne prodávají. Nabídky, uložený zájem a domluva výměny v chatu.",
    fullDescription:
      "TrhniSi - směnný marketplace: nabídky, zájem přes swipe nebo uložení a domluva výměny v mobilní PWA.",
    image: "/images/projects/trhnisi-logo.webp",
    imageWidth: 627,
    imageHeight: 627,
    thumbObjectFit: "contain",
    detailImage: "/images/projects/trhnisi-screen-01.webp",
    detailImageWidth: 1170,
    detailImageHeight: 2532,
    compactDetailPreview: true,
    tags: ["React", "Vite", "PWA", "Firebase", "Figma"],
    year: "2026",
    client: "Vlastní projekt",
    role: "Produkt, UX/UI, frontend",
    hideGalleryPreviewGrid: true,
    galleryImages: [
      { src: "/images/projects/trhnisi-screen-01.webp", alt: "TrhniSi screen 01" },
      { src: "/images/projects/trhnisi-screen-02.webp", alt: "TrhniSi screen 02" },
      { src: "/images/projects/trhnisi-screen-03.webp", alt: "TrhniSi screen 03" },
      { src: "/images/projects/trhnisi-screen-04.webp", alt: "TrhniSi screen 04" },
      { src: "/images/projects/trhnisi-screen-05.webp", alt: "TrhniSi screen 05" },
      { src: "/images/projects/trhnisi-screen-06.webp", alt: "TrhniSi screen 06" },
      { src: "/images/projects/trhnisi-screen-07.webp", alt: "TrhniSi screen 07" },
      { src: "/images/projects/trhnisi-screen-08.webp", alt: "TrhniSi screen 08" },
    ],
  },
  {
    id: 8,
    slug: "brand-identity-playground",
    playgroundOnly: true,
    categories: ['grafika', 'vyvoj'],
    title: "Brand Identity Studio",
    category: "Koncept prototypu",
    description:
      "Nástroj pro designéry, kteří chtějí předávat brand manuály jinak. Interaktivní koncept prototypu místo statického PDF.",
    fullDescription:
      "Brand Identity Studio je vlastní projekt a koncept prototypu pro interaktivní schvalování vizuální identity.",
    image: "/images/projects/brand-identity-studio.webp",
    imageWidth: 1404,
    imageHeight: 1219,
    detailImage: "/images/projects/brand-identity-studio.webp",
    detailImageWidth: 1404,
    detailImageHeight: 1219,
    tags: ["Brand Strategy", "Visual System", "UI Design", "Figma", "Prototype"],
    year: "2026",
    client: "Vlastní projekt",
    role: "Produkt, branding, UI systém",
  },
];

/** Projekty v ukázkách práce (bez těch, které jsou jen v Playgroundu). */
export const SHOWCASE_PROJECTS: Project[] = PROJECTS.filter((p) => !p.playgroundOnly);
