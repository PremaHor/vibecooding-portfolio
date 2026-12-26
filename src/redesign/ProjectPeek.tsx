import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { EASE } from './ui';

export type PeekItem = {
  title: string;
  image: string;
  meta?: string;
  year?: string;
  /** Volitelný odkaz na celý projekt (např. Behance). Otevře se jen na výslovné kliknutí. */
  url?: string;
};

/**
 * Náhled projektu přímo na webu (místo okamžitého odchodu na Behance).
 * Zavře se křížkem, klávesou Esc nebo kliknutím mimo obrázek.
 */
export function ProjectPeek({ item, onClose }: { item: PeekItem | null; onClose: () => void }) {
  const { lang } = useLanguage();
  const cs = lang === 'cs';
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      prevFocus?.focus?.();
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="peek"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          data-lenis-prevent
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/80 p-4 sm:p-8 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
        >
          <motion.figure
            className="relative w-full max-w-5xl max-h-full overflow-auto rounded-lg bg-paper p-3 sm:p-5 shadow-2xl"
            initial={reduce ? false : { y: 40, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={reduce ? undefined : { y: 24, scale: 0.98 }}
            transition={{ duration: 0.6, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={cs ? 'Zavřít' : 'Close'}
              className="absolute right-5 top-5 sm:right-7 sm:top-7 z-10 grid h-11 w-11 place-items-center rounded-full bg-paper/95 text-ink shadow hover:bg-ink hover:text-paper transition-colors"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            <img src={item.image} alt={item.title} className="block mx-auto w-auto max-w-full h-auto max-h-[68svh] rounded-md bg-paper-deep object-contain" />
            <figcaption className="mt-4 sm:mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-1 pb-1">
              <span>
                <span className="block font-display text-3xl sm:text-4xl leading-tight">{item.title}</span>
                {item.meta && <span className="mt-1 block text-ink/70">{item.meta}</span>}
              </span>
              <span className="flex items-center gap-5 font-mono text-xs uppercase tracking-[0.14em] text-ink/70">
                {item.year}
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-ink"
                  >
                    <span className="link-line pb-0.5">{cs ? 'Celý projekt na Behance' : 'Full project on Behance'}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                    <span className="sr-only">{cs ? '(otevře se mimo web)' : '(opens another site)'}</span>
                  </a>
                )}
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
