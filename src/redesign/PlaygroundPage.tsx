import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight, Minus, Play, Plus, LocateFixed } from 'lucide-react';
import { useRouter } from '../router';
import { useLanguage } from '../i18n/LanguageContext';
import { fixCzechTypography } from '../utils/czechTypography';
import { PLAY_ITEMS, PLAYGROUND_COPY, type PlayItem } from './playground';
import { ProjectPeek, type PeekItem } from './ProjectPeek';

const MIN = 0.2;
const MAX = 2.5;
const GRID = 32;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * Playground: nekonečné plátno jako ve Figmě.
 * Myš: tažení posouvá, kolečko posouvá, Ctrl/⌘ + kolečko (nebo gesto na touchpadu) přibližuje.
 * Dotyk: jeden prst posouvá, dva prsty přibližují. Klávesnice: šipky, + / −, 0.
 * Pohyb běží přes motion values (bez re-renderu Reactu na každý snímek).
 */
export default function PlaygroundPage() {
  const { lang } = useLanguage();
  const c = PLAYGROUND_COPY[lang];
  const reduce = useReducedMotion();
  const { navigate } = useRouter();

  const viewport = useRef<HTMLDivElement>(null);
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const scale = useMotionValue(1);
  const [ready, setReady] = useState(false);
  const [touch, setTouch] = useState(false);
  const dragged = useRef(false);

  // mřížka teček, která se posouvá a zvětšuje s plátnem
  const gridSize = useTransform(scale, (s) => `${GRID * s}px ${GRID * s}px`);
  const gridPos = useMotionTemplate`${tx}px ${ty}px`;

  useEffect(() => {
    document.title = lang === 'cs' ? 'Playground · Přemysl Horák' : 'Playground · Přemysl Horák';
  }, [lang]);

  const home = useCallback(() => {
    const el = viewport.current;
    if (!el) return { x: 0, y: 0, s: 1 };
    const w = el.clientWidth;
    const h = el.clientHeight;
    const s = w < 640 ? 0.38 : w < 1024 ? 0.5 : 0.62;
    // střed plátna trochu doprava a dolů, ať titulek vlevo nahoře nic nezakrývá
    return { x: w / 2 + (w < 640 ? 0 : w * 0.08), y: h / 2 + (w < 640 ? 70 : 60), s };
  }, []);

  useEffect(() => {
    const p = home();
    tx.set(p.x);
    ty.set(p.y);
    scale.set(p.s);
    setTouch(window.matchMedia('(pointer: coarse)').matches);
    setReady(true);
  }, [home, tx, ty, scale]);

  const zoomAt = useCallback(
    (cx: number, cy: number, next: number, smooth = false) => {
      const s = scale.get();
      const n = clamp(next, MIN, MAX);
      const nx = cx - (cx - tx.get()) * (n / s);
      const ny = cy - (cy - ty.get()) * (n / s);
      if (smooth && !reduce) {
        const opts = { type: 'spring' as const, stiffness: 260, damping: 32 };
        animate(scale, n, opts);
        animate(tx, nx, opts);
        animate(ty, ny, opts);
      } else {
        scale.set(n);
        tx.set(nx);
        ty.set(ny);
      }
    },
    [scale, tx, ty, reduce],
  );

  const reset = useCallback(() => {
    const p = home();
    const opts = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 180, damping: 28 };
    animate(tx, p.x, opts);
    animate(ty, p.y, opts);
    animate(scale, p.s, opts);
  }, [home, tx, ty, scale, reduce]);

  const zoomCenter = useCallback(
    (factor: number) => {
      const el = viewport.current;
      if (!el) return;
      zoomAt(el.clientWidth / 2, el.clientHeight / 2, scale.get() * factor, true);
    },
    [zoomAt, scale],
  );

  // kolečko / touchpad (nativní listener kvůli preventDefault a odstínění Lenisu)
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const r = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) {
        zoomAt(e.clientX - r.left, e.clientY - r.top, scale.get() * Math.exp(-clamp(e.deltaY, -60, 60) * 0.0045));
      } else {
        tx.set(tx.get() - e.deltaX);
        ty.set(ty.get() - e.deltaY);
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomAt, scale, tx, ty]);

  // tažení jedním prstem / myší, přiblížení dvěma prsty
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const start = useRef<{ x: number; y: number; tx: number; ty: number; dist: number; s: number; mx: number; my: number } | null>(null);

  const snapshot = () => {
    const pts = [...pointers.current.values()];
    const el = viewport.current!;
    const r = el.getBoundingClientRect();
    const mx = pts.reduce((a, p) => a + p.x, 0) / pts.length - r.left;
    const my = pts.reduce((a, p) => a + p.y, 0) / pts.length - r.top;
    const dist = pts.length > 1 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) : 0;
    start.current = { x: mx, y: my, tx: tx.get(), ty: ty.get(), dist, s: scale.get(), mx, my };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    dragged.current = false;
    snapshot();
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId) || !start.current) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...pointers.current.values()];
    const el = viewport.current!;
    const r = el.getBoundingClientRect();
    const mx = pts.reduce((a, p) => a + p.x, 0) / pts.length - r.left;
    const my = pts.reduce((a, p) => a + p.y, 0) / pts.length - r.top;
    const st = start.current;
    if (!dragged.current && Math.hypot(mx - st.x, my - st.y) > 5) {
      dragged.current = true;
      el.setPointerCapture(e.pointerId);
    }
    if (!dragged.current && pts.length < 2) return;
    if (pts.length > 1 && st.dist > 0) {
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const n = clamp(st.s * (dist / st.dist), MIN, MAX);
      // bod pod středem prstů zůstává pod prsty
      const wx = (st.mx - st.tx) / st.s;
      const wy = (st.my - st.ty) / st.s;
      scale.set(n);
      tx.set(mx - wx * n);
      ty.set(my - wy * n);
    } else {
      tx.set(st.tx + (mx - st.x));
      ty.set(st.ty + (my - st.y));
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size > 0) snapshot();
    else start.current = null;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = 80;
    if (e.key === 'ArrowLeft') tx.set(tx.get() + step);
    else if (e.key === 'ArrowRight') tx.set(tx.get() - step);
    else if (e.key === 'ArrowUp') ty.set(ty.get() + step);
    else if (e.key === 'ArrowDown') ty.set(ty.get() - step);
    else if (e.key === '+' || e.key === '=') zoomCenter(1.25);
    else if (e.key === '-') zoomCenter(0.8);
    else if (e.key === '0') reset();
    else return;
    e.preventDefault();
  };

  const openItem = (it: PlayItem) => {
    if (dragged.current) return;
    if ('to' in it && it.to) navigate(it.to);
    // odkaz ven (Behance) se neotevře hned: nejdřív náhled na webu, odkaz je v něm
    else if (it.type === 'image' && (it.href || it.story))
      setPeek({ title: it.title, image: it.src, meta: it.note, url: it.href, story: it.story?.[lang], gallery: it.gallery });
  };
  const [peek, setPeek] = useState<PeekItem | null>(null);
  const closePeek = useCallback(() => setPeek(null), []);

  return (
    <section className="relative h-[100svh] overflow-hidden bg-paper-deep select-none">
      <motion.div
        ref={viewport}
        data-lenis-prevent
        tabIndex={0}
        role="application"
        aria-label={`${c.title}. ${touch ? c.hintTouch : c.hintDesktop}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className="absolute inset-0 cursor-grab active:cursor-grabbing touch-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-clay"
        style={{
          backgroundImage: 'radial-gradient(circle, color-mix(in srgb, var(--color-ink) 16%, transparent) 1.2px, transparent 1.4px)',
          backgroundSize: gridSize,
          backgroundPosition: gridPos,
        }}
      >
        <motion.div className="absolute left-0 top-0 origin-top-left will-change-transform" style={{ x: tx, y: ty, scale }}>
          {ready &&
            PLAY_ITEMS.map((it, i) => (
              <Item key={it.id} item={it} index={i} reduce={!!reduce} lang={lang} openLabel={c.open} playLabel={c.play} onOpen={() => openItem(it)} wasDrag={() => dragged.current} />
            ))}
        </motion.div>
      </motion.div>

      {/* Titulek */}
      <div className="pointer-events-none absolute left-3 sm:left-5 lg:left-9 top-20 sm:top-24 max-w-md rounded-2xl bg-paper-deep/85 p-3 sm:p-4 backdrop-blur-sm">
        <h1 className="font-display text-6xl sm:text-8xl leading-[0.9]">{c.title}</h1>
        <p className="mt-4 text-base sm:text-lg leading-snug text-ink/80">{lang === 'cs' ? fixCzechTypography(c.lead) : c.lead}</p>
      </div>

      {/* Nápověda a ovládání */}
      <p className="pointer-events-none absolute left-5 sm:left-8 lg:left-12 bottom-20 sm:bottom-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
        {touch ? c.hintTouch : c.hintDesktop}
      </p>
      <div className="absolute right-5 sm:right-8 lg:right-12 bottom-5 flex items-center gap-1 rounded-full bg-paper/90 p-1 shadow-lg backdrop-blur">
        <CtlButton label={c.zoomOut} onClick={() => zoomCenter(0.8)}>
          <Minus className="h-4 w-4" aria-hidden />
        </CtlButton>
        <ZoomReadout scale={scale} />
        <CtlButton label={c.zoomIn} onClick={() => zoomCenter(1.25)}>
          <Plus className="h-4 w-4" aria-hidden />
        </CtlButton>
        <CtlButton label={c.reset} onClick={reset}>
          <LocateFixed className="h-4 w-4" aria-hidden />
        </CtlButton>
      </div>
      <ProjectPeek item={peek} onClose={closePeek} />
    </section>
  );
}

function CtlButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-ink hover:text-paper transition-colors"
    >
      {children}
    </button>
  );
}

function ZoomReadout({ scale }: { scale: MotionValue<number> }) {
  const text = useTransform(scale, (s) => `${Math.round(s * 100)} %`);
  return <motion.span className="w-14 text-center font-mono text-[11px] tabular-nums text-ink/80">{text}</motion.span>;
}

function Item({
  item,
  index,
  reduce,
  lang,
  openLabel,
  playLabel,
  onOpen,
  wasDrag,
}: {
  key?: React.Key;
  item: PlayItem;
  index: number;
  reduce: boolean;
  lang: 'cs' | 'en';
  openLabel: string;
  playLabel: string;
  onOpen: () => void;
  wasDrag: () => boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const clickable = ('to' in item && !!item.to) || ('href' in item && !!item.href) || ('story' in item && !!item.story);
  const rot = item.rotate ?? 0;

  const wrap = {
    initial: reduce ? false : { opacity: 0, scale: 0.85 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.7, delay: 0.15 + index * 0.05, ease: [0.16, 1, 0.3, 1] as const },
  };
  const pos: React.CSSProperties = {
    position: 'absolute',
    left: item.x,
    top: item.y,
    width: item.w,
    translate: '-50% -50%',
  };

  if (item.type === 'note') {
    const tone =
      item.tone === 'clay' ? 'bg-clay text-paper' : item.tone === 'moss' ? 'bg-moss text-paper' : 'bg-paper text-ink';
    const text = lang === 'cs' ? fixCzechTypography(item.text.cs) : item.text.en;
    return (
      <motion.div {...wrap} style={pos}>
        <div className={`rounded-sm p-6 shadow-[0_12px_30px_-12px_rgba(22,21,17,0.45)] ${tone}`} style={{ rotate: `${rot}deg` }}>
          <p className="font-display text-2xl leading-snug">{text}</p>
        </div>
      </motion.div>
    );
  }

  const toggleVideo = (play: boolean) => {
    const v = videoRef.current;
    if (!v) return;
    if (play) v.play().then(() => setPlaying(true), () => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <motion.div {...wrap} style={pos}>
      <figure
        className={`group rounded-[3px] bg-paper p-2.5 pb-3 shadow-[0_14px_40px_-16px_rgba(22,21,17,0.5)] transition-[rotate,scale,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] hover:rotate-0 hover:shadow-[0_24px_60px_-20px_rgba(22,21,17,0.55)] ${
          clickable ? 'cursor-pointer' : ''
        }`}
        style={{ rotate: `${rot}deg` }}
        // u karty s hover obrázkem (mrknutí) velký kurzor nepoužít, zakryl by ho
        data-cursor={clickable && !('hoverSrc' in item && item.hoverSrc) ? openLabel : undefined}
        onClick={clickable ? onOpen : item.type === 'video' ? () => !wasDrag() && toggleVideo(!playing) : undefined}
        onPointerEnter={item.type === 'video' ? (e) => e.pointerType === 'mouse' && toggleVideo(true) : undefined}
        onPointerLeave={item.type === 'video' ? (e) => e.pointerType === 'mouse' && toggleVideo(false) : undefined}
      >
        <div className="relative overflow-hidden bg-paper-deep" style={{ aspectRatio: `${item.w} / ${item.h}` }}>
          {item.type === 'image' ? (
            <>
              <img src={item.src} alt={item.title} loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" />
              {item.hoverSrc && (
                <img
                  src={item.hoverSrc}
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-75 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <>
              <video
                ref={videoRef}
                src={item.src}
                poster={item.poster}
                muted
                loop
                playsInline
                preload="none"
                aria-label={item.title}
                className="h-full w-full object-cover"
              />
              {!playing && (
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-paper/90 text-ink shadow-lg">
                    <Play className="h-5 w-5 translate-x-[1px]" aria-label={playLabel} />
                  </span>
                </span>
              )}
            </>
          )}
        </div>
        <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 px-0.5">
          <span className="font-display text-lg leading-tight">{item.title}</span>
          {item.note && <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/70 text-right">{item.note}</span>}
          {clickable && <ArrowUpRight className="h-4 w-4 shrink-0 text-clay" aria-hidden />}
        </figcaption>
      </figure>
    </motion.div>
  );
}
