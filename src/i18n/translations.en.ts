/** English translations. Loaded only when user's lang is en (default). */
const en = {
    cookieConsent: {
      title: 'Cookie consent',
      description: 'Hi! To understand what you like on my portfolio and improve it, I use analytics tools (Google Analytics and Clarity). I need your consent for that.',
      acceptAll: 'Accept all',
      reject: 'Reject all',
      privacyLink: 'Privacy policy',
    },
    notFound: {
      artboardLabel: 'Error page v0.1',
      title: '404: Design not found',
      description: "I haven't styled this page yet… and honestly, haven't coded it either. But the white space around it looks quite minimalist, don't you think?",
      button: 'Back to reality (Home)',
      dimensions: 'W: 404px  H: undefined',
      cursorLabel: 'Forgotten cursor',
    },
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: March 2026',
      intro: 'This website is my personal portfolio. I am a natural person (not a business, no company ID) and run it as my personal showcase and work samples.',
      analyticsTitle: 'Analytics tools',
      analyticsText: 'I use Google Analytics and Microsoft Clarity solely for anonymous analysis of this portfolio\'s traffic. The goal is to understand what works for visitors and how to improve the site. No data is collected without your prior consent.',
      dataTitle: 'What data is collected',
      dataList: [
        'Movement on the site (pages visited, visit duration)',
        'Browser and device type',
        'Anonymized IP address (last octets removed)',
        'Country or region (approximate, from IP)',
      ],
      formTitle: 'Contact form',
      formText: 'The website includes a contact form for inquiries and questions. Form processing is handled by Formspree (Formspree, Inc., USA). The form is protected by Google reCAPTCHA, which verifies that the sender is a real person.',
      formDataTitle: 'What data the form collects',
      formDataList: [
        'Name (optional)',
        'Email address (required, for reply)',
        'Message subject (optional)',
        'Message text (required)',
      ],
      formPurpose: 'I use form data exclusively to respond to your inquiry. I do not share, sell, or use it for marketing. Messages are retained only for the time necessary to handle the communication, then deleted.',
      formThirdParty: 'Formspree processes data in accordance with its privacy policy (formspree.io/legal/privacy-policy). Google reCAPTCHA is subject to Google\'s privacy policy (policies.google.com/privacy).',
      purposeTitle: 'Purpose of processing',
      purposeText: 'Analytics data is used only for anonymous statistics: how many people visited, which sections are most popular, whether the site works correctly on different devices. I do not use it for advertising or to identify specific individuals. Contact form data is used exclusively for communication with you.',
      revokeTitle: 'How to revoke consent',
      revokeText: 'You can change your decision at any time. Simply delete cookies for this site in your browser (browser settings, Privacy and Cookies section) or choose "Reject all" in the cookie bar on your next visit. After rejection, analytics scripts will not load and no data will be collected.',
      contactTitle: 'Contact',
      contactText: 'Have questions? Email me at horakpremysl85@gmail.com.',
    },
    project: {
      about: 'About',
      client: 'Client',
      role: 'Role',
      tech: 'Technologies',
      relatedLinks: 'Related links',
      websiteLinkLabels: {
        risklightLanding: 'Landing page: risklight.cz',
        risklightPwa: 'App (PWA): risklight.app',
        dduOriginalWeb: 'Original website: dduolomouc.cz',
        dduRedesignPreview: 'Redesign proposal: ddu-olomouc-web.vercel.app',
        arborisDemo: 'Demo site: bez-nazvu.vercel.app',
        trhnisiLiveDemo: 'Live demo: trhnisi.vercel.app',
      },
      prototype: 'Prototype',
      videoUserFlow: 'User flow walkthrough',
      videoEmbedTitle: 'RiskLight app user flow (YouTube)',
      openOnYoutube: 'Open on YouTube',
      defaultQuote: 'This project was a challenge in performance and visual fidelity. The result exceeded the client\'s expectations.',
      nextProject: 'Next Project',
      notFound: 'Project not found',
    },
    projects: {
      risklight: {
        category: 'PWA',
        client: 'Personal project',
        role: 'End-to-end (UX, UI, dev, product)',
        description: 'A mobile app for tracking clients’ condition and risks that the whole team shares. I designed and built it on my own.',
        fullDescription: 'RiskLight gives the team one place for clients’ condition and risks.',
        notionCaseStudyLabel: 'Case study (Notion)',
        quote: 'RiskLight was the first time I went the whole way on my own: from talking to colleagues through design to the database and deployment.',
        structured: {
          goalTitle: 'What problem RiskLight solves',
          goal: 'In organizations working with people, information about individuals is often **fragmented** across multiple tools, spreadsheets or paper records. There is no **single place** to track current status, risks and their development over time. Existing systems cover administration but are **not adapted for fast fieldwork**. They are slow, desk-bound and do not support real-time sharing.',
          solutionTitle: 'Solution',
          solution: 'I designed and developed a **mobile-first PWA** built on **React (TypeScript)** and **Supabase**. The original MVP was built in FlutterFlow + Firebase, but the final version was intentionally rewritten in React for **better scalability and architectural control**. The app creates a shared, structured space where every team member works with the same up-to-date data and changes are instantly visible.',
          benefitsTitle: 'What the app can do',
          benefits: [
            '**client and risk records** with CRUD operations and change tracking over time',
            '**visual priority hierarchy** in traffic-light style (green / orange / red)',
            '**real-time team data sharing**, no manual handoffs',
            '**system integrations**: calls, emails, Google Maps navigation, GPS coordinates',
            '**Czech and English** language support',
            'a **generic “person” model** that also works for education or HR',
          ],
          problemTitle: 'Why the app was created',
          problem: [
            'It came from my own work in social services. The systems existed, but **you used them at a computer**, not with the client.',
            'Data was static, not shared in real time, and the mobile phone, which every worker carries, was not part of the process.',
            'The goal was not to replace existing systems but to **supplement them with a lightweight mobile tool** that allows working with information instantly from anywhere.',
          ],
          processTitle: 'Process',
          process: [
            '**Research and problem definition** Informal interviews with colleagues from the field, workflow analysis, identifying where context gets lost.',
            '**UX flow and lofi wireframes** Quick access to clients, clear hierarchy, minimal steps. Testing different layout variants.',
            '**UI and design system** Visual style inspired by the traffic-light principle (RiskLight = risk + light). Pragmatic design system built on readability and accessibility.',
            '**Development (FlutterFlow → React)** MVP in FlutterFlow + Firebase for rapid validation. Then a deliberate **technology pivot** to React and Supabase for full architectural control.',
            '**Testing and iteration** Continuous validation in real scenarios, incremental adjustments. Ready for pilot testing with first organizations.',
          ],
          challengesTitle: 'Challenges and how I solved them',
          challenges: [
            '**Technical** Complex logic (reporting, change history, team sharing) first in a low-code environment, later solved by rewriting to custom React.',
            '**UX** Maintaining simplicity while expanding features. The interface must be quick to use right next to the client, without small elements and long focus times.',
            '**All on my own** All decision-making, design and implementation without team support. The key was prioritization, deliberate trade-offs and breaking work into smaller steps.',
          ],
          statsTitle: 'Numbers',
          stats: [
            '**600+** total hours',
            '**5 months** of development',
            '**~25** app screens',
          ],
          lessonsTitle: 'What this project taught me',
          lessons: [
            'Confidence in **product decision-making** under constraints. Smaller scope early on would have allowed faster iterations.',
            'Ownership of the **whole product**: research, UX, UI, development, database and deployment.',
            'Confirmation that **combining domain knowledge, UX thinking and technical implementation** has real value and is transferable to other areas.',
          ],
        },
      },
      'octanorm-konfigurator': {
        title: 'Octanorm Stand Configurator',
        category: 'App prototype',
        client: 'Flora Olomouc Exhibition Centre (prototype)',
        role: 'Operations analysis, UX/UI, development (HTML, JavaScript, three.js)',
        subtitle:
          'A configurator for exhibition stands built from the modular Octanorm system. From the client\u2019s request to a layout in the hall and a build plan the crew can follow without phoning anyone.',
        subtitleLine2: '',
        description:
          'A prototype Octanorm stand configurator for the Flora Olomouc Exhibition Centre: layouts on hall grids, a parts list checked against stock, a 3D preview and a build plan for the crew.',
        fullDescription:
          'The configurator turns \u201cI want a 3 \u00d7 2 m stand with a counter\u201d into an exact layout in the hall, a parts list and a build plan for every stand.',
        quote:
          'The warehouse answers what we have. The configurator answers the next question: what we build from it, for which exhibitor, and where.',
        structured: {
          goalTitle: 'Context',
          goal:
            'At the Flora Olomouc Exhibition Centre, exhibitor stands are built from the modular **Octanorm** system. Every event starts the same way: a client wants a stand of a certain size, with a counter, a storage cabin, a name on the fascia. That has to become a **layout in the hall**, a **parts count** and a **plan the crew can build from**.\n\nThe configurator follows on from the **Octanorm Warehouse** app. The warehouse knows what is in stock. The configurator works out what gets built from it, for whom and where.',
          problemTitle: 'What needed solving',
          problem: [
            'Stands are laid out **by hand on a drawing**. A clash with a pillar, an escape route or an entrance often shows up only during the build.',
            'The parts list for an event is the sum of its stands, and **neighbouring stands share walls and uprights**. Counting that in your head is slow and error-prone.',
            'The crew needs **a clear sheet for every stand**: where it stands, which way it faces, where the doors, fascia and furniture go. Ideally on a phone, right on site.',
          ],
          solutionTitle: 'Solution',
          solution:
            '**Octanorm Stand Configurator** is a single-page web app in **plain HTML and JavaScript**, with no build step and no server. It works on **1 \u00d7 1 m hall grids** taken from the venue plans, including pillars, entrances and no-build zones.\n\nA stand is created from the client\u2019s request (type, size or requested area, fascia with lettering, cabin, counter, table, chairs), placed on the grid and can be dragged, rotated and duplicated. The app checks **clashes** with walls, pillars and escape routes and keeps a running **parts list for the whole event** compared with **current stock**. A **3D preview** built on three.js shows the hall as it will look.\n\nThe output is a **build plan**: a hall overview plus a sheet for every stand with size, grid position, materials and furniture. It can be printed (one stand per A4 page), downloaded to a phone or exported as CSV.',
          benefitsTitle: 'What the prototype does',
          benefits: [
            '**six stand types**: inline, corner, peninsula, island, cabin or storage, and open floor space',
            '**layouts on grids** of halls A, B and C, the gallery, both foyers and more, with obstacles marked',
            '**rows of stands** in one click, back to back too',
            '**clash checks**: overlapping stands, pillars, escape routes and entrances',
            '**event parts list** compared with stock; walls and uprights shared by neighbours are counted once',
            '**Octanorm furniture** (counters, display cases, shelving) that can be dragged and rotated inside a stand',
            '**3D preview** of the whole hall',
            '**build plan** for the crew: A4 print, a phone version with a stand index, CSV',
            '**price list and a client summary** from configurable prices',
          ],
          processTitle: 'Process',
          process: [
            '**Hall grids** Venue plans turned into a 1 \u00d7 1 m grid with pillars, entrances and no-build zones.',
            '**A stand as data** Type, size, open sides, doors, fascia and cabin. The parts list and the 2D and 3D drawings are derived from that.',
            '**Linked to stock** The Octanorm stocktake as the source of stock levels, so shortages show up straight away.',
            '**Outputs for people on site** A build plan readable on a phone and on paper, one stand per page.',
          ],
          challengesTitle: 'Challenges',
          challenges: [
            '**Shared walls** When stands sit side by side or back to back, walls and uprights must not be counted twice. Otherwise the parts list asks for more material than needed.',
            '**Speed and simplicity** The prototype has to run anywhere, even from a single file. Hence plain HTML and JavaScript, with data saved in the browser or a file.',
            '**A plan the crew understands** Every sheet starts with where the stand is and which way the open side faces. Materials come after that.',
          ],
          statsTitle: 'Numbers',
          stats: [
            '**6** stand types',
            '**8** venue space grids',
            '**1 \u00d7 1 m** grid step',
          ],
          lessonsTitle: 'What I took from it',
          lessons: [
            'A second app on top of the same operation goes much faster. **What you learned building the first one carries over.**',
            'The most valuable output is not a screen but **the sheet in the crew\u2019s hands**. That is where you find out whether the design works.',
            'Plain HTML was enough to test the idea. **Not every tool needs a framework and a server.**',
          ],
        },
      },
      'octanorm-sklad': {
        title: 'Octanorm Warehouse',
        category: 'Internal tool',
        client: 'Flora Olomouc Exhibition Centre',
        role: 'Operations analysis, UX/UI, development (Next.js, Firebase)',
        subtitle:
          'Inventory for Octanorm exhibition system parts at the Flora Olomouc Exhibition Centre. From stocktaking to issuing parts for an event and checking them back in after teardown.',
        subtitleLine2: '',
        description:
          'A web app for the Octanorm parts warehouse at Flora Olomouc: 121 part types, issue and return slips for events, and part calculations for standard stands with a 3D preview.',
        fullDescription:
          'Octanorm Warehouse keeps track of thousands of exhibition system parts and answers the question a site supervisor faces every week: how many stands can we actually build from what we have?',
        quote:
          'The warehouse did not need another spreadsheet. It needed an answer to the question we face on site every week: how many stands can we actually build from what we have?',
        structured: {
          goalTitle: 'Context',
          goal:
            'At the Flora Olomouc Exhibition Centre, stands are built from the modular **Octanorm** system: uprights, beams, panels, counters, doors. In the warehouse that means **thousands of pieces in more than a hundred types**, travelling to exhibitions and back all season. Some return damaged, some go missing, and the overview of what is actually available lived in spreadsheets and in people\'s heads.\n\nWhen I joined Flora as site supervisor, the Octanorm warehouse was one of the first things I needed to understand. The app became a way to understand it properly and to pass that understanding on.',
          problemTitle: 'What was not working',
          problem: [
            'Stock levels were **overwritten by hand**. There was no way to tell who changed a number, when or why, and one wrong cell quietly broke the whole balance.',
            'Before every event, parts for a stand were **counted from memory** or on paper. How many uprights and beams a 5 × 3 m stand with a storage room needs was known mostly by whoever had built it many times.',
            'After teardown it was not immediately clear **what came back, what was damaged and what was missing**. Losses only showed up at the next build, when it was too late.',
          ],
          solutionTitle: 'Solution',
          solution:
            '**Octanorm Warehouse** is a web app built with **Next.js, React and TypeScript**, with a **Firebase** backend (Firestore, Authentication, Cloud Functions), deployed on **Vercel**.\n\nEvery part has four bins: **usable in stock, damaged, issued to events and written off**. Quantities are never overwritten by hand. Only **documents** move them: issue to event, return from event, receipt, damage, repair, write-off and stocktaking correction. Documents are never deleted; mistakes are fixed by **reversal**, so the history stays readable. Stock and movements are written only by **server functions in a transaction**, and the opening balance comes from a **physical stocktake**.\n\nThe **Constructions** module saves the most work. It knows the **standard Flora stands** from the official offer, draws them in **3D and as a floor plan**, calculates the bill of materials and shows **how many such stands the current stock can build**. One click turns it into an issue slip for an event or a picking list.',
          benefitsTitle: 'What it does',
          benefits: [
            '**catalogue of 121 part types** with search by code, name or location and export to Excel',
            '**events with dates** from build-up to teardown, an overview of what is out and what should come back, warnings about overlapping events',
            '**issue and return slips**: the app suggests what is out at the event, only damaged and lost pieces need to be filled in',
            '**stand constructions** with 3D preview, floor plan, bill of materials and how many stands the stock can build',
            '**roles** for administrator, warehouse lead and worker, sign-in with email and password',
            '**help built into the interface** (explanations next to terms, "How it works" panels) and a printable manual',
            '**Excel import** and a local mode that runs even without Firebase',
          ],
          processTitle: 'Process',
          process: [
            '**Understand the warehouse** Go through the catalogue, the part codes and how stands are really built from them. Opening data from a physical stocktake.',
            '**Data before screens** The decision that quantities are never overwritten, only moved between bins by documents. Everything else followed from that.',
            '**Constructions based on reality** Standard stands taken from Flora\'s offer and drawings, bill-of-materials rules adjustable to practice. Where a drawing was missing, the app openly marks the layout as an estimate.',
            '**Events, issues, returns** The whole cycle of one exhibition from picking to closing, including reversal of a wrong document.',
            '**Help and manual** The app will be used by warehouse staff, not developers. Hence an explanation for every term and a manual that can be printed.',
          ],
          challengesTitle: 'Challenges',
          challenges: [
            '**A field I was still learning** I have not been at Flora long. Building the app made me understand the warehouse down to the last beam faster than practice alone would.',
            '**Numbers you can trust** Ordering and planning depend on the stock. Hence movements only through server-side transactions, no deleting, and reversal instead of overwriting.',
            '**Simple enough for the warehouse** The interface has to work for someone between two build-ups, on a tablet, without training. Every screen starts with what it is for and why.',
          ],
          statsTitle: 'Numbers',
          stats: [
            '**121** part types in the catalogue',
            '**14** standard Flora stands',
            '**7** types of stock documents',
          ],
          lessonsTitle: 'What I took from it',
          lessons: [
            'The fastest way to understand a new operation is to **try to describe it in data**. Where the model does not fit, there is a question to ask on site.',
            'Confirmation that **fieldwork and software design need each other**. The app grew out of problems I see while building, not from behind a desk.',
            '**Honesty in the interface**: when something is an estimate, the app says so. People then trust the rest.',
          ],
        },
      },
      'kviz-pwa': {
        category: 'PWA',
        title: 'Quiz PWA',
        client: 'Personal project',
        role: 'Fullstack (UI + API)',
        videoEmbedTitle: 'Quiz PWA: app walkthrough (YouTube)',
        subtitle:
          'A Czech PWA that generates quizzes from configuration (audience, topic, length, accessibility). Questions are produced by an LLM on the server; the client is a lightweight wizard and player.',
        subtitleLine2: '',
        description:
          'A Czech progressive web app for quiz generation from configuration. Questions are created by an LLM on the server; the client is a light wizard and player.',
        fullDescription:
          'Quiz PWA combines a setup wizard, structured Gemini generation, and production deployment on Vercel.',
        quote:
          'Keeping the client thin, the API safe, and LLM behavior predictable so the quiz stays fun and trustworthy was the core challenge.',
        techNote:
          'I highlight **fullstack** work (UI + API), prompt design, schema validation of LLM output, wizard UX, accessibility in quiz content, PWA delivery, and production hosting on Vercel.',
        prototypeOnRequest: 'I can share the prototype link on request.',
        structured: {
          goalTitle: 'What the app does',
          goal:
            'Quiz PWA lets you assemble a quiz from **target audience**, **topic**, and **length**. The wizard also captures **accessibility and disability** settings so generated content follows the chosen rules. All heavy **LLM work runs on the server**; the browser guides the user step by step and plays the finished quiz.',
          solutionTitle: 'Architecture and stack',
          solution:
            'Frontend: **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Zustand** for state, **Framer Motion** and **Lucide** for UI. PWA (manifest, service worker) via **vite-plugin-pwa**. The backend is a **single Vercel serverless handler (Node 20)**; TypeScript is bundled with **esbuild** into one output. Question generation uses the **Google Gemini** API with **structured JSON** and response validation against a schema.',
          benefitsTitle: 'Product logic and UX',
          benefits: [
            '**Setup wizard**: age group, accessibility and disability, categories, dynamic themes by audience, custom or random topic.',
            '**Prompt engineering**: rich system and user prompts (persona, question format, accessibility rules, quiz theme) plus output checks.',
            '**Images without spoilers**: an **imageContextPrompt** field. The model outputs a short English “atmosphere” description, not the correct answer. Image search (Wikimedia Commons, optional Pexels) uses that description, with a fallback heuristic that does not reveal the right option.',
            '**Czech UI** with a practical focus on edtech and quizzes.',
          ],
        },
      },
      adcalc: {
        category: 'Internal tool',
        client: 'REKLY',
        role: 'Product logic, UI/UX, frontend, Firebase, PDF',
        videoEmbedTitle: 'AdCalc: app walkthrough (YouTube)',
        subtitle:
          'Estimating, a shared price list, and a client directory in one place, including who should be contacted again.',
        subtitleLine2: '',
        description:
          'An internal tool for **REKLY**: fast line item quoting from a shared catalogue, **jobs across their full lifecycle**, from a nonbinding estimate to approved production, plus a finished job archive and **PDFs ready for customers**. The **client directory** links contacts to saved work and surfaces **priorities** so the team sees who to contact again, without living in scattered spreadsheets.',
        fullDescription:
          'AdCalc brings ad production pricing, **one source of truth for jobs**, a **directory that highlights priorities**, and on brand customer PDFs together, in a UI that still works on a phone in the field.',
        quote:
          'This is not about cramming in more fields. It is about the whole team sharing **the same numbers** and customers receiving a document the business can stand behind, not something that looks like an internal export.',
        techNote:
          'Product logic and UI/UX, **React 19** implementation, **Firebase** integration, **PDF pipeline** (jsPDF, embedded fonts), and deployment with **CSP** headers.',
        structured: {
          goalTitle: 'Context and challenge',
          goal:
            'Advertising production mixes **dozens of line types**, discounts, margins, and VAT, yet still needs a deliverable that looks like a company document, not an endless spreadsheet.\n\n**Goal:** replace or complement fractured workflows with **one** clear, **mobile friendly** tool with login and cloud storage.\n\n**Quoting alone was not enough.** The team needed **one source of truth for jobs** and visibility into client follow up, who has gone quiet, who to contact after the last job or a manual touchpoint. That is why a **directory with priorities** tied to saved jobs sits next to the calculator.\n\n**Materials, print, subcontracting, labour, install, and freight** had to follow one model. **Price lists and jobs** had to be available to **multiple people in the company**, not locked to a single login. **PDFs** needed brand colour and typography, **without** margin rows or internal notes so files are **ready to send**. **Security and ops:** email verification, browser cache tied to the logged in user, and accounts created only by an admin in Firebase.',
          solutionTitle: 'Solution',
          solution:
            '**AdCalc (REKLY)** is a single page app on **React 19** and **TypeScript**, **Tailwind 4**, and a custom palette (accent e.g. **#00c4b7**). UI typography: **Prompt**; PDFs via **jsPDF** with embedded **Poppins** for consistent print.\n\n**Firebase Authentication** (email and password), accounts are created only in the **Firebase Console**. Jobs, catalogue, and directory data live in **Firestore** as a **shared workspace** for the team. **localStorage** is scoped to the logged in user for fast, cached work, including migrations from older keys.\n\nThe product covers the **job lifecycle**: switching between a **nonbinding estimate** and **approved production**, a job list with **phase filters**, marking work complete, and a **finished archive** with its own search, active work stays front and centre; older jobs do not clog the daily list.\n\nThe **client directory** connects contacts to saved jobs and surfaces **priority and reminders**, it highlights who is a strong candidate to **contact again** from recent activity or a manually logged touchpoint. (**Priority ranking and cues in the app**, not device push notifications.) Search in the directory and lists supports everyday work in the field and at the desk.\n\n**Customer PDFs** respect export rules, e.g. discounts only for returning clients, **no margin or internal note rows** in the summary. **Hosting:** static frontend on **Vercel** with security headers (**CSP**, including Google Fonts), environment variables for Firebase, and optional **App Check**.',
          benefitsTitle: 'Outcome',
          benefits: [
            '**One source of truth for jobs**, less duplication and fewer “who has the latest file?” debates.',
            '**A directory with priorities**, the team sees which contacts merit follow up.',
            '**Job phases** (estimate versus production), an active overview, and a **finished archive** that does not overwhelm the main list.',
            '**Fast quoting** from the price list with inline edits, including **fixed prices without margin** where that makes sense.',
            '**PDF in a few clicks** in the brand look, without “internal” rows, ready to send.',
            '**No public signup**, access only with administrator approval.',
            '**Live validation and calculations** through TypeScript and one unified pricing model.',
          ],
        },
      },
      'ddu-olomouc': {
        category: 'Web redesign',
        client: 'DDÚ Olomouc',
        role: 'Developer & designer',
        subtitle: 'Redesign and restructuring of a web portal with focus on accessibility and information architecture.',
        subtitleLine2: '',
        description: 'Website redesign for the Children\'s Diagnostic Institute in Olomouc. I replaced an old table-based site with a clear, fast and accessible one.',
        fullDescription: 'The DDÚ Olomouc website redesign brings a new visual identity and clearer information structure.',
        quote: 'Parents and teachers mostly look for services, documents and contacts. I built the site around that.',
        structured: {
          goalTitle: 'Challenge',
          goal: 'The Children\'s Diagnostic Institute in Olomouc provides care for children aged 3 to 18. The original website was built on an **outdated table layout**, cluttered, non-responsive and did not meet basic accessibility standards. The target audience, **parents and educators**, needed to quickly find information about services, documents and contacts.',
          solutionTitle: 'Solution',
          solution: 'I replaced the entire table layout with **modern, semantic HTML and CSS**. I designed a new **information architecture** that logically separates sections (School, SVP, Canteen) and makes navigation intuitive. The site is built **mobile-first** with a focus on **accessibility (WCAG)** for screen readers and users with limitations.',
          benefitsTitle: 'Results',
          benefits: [
            '**blazing performance** thanks to lightweight HTML/CSS without bloat',
            '**clear split** into School, SVP and Canteen',
            '**mobile-first approach** for parents on the go',
            '**SEO optimization** for better discoverability of institute services',
            '**accessibility (WCAG)** for screen readers and visually impaired users',
            '**quick access** to most-searched sections: For parents, Documents, Contact',
          ],
        },
      },
      'decision-balance': {
        category: 'Concept',
        client: 'Personal concept',
        role: 'Creative UX/UI & developer',
        subtitle: 'A mobile app concept for objective decision-making with a visual style inspired by RPG interfaces.',
        subtitleLine2: '',
        description: 'A mobile app concept for decisions: enter options and weighted criteria and the app works out what scores best. All in a fantasy game skin.',
        fullDescription: 'Decision Balance is a concept for a mobile decision support app.',
        quote: 'React Native let me check quickly whether a game skin helps people actually finish a decision.',
        structured: {
          goalTitle: 'Challenge',
          goal: 'People often decide impulsively or get stuck in endless deliberation. There was no tool to **structure the decision-making process**, assign weights to individual criteria and visualize which option objectively best matches the user\'s priorities.',
          solutionTitle: 'Solution',
          solution: 'I designed and developed a **mobile app concept in React Native** that transforms decision-making into a structured mathematical model. The user defines options, sets criteria and their weights, and the app visualizes the result.\nThe creative design inspired by **Fantasy/RPG interfaces** was a deliberate choice. It gives the process a sense of "fate" and increases user engagement, turning an otherwise dry analytical tool into an experience.',
          benefitsTitle: 'Key elements',
          benefits: [
            '**mathematical weighting model** for objective comparison of options',
            '**fantasy/RPG visual style** that gives a decision some weight',
            '**custom UI components** designed from scratch for a game-like experience',
            '**React Native** for native mobile performance on iOS and Android',
            '**result visualization** clearly showing the best choice',
          ],
        },
      },
      arboris: {
        category: 'Sample one-page',
        client: 'Personal concept',
        role: 'UI, frontend, Czech copy',
        subtitle:
          'A marketing one-page for premium timber homes: hero, values, gallery with lightbox, process, and contact; sample Arboris brand with Czech copy.',
        subtitleLine2: '',
        description:
          'A single-page concept for premium timber construction: hero, values, gallery with lightbox, collaboration process, and contact CTA. Czech UI, responsive layout focused on readability and accessibility; Arboris is a sample brand.',
        fullDescription:
          'Arboris connects a premium visual intro, values, project gallery, collaboration story, and a contact call-to-action on one scrolling page.',
        quote:
          'I wanted the sample site to feel like a real company’s website, down to Czech typography and a gallery you can use with the keyboard.',
        structured: {
          goalTitle: 'Context and intent',
          goal:
            'The aim was a **marketing one-page** for premium timber homes: a **hero**, **values**, a **project gallery** with lightbox, a **collaboration process**, and a **contact CTA**. Copy is in Czech. **The Arboris brand and contact details are fictional**; this is a transparent concept piece, not a live commercial site. The portfolio preview matches the **live build** on Vercel.',
          solutionTitle: 'Solution',
          solution:
            'Built with **React 19**, **TypeScript**, and **Vite 8**. Styling uses **CSS Modules** on **design tokens** (color, spacing, typography). **Motion** handles animation with respect for **prefers-reduced-motion**. Czech copy uses a **czechNbsp**-style utility for non-breaking spaces after short prepositions.',
          benefitsTitle: 'Outcome',
          benefits: [
            '**responsive grid**: hero, cards, and gallery keep hierarchy from phone to desktop',
            '**accessibility**: visible focus, semantics, ARIA on the lightbox, keyboard control in the gallery',
            '**one design system** in CSS custom properties',
            '**sample copy and contacts** on the live site; Arboris is labelled as a concept in the portfolio',
          ],
        },
      },
      trhnisi: {
        title: 'TrhniSi',
        category: 'Barter marketplace',
        client: 'Personal project',
        role: 'Product, UX/UI, frontend',
        subtitle: 'A concept prototype of a cashless exchange platform: nearby offers, direct communication, and a clear path from interest to confirmed trades.',
        subtitleLine2: '',
        description:
          'A mobile marketplace concept where things and services are swapped, not sold. The prototype has accounts, listing management, saved interest and live chat to agree an exchange.',
        fullDescription:
          'TrhniSi: a barter marketplace concept. Offers, interest via swipe or save, and agreeing an exchange in a mobile PWA.',
        quote:
          'People often do not know where to exchange things or services safely and simply. This concept prototype solves it with a clear flow: discover, save interest, message, agree exchange.',
        techNote:
          'Behind the interface is a modern frontend stack (React, Vite) and Firebase for authentication and realtime communication. The design follows Figma and the implementation covers responsiveness, form handling, and legal and information pages.',
        structured: {
          goalTitle: 'Why this makes sense',
          goal:
            'People often do not know where to exchange things or services safely and simply. TrhniSi solves this with a clear flow: discover -> save interest -> message -> agree exchange. The focus is clarity, trust in communication, and a mobile-first experience where first contact really happens.',
          solutionTitle: 'Solution',
          solution:
            'TrhniSi sets a clear process from offer discovery to confirmed exchange. Users discover relevant offers, save interest, open direct conversation, and agree details in chat. This reduces negotiation chaos and gives every exchange a clear status.',
          benefitsTitle: 'Highlights',
          benefits: [
            '**Feels like a native app**: PWA, quick response, comfortable on a phone.',
            '**The whole exchange flow**: offer → interest → chat → exchange request and listing status.',
            '**Trustworthy chat backend**: structured data and access rules to keep conversations and participants controlled.',
            '**Public and private parts**: anyone can browse offers, chat and exchanges need an account.',
          ],
        },
      },
      'brand-identity-playground': {
        title: 'Brand Identity Studio',
        category: 'Concept prototype',
        client: 'Personal project',
        role: 'Product, branding, UI system',
        subtitle: 'A tool for designers who want to deliver brand manuals in a better way.',
        subtitleLine2: '',
        description:
          'Brand Identity Studio is a concept prototype web app that replaces static PDF brand manuals with an interactive approval flow between designer and client.',
        fullDescription:
          'This is a personal concept prototype focused on faster and clearer brand identity approval.',
        quote:
          'I wanted clients to approve a brand in context, not over a set of pictures in a PDF.',
        techNote:
          'Under the hood: React, TypeScript, Tailwind CSS tokens mapped to CSS variables, Zustand with localStorage persistence, optional Supabase, Vite, and Vercel.',
        structured: {
          goalTitle: 'What it is and who it is for',
          goal:
            'The product is built mainly for graphic designers and brand designers who present identity systems to clients. It also helps founders and marketing leads understand and approve identity with context.',
          solutionTitle: 'What it solves and how it works',
          solution:
            'Instead of sending static PDFs and collecting chaotic email comments, designers share an interactive client link. Clients review section by section, approve or request changes, and send structured feedback.',
          benefitsTitle: 'Benefits',
          benefits: [
            '**Faster iteration cycles** for designers and cleaner decision flow',
            '**Better client understanding** thanks to contextual review',
            '**Structured feedback** without email thread noise',
            '**Concept prototype of a personal product** ready for deeper validation',
          ],
        },
      },
    },
} as const;

export default en;
