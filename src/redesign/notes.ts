/** Zápisky: krátké texty o tom, co právě řeším. Nejnovější nahoře. */

export type NoteBlock =
  | { t: 'p'; text: string }
  | { t: 'h2'; text: string }
  | { t: 'quote'; text: string };

export type Note = {
  slug: string;
  /** ISO datum publikace */
  date: string;
  readMinutes: number;
  image?: string;
  imageAlt?: string;
  related?: { label: string; to: string };
  title: string;
  perex: string;
  body: NoteBlock[];
};

export type NotesCopy = {
  label: string;
  title: string;
  intro: string;
  read: string;
  minutes: string;
  back: string;
  all: string;
  latest: string;
  notFound: string;
};

export const NOTES_COPY: Record<'cs' | 'en', NotesCopy> = {
  cs: {
    label: 'Zápisky',
    title: 'Zápisky',
    intro: 'Krátké texty o tom, co právě řeším. Na pomezí designu, technologií a práce s lidmi.',
    read: 'Číst',
    minutes: 'min čtení',
    back: 'Všechny zápisky',
    all: 'Všechny zápisky',
    latest: 'Nejnovější zápisek',
    notFound: 'Tenhle zápisek tu není.',
  },
  en: {
    label: 'Notes',
    title: 'Notes',
    intro: 'Short pieces on what I am working on right now. Where design, technology and people meet.',
    read: 'Read',
    minutes: 'min read',
    back: 'All notes',
    all: 'All notes',
    latest: 'Latest note',
    notFound: 'This note does not exist.',
  },
};

