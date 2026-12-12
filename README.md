## Redesign 2026: „světlý editorial“

- Titulní stránka: `src/redesign/` (Home, SiteNav, SiteFooter, Contact, Intro).
- **Texty se upravují v `src/redesign/content.ts`** (CS i EN). Text začínající `[DOPLNIT]` / `[TODO]` nebo obsahující `[XX]` se na webu zvýrazní jako zástupný; po přepsání zvýraznění zmizí.
- Kategorie projektů (`ux`, `grafika`, `vyvoj`, `foto`) jsou v poli `categories` v `src/shared/data.ts`.
- Barvy a fonty: `@theme` v `src/index.css` (paper, ink, clay, moss; Fraunces + Inter + JetBrains Mono).
- Kontaktní formulář posílá přes Formspree (`FORMSPREE_URL` v `src/redesign/Contact.tsx`).

# Přemysl Horák – portfolio

Portfolio web vytvořený v React + Vite + Tailwind CSS.

## Spuštění lokálně

1. Nainstalujte závislosti:
   ```bash
   npm install
   ```

2. Spusťte dev server:
   ```bash
   npm run dev
   ```

3. Otevřete [http://localhost:3000](http://localhost:3000)

## Build pro produkci

```bash
npm run build
```

## Technologie

- React 19
- Vite
- Tailwind CSS 4
- Motion (Framer Motion)
- React Router
- Lenis (smooth scroll)
