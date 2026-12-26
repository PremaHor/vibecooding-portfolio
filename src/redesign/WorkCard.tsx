import type React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../router';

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
};

/** Jednotná karta práce: náhled, název, obor, rok. Externí odkaz má štítek a ikonu. */
export function WorkCard({ to, external, image, srcSet, contain, title, meta, year, badge, big }: CardProps) {
  const inner = (
    <>
      <div className={`relative overflow-hidden rounded-md bg-paper-deep ${big ? 'aspect-[4/3]' : 'aspect-[16/10]'}`}>
        <img
          src={image}
          srcSet={srcSet}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt=""
          loading="lazy"
          className={`h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${contain ? 'object-contain' : 'object-cover'}`}
        />
        {badge && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-paper/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
            {badge}
            <ArrowUpRight className="w-3 h-3" aria-hidden />
          </span>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <span className="font-display text-2xl sm:text-3xl leading-tight transition-colors group-hover:text-clay">{title}</span>
        {year && <span className="font-mono text-xs text-ink/70 shrink-0">{year}</span>}
      </div>
      <p className="mt-1 text-sm text-ink/65">{meta}</p>
    </>
  );
  if (external)
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className="group block">
        {inner}
        <span className="sr-only">(otevře se mimo web)</span>
      </a>
    );
  return (
    <Link to={to} className="group block">
      {inner}
    </Link>
  );
}

