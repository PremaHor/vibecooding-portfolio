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
      pageTitle: 'Přemysl Horák | Aplikace pro provoz, realizace a 3D vizualizace',
      twitterTitle: 'Přemysl Horák | Aplikace pro provoz, realizace a 3D vizualizace',
      metaDescription:
        'Přemysl Horák z Olomouce vede realizaci na Výstavišti Flora Olomouc a staví aplikace pro provoz: sklad, zakázky, stánky a 3D vizualizace akcí.',
      ogDescription:
        'Přemysl Horák z Olomouce vede realizaci na Výstavišti Flora Olomouc a staví aplikace pro provoz: sklad, zakázky, stánky a 3D vizualizace akcí.',
      jsonLdDescription:
        'Přemysl Horák z Olomouce vede realizaci na Výstavišti Flora Olomouc a staví aplikace pro provoz: sklad, zakázky, stánky a 3D vizualizace akcí.',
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
      pageTitle: 'Přemysl Horák | Operations apps, event delivery and 3D visualisation',
      twitterTitle: 'Přemysl Horák | Operations apps, event delivery and 3D visualisation',
      metaDescription:
        'Přemysl Horák from Olomouc runs event delivery at the Flora Olomouc Exhibition Centre and builds apps for operations: warehouse, jobs, stands and 3D event visualisations.',
      ogDescription:
        'Přemysl Horák from Olomouc runs event delivery at the Flora Olomouc Exhibition Centre and builds apps for operations: warehouse, jobs, stands and 3D event visualisations.',
      jsonLdDescription:
        'Přemysl Horák from Olomouc runs event delivery at the Flora Olomouc Exhibition Centre and builds apps for operations: warehouse, jobs, stands and 3D event visualisations.',
      ogLocale: 'en_US',
      ogLocaleAlternate: 'cs_CZ',
    },
  },
} as const;
