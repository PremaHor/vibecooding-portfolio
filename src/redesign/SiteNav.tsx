import type React from 'react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useLocation, useRouter } from '../router';
import { NOTES_COPY } from './notes';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_CONTENT } from './content';
import { EASE } from './ui';
import { scrollToId } from './scroll';

const SECTIONS = ['about', 'work', 'past', 'present', 'contact'] as const;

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

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (id === 'work') {
      navigate('/prace');
      return;
    }
    if (location.pathname === '/') {
      scrollToId(id);
      return;
    }
    navigate(`/#${id}`);
  };

  const labels: Record<(typeof SECTIONS)[number], string> = {
    about: c.nav.about,
    work: c.nav.work,
    past: c.nav.past,
    present: c.nav.present,
    contact: c.nav.contact,
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {lang === 'cs' ? 'Přeskočit na obsah' : 'Skip to content'}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 mix-blend-difference text-paper transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <nav
          className="flex items-center justify-between px-5 sm:px-8 lg:px-12 py-5 sm:py-6"
          aria-label={lang === 'cs' ? 'Hlavní navigace' : 'Main navigation'}
        >
          <a href="/" onClick={go('top')} className="font-display text-xl sm:text-2xl leading-none" aria-label="Přemysl Horák">
            Přemysl Horák<span className="text-clay">.</span>
          </a>
          <ul className="hidden md:flex items-center gap-8 lg:gap-10 font-mono text-[11px] uppercase tracking-[0.18em]">
            {SECTIONS.slice(0, 4).map((id) => (
              <li key={id}>
                <a href={id === 'work' ? '/prace' : `/#${id}`} onClick={go(id)} className="link-line pb-1">
                  {labels[id]}
                </a>
              </li>
            ))}
            <li>
              <Link to="/zapisky" className="link-line pb-1">
                {NOTES_COPY[lang].label}
              </Link>
            </li>
          </ul>
          <a
            href="/#contact"
            onClick={go('contact')}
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
              {SECTIONS.map((id, i) => (
                <li key={id} className="overflow-hidden">
                  <motion.a
                    href={id === 'work' ? '/prace' : `/#${id}`}
                    onClick={go(id)}
                    className="flex items-baseline gap-4 font-display text-[13vw] leading-[1.05]"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.05 }}
                  >
                    <span className="font-mono text-xs text-clay">0{i + 1}</span>
                    {labels[id]}
                  </motion.a>
                </li>
              ))}
              <li className="overflow-hidden">
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.15 + SECTIONS.length * 0.05 }}
                >
                  <Link to="/zapisky" onClick={() => setOpen(false)} className="flex items-baseline gap-4 font-display text-[13vw] leading-[1.05]">
                    <span className="font-mono text-xs text-clay">0{SECTIONS.length + 1}</span>
                    {NOTES_COPY[lang].label}
                  </Link>
                </motion.div>
              </li>
            </ul>
            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/50">horakpremysl85@gmail.com</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
