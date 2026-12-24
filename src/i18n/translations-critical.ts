export type Lang = 'cs' | 'en';

export const criticalTranslations = {
  cs: {
    cookieConsent: {
      title: 'Souhlas s cookies',
      description: 'Ahoj! Abych věděl, co se vám na mém portfoliu líbí a mohl ho zlepšovat, používám analytické nástroje (Google Analytics a Clarity). K tomu potřebuji váš souhlas.',
      acceptAll: 'Přijmout vše',
      reject: 'Odmítnout vše',
      privacyLink: 'Zásady ochrany soukromí',
    },
    seo: {
      pageTitle: 'Přemysl Horák | Aplikace, grafika a 3D vizualizace',
      twitterTitle: 'Přemysl Horák | Aplikace, grafika a 3D vizualizace',
      metaDescription:
        'Přemysl Horák z Olomouce navrhuje aplikace, grafiku a 3D vizualizace pro místa, kde se věci opravdu staví. Mistr realizace na Výstavišti Flora Olomouc.',
      ogDescription:
        'Přemysl Horák z Olomouce navrhuje aplikace, grafiku a 3D vizualizace pro místa, kde se věci opravdu staví. Mistr realizace na Výstavišti Flora Olomouc.',
      jsonLdDescription:
        'Přemysl Horák z Olomouce navrhuje aplikace, grafiku a 3D vizualizace pro místa, kde se věci opravdu staví. Mistr realizace na Výstavišti Flora Olomouc.',
      ogLocale: 'cs_CZ',
      ogLocaleAlternate: 'en_US',
    },
  },
  en: {
    cookieConsent: {
      title: 'Cookie consent',
      description: 'Hi! To understand what you like on my portfolio and improve it, I use analytics tools (Google Analytics and Clarity). I need your consent for that.',
      acceptAll: 'Accept all',
      reject: 'Reject all',
      privacyLink: 'Privacy policy',
    },
    seo: {
      pageTitle: 'Přemysl Horák | Apps, graphics and 3D visualisation',
      twitterTitle: 'Přemysl Horák | Apps, graphics and 3D visualisation',
      metaDescription:
        'Přemysl Horák from Olomouc designs apps, graphics and 3D visualisations for places where things actually get built. Site supervisor at the Flora Olomouc Exhibition Centre.',
      ogDescription:
        'Přemysl Horák from Olomouc designs apps, graphics and 3D visualisations for places where things actually get built. Site supervisor at the Flora Olomouc Exhibition Centre.',
      jsonLdDescription:
        'Přemysl Horák from Olomouc designs apps, graphics and 3D visualisations for places where things actually get built. Site supervisor at the Flora Olomouc Exhibition Centre.',
      ogLocale: 'en_US',
      ogLocaleAlternate: 'cs_CZ',
    },
  },
} as const;
