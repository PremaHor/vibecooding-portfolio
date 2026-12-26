import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { isPlaceholder, stripPlaceholder } from './content';
import { fixCzechTypography } from '../utils/czechTypography';
import { useLanguage } from '../i18n/LanguageContext';

export const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Pohyb navíc (paralax, reakce na myš) jen na počítači s myší a bez
 * „omezit pohyb“ v systému. Na mobilu a dotykových zařízeních vrací false.
 */
export function useDesktopMotion(): boolean {
  const reduce = useReducedMotion();
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
    const update = () => setOk(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return ok && !reduce;
}

/**
 * Text, ve kterém je část mezi ==dvojitými rovnítky== podtržená tahem barvy clay,
 * který se po načtení dokreslí zleva doprava (CSS animace `.hl-draw`).
 */
export function HighlightTxt({ children, delay = 0 }: { children: string; delay?: number }) {
  const { lang } = useLanguage();
  const fix = (t: string) => (lang === 'cs' ? fixCzechTypography(t) : t);
  const parts = children.split('==');
  return (
    <span>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <span key={i} className="hl-draw" style={{ animationDelay: `${delay}s` }}>
            {fix(p)}
          </span>
        ) : (
          <React.Fragment key={i}>{fix(p)}</React.Fragment>
        ),
      )}
    </span>
  );
}

/**
 * Magnetický obal tlačítka (jen počítač): když je myš nad prvkem,
 * prvek se k ní jemně přitáhne, po odjezdu pružně vrátí zpět.
 */
export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const desktop = useDesktopMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.5 });
  if (!desktop) return <>{children}</>;
  return (
    <motion.span
      className="inline-flex"
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** Text z obsahu: placeholder [DOPLNIT] se zvýrazní, jinak česká typografie (nedělitelné mezery). */
export function Txt({ children, className }: { children: string; className?: string }) {
  const { lang } = useLanguage();
  if (isPlaceholder(children)) {
    const tag = lang === 'cs' ? 'Doplnit' : 'To do';
    return (
      <span className={`ph ${className ?? ''}`} title={tag}>
        <span className="ph-tag">{tag}</span>
        {stripPlaceholder(children)}
      </span>
    );
  }
  return <span className={className}>{lang === 'cs' ? fixCzechTypography(children) : children}</span>;
}

/** Popisek sekce v monospace (např. „01 — Kdo jsem“). */
export function Label({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] ${className}`}>
      <span className="inline-block w-2 h-2 rounded-full bg-clay mr-3 align-middle" aria-hidden />
      {children}
    </p>
  );
}

/** Odhalení řádků zespodu přes masku (typický „editorial“ nástup nadpisů). */
export function MaskLines({
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
  as: Tag = 'span',
  immediate = false,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: 'span' | 'div';
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  // Pozor: IntersectionObserver musí sledovat obal, ne posunutý řádek (ten je oříznutý maskou).
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const show = immediate || inView;
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
          <motion.span
            className={`block will-change-transform ${lineClassName}`}
            initial={reduce ? false : { y: '115%' }}
            animate={show ? { y: '0%' } : undefined}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.08 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Jednoduchý fade-up při vstupu do viewportu. */
export function FadeUp({
  children,
  delay = 0,
  className,
  y = 32,
  as = 'div',
}: {
  key?: React.Key;
  /** Element obalu; `li` pro položky seznamu (přístupnost) */
  as?: 'div' | 'li';
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  const Tag = as === 'li' ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

/** Zástupný obrázek s popiskem, dokud nejsou dodané fotky. */
export function ImagePlaceholder({
  label,
  className = '',
  dark = false,
}: {
  label: string;
  className?: string;
  dark?: boolean;
}) {
  const { lang } = useLanguage();
  return (
    <div
      className={`${dark ? 'ph-image--dark text-paper/60' : 'ph-image text-ink/70'} relative flex items-end p-4 ${className}`}
      role="img"
      aria-label={label}
    >
      <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em]">
        <span className="text-clay">{lang === 'cs' ? 'Doplnit foto' : 'Photo to do'}</span> · {label}
      </span>
    </div>
  );
}
