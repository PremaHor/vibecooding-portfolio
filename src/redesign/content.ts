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
}

export interface ExtraWork {
  title: string;
  category: CategoryId;
  year: string;
  note: string;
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
    photos: string[];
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
      '[DOPLNIT] 2–3 věty o tom, kdo jsi: odkud pocházíš, jak ses dostal k designu a k vývoji, co tě na tom baví.',
      '[DOPLNIT] Jedna až dvě věty o tom, co tě spojuje napříč obory a co tě na té kombinaci baví.',
    ],
    facts: [
      { k: 'Teď', v: 'Mistr realizace, Výstaviště Flora Olomouc' },
      { k: 'Dělám', v: 'UX, grafika, aplikace a prototypy, fotografie' },
      { k: 'Nástroje', v: 'Figma, React, TypeScript, AI nástroje, foťák' },
      { k: 'Dříve', v: '[DOPLNIT] Charitní organizace a role' },
    ],
  },
  work: {
    label: '02 — Portfolio',
    title: 'Vybraná práce',
    intro: 'Projekty rozdělené podle toho, jakou roli jsem v nich hrál. Některé patří do více kategorií.',
    all: 'Vše',
    categories: {
      ux: { title: 'UX design', text: 'Výzkum, informační architektura, wireframy a testování.' },
      grafika: { title: 'Grafika', text: 'Vizuální identity, tiskoviny a digitální grafika.' },
      vyvoj: { title: 'Vývoj aplikací a prototypů', text: 'Funkční PWA, interní nástroje a rychlé prototypy.' },
      foto: { title: 'Fotografie', text: 'Reportáž, produkt, příroda a lidé.' },
    },
    open: 'Otevřít',
    extra: [
      { title: '[DOPLNIT] Grafický projekt 1', category: 'grafika', year: '20XX', note: 'Logo / identita' },
      { title: '[DOPLNIT] Grafický projekt 2', category: 'grafika', year: '20XX', note: 'Tiskoviny / plakáty' },
    ],
    photoTitle: 'Fotografie',
    photoText: '[DOPLNIT] Krátce o tom, co rád fotíš a čím (např. výstavy, příroda, lidé).',
    photos: ['Fotka 1', 'Fotka 2', 'Fotka 3', 'Fotka 4', 'Fotka 5', 'Fotka 6'],
  },
  past: {
    label: '03 — Minulost',
    title: 'Roky v charitě',
    intro: '[DOPLNIT] Úvodní věta o tom, kde jsi v charitě působil a proč pro tebe ta zkušenost byla důležitá.',
    items: [
      { period: '20XX — 20XX', title: '[DOPLNIT] Název organizace', text: '[DOPLNIT] Tvoje role a co jsi měl na starosti.' },
      { period: '20XX', title: '[DOPLNIT] Projekt nebo akce', text: '[DOPLNIT] Co se povedlo, komu to pomohlo.' },
      { period: '20XX', title: '[DOPLNIT] Další milník', text: '[DOPLNIT] Co sis z toho odnesl do dalšího života.' },
    ],
    quote: '[DOPLNIT] Jedna věta, kterou sis z charity odnesl.',
  },
  present: {
    label: '04 — Současnost',
    role: 'Mistr realizace',
    place: 'Výstaviště Flora Olomouc',
    intro: '[DOPLNIT] Dvě až tři věty o tvé současné práci: co přesně děláš, na čem se podílíš, co tě na tom baví.',
    duties: [
      'Realizace expozic a výstavních ploch',
      'Koordinace řemeslníků a dodavatelů',
      'Hlídání termínů, kvality a rozpočtu',
      '[DOPLNIT] Další odpovědnost',
    ],
    stats: [
      { value: '[XX]', label: 'akcí ročně' },
      { value: '[XX]', label: 'let na Floře' },
      { value: '[XX] m²', label: 'výstavních ploch' },
    ],
    bridgeTitle: 'Co si z toho beru do designu',
    bridge: '[DOPLNIT] Jak ti práce v realizaci pomáhá v designu: plánování, práce s lidmi, termíny, řešení problémů na místě.',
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
      '[TODO] 2–3 sentences about who you are, where you come from and how you got into design and development.',
      '[TODO] One or two sentences about what connects your different fields.',
    ],
    facts: [
      { k: 'Now', v: 'Site supervisor, Flora Olomouc Exhibition Centre' },
      { k: 'I do', v: 'UX, graphic design, apps and prototypes, photography' },
      { k: 'Tools', v: 'Figma, React, TypeScript, AI tools, camera' },
      { k: 'Before', v: '[TODO] Charity organisation and role' },
    ],
  },
  work: {
    label: '02 — Work',
    title: 'Selected work',
    intro: 'Projects grouped by the role I played. Some belong to more than one category.',
    all: 'All',
    categories: {
      ux: { title: 'UX design', text: 'Research, information architecture, wireframes and testing.' },
      grafika: { title: 'Graphic design', text: 'Visual identities, print and digital graphics.' },
      vyvoj: { title: 'Apps & prototypes', text: 'Working PWAs, internal tools and rapid prototypes.' },
      foto: { title: 'Photography', text: 'Reportage, product, nature and people.' },
    },
    open: 'Open',
    extra: [
      { title: '[TODO] Graphic project 1', category: 'grafika', year: '20XX', note: 'Logo / identity' },
      { title: '[TODO] Graphic project 2', category: 'grafika', year: '20XX', note: 'Print / posters' },
    ],
    photoTitle: 'Photography',
    photoText: '[TODO] A short note on what you like to photograph.',
    photos: ['Photo 1', 'Photo 2', 'Photo 3', 'Photo 4', 'Photo 5', 'Photo 6'],
  },
  past: {
    label: '03 — Past',
    title: 'Years in charity',
    intro: '[TODO] Where you worked in charity and why it mattered to you.',
    items: [
      { period: '20XX — 20XX', title: '[TODO] Organisation name', text: '[TODO] Your role and responsibilities.' },
      { period: '20XX', title: '[TODO] Project or event', text: '[TODO] What worked and who it helped.' },
      { period: '20XX', title: '[TODO] Another milestone', text: '[TODO] What you took away from it.' },
    ],
    quote: '[TODO] One sentence you took away from charity work.',
  },
  present: {
    label: '04 — Present',
    role: 'Site supervisor',
    place: 'Flora Olomouc Exhibition Centre',
    intro: '[TODO] Two or three sentences about your current job.',
    duties: [
      'Building exhibitions and exhibition spaces',
      'Coordinating craftspeople and suppliers',
      'Keeping deadlines, quality and budget in check',
      '[TODO] Another responsibility',
    ],
    stats: [
      { value: '[XX]', label: 'events a year' },
      { value: '[XX]', label: 'years at Flora' },
      { value: '[XX] m²', label: 'of exhibition space' },
    ],
    bridgeTitle: 'What it brings to my design work',
    bridge: '[TODO] How building exhibitions helps your design work: planning, people, deadlines, solving problems on site.',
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