export const NOTES: Record<'cs' | 'en', Note[]> = {
  cs: [
    {
      slug: 'kolik-stanku-postavime',
      date: '2026-12-13',
      readMinutes: 4,
      image: '/images/projects/octanorm.webp',
      imageAlt: 'Aplikace Sklad Octanorm: konstrukce typového stánku ve 3D',
      related: { label: 'Celá case study Sklad Octanorm', to: '/project/octanorm-sklad' },
      title: 'Kolik stánků z toho postavíme?',
      perex:
        'Na Floru jsem nastoupil letos na podzim. Abych rychle pochopil sklad výstavního systému Octanorm, začal jsem ho popisovat v datech. Vznikla z toho aplikace a pár poznatků, které platí i mimo sklad.',
      body: [
        { t: 'p', text: 'Když jsem na podzim nastoupil na Výstaviště Flora Olomouc jako mistr realizace, dostal jsem na starost i sklad. Přesněji odpovědnost za to, aby se ze stojek, paždíků a panelů systému Octanorm daly včas postavit stánky. Ve skladu jich jsou tisíce, ve více než stovce druhů. Během sezóny odjíždějí na výstavy a zase se vracejí. Některé poškozené, některé vůbec.' },
        { t: 'p', text: 'Přehled o tom, co je opravdu k dispozici, se držel v tabulkách a v hlavách lidí, kteří tu jsou déle než já. Funguje to, dokud se nikdo nesplete v buňce a dokud jsou ti lidé zrovna v práci.' },
        { t: 'h2', text: 'Otázka, kterou slyším každý týden' },
        { t: 'p', text: 'Před každou akcí přijde stejná otázka: kolik stánků z toho, co máme, opravdu postavíme? Odpověď se počítala z hlavy nebo na papíře. Kolik stojek a paždíků potřebuje stánek pět na tři metry se zázemím, věděl hlavně ten, kdo ho stavěl už mnohokrát. Já jsem tu byl pár týdnů.' },
        { t: 'p', text: 'Měl jsem dvě možnosti. Ptát se a učit se to postupně celou sezónu, nebo si sklad rozebrat do posledního dílu a poskládat ho znovu, tentokrát v datech. Zvolil jsem to druhé.' },
        { t: 'h2', text: 'Data dřív než obrazovky' },
        { t: 'p', text: 'Nejdůležitější rozhodnutí celého projektu nemělo s designem nic společného. Množství ve skladu se nikdy nepřepisuje ručně. Mění ho jen doklady: výdejka na akci, vratka, příjemka, poškození, odpis. Každý díl má čtyři přihrádky, tedy ve skladu, poškozené, venku na akcích a vyřazené, a doklad jen přesouvá kusy mezi nimi. Doklady se nemažou. Chyba se opravuje stornem, takže je vždycky vidět, kdo co udělal a proč.' },
        { t: 'p', text: 'Zní to byrokraticky. V praxi to znamená, že číslu na obrazovce jde věřit. A podle toho čísla se objednává a plánuje.' },
        { t: 'h2', text: 'Kde model nesedí, je otázka' },
        { t: 'p', text: 'Nejvíc jsem se naučil ve chvílích, kdy se data nedala poskládat. Někde se kusovník z nabídky nepotkal s tím, jak se stánek opravdu staví. Jinde výkres chyběl úplně. Každá taková díra byla otázka, kterou jsem pak položil kolegům na place. Kde odpověď jistá není, to aplikace dnes otevřeně označí jako odhad.' },
        { t: 'quote', text: 'Nejrychlejší cesta, jak pochopit nový provoz, je zkusit ho popsat v datech.' },
        { t: 'h2', text: 'Pro lidi ze skladu, ne pro vývojáře' },
        { t: 'p', text: 'Aplikaci budou používat lidé mezi dvěma montážemi, na tabletu a bez školení. Každá obrazovka proto začíná tím, co se na ní dělá a proč. U odborných pojmů jsou vysvětlivky a návod jde vytisknout. Vratka sama nabídne, co je na akci venku, takže se vyplňuje jen to, co chybí nebo je rozbité.' },
        { t: 'p', text: 'Modul, který ušetří nejvíc času, odpovídá přesně na otázku z úvodu. Zná typové stánky Flory, ukáže je ve 3D i v půdorysu, spočítá kusovník a řekne, kolik jich ze současného skladu postavíme. Jedním tlačítkem z toho vznikne výdejka.' },
        { t: 'h2', text: 'Co si z toho beru' },
        { t: 'p', text: 'Do nového oboru se dostanu nejrychleji, když ho musím někomu vysvětlit. Tentokrát to byl počítač, a ten nepromine žádnou mezeru. A znovu se mi potvrdilo, že práce v terénu a návrh softwaru se navzájem potřebují. Tahle aplikace vznikla z problémů, které vidím při stavbě, ne od stolu.' },
      ],
    },
  ],
  en: [
    {
      slug: 'kolik-stanku-postavime',
      date: '2026-12-13',
      readMinutes: 4,
      image: '/images/projects/octanorm.webp',
      imageAlt: 'Octanorm Warehouse app: a standard stand built in 3D',
      related: { label: 'Full Octanorm Warehouse case study', to: '/project/octanorm-sklad' },
      title: 'How many stands can we build from this?',
      perex:
        'I joined Flora this autumn. To understand the Octanorm exhibition system warehouse quickly, I started describing it as data. The result is an app and a few lessons that hold well beyond the warehouse.',
      body: [
        { t: 'p', text: 'When I joined the Flora Olomouc Exhibition Centre as site supervisor this autumn, the warehouse came with the job. More precisely, the responsibility for making sure the uprights, beams and panels of the Octanorm system turn into stands on time. There are thousands of them, in more than a hundred kinds. During the season they leave for exhibitions and come back. Some damaged, some not at all.' },
        { t: 'p', text: 'The overview of what was actually available lived in spreadsheets and in the heads of people who have been here longer than me. That works until someone mistypes a cell, or until those people are off work.' },
        { t: 'h2', text: 'The question I hear every week' },
        { t: 'p', text: 'Before every event the same question comes up: how many stands can we really build from what we have? The answer was worked out in someone’s head or on paper. How many uprights and beams a 5 × 3 m stand with a back room needs was known mostly by whoever had built it many times. I had been here a few weeks.' },
        { t: 'p', text: 'I had two options. Keep asking and learn it slowly over a whole season, or take the warehouse apart down to the last piece and put it back together as data. I chose the second.' },
        { t: 'h2', text: 'Data before screens' },
        { t: 'p', text: 'The most important decision of the project had nothing to do with design. Stock quantities are never overwritten by hand. Only documents change them: an issue note for an event, a return, a receipt, damage, a write-off. Every part has four compartments (in stock, damaged, out at events, retired) and a document just moves pieces between them. Documents are never deleted. A mistake is fixed with a reversal, so you can always see who did what and why.' },
        { t: 'p', text: 'It sounds bureaucratic. In practice it means you can trust the number on the screen. And that number is what orders and plans are based on.' },
        { t: 'h2', text: 'Where the model does not fit, there is a question' },
        { t: 'p', text: 'I learned the most when the data would not fit together. In places the parts list from the official offer did not match how a stand is really built. Elsewhere the drawing was missing altogether. Every such gap was a question I then took to colleagues on site. Where the answer is not certain, the app now openly marks it as an estimate.' },
        { t: 'quote', text: 'The fastest way to understand a new operation is to try to describe it as data.' },
        { t: 'h2', text: 'For warehouse people, not developers' },
        { t: 'p', text: 'The app will be used between two builds, on a tablet, without training. So every screen starts with what you do there and why. Technical terms have explanations and the manual can be printed. A return already lists what is out at the event, so you only fill in what is missing or broken.' },
        { t: 'p', text: 'The module that saves the most time answers exactly the opening question. It knows Flora’s standard stands, shows them in 3D and as a floor plan, calculates the parts list and tells you how many we can build from current stock. One click turns that into an issue note.' },
        { t: 'h2', text: 'What I take from it' },
        { t: 'p', text: 'I get into a new field fastest when I have to explain it to someone. This time it was a computer, and a computer forgives no gaps. It also confirmed again that fieldwork and software design need each other. This app came out of problems I see on site, not from behind a desk.' },
      ],
    },
  ],
};

export function formatNoteDate(iso: string, lang: 'cs' | 'en') {
  return new Date(iso + 'T12:00:00').toLocaleDateString(lang === 'cs' ? 'cs-CZ' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
