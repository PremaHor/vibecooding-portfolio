/** Czech translations. Loaded only when user's lang is cs/sk. */
const cs = {
    cookieConsent: {
      title: 'Souhlas s cookies',
      description: 'Ahoj! Abych věděl, co se vám na mém portfoliu líbí a mohl ho zlepšovat, používám analytické nástroje (Google Analytics a Clarity). K tomu potřebuji váš souhlas.',
      acceptAll: 'Přijmout vše',
      reject: 'Odmítnout vše',
      privacyLink: 'Zásady ochrany soukromí',
    },
    notFound: {
      artboardLabel: 'Chybová stránka v0.1',
      title: '404: Design not found',
      description: 'Tuhle stránku jsem ještě nenastyloval… a popravdě ani nenaprogramoval. Ale ta bílá plocha kolem vypadá docela minimalisticky, že?',
      button: 'Zpět do reality (Domů)',
      dimensions: 'W: 404px  H: undefined',
      cursorLabel: 'Zapomenutý kurzor',
    },
    privacy: {
      title: 'Zásady ochrany soukromí',
      lastUpdated: 'Poslední aktualizace: březen 2026',
      intro: 'Tento web je mým osobním portfoliem. Jsem fyzická osoba (nepodnikatel, nemám IČO) a provozuji ho jako svou osobní vizitku a ukázku práce.',
      analyticsTitle: 'Analytické nástroje',
      analyticsText: 'Používám Google Analytics a Microsoft Clarity výhradně k anonymní analýze návštěvnosti tohoto portfolia. Cílem je pochopit, co návštěvníkům vyhovuje a jak web zlepšovat. Žádná data se nesbírají bez vašeho předchozího souhlasu.',
      dataTitle: 'Jaká data se sbírají',
      dataList: [
        'Pohyb na webu (navštívené stránky, délka návštěvy)',
        'Typ prohlížeče a zařízení',
        'Anonymizovaná IP adresa (poslední oktety jsou odstraněny)',
        'Země nebo region (přibližně, z IP adresy)',
      ],
      formTitle: 'Kontaktní formulář',
      formText: 'Na webu je kontaktní formulář pro nezávazné poptávky a dotazy. Zpracování zajišťuje služba Formspree (Formspree, Inc., USA). Formulář je chráněn nástrojem Google reCAPTCHA, který ověřuje, že odesílatelem je skutečný člověk.',
      formDataTitle: 'Jaká data formulář sbírá',
      formDataList: [
        'Jméno (nepovinné)',
        'E-mailová adresa (povinné, pro odpověď)',
        'Předmět zprávy (nepovinné)',
        'Text zprávy (povinné)',
      ],
      formPurpose: 'Data z formuláře používám výhradně k odpovědi na váš dotaz nebo poptávku. Nikam je nepředávám, neprodávám a nepoužívám k marketingu. Zprávy uchovávám jen po dobu nutnou k vyřízení komunikace, poté je mažu.',
      formThirdParty: 'Formspree zpracovává data v souladu se svými zásadami ochrany osobních údajů (formspree.io/legal/privacy-policy). Google reCAPTCHA podléhá zásadám ochrany soukromí společnosti Google (policies.google.com/privacy).',
      purposeTitle: 'Účel zpracování',
      purposeText: 'Analytická data slouží pouze k anonymní statistice: kolik lidí web navštívilo, které sekce jsou nejčastější, zda web funguje správně na různých zařízeních. Nepoužívám je k reklamě ani k identifikaci konkrétních osob. Data z kontaktního formuláře slouží výhradně ke komunikaci s vámi.',
      revokeTitle: 'Jak odvolat souhlas',
      revokeText: 'Své rozhodnutí můžete kdykoli změnit. Stačí smazat cookies v prohlížeči pro tuto stránku (v nastavení prohlížeče, sekce Soukromí a Cookies) nebo zvolit „Odmítnout vše“ v cookie liště při příští návštěvě. Po odmítnutí se analytické skripty nenačtou a žádná data se sbírat nebudou.',
      contactTitle: 'Kontakt',
      contactText: 'Máte dotazy? Napište mi na horakpremysl85@gmail.com.',
    },
    project: {
      about: 'O projektu',
      client: 'Klient',
      role: 'Role',
      tech: 'Technologie',
      relatedLinks: 'Související odkazy',
      websiteLinkLabels: {
        risklightLanding: 'Landing page: risklight.cz',
        risklightPwa: 'Aplikace (PWA): risklight.app',
        dduOriginalWeb: 'Původní web: dduolomouc.cz',
        dduRedesignPreview: 'Návrh redesignu: ddu-olomouc-web.vercel.app',
        arborisDemo: 'Ukázkový web: bez-nazvu.vercel.app',
        trhnisiLiveDemo: 'Ukázka v provozu: trhnisi.vercel.app',
      },
      prototype: 'Prototyp',
      videoUserFlow: 'User flow: průlet aplikací',
      videoEmbedTitle: 'RiskLight: user flow aplikace (YouTube)',
      openOnYoutube: 'Otevřít na YouTube',
      defaultQuote: 'Tento projekt byl výzvou v oblasti výkonu a vizuální věrnosti. Výsledek předčil očekávání klienta.',
      nextProject: 'Další Projekt',
      notFound: 'Projekt nenalezen',
    },
    projects: {
      risklight: {
        category: 'PWA',
        description: 'Mobilní aplikace pro sledování stavu a rizik klientů, kterou sdílí celý tým. Navrhl a naprogramoval jsem ji sám.',
        fullDescription: 'RiskLight dává týmu jedno místo pro stav a rizika klientů.',
        notionCaseStudyLabel: 'Case study (Notion)',
        quote: 'Na RiskLightu jsem si poprvé prošel celou cestu sám: od rozhovorů s kolegy přes návrh až po databázi a nasazení.',
        structured: {
          goalTitle: 'Jaký problém RiskLight řeší',
          goal: 'V organizacích pracujících s lidmi jsou informace o jednotlivcích často **roztříštěné** do více nástrojů, tabulek nebo papírových záznamů. Chybí **jednotné místo**, kde by bylo možné sledovat aktuální stav, rizika a jejich vývoj v čase. Stávající systémy pokrývají administrativu, ale **nejsou přizpůsobené rychlé práci přímo u klienta**. Jsou pomalé, vázané na stůl a nepodporují sdílení v reálném čase.',
          solutionTitle: 'Řešení',
          solution: 'Navrhl a vyvinul jsem **mobil-first PWA aplikaci** postavenou na **Reactu (TypeScript)** a **Supabase**. Původní MVP vzniklo ve FlutterFlow + Firebase, ale finální verze byla vědomě přepsána do Reactu pro **lepší škálovatelnost a kontrolu nad architekturou**. Aplikace vytváří sdílený, strukturovaný prostor, kde každý člen týmu pracuje nad stejnými aktuálními daty a změny jsou okamžitě viditelné.',
          benefitsTitle: 'Co aplikace umí',
          benefits: [
            '**evidence klientů a rizik** s CRUD operacemi a sledováním změn v čase',
            '**vizuální hierarchie priorit** ve stylu semaforu (zelená / oranžová / červená)',
            '**sdílení dat v rámci týmu** v reálném čase, bez manuálního předávání',
            '**systémové integrace**: volání, e-maily, Google Maps navigace, GPS souřadnice',
            '**česká i anglická** jazyková verze',
            '**obecný model „osoba“**, který jde použít i ve školství nebo HR',
          ],
          problemTitle: 'Proč aplikace vznikla',
          problem: [
            'Vycházel jsem z vlastní praxe v sociálních službách. Systémy existovaly, jenže **se v nich pracovalo u počítače**, a ne u klienta.',
            'Data byla statická, nesdílená v reálném čase, a mobilní telefon, který má každý pracovník u sebe, nebyl do procesu zapojený.',
            'Cílem nebylo nahradit existující systémy, ale **doplnit je lehkým mobilním nástrojem**, který umožní pracovat s informacemi okamžitě a odkudkoliv.',
          ],
          processTitle: 'Proces',
          process: [
            '**Průzkum a definice problému** Neformální rozhovory s kolegy z praxe, analýza workflow, identifikace míst, kde se ztrácí kontext.',
            '**UX flow a lofi wireframy** Rychlý přístup ke klientům, jasná hierarchie, minimální počet kroků. Testování různých variant rozložení.',
            '**UI a design systém** Vizuální styl vychází z principu semaforu (RiskLight = riziko + světlo). Pragmatický design systém postavený na čitelnosti a přístupnosti.',
            '**Vývoj (FlutterFlow → React)** MVP ve FlutterFlow + Firebase pro rychlou validaci. Poté vědomý **technologický pivot** do Reactu a Supabase pro plnou kontrolu nad architekturou.',
            '**Testování a iterace** Průběžné ověřování v reálných scénářích, inkrementální úpravy. Připraveno k pilotnímu testování s prvními organizacemi.',
          ],
          challengesTitle: 'Výzvy a jak jsem je řešil',
          challenges: [
            '**Technické** Komplexní logika (reporting, historie změn, týmové sdílení) nejprve v low-code prostředí, později řešená přepisem do custom Reactu.',
            '**UX** Zachovat jednoduchost i při rozšiřování funkcí. Rozhraní musí jít rychle použít přímo u klienta, bez drobných prvků a dlouhého soustředění.',
            '**Všechno sám** Veškeré rozhodování, návrh i implementace bez podpory týmu. Klíčem byla prioritizace, vědomé kompromisy a rozdělení práce na menší kroky.',
          ],
          statsTitle: 'Čísla',
          stats: [
            '**600+** hodin celkového času',
            '**5 měsíců** vývoje',
            '**~25** obrazovek aplikace',
          ],
          lessonsTitle: 'Co mi projekt dal',
          lessons: [
            'Jistotu v **produktovém rozhodování** pod omezeními. Menší rozsah na začátku by umožnil rychlejší iterace.',
            'Odpovědnost za **celý produkt**: výzkum, UX, UI, vývoj, databázi i nasazení.',
            '**Znalost oboru zkracuje návrh.** Věděl jsem, na co se kolegové ptají, a nemusel jsem to hádat.',
          ],
        },
      },
      'octanorm-konfigurator': {
        category: 'Prototyp aplikace',
        subtitle:
          'Konfigurátor výstavních stánků z modulárního systému Octanorm. Od přání klienta přes zákres do pavilonu až po plán stavby, podle kterého se stánek postaví bez telefonování.',
        subtitleLine2: '',
        description:
          'Prototyp konfigurátoru stánků Octanorm pro Výstaviště Flora Olomouc: zákres do rastrů pavilonů, kusovník porovnaný se skladem, 3D náhled a plán stavby.',
        fullDescription:
          'Konfigurátor převádí „chci stánek 3 × 2 m s pultem“ na přesný zákres v pavilonu, seznam dílů a plán stavby pro každý stánek.',
        quote:
          'Sklad odpovídá na otázku, co máme. Konfigurátor na tu druhou: co z toho postavíme pro konkrétního vystavovatele a kam.',
        structured: {
          goalTitle: 'Kontext',
          goal:
            'Na Výstavišti Flora Olomouc se stánky pro vystavovatele staví z modulárního systému **Octanorm**. Každá akce začíná stejně: klient chce stánek určité velikosti, s pultem, se skladem, s nápisem na čele. Z toho je potřeba udělat **zákres do pavilonu**, spočítat **díly** a připravit **plán, podle kterého se stánek postaví**.\n\nKonfigurátor navazuje na aplikaci **Sklad Octanorm**. Ta ví, co je na skladě. Konfigurátor řeší, co se z toho postaví, pro koho a kam.',
          problemTitle: 'Co bylo potřeba vyřešit',
          problem: [
            'Zákres stánků do pavilonu se dělá **ručně nad výkresem**. Kolize se sloupem, únikovou cestou nebo vchodem se často ukáže až při stavbě.',
            'Kusovník pro celou akci se skládá z jednotlivých stánků a **sousední stánky sdílejí stěny a stojky**. Spočítat to z hlavy je pomalé a chybové.',
            'Na place je potřeba pro každý stánek **jasný list**: kde stojí, jak je otočený, kde má dveře, čelo a nábytek. Ideálně v telefonu přímo na place.',
          ],
          solutionTitle: 'Řešení',
          solution:
            '**Konfigurátor stánků Octanorm** je jednostránková webová aplikace v **čistém HTML a JavaScriptu**, bez buildu a bez serveru. Pracuje nad **rastry pavilonů 1 × 1 m** převzatými z plánů výstaviště, včetně sloupů, vchodů a zakázaných zón.\n\nStánek se založí podle přání klienta (typ, rozměr nebo požadovaná plocha, čelo s nápisem, kabinka, pult, stůl, židle), umístí se do rastru a dá se táhnout, otáčet a duplikovat. Aplikace hlídá **kolize** se stěnami, sloupy i únikovými cestami a průběžně počítá **kusovník celé akce** porovnaný se **stavem skladu**. **3D náhled** postavený na three.js ukáže pavilon tak, jak bude vypadat.\n\nVýstupem je **plán stavby**: přehled pavilonu a list pro každý stánek s rozměry, polohou v rastru, materiálem a nábytkem. Jde vytisknout (každý stánek na jednu stranu A4), stáhnout do telefonu nebo exportovat jako CSV.',
          benefitsTitle: 'Co prototyp umí',
          benefits: [
            '**šest typů stánků**: řadový, rohový, čelní, ostrovní, kabina nebo sklad a volná plocha',
            '**zákres do rastrů** pavilonů A, B a C, galerie, obou foyer a dalších prostor, s vyznačenými překážkami',
            '**řady stánků** jedním kliknutím, i záda na záda',
            '**hlídání kolizí**: překryv stánků, sloupy, únikové cesty a vchody',
            '**kusovník akce** porovnaný se skladem, společné stěny a stojky sousedů se počítají jen jednou',
            '**nábytek z Octanormu** (pulty, vitríny, regály), který jde ve stánku táhnout a otáčet',
            '**3D náhled** celého pavilonu',
            '**plán stavby**: tisk na A4, verze pro mobil s rozcestníkem stánků, CSV',
            '**ceník a podklad pro klienta** z nastavitelných cen',
          ],
          processTitle: 'Proces',
          process: [
            '**Rastry pavilonů** Plány výstaviště převedené do mřížky 1 × 1 m včetně sloupů, vchodů a zón, kam se stavět nesmí.',
            '**Stánek jako data** Typ, rozměr, otevřené strany, dveře, čelo a kabinka. Z toho se odvozuje kusovník i vykreslení ve 2D a 3D.',
            '**Napojení na sklad** Inventura Octanormu jako zdroj stavu skladu, aby bylo hned vidět, co chybí.',
            '**Výstupy pro lidi na place** Plán stavby čitelný na mobilu i na papíře, jeden stánek na jednu stranu.',
          ],
          challengesTitle: 'Výzvy',
          challenges: [
            '**Sdílené stěny** Když stojí stánky vedle sebe nebo záda na záda, stěny a stojky se nesmí počítat dvakrát. Jinak kusovník slibuje víc materiálu, než je potřeba.',
            '**Rychlost a jednoduchost** Prototyp musí běžet kdekoliv, i z jednoho souboru. Proto čisté HTML a JavaScript a data uložená v prohlížeči nebo v souboru.',
            '**Plán, kterému se dá rozumět na place** Každý list začíná tím, kde stánek stojí a kam míří otevřená strana. Teprve pak přichází materiál.',
          ],
          statsTitle: 'Čísla',
          stats: [
            '**6** typů stánků',
            '**8** rastrů prostor výstaviště',
            '**1 × 1 m** krok rastru',
          ],
          lessonsTitle: 'Co mi projekt dal',
          lessons: [
            'Druhá aplikace nad stejným provozem jde výrazně rychleji. **Porozumění z první se dá znovu použít.**',
            'Nejcennější výstup není obrazovka, ale **papír v ruce na place**. Tam se ukáže, jestli návrh funguje.',
            'Prototyp v čistém HTML stačil na ověření nápadu. **Ne každý nástroj potřebuje framework a server.**',
          ],
        },
      },
      'octanorm-sklad': {
        category: 'Interní nástroj',
        subtitle:
          'Skladová evidence dílů výstavního systému Octanorm pro Výstaviště Flora Olomouc. Od inventury přes výdejku na akci až po vratku po demontáži.',
        subtitleLine2: '',
        description:
          'Webová aplikace pro sklad dílů Octanorm na Výstavišti Flora Olomouc: evidence 121 druhů dílů, výdejky a vratky na akce a výpočet dílů pro typové stánky s 3D náhledem.',
        fullDescription:
          'Sklad Octanorm drží přehled o tisících dílů výstavního systému a odpovídá na otázku, kterou mistr řeší každý týden: kolik stánků z toho, co máme, opravdu postavíme.',
        quote:
          'Sklad nepotřeboval další tabulku. Potřeboval odpověď na otázku, kterou na place řešíme každý týden: kolik stánků z toho, co máme, opravdu postavíme.',
        structured: {
          goalTitle: 'Kontext',
          goal:
            'Na Výstavišti Flora Olomouc se stánky staví z modulárního systému **Octanorm**: stojky, paždíky, panely, pulty, dveře. Ve skladu jsou to **tisíce kusů ve více než stovce druhů**, které během sezóny putují na výstavy a zpátky. Část se vrátí poškozená, něco se ztratí, a přehled o tom, co je opravdu k dispozici, se držel v tabulkách a v hlavách lidí.\n\nKdyž jsem na Floru nastoupil jako mistr realizace, byl sklad Octanorm jedna z prvních věcí, které jsem potřeboval pochopit. Aplikace vznikla jako způsob, jak ho pochopit pořádně, a zároveň to porozumění předat dál.',
          problemTitle: 'Co nefungovalo',
          problem: [
            'Stav skladu se **přepisoval ručně**. Nebylo poznat, kdo, kdy a proč množství změnil, a jedna chyba v buňce tiše rozbila celou bilanci.',
            'Před každou akcí se díly na stánek **počítaly z hlavy** nebo na papíře. Kolik stojek a paždíků potřebuje stánek 5 × 3 m se zázemím, věděl hlavně ten, kdo ho stavěl už mnohokrát.',
            'Po demontáži nebylo hned jasné, **co se vrátilo, co je poškozené a co chybí**. Ztráty se tak ukazovaly až při další stavbě, kdy už bylo pozdě.',
          ],
          solutionTitle: 'Řešení',
          solution:
            '**Sklad Octanorm** je webová aplikace na **Next.js, Reactu a TypeScriptu** s backendem ve **Firebase** (Firestore, Authentication, Cloud Functions), nasazená na **Vercelu**.\n\nKaždý díl má čtyři přihrádky: **použitelné ve skladu, poškozené, vydané na akcích a vyřazené**. Množství se nikdy nepřepisuje ručně. Mění ho jen **doklady**: výdejka na akci, vratka z akce, příjemka, poškození, oprava, odpis a inventurní korekce. Doklady se nemažou, chyba se opravuje **stornem**, takže historie zůstává čitelná. Stav a pohyby zapisují výhradně **serverové funkce v transakci** a výchozí stav vychází z **fyzické inventury**.\n\nNejvíc práce ušetří modul **Konstrukce**. Zná **typové stánky Výstaviště Flora** podle oficiální nabídky, vykreslí je ve **3D i v půdorysu**, spočítá kusovník a ukáže, **kolik takových stánků se z aktuálního skladu dá postavit**. Jedním tlačítkem z něj vznikne výdejka na akci nebo seznam k vychystání.',
          benefitsTitle: 'Co aplikace umí',
          benefits: [
            '**katalog 121 druhů dílů** s vyhledáváním podle kódu, názvu i umístění a exportem do Excelu',
            '**akce s termínem** od montáže do demontáže, přehled o tom, co je venku a co se má vrátit, upozornění na souběh akcí',
            '**výdejka a vratka**: aplikace sama nabídne, co je na akci venku, vyplňují se jen poškozené a ztracené kusy',
            '**konstrukce stánků** s 3D náhledem, půdorysem, kusovníkem a výpočtem, kolik stánků ze skladu postavíme',
            '**role** administrátor, vedoucí skladu a pracovník, přihlášení e-mailem a heslem',
            '**nápověda přímo v rozhraní** (vysvětlivky u pojmů, panely „Jak to funguje“) a návod k vytištění',
            '**import z Excelu** a lokální režim, ve kterém aplikace běží i bez připojení k Firebase',
          ],
          processTitle: 'Proces',
          process: [
            '**Pochopit sklad** Projít katalog, kódy dílů a to, jak se z nich doopravdy staví. Výchozí data podle fyzické inventury.',
            '**Data dřív než obrazovky** Rozhodnutí, že se množství nepřepisuje, ale doklady ho jen přesouvají mezi přihrádkami. Z toho vyplynulo všechno ostatní.',
            '**Konstrukce podle reality** Typové stánky převzaté z nabídky a výkresů Flory, pravidla kusovníku nastavitelná podle praxe. Kde výkres chyběl, aplikace to otevřeně označí jako odhad.',
            '**Akce, výdejky, vratky** Celý cyklus jedné výstavy od vychystání po uzavření, včetně storna chybného dokladu.',
            '**Nápověda a návod** Aplikaci budou používat lidé ze skladu, ne vývojáři. Proto vysvětlivka u každého pojmu a návod, který jde vytisknout.',
          ],
          challengesTitle: 'Výzvy',
          challenges: [
            '**Obor, který jsem teprve poznával** Na Floře jsem krátce. Stavba aplikace mě donutila pochopit sklad do posledního paždíku rychleji, než by to šlo jen z praxe.',
            '**Čísla, kterým jde věřit** Podle skladu se objednává a plánuje. Proto pohyby jen přes transakce na serveru, žádné mazání a storno místo přepisování.',
            '**Jednoduchost pro sklad** Rozhraní musí zvládnout člověk mezi dvěma montážemi, na tabletu a bez školení. Každá obrazovka proto začíná tím, co se na ní dělá a proč.',
          ],
          statsTitle: 'Čísla',
          stats: [
            '**121** druhů dílů v katalogu',
            '**14** typových stánků Flory',
            '**7** druhů skladových dokladů',
          ],
          lessonsTitle: 'Co mi projekt dal',
          lessons: [
            'Nejrychlejší cesta, jak pochopit nový provoz, je **zkusit ho popsat v datech**. Kde model nesedí, tam je otázka, kterou je potřeba položit na place.',
            'Potvrzení, že **práce v terénu a návrh softwaru se navzájem potřebují**. Aplikace vznikla z problémů, které vidím při stavbě, ne od stolu.',
            '**Poctivost v rozhraní**: když je něco odhad, aplikace to řekne. Lidé pak věří i všemu ostatnímu.',
          ],
        },
      },
      'kviz-pwa': {
        category: 'PWA',
        videoEmbedTitle: 'Kvíz PWA: průchod aplikací (YouTube)',
        subtitle:
          'Česká PWA pro generování kvízů z konfigurace (cíl, téma, délka, přístupnost). Otázky připravuje LLM na serveru; klient je lehký průvodce a přehrávač.',
        subtitleLine2: '',
        description:
          'Česká progresivní webová aplikace pro generování kvízů z konfigurace. Otázky připravuje LLM na serveru; klient je lehký průvodce a přehrávač.',
        fullDescription:
          'Kvíz PWA spojuje průvodce nastavením, strukturované generování přes Gemini a produkční nasazení na Vercel.',
        quote:
          'Nejtěžší bylo přimět jazykový model, aby psal zábavné kvízy, a přitom pořád ve stejném formátu.',
        techNote:
          'Udělal jsem **UI i API**, prompty, kontrolu výstupu modelu proti schématu, průvodce nastavením, přístupnost obsahu kvízu, PWA a nasazení na Vercel.',
        prototypeOnRequest:
          'Odkaz na prototyp zašlu na vyžádání.',
        structured: {
          goalTitle: 'Smysl aplikace',
          goal:
            'Kvíz PWA umožní rychle sestavit kvíz podle **cílové skupiny**, **tématu** a **délky**. Průvodce zohledňuje i **přístupnost a handicap**. Generovaný obsah respektuje zvolená pravidla. Veškerá práce s modelem probíhá na **serveru**; prohlížeč jen vede uživatele krok za krokem a přehrává hotový kvíz.',
          solutionTitle: 'Architektura a stack',
          solution:
            'Frontend: **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Zustand** pro stav, **Framer Motion** a **Lucide** pro UI. PWA (manifest, service worker) přes **vite-plugin-pwa**. Backend běží jako **jeden serverless handler na Vercelu (Node 20)**; TypeScript se **esbuildem** balí do jednoho výstupu. Generování otázek: **Google Gemini** se **strukturovaným JSON výstupem** a validací odpovědi vůči schématu.',
          benefitsTitle: 'Logika a UX',
          benefits: [
            '**Průvodce nastavením**: věková skupina, handicap a přístupnost, kategorie, dynamická témata podle publika, vlastní nebo náhodné téma.',
            '**Prompt engineering**: bohatý systémový a uživatelský prompt (persona, formát otázek, pravidla přístupnosti, téma kvízu) a kontrola výstupu.',
            '**Ilustrace bez spoilerů**: pole „imageContextPrompt“. Model v angličtině popíše jen atmosféru, ne správnou odpověď. Vyhledávání obrázků (Wikimedia Commons, volitelně Pexels) vychází z tohoto popisu a záložní heuristika neprozrazuje správnou možnost.',
            '**České rozhraní** a zaměření na edtech a kvízy v praxi.',
          ],
        },
      },
      adcalc: {
        category: 'Interní nástroj',
        videoEmbedTitle: 'AdCalc: průchod aplikací (YouTube)',
        subtitle:
          'Kalkulačka, sdílený ceník a adresář v jednom, včetně přehledu, které kontakty stojí za znovu oslovením.',
        subtitleLine2: '',
        description:
          'Interní nástroj pro **REKLY**: rychlá kalkulace z ceníku, sdílené zakázky v celém životním cyklu, od nezávazné nabídky po schválenou výrobu, archiv hotových prací a **PDF připravené k odeslání**. **Adresář** propojuje kontakty s historií zakázek a pracuje s prioritami tak, aby bylo jasné, kde má smysl znovu se ozvat, bez chaosu v tabulkách.',
        fullDescription:
          'AdCalc spojuje reklamní kalkulaci, **jednu pravdu o zakázkách** pro celý tým, **adresář s prioritami** a zákaznické PDF ve vizuálním stylu značky, v rozhraní, které obstojí i na mobilu v terénu.',
        quote:
          'Celý tým se dívá na **stejná čísla** a zákazník dostane PDF, za které se firma nemusí stydět.',
        techNote:
          'Od produktové logiky a UI/UX přes implementaci ve **Reactu 19** a napojení na **Firebase** až po **PDF pipeline** (jsPDF, vložené fonty) a nasazení s **CSP**.',
        structured: {
          goalTitle: 'Kontext a výzva',
          goal:
            'Reklamní výroba spojuje **desítky typů položek**, slevy, marže i DPH, a přitom potřebuje výstup, který vypadá jako od firmy, ne jako nekonečný Excel.\n\n**Cíl:** nahradit nebo doplnit roztříštěné postupy **jedním** přehledným a **mobilně použitelným** nástrojem s přihlášením a úložištěm v cloudu.\n\n**Samotná kalkulace už nestačila.** Tým potřeboval **jednu pravdu o zakázkách** a zároveň přehled o komunikaci s klienty, kdo je dlouho bez aktivity, komu se ozvat po poslední zakázce nebo po ručním kontaktu. Proto vznikl vedle kalkulačky **adresář s prioritami** napojený na uložené zakázky.\n\nV jedné logice musely sedět **materiál, tisk, kooperace, práce, montáž i doprava**; **ceník a zakázky** musely být dostupné **více lidem ve firmě**, ne uzavřené pod jedním účtem. **PDF** má nést barvy a typografii značky, **bez** řádků s marží a interních poznámek, aby šlo dokument **hned odeslat**. **Provoz a bezpečnost:** ověření emailu, cache v prohlížeči vázaná na účet, přístupové účty zakládá jen administrátor ve Firebase.',
          solutionTitle: 'Řešení',
          solution:
            '**AdCalc (REKLY)** je jednostránkový nástroj na **Reactu 19** a **TypeScriptu**, stylování **Tailwind 4** a vlastní brand paleta (akcent např. **#00c4b7**). UI používá **Prompt**; PDF export běží přes **jsPDF** s fonty **Poppins** pro konzistentní tisk.\n\n**Firebase Authentication** (email a heslo), účty zakládá jen administrátor ve **Firebase Console**. Data zakázek, ceníku i adresáře jsou ve **Firestore** jako **sdílený pracovní prostor** pro celý tým. **localStorage** je vázaný na přihlášeného uživatele pro rychlou práci z mezipaměti, včetně migrace ze starších klíčů.\n\nAplikace pokrývá **životní cyklus zakázky**: přepínání mezi **nezávaznou kalkulací** a **schválenou výrobou**, přehled zakázek s **filtrováním podle fáze**, označení hotových a **archiv dokončených** s vlastním vyhledáváním, aktivní práce zůstává v hlavním seznamu, starší zakázky nepřekáží.\n\n**Adresář klientů** propojuje kontakty s uloženými zakázkami a pracuje s **prioritou a připomínkami**, v přehledu je vidět, které kontakty jsou z pohledu nedávných zakázek nebo ručně zaznamenaného kontaktu vhodné **znovu oslovit**. (Jde o **řazení a značky v rozhraní adresáře**, nikoli o systémové notifikace do zařízení.) Vyhledávání v adresáři i v seznamech podporuje každodenní práci v terénu i v kanceláři.\n\n**PDF pro zákazníka** respektuje pravidla výstupu, například sleva jen u stálého klienta, **bez marže a interní poznámky** v souhrnu. Nasazení: statický frontend na **Vercelu** s bezpečnostními hlavičkami (**CSP**, včetně Google Fonts), proměnné prostředí pro Firebase a volitelné **App Check**.',
          benefitsTitle: 'Výsledek',
          benefits: [
            '**Jedna pravda o zakázkách**, méně duplicit a hádek o tom, kdo má poslední verzi.',
            '**Adresář s prioritami**, uživatel vidí, které kontakty stojí za znovu oslovením.',
            '**Fáze zakázky** (kalkulace vs. výroba), přehled aktivních prací a **archiv hotových** bez přeplnění seznamu.',
            '**Rychlá kalkulace** z ceníku s úpravami v řádcích včetně **pevných cen bez marže**, kde to dává smysl.',
            '**PDF na pár kliknutí** ve vizuálním stylu značky, bez „interních“ řádků, připravené k odeslání.',
            '**Bez veřejné registrace**, přístup jen se souhlasem administrátora.',
            '**Validace a výpočty v reálném čase** díky TypeScriptu a jedné sjednocené logice.',
          ],
        },
      },
      'ddu-olomouc': {
        category: 'Redesign webu',
        subtitle: 'Redesign a restrukturalizace webového portálu s důrazem na přístupnost a informační architekturu.',
        subtitleLine2: '',
        description: 'Redesign webu Dětského diagnostického ústavu v Olomouci. Starý web postavený na tabulkách jsem nahradil přehledným, rychlým a přístupným.',
        fullDescription: 'Redesign webu DDÚ Olomouc přináší novou vizuální identitu a přehlednější strukturu informací.',
        quote: 'Rodiče a pedagogové hledají na webu hlavně služby, dokumenty a kontakt. Podle toho jsem web postavil.',
        structured: {
          goalTitle: 'Výzva',
          goal: 'Dětský diagnostický ústav v Olomouci poskytuje péči pro děti od 3 do 18 let. Původní web byl postavený na **zastaralém table layoutu**, nepřehledný, bez responzivity a nesplňoval základní standardy přístupnosti. Cílová skupina, **rodiče a pedagogové**, potřebovala rychle najít informace o službách, dokumenty a kontakty.',
          solutionTitle: 'Řešení',
          solution: 'Celý tabulkový layout jsem nahradil **sémantickým HTML a CSS**. Navrhl jsem novou **informační architekturu**, která logicky odděluje jednotlivé sekce (Škola, SVP, Jídelna) a usnadňuje orientaci. Web je postaven jako **mobil-first** s důrazem na **přístupnost (WCAG)** pro čtečky obrazovky a uživatele s omezením.',
          benefitsTitle: 'Výsledky',
          benefits: [
            '**rychlé načítání** díky čistému HTML a CSS',
            '**jasné rozdělení** na Školu, SVP a Jídelnu',
            '**mobil-first přístup** pro rodiče na cestách',
            '**SEO optimalizace** pro lepší vyhledatelnost služeb ústavu',
            '**přístupnost (WCAG)** pro čtečky obrazovky a slabozraké uživatele',
            '**rychlý přístup** k nejhledanějším sekcím: Pro rodiče, Dokumenty, Kontakt',
          ],
        },
      },
      'decision-balance': {
        category: 'Koncept',
        subtitle: 'Koncept mobilní aplikace pro objektivní rozhodování s vizuálním stylem inspirovaným RPG rozhraním.',
        subtitleLine2: '',
        description: 'Koncept mobilní aplikace pro rozhodování: zadáte možnosti a kritéria s vahami a aplikace spočítá, co vychází nejlépe. Celé v kabátě fantasy hry.',
        fullDescription: 'Decision Balance je koncept mobilní aplikace pro podporu rozhodování.',
        quote: 'V React Native jsem rychle ověřil, jestli herní kabát pomůže lidem rozhodování dotáhnout do konce.',
        structured: {
          goalTitle: 'Výzva',
          goal: 'Lidé často rozhodují impulzivně nebo se zaseknou v nekonečném zvažování. Chyběl nástroj, který by **strukturoval rozhodovací proces**, přiřadil váhy jednotlivým kritériím a vizualizoval, která volba objektivně nejlépe odpovídá prioritám uživatele.',
          solutionTitle: 'Řešení',
          solution: 'Navrhl a vyvinul jsem **koncept mobilní aplikace v React Native**, která převádí rozhodování do strukturovaného matematického modelu. Uživatel definuje možnosti, nastaví kritéria a jejich váhy, a aplikace vizualizuje výsledek.\nKreativní design inspirovaný **Fantasy/RPG rozhraním** byl zvolen vědomě. Dodává rozhodování váhu a suchý výpočet díky němu baví.',
          benefitsTitle: 'Klíčové prvky',
          benefits: [
            '**matematický model vážení** kritérií pro objektivní porovnání možností',
            '**fantasy/RPG vizuální styl**, který rozhodnutí dodá váhu',
            '**vlastní UI komponenty** navržené od nuly',
            '**React Native** pro nativní mobilní výkon na iOS i Androidu',
            '**vizualizace výsledků** jasně ukazující nejlepší volbu',
          ],
        },
      },
      arboris: {
        category: 'Ukázkový web',
        subtitle:
          'Marketingový one-page pro prémiové dřevostavby: hero, hodnoty, galerie s lightboxem, proces a kontakt; ukázková značka Arboris a obsah v češtině.',
        subtitleLine2: '',
        description:
          'Koncept jednostránkového webu pro prémiové dřevostavby: hero, hodnoty, galerie s lightboxem, proces a kontaktní CTA. České rozhraní, responzivní layout s důrazem na čitelnost a přístupnost; značka Arboris je ukázková.',
        fullDescription:
          'Arboris propojuje prémiový vizuální úvod, sekci hodnot, galerii realizací, proces spolupráce a výzvu ke kontaktu na jedné stránce.',
        quote:
          'Chtěl jsem, aby ukázkový web působil jako web skutečné firmy, včetně české typografie a galerie ovladatelné z klávesnice.',
        structured: {
          goalTitle: 'Kontext a záměr',
          goal:
            'Cílem byl **marketingový one-page** pro prémiové dřevostavby: **hero**, sekce **hodnot**, **galerie realizací** s lightboxem, **proces spolupráce** a **kontaktní CTA**. Texty jsou v češtině. **Značka Arboris a kontaktní údaje jsou fiktivní**; jde o transparentní ukázku konceptu, ne o živý obchodní web. Náhled na portfoliu odpovídá **živé verzi** na Vercelu.',
          solutionTitle: 'Řešení',
          solution:
            'Implementace běží na **Reactu 19**, **TypeScriptu** a **Vite 8**. Stylování přes **CSS moduly** na **design tokeny** (barvy, mezery, typografie). Animace řeší **Motion** s respektem k **sníženému pohybu** v systémových preferencích. Pro české texty je v kódu utilita v duchu **czechNbsp** na nedělitelné mezery u krátkých předložek.',
          benefitsTitle: 'Výsledek',
          benefits: [
            '**responzivní grid**: hero, karty i galerie drží hierarchii od mobilu po desktop',
            '**přístupnost**: viditelný focus, sémantika, ARIA u lightboxu, klávesová navigace v galerii',
            '**jednotný design systém** v CSS custom properties',
            '**ukázkový obsah a kontakty** na živém webu; značka Arboris je v portfoliu označena jako koncept',
          ],
        },
      },
      trhnisi: {
        category: 'Směnný marketplace',
        subtitle: 'Koncept prototypu platformy pro bezpeněžní domluvu výměn: nabídky v okolí, přímá komunikace a jasný proces od zájmu až po potvrzené obchody.',
        subtitleLine2: '',
        description:
          'Koncept mobilního tržiště, kde se věci a služby vyměňují, ne prodávají. Prototyp umí uživatelský účet, správu nabídek, ukládání zájmu a živý chat pro domluvu výměny.',
        fullDescription:
          'TrhniSi: koncept směnného tržiště. Nabídky, zájem přes swipe nebo uložení a domluva výměny v mobilní PWA.',
        quote:
          'Lidé často nevědí, kde bezpečně vyměnit věci nebo služby. Prototyp to řeší čtyřmi kroky: najít nabídku, uložit si ji, napsat a domluvit výměnu.',
        techNote:
          'Za rozhraním stojí React a Vite a Firebase pro autentizaci a realtime komunikaci. Design vychází z návrhu ve Figmě, implementace řeší responzivitu, práci s formuláři a péči o právní i informační stránky aplikace.',
        structured: {
          goalTitle: 'Proč to dává smysl',
          goal:
            'Lidé často nevědí, kde bezpečně a jednoduše vyměnit věci nebo služby. TrhniSi to řeší srozumitelným tokem: objevovat → uchovat zájem → napsat → domluvit výměnu. Důraz je na přehled, důvěru v komunikaci a na mobil, protože tam první kontakt opravdu vzniká.',
          solutionTitle: 'Řešení',
          solution:
            'TrhniSi staví jasný proces od objevení nabídky až po potvrzení výměny. Uživatel nejdřív objevuje relevantní nabídky, ukládá zájem, pak navazuje přímou komunikaci a domlouvá detaily v chatu. Tím se snižuje chaos v domluvě a každá výměna má srozumitelný stav.',
          benefitsTitle: 'Highlights',
          benefits: [
            '**Ovládání jako v nativní aplikaci**: PWA, rychlá odezva, pohodlné na mobilu.',
            '**Celá cesta výměny**: nabídka → zájem → domluva v chatu → žádost o výměnu a stav nabídky.',
            '**Důvěryhodný backend pro chat**: strukturovaná data a pravidla přístupu, aby konverzace i účasti zůstaly pod kontrolou.',
            '**Veřejná a chráněná část**: nabídky si projde kdokoli, chat a výměny jen přihlášení.',
          ],
        },
      },
      'brand-identity-playground': {
        title: 'Brand Identity Studio',
        category: 'Koncept prototypu',
        subtitle: 'Nástroj pro designéry, kteří chtějí předávat brand manuály jinak.',
        subtitleLine2: '',
        description:
          'Webová aplikace, ve které designér předá klientovi interaktivní brand manuál místo PDF. Klient si značku projde a zpětnou vazbu pošle přímo k jednotlivým částem.',
        fullDescription:
          'Projekt je vlastní koncept prototypu. Cílem je ověřit rychlejší a přehlednější schvalování brand identity mezi designérem a klientem.',
        quote:
          'Chtěl jsem, aby klient schvaloval značku v kontextu, a ne nad sadou obrázků v PDF.',
        techNote:
          'Pod kapotou: React a TypeScript pro komponentovou architekturu, Tailwind CSS pro tokeny mapované na CSS proměnné, Zustand s localStorage persistencí, volitelně Supabase s PostgreSQL a RLS, Vite pro rychlý build a Vercel pro deploy. Architektura je navržená tak, aby aplikace fungovala lokálně i jako SaaS podle jediné env proměnné.',
        structured: {
          goalTitle: 'Co to je a pro koho je',
          goal:
            'Primárně je nástroj určený pro grafické designéry a brand designéry, kteří tvoří vizuální identitu pro klienty. Hodí se pro freelancery i menší studia. Sekundárně pomáhá klientům, tedy zakladatelům, marketingovým manažerům a zadavatelům, kteří potřebují manuál nejen vidět, ale opravdu pochopit a schválit.',
          solutionTitle: 'Co řeší a jak funguje',
          solution:
            'Tradiční schvalování identity bývá pomalé a nepřehledné. Klient dostane PDF bez kontextu a zpětná vazba se ztratí v e mailech. Brand Identity Studio zkracuje celý proces: designér vytvoří projekt, naplní manuál obsahem, nastaví co může klient upravit, sdílí klientský odkaz bez registrace a dostane strukturovaný feedback po sekcích.',
          benefitsTitle: 'Přínos',
          benefits: [
            '**Rychlejší iterace pro designéra** a profesionálnější prezentace práce',
            '**Lepší porozumění pro klienta**, protože schvaluje v kontextu a ne nad statickými obrázky',
            '**Strukturovaná zpětná vazba** po sekcích bez chaosu v e mailových vláknech',
            '**Koncept prototypu vlastního produktu**, který je připravený pro další validaci i rozšíření',
          ],
        },
      },
    },
} as const;

export default cs;
