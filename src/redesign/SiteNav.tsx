import type React from 'react';
import { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useLocation, useRouter } from '../router';
import { NOTES_COPY } from './notes';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_CONTENT } from './content';
import { EASE } from './ui';
import { scrollToId } from './scroll';

type NavItem = { key: string; to: string; label: string };

export function SiteNav() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang];
  const location = useLocation();
  const { navigate } = useRouter();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Schovat při scrollu dolů, ukázat při scrollu nahoru.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setHidden(y > 160 && y > last);
        last = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Výška viditelné lišty pro přilepené prvky stránky (např. filtr na stránce Práce),
  // ať se pod lištou neschovávají: var(--nav-offset) je 0 px, když je lišta schovaná.
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const h = headerRef.current?.offsetHeight ?? 0;
      root.style.setProperty('--nav-offset', hidden && !open ? '0px' : `${h}px`);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [hidden, open]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const goHome = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname === '/') scrollToId('top');
    else navigate('/');
  };

  // Kontakt je dole na každé stránce; když tu není, vede na úvod.
  const goContact = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (!scrollToId('contact')) navigate('/#contact');
  };

  const items: NavItem[] = [
    { key: 'work', to: '/prace', label: c.nav.work },
    { key: 'about', to: '/o-mne', label: c.nav.about },
    { key: 'notes', to: '/zapisky', label: NOTES_COPY[lang].label },
    { key: 'playground', to: '/playground', label: 'Playground' },
  ];
  const isActive = (to: string) => location.pathname === to || location.pathname.startsWith(`${to}/`);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {lang === 'cs' ? 'Přeskočit na obsah' : 'Skip to content'}
      </a>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 mix-blend-difference text-paper transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <nav
          className="flex items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 py-5 sm:py-6"
          aria-label={lang === 'cs' ? 'Hlavní navigace' : 'Main navigation'}
        >
          <a href="/" onClick={goHome} className="font-display text-xl sm:text-2xl leading-none" aria-label="Přemysl Horák">
            Přemysl Horák<span className="text-clay">.</span>
          </a>
          <ul className="hidden md:flex items-center gap-8 lg:gap-10 font-mono text-[11px] uppercase tracking-[0.18em]">
            {items.map((it) => (
              <li key={it.key}>
                <Link to={it.to} className="link-line pb-1" aria-current={isActive(it.to) ? 'page' : undefined}>
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="/#contact"
            onClick={goContact}
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-paper/40 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-paper hover:text-ink transition-colors duration-300"
          >
            {c.nav.contact}
          </a>
          <button
            type="button"
            className="md:hidden font-mono text-[11px] uppercase tracking-[0.18em] py-2"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? c.nav.close : c.nav.menu}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-ink text-paper flex flex-col justify-end px-5 pb-10 pt-28 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <ul className="space-y-1">
              {[...items, { key: 'contact', to: '/#contact', label: c.nav.contact }].map((it, i) => (
                <li key={it.key} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.05 }}
                  >
                    {it.key === 'contact' ? (
                      <a href={it.to} onClick={goContact} className="block font-display text-[13vw] leading-[1.05]">
                        {it.label}
                      </a>
                    ) : (
                      <Link to={it.to} onClick={() => setOpen(false)} className="block font-display text-[13vw] leading-[1.05]">
                        {it.label}
                      </Link>
                    )}
                  </motion.div>
                </li>
              ))}
            </ul>
            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/70">horakpremysl85@gmail.com</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
