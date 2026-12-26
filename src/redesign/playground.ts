/**
 * Obsah Playgroundu: nekonečné plátno s věcmi, se kterými si hraju.
 *
 * Jak přidat novou věc:
 * 1. Soubor dej do /public/images/playground (obrázek .webp) nebo /public/videos (video .mp4).
 * 2. Přidej sem položku. `x` a `y` jsou souřadnice středu na plátně v px
 *    (0, 0 je střed, kam se plátno otevře), `w` je šířka v px.
 *    `h` vyplň podle poměru stran obrázku (w × výška / šířka).
 * 3. `rotate` je náklon ve stupních (jen pro dojem „rozházených“ věcí, klidně vynech).
 *
 * Typy:
 * - image: obrázek, kresba, malůvka, screenshot
 * - video: video, přehraje se po najetí myší (na mobilu klepnutím)
 * - note:  lísteček s krátkým textem
 * Položka s `to` (interní stránka) nebo `href` (externí odkaz) jde otevřít kliknutím.
 */
export type PlayItem =
  | {
      id: string;
      type: 'image';
      x: number;
      y: number;
      w: number;
      h: number;
      rotate?: number;
      src: string;
      title: string;
      note?: string;
      to?: string;
      href?: string;
      /** obrázek, který se ukáže po najetí myší (např. mrknutí) */
      hoverSrc?: string;
      /** krátké case study: po kliknutí se otevře v náhledu s obrázky z gallery */
      story?: { cs: string[]; en: string[] };
      gallery?: { src: string; w: number; h: number }[];
    }
  | {
      id: string;
      type: 'video';
      x: number;
      y: number;
      w: number;
      h: number;
      rotate?: number;
      src: string;
      poster: string;
      title: string;
      note?: string;
      to?: string;
    }
  | {
      id: string;
      type: 'note';
      x: number;
      y: number;
      w: number;
      rotate?: number;
      text: { cs: string; en: string };
      tone?: 'paper' | 'clay' | 'moss';
    };

export const PLAYGROUND_COPY = {
  cs: {
    title: 'Playground',
    lead: 'Prototypy, videa, grafika a čmáranice, se kterými si hraju. Plátno nemá konec, tak se klidně rozjeďte.',
    hintDesktop: 'Táhněte myší · kolečko posouvá · Ctrl/⌘ + kolečko přibližuje',
    hintTouch: 'Táhněte prstem · dvěma prsty přibližte',
    zoomIn: 'Přiblížit',
    zoomOut: 'Oddálit',
    reset: 'Zpět na střed',
    open: 'Otevřít',
    play: 'Přehrát',
    close: 'Zavřít',
  },
  en: {
    title: 'Playground',
    lead: 'Prototypes, videos, graphics and doodles I play with. The canvas never ends, so feel free to wander.',
    hintDesktop: 'Drag to move · scroll to pan · Ctrl/⌘ + scroll to zoom',
    hintTouch: 'Drag with one finger · pinch to zoom',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    reset: 'Back to centre',
    open: 'Open',
    play: 'Play',
    close: 'Close',
  },
} as const;

const PR = '/images/projects/';

