import type React from 'react';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../router';
import { EASE, useDesktopMotion } from './ui';
import { useLanguage } from '../i18n/LanguageContext';

type CardProps = {
  key?: React.Key;
  to: string;
  external?: boolean;
  image: string;
  srcSet?: string;
  contain?: boolean;
  title: string;
  meta: string;
  year?: string;
  badge?: string;
  big?: boolean;
  /** Místo odkazu otevře náhled na webu (např. projekt z Behance). */
  onOpen?: () => void;
};

/** Jednotná karta práce: náhled, název, obor, rok. Externí odkaz má štítek a ikonu. */
export function WorkCard({ to, external, image, srcSet, contain, title, meta, year, badge, big, onOpen }: CardProps) {
  // Jemný paralax náhledu při scrollu (jen počítač): obrázek je o 12 % větší a posouvá se pomaleji než stránka.
  const frame = useRef<HTMLDivElement>(null);
  const desktop = useDesktopMotion() && !contain;
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], desktop ? ['-5%', '5%'] : ['0%', '0%']);
  const reduce = useReducedMotion();
  const { lang } = useLanguage();
  const cursor = onOpen ? (lang === 'cs' ? 'Zobrazit' : 'View') : external ? 'Behance ↗' : lang === 'cs' ? 'Otevřít' : 'Open';
  const inner = (
    <>
      <motion.div
        ref={frame}
        className={`relative overflow-hidden rounded-md bg-paper-deep ${big ? 'aspect-[4/3]' : 'aspect-[16/10]'}`}
        initial={reduce ? false : { clipPath: 'inset(14% 10% 14% 10% round 6px)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 6px)' }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <motion.div className="h-full w-full" style={{ y, scale: desktop ? 1.12 : 1 }}>
        <img
          src={image}
          srcSet={srcSet}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt=""
          loading="lazy"
          className={`h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${contain ? 'object-contain' : 'object-cover'}`}
        />
        </motion.div>
        {badge && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-paper/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
            {badge}
            {!onOpen && <ArrowUpRight className="w-3 h-3" aria-hidden />}
          </span>
        )}
      </motion.div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <span className="font-display text-2xl sm:text-3xl leading-tight transition-colors group-hover:text-clay">{title}</span>
        {year && <span className="font-mono text-xs text-ink/70 shrink-0">{year}</span>}
      </div>
      <p className="mt-1 text-sm text-ink/65">{meta}</p>
    </>
  );
  if (onOpen)
    return (
      <button type="button" onClick={onOpen} className="group block w-full text-left" data-cursor={cursor} aria-haspopup="dialog">
        {inner}
      </button>
    );
  if (external)
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className="group block" data-cursor={cursor}>
        {inner}
        <span className="sr-only">(otevře se mimo web)</span>
      </a>
    );
  return (
    <Link to={to} className="group block" data-cursor={cursor}>
      {inner}
    </Link>
  );
}

