import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { EASE } from './ui';
import { BEHANCE_GALLERY } from './behanceGallery';

export type PeekItem = {
  title: string;
  image: string;
  meta?: string;
  year?: string;
  /** Volitelný odkaz na celý projekt (např. Behance). Otevře se jen na výslovné kliknutí. */
  url?: string;
  /** Odstavce krátkého case study nad obrázky */
  story?: string[];
  /** Vlastní obrázky (jinak z BEHANCE_GALLERY podle názvu) */
  gallery?: { src: string; w: number; h: number }[];
};

/**
 * Projekt přímo na webu, místo odchodu na Behance: celý projekt obrázek po obrázku
 * v okně, které se dá projít scrollem. Obrázky jsou v /images/behance (behanceGallery.ts).
 * Zavře se křížkem, klávesou Esc nebo kliknutím mimo okno.
 */
export function ProjectPeek({ item, onClose }: { item: PeekItem | null; onClose: () => void }) {
  const { lang } = useLanguage();
  const cs = lang === 'cs';
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const gallery = item ? item.gallery ?? BEHANCE_GALLERY[item.title] : undefined;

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

  const extLink = item?.url && (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-ink">
      <span className="link-line pb-0.5">{cs ? 'Na Behance' : 'On Behance'}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
      <span className="sr-only">{cs ? '(otevře se mimo web)' : '(opens another site)'}</span>
    </a>
  );

  const images = gallery ?? (item ? [{ src: item.image, w: 808, h: 632 }] : []);

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          key="peek"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/80 p-2 sm:p-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
        >
          <motion.div
            className="flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-lg bg-paper shadow-2xl"
            initial={reduce ? false : { y: 40, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={reduce ? undefined : { y: 24, scale: 0.98 }}
            transition={{ duration: 0.6, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-4 border-b border-ink/10 px-4 py-3 sm:px-6 sm:py-4">
              <span className="min-w-0">
                <span className="block truncate font-display text-2xl sm:text-3xl leading-tight">{item.title}</span>
                {item.meta && <span className="block truncate text-sm text-ink/70">{item.meta}</span>}
              </span>
              <span className="flex shrink-0 items-center gap-4 sm:gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70">
                {item.year && <span className="hidden sm:inline">{item.year}</span>}
                {extLink}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label={cs ? 'Zavřít' : 'Close'}
                  className="grid h-11 w-11 place-items-center rounded-full bg-paper-deep text-ink hover:bg-ink hover:text-paper transition-colors"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </span>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-paper-deep" data-lenis-prevent>
              {item.story && (
                <div className="mx-auto max-w-2xl space-y-4 px-5 py-8 sm:px-8 sm:py-10 text-ink/80 leading-relaxed">
                  {item.story.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              )}
              {images.map((im, i) => (
                <img
                  key={im.src}
                  src={im.src}
                  width={im.w}
                  height={im.h}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  alt={i === 0 ? item.title : ''}
                  className="mx-auto block h-auto w-full"
                  style={{ maxWidth: im.w }}
                />
              ))}
              {extLink && (
                <p className="px-4 py-8 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70">{extLink}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