export const PLAY_ITEMS: PlayItem[] = [
  {
    id: 'hello',
    type: 'note',
    x: 0,
    y: -13,
    w: 300,
    rotate: -2,
    tone: 'clay',
    text: {
      cs: 'Ahoj! Tohle je můj playground. Rozpracované prototypy, testy, grafika a malůvky. Nic tu není hotové a o to jde.',
      en: 'Hi! This is my playground. Work-in-progress prototypes, tests, graphics and doodles. Nothing here is finished, and that is the point.',
    },
  },
  { id: 'kviz', type: 'image', x: -180, y: 600, w: 420, h: 234, rotate: -3, src: PR + 'kviz-960.webp', title: 'Kvíz PWA', note: 'Prototyp · AI otázky', to: '/project/kviz-pwa' },
  { id: 'decision', type: 'image', x: 611, y: -429, w: 360, h: 271, rotate: 2.5, src: PR + 'backround-960.webp', title: 'Decision Balance', note: 'Hra na rozhodování', to: '/project/decision-balance' },
  { id: 'ples', type: 'video', x: 728, y: 208, w: 460, h: 230, rotate: -1.5, src: '/videos/ples-mezi-kvety.mp4', poster: '/images/flora/ples-poster.webp', title: 'Ples Mezi květy', note: '3D průlet sálem' },
  { id: 'trhnisi', type: 'image', x: -728, y: 234, w: 260, h: 260, rotate: 4, src: PR + 'trhnisi-logo-960.webp', title: 'TrhniSi', note: 'Směnný marketplace', to: '/project/trhnisi' },
  { id: 'brand', type: 'image', x: 1404, y: -208, w: 380, h: 330, rotate: -2, src: PR + 'brand-identity-studio-960.webp', title: 'Brand Identity Studio', note: 'Nástroj pro designéry', to: '/project/brand-identity-playground' },
  { id: 'advent', type: 'video', x: 1300, y: 611, w: 420, h: 236, rotate: 2, src: '/videos/advent-pavilon-b.mp4', poster: '/images/flora/advent-poster.webp', title: 'Adventní setkání', note: '3D vizualizace pavilonu' },
  { id: 'arboris', type: 'image', x: -1378, y: -156, w: 300, h: 368, rotate: 3, src: PR + 'arboris-card-960.webp', title: 'Arboris', note: 'Koncept webu', to: '/project/arboris' },
  { id: 'boo', type: 'image', x: -78, y: -728, w: 340, h: 266, rotate: 1.5, src: '/images/graphics/boo.webp', title: 'BOO', note: 'Identita festivalu', href: 'https://www.behance.net/gallery/225205895/-BOO-Visual-Identity-for-a-Film-Festival' },
  { id: 'akinu', type: 'image', x: -1300, y: 598, w: 240, h: 398, rotate: -3, src: '/images/dtp/akinu-700.webp', title: 'Akinu', note: 'Obaly pamlsků' },
  { id: 'chotebor', type: 'image', x: 1872, y: 221, w: 360, h: 198, rotate: -4, src: '/images/dtp/chotebor-700.webp', title: 'Pivovar Chotěboř', note: 'Etiketa na plechovku' },
  { id: 'strata', type: 'image', x: 420, y: 980, w: 520, h: 234, rotate: -1.5, src: '/images/behance/strata/01.webp', title: 'Strata Pharmaceuticals', note: 'Moodboard veletržních materiálů', href: 'https://www.behance.net/gallery/224265307/Strata-Pharmaceuticals' },
  {
    id: 'wink',
    type: 'image',
    x: 170,
    y: -380,
    w: 300,
    h: 257,
    rotate: -2,
    src: '/images/playground/wink-open.webp',
    hoverSrc: '/images/playground/wink-closed.webp',
    title: 'Mrknutí',
    note: 'AI úprava portrétu · case study',
    story: {
      cs: [
        'Portrét na úvodu webu byl statický a chtěl jsem, aby web na návštěvníka trochu mrkl. Doslova.',
        'Mrkající verzi jsem nechal vygenerovat v DaVinci AI z původní fotky. Celý AI obrázek ale nešel použít: pozadí bylo jiné a obličej se v detailech lišil od originálu.',
        'Z AI výstupu jsem proto vzal jen oblast kolem levého oka a vložil ji do původní fotky přes měkkou eliptickou masku. Zbytek obličeje zůstal beze změny, takže přechod mezi snímky není poznat.',
        'Na webu se druhý snímek (asi 30 kB) stáhne až po načtení stránky. Portrét poprvé mrkne po úvodní animaci a pak zhruba každých 7–11 sekund, jen když je záložka vidět. Kdo má v systému zapnuté omezení pohybu, mrknutí neuvidí.',
      ],
      en: [
        'The portrait on the home page was static and I wanted the site to give visitors a little wink. Literally.',
        'I generated a winking version from the original photo in DaVinci AI. The full AI image was not usable: the background changed and the face differed from the original in details.',
        'So I took only the area around the left eye from the AI output and blended it into the original photo with a soft elliptical mask. The rest of the face stayed untouched, so the switch between frames is invisible.',
        'On the site the second frame (about 30 kB) downloads only after the page has loaded. The portrait winks first after the intro animation and then roughly every 7–11 seconds, only while the tab is visible. Visitors with reduced motion turned on do not see it.',
      ],
    },
    gallery: [{ src: '/images/playground/wink-srovnani.webp', w: 1416, h: 600 }],
  },
  { id: 'logofolio', type: 'image', x: 1196, y: -806, w: 320, h: 250, rotate: 3, src: '/images/graphics/logofolio.webp', title: 'Logofolio', note: 'Loga a značky' },
  {
    id: 'doodles',
    type: 'note',
    x: -1950,
    y: 156,
    w: 260,
    rotate: 2,
    tone: 'paper',
    text: { cs: 'Sem budou přibývat kresby a malůvky. ✎', en: 'Drawings and doodles will keep landing here. ✎' },
  },
  {
    id: 'flora',
    type: 'note',
    x: 1976,
    y: -546,
    w: 250,
    rotate: -3,
    tone: 'moss',
    text: { cs: 'Věc s odkazem otevřete kliknutím. Videa se přehrají, když na ně najedete.', en: 'Click anything with a link to open it. Videos play when you hover over them.' },
  },
];
