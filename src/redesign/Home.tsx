import React, { Suspense, lazy, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../router';
import { useLanguage } from '../i18n/LanguageContext';
import { PROJECTS, getProjectImageSrcSet, type Project } from '../shared/data';
import { NOTES, NOTES_COPY, formatNoteDate } from './notes';
import { SITE_CONTENT, PHOTO_SERIES, stripPlaceholder, type CategoryId } from './content';
import { EASE, FadeUp, ImagePlaceholder, Label, MaskLines, Txt } from './ui';
import { ContactSection } from './Contact';

const Scene3D = lazy(() => import('./Scene3D'));
import { scrollToId } from './scroll';
import { introDelay } from './Intro';

const PAD = 'px-5 sm:px-8 lg:px-12';

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function LocalClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Prague' });
  return <span>{time} CET</span>;
}

function Hero() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].hero;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-12%']);
  const d = introDelay();

  return (
    <section ref={ref} id="top" className={`relative min-h-[100svh] flex flex-col ${PAD} pt-24 sm:pt-28 pb-6 sm:pb-8 overflow-hidden`}>
      <motion.div
        className="flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: d + 0.6 }}
      >
        <Label>{c.eyebrow}</Label>
        <p className="text-right hidden sm:block">
          {c.location}
          <br />
          <LocalClock />
        </p>
      </motion.div>

      <div className="relative flex-1 flex flex-col justify-center py-10 sm:py-6">
        <motion.h1 style={{ y: nameY }} className="relative z-10 font-display leading-[0.86] text-[clamp(4.2rem,19vw,19rem)]">
          <MaskLines
            immediate
            delay={d}
            lines={[
              <span key="f">{c.firstName}</span>,
              <span key="l" className="block text-right sm:pr-[4vw]">
                <span className="text-moss">{c.lastName}</span>
                <span className="text-clay">.</span>
              </span>,
            ]}
          />
        </motion.h1>

        {/* Portrét mezi řádky jména */}
        <motion.div
          className="absolute left-[44%] sm:left-[50%] top-1/2 -translate-y-1/2 w-[40vw] sm:w-[26vw] max-w-[400px] aspect-[4/5] overflow-hidden z-0 [mask-image:linear-gradient(to_bottom,#000_38%,rgba(0,0,0,0.22)_72%,rgba(0,0,0,0.12))]"
          initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.4, ease: EASE, delay: d + 0.25 }}
        >
          <motion.img
            style={{ y: portraitY }}
            src="/images/projects/FOTKA-960.webp"
            srcSet="/images/projects/FOTKA-640.webp 640w, /images/projects/FOTKA-960.webp 960w"
            sizes="(min-width: 640px) 22vw, 34vw"
            alt={c.portraitAlt}
            width={960}
            height={720}
            fetchPriority="high"
            className="h-[115%] w-full object-cover object-[50%_20%] mix-blend-multiply grayscale contrast-[0.9] brightness-[1.12]"
          />
        </motion.div>
      </div>

      <div className="grid gap-8 sm:grid-cols-12 items-end">
        <motion.p
          className="sm:col-span-6 lg:col-span-5 text-lg sm:text-xl leading-snug text-ink/85"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: d + 0.7 }}
        >
          <Txt>{c.lead}</Txt>
        </motion.p>
        <motion.ul
          className="sm:col-span-4 sm:col-start-9 font-mono text-[11px] uppercase tracking-[0.18em] space-y-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: d + 0.9 }}
        >
          {c.roles.map((r, i) => (
            <li key={r} className="flex gap-3 border-b border-ink/15 pb-1.5">
              <span className="text-ink/60">0{i + 1}</span>
              {r}
            </li>
          ))}
        </motion.ul>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToId('about')}
        className="mt-8 self-start font-mono text-[11px] uppercase tracking-[0.18em] flex items-center gap-3 group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d + 1.1 }}
      >
        <span className="relative block h-8 w-px bg-ink/20 overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-ink animate-[scrollhint_1.8s_ease-in-out_infinite]" />
        </span>
        {c.scroll}
      </motion.button>
      <style>{`@keyframes scrollhint{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}

function Marquee() {
  const { lang } = useLanguage();
  const roles = SITE_CONTENT[lang].hero.roles;
  const row = [...roles, ...roles];
  return (
    <div className="border-y border-ink/15 py-5 sm:py-7 overflow-hidden select-none" aria-hidden>
      <div className="marquee-track flex w-max whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex">
            {row.map((r, i) => (
              <span key={`${k}-${i}`} className="font-display text-4xl sm:text-6xl lg:text-7xl px-6 sm:px-10 flex items-center gap-6 sm:gap-10">
                <span className={i % 2 ? 'text-moss' : ''}>{r}</span>
                <span className="text-clay text-2xl sm:text-4xl">✺</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* O mně                                                               */
/* ------------------------------------------------------------------ */

function Word({ word, progress, range }: { key?: React.Key; word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{' '}
    </>
  );
}

function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  if (reduce) return <p className="font-display text-[clamp(1.9rem,4.6vw,4.4rem)] leading-[1.08]">{text}</p>;
  return (
    <p ref={ref} className="font-display text-[clamp(1.9rem,4.6vw,4.4rem)] leading-[1.08]">
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

function About() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].about;
  return (
    <section id="about" className={`${PAD} py-24 sm:py-36 lg:py-44`}>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Label>{c.label}</Label>
        </div>
        <div className="lg:col-span-9">
          <ScrollWords text={c.statement} />
          <div className="mt-16 sm:mt-24 grid gap-12 md:grid-cols-2">
            <div className="space-y-5 text-lg leading-relaxed text-ink/80 max-w-prose">
              {c.body.map((p, i) => (
                <FadeUp key={i} delay={i * 0.1}>
                  <p>
                    <Txt>{p}</Txt>
                  </p>
                </FadeUp>
              ))}
            </div>
            <dl className="border-t border-ink/20">
              {c.facts.map((f, i) => (
                <FadeUp key={f.k} delay={i * 0.06} y={16} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/20 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60 pt-1">{f.k}</dt>
                  <dd className="text-base sm:text-lg">
                    <Txt>{f.v}</Txt>
                  </dd>
                </FadeUp>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

type Filter = 'all' | CategoryId;
const CATEGORY_ORDER: CategoryId[] = ['ux', 'grafika', 'vyvoj', 'foto', 'video'];

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setFine(mq.matches);
    const on = () => setFine(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return fine;
}

function projectThumb(p: Project) {
  return p.thumbImage ?? p.image;
}

function Work() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].work;
  const [filter, setFilter] = useState<Filter>('all');
  const [hovered, setHovered] = useState<string | null>(null);
  const fine = useFinePointer();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 220, damping: 26, mass: 0.6 });

  const counts = useMemo(() => {
    const res: Record<Filter, number> = { all: PROJECTS.length + c.extra.length, ux: 0, grafika: 0, vyvoj: 0, foto: 0, video: 0 };
    for (const p of PROJECTS) for (const cat of p.categories) res[cat]++;
    for (const e of c.extra) res[e.category]++;
    res.foto += c.photos.length;
    res.all += c.photos.length;
    res.grafika += c.dtp.length;
    res.video += c.videos.length;
    res.all += c.videos.length;
    res.all += c.dtp.length;
    return res;
  }, [c]);

  const projects = PROJECTS.filter((p) => filter === 'all' || p.categories.includes(filter));
  const extras = c.extra.filter((e) => filter === 'all' || e.category === filter);
  const showPhotos = filter === 'all' || filter === 'foto';
  const showDtp = filter === 'all' || filter === 'grafika';
  const showVideo = filter === 'all' || filter === 'video';

  const catLabel = (id: CategoryId) => c.categories[id].title;

  return (
    <section
      id="work"
      className={`${PAD} pt-24 sm:pt-32 pb-24 sm:pb-36 relative`}
      onMouseMove={(e) => {
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
    >
      <div className="grid gap-8 lg:grid-cols-12 items-end">
        <div className="lg:col-span-8">
          <Label className="mb-8">{c.label}</Label>
          <h2 className="font-display text-[clamp(3.2rem,11vw,10rem)] leading-[0.9]">
            <MaskLines lines={[c.title.split(' ')[0], <span key="b" className="text-moss">{c.title.split(' ').slice(1).join(' ')}</span>]} />
          </h2>
        </div>
        <FadeUp className="lg:col-span-4 text-lg text-ink/75 max-w-md">
          <p>
            <Txt>{c.intro}</Txt>
          </p>
        </FadeUp>
      </div>

      {/* Filtr kategorií */}
      <div
        role="tablist"
        aria-label={lang === 'cs' ? 'Kategorie portfolia' : 'Portfolio categories'}
        className="mt-14 sm:mt-20 flex flex-wrap gap-2 sm:gap-3"
      >
        {(['all', ...CATEGORY_ORDER] as Filter[]).map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={`relative rounded-full border px-4 sm:px-5 py-2.5 text-sm sm:text-[15px] transition-colors duration-300 ${
                active ? 'border-ink text-paper' : 'border-ink/25 hover:border-ink'
              }`}
            >
              {active && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.5, ease: EASE }} />}
              <span className="relative">
                {f === 'all' ? c.all : catLabel(f)}
                <sup className="ml-1 font-mono text-[10px] opacity-60">{counts[f]}</sup>
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {filter !== 'all' && (
          <motion.p
            key={filter}
            className="mt-6 text-ink/70 max-w-xl"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {c.categories[filter].text}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Seznam projektů */}
      <ul className="mt-10 border-t border-ink/20" onMouseLeave={() => setHovered(null)}>
        <AnimatePresence initial={false}>
          {projects.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="border-b border-ink/20"
            >
              <Link
                to={`/project/${p.slug}`}
                onMouseEnter={() => setHovered(p.slug)}
                onFocus={() => setHovered(p.slug)}
                className="group grid grid-cols-12 items-center gap-x-4 gap-y-4 py-6 sm:py-8 lg:py-10"
              >
                {!fine && (
                  <div className="col-span-12 overflow-hidden rounded-md bg-paper-deep aspect-[16/10]">
                    <img
                      src={projectThumb(p)}
                      srcSet={getProjectImageSrcSet(p, projectThumb(p), p.thumbImageWidth ?? p.imageWidth)}
                      sizes="100vw"
                      alt=""
                      loading="lazy"
                      className={`h-full w-full ${p.thumbObjectFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                    />
                  </div>
                )}
                <span className="col-span-2 sm:col-span-1 font-mono text-xs text-ink/50">{String(i + 1).padStart(2, '0')}</span>
                <span className="col-span-10 sm:col-span-6 font-display text-3xl sm:text-5xl lg:text-6xl leading-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                  {p.title}
                </span>
                <span className="col-span-8 col-start-3 sm:col-start-auto sm:col-span-3 text-sm text-ink/65">
                  {p.categories.map(catLabel).join(' · ')}
                </span>
                <span className="col-span-2 sm:col-span-2 flex items-center justify-end gap-3 font-mono text-xs text-ink/60">
                  {p.year}
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45 group-hover:text-clay" aria-hidden />
                </span>
              </Link>
            </motion.li>
          ))}
          {extras.map((e, i) => (
            <motion.li
              key={e.title}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="border-b border-ink/20"
            >
              <a
                href={e.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => e.image && setHovered(e.title)}
                onFocus={() => e.image && setHovered(e.title)}
                className="group grid grid-cols-12 items-center gap-x-4 gap-y-4 py-6 sm:py-8 lg:py-10"
              >
                {!fine && e.image && (
                  <div className="col-span-12 overflow-hidden rounded-md bg-paper-deep aspect-[808/632]">
                    <img src={e.image} alt="" loading="lazy" width={808} height={632} className="h-full w-full object-cover" />
                  </div>
                )}
                <span className="col-span-2 sm:col-span-1 font-mono text-xs text-ink/50">
                  {String(projects.length + i + 1).padStart(2, '0')}
                </span>
                <span className="col-span-10 sm:col-span-6 font-display text-3xl sm:text-5xl lg:text-6xl leading-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                  <Txt>{e.title}</Txt>
                </span>
                <span className="col-span-8 col-start-3 sm:col-start-auto sm:col-span-3 text-sm text-ink/65">
                  {catLabel(e.category)} · {e.note}
                </span>
                <span className="col-span-2 flex items-center justify-end gap-3 font-mono text-xs text-ink/60">
                  {e.year}
                  <span className="hidden sm:inline text-[10px] tracking-[0.12em] uppercase">Behance</span>
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45 group-hover:text-clay" aria-hidden />
                </span>
                <span className="sr-only">{lang === 'cs' ? '(otevře Behance v novém okně)' : '(opens Behance in a new tab)'}</span>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* Plovoucí náhled při najetí (jen myš) */}
      {fine && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-30 w-[26vw] max-w-[420px] aspect-[4/3] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-md shadow-2xl"
          style={{ x: sx, y: sy }}
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.85 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {PROJECTS.map((p) => (
            <img
              key={p.slug}
              src={projectThumb(p)}
              alt=""
              loading="lazy"
              className={`absolute inset-0 h-full w-full bg-paper-deep transition-opacity duration-300 ${
                p.thumbObjectFit === 'contain' ? 'object-contain' : 'object-cover'
              } ${hovered === p.slug ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
          {c.extra.filter((e) => e.image).map((e) => (
            <img
              key={e.title}
              src={e.image}
              alt=""
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover bg-paper-deep transition-opacity duration-300 ${hovered === e.title ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </motion.div>
      )}

      {/* Grafika a DTP */}
      <AnimatePresence>
        {showDtp && (
          <motion.div
            key="dtp"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-20 sm:mt-28"
          >
            <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
              <h3 className="font-display text-4xl sm:text-6xl">
                <span className="text-clay">{c.dtpTitle}</span>
              </h3>
              <p className="max-w-md text-ink/75">
                <Txt>{c.dtpText}</Txt>
              </p>
            </div>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 sm:gap-5 [&>*]:mb-6 sm:[&>*]:mb-8">
              {c.dtp.map((d, i) => (
                <FadeUp key={d.src} delay={(i % 3) * 0.08} y={24}>
                  <figure className="group break-inside-avoid">
                    <div className="overflow-hidden rounded-md bg-paper-deep">
                      <img
                        src={`${d.src}-700.webp`}
                        srcSet={`${d.src}-700.webp 700w, ${d.src}.webp 1400w`}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        width={d.w}
                        height={d.h}
                        loading="lazy"
                        alt={`${d.title}: ${d.note}`}
                        className="block w-full h-auto transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                      <span>
                        <span className="font-display text-xl sm:text-2xl leading-tight">{d.title}</span>
                        <span className="block text-sm text-ink/65">{d.note}</span>
                      </span>
                      <span className="font-mono text-xs text-ink/60">{d.year}</span>
                    </figcaption>
                  </figure>
                </FadeUp>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            key="video"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-20 sm:mt-28"
          >
            <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
              <h3 className="font-display text-4xl sm:text-6xl">
                <span className="text-clay">{c.videoTitle}</span>
              </h3>
              <p className="max-w-md text-ink/75">
                <Txt>{c.videoText}</Txt>
              </p>
            </div>
            <div className="grid gap-10">
              {c.videos.map((v) => (
                <figure key={v.src}>
                  <div className="overflow-hidden rounded-md bg-ink">
                    <video
                      src={v.src}
                      poster={v.poster}
                      controls
                      preload="none"
                      playsInline
                      width={1920}
                      height={1080}
                      className="block w-full h-auto aspect-video"
                      aria-label={v.title}
                    />
                  </div>
                  <figcaption className="mt-4 grid gap-3 sm:grid-cols-12 sm:items-baseline">
                    <span className="sm:col-span-5 font-display text-2xl sm:text-3xl leading-tight">{v.title}</span>
                    <span className="sm:col-span-5 text-ink/70">{v.note}</span>
                    <span className="sm:col-span-2 flex items-center justify-end gap-4 font-mono text-xs text-ink/60">
                      {v.year}
                      {v.link && (
                        <Link to={v.link} className="group inline-flex items-center gap-1 uppercase tracking-[0.12em] text-ink">
                          <span className="link-line pb-0.5">{c.videoLinkLabel}</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
                        </Link>
                      )}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fotografie */}
      <AnimatePresence>
        {showPhotos && (
          <motion.div
            key="photos"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-20 sm:mt-28"
          >
            <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
              <h3 className="font-display text-4xl sm:text-6xl">
                <span className="text-moss">{c.photoTitle}</span>
              </h3>
              <p className="max-w-md text-ink/75">
                <Txt>{c.photoText}</Txt>
              </p>
            </div>
            <div className="columns-2 md:columns-3 gap-3 sm:gap-5 [&>*]:mb-3 sm:[&>*]:mb-5">
              {c.photos.map((ph, i) => (
                <FadeUp key={ph.src} delay={(i % 3) * 0.08} y={24}>
                  <figure className="group relative overflow-hidden rounded-md bg-paper-deep">
                    <img
                      src={`${ph.src}-700.webp`}
                      srcSet={`${ph.src}-700.webp 700w, ${ph.src}.webp 1400w`}
                      sizes="(min-width: 768px) 33vw, 50vw"
                      width={ph.w}
                      height={ph.h}
                      loading="lazy"
                      alt={`${PHOTO_SERIES[ph.series].title}, ${lang === 'cs' ? 'fotografie' : 'photo'} ${i + 1}`}
                      className="block w-full h-auto grayscale transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                    <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-3 font-mono text-[10px] uppercase tracking-[0.16em] text-paper bg-gradient-to-t from-ink/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {PHOTO_SERIES[ph.series].title} · {PHOTO_SERIES[ph.series].year}
                    </figcaption>
                  </figure>
                </FadeUp>
              ))}
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60 flex flex-wrap gap-x-6 gap-y-2">
              <span>{c.seriesLabel}:</span>
              {Object.values(PHOTO_SERIES).map((se) => (
                <a key={se.url} href={se.url} target="_blank" rel="noopener noreferrer" className="link-line pb-0.5 text-ink">
                  {se.title} ↗
                </a>
              ))}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Minulost: charita (horizontální scroll na desktopu)                 */
/* ------------------------------------------------------------------ */

function Past() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].past;
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [horizontal, setHorizontal] = useState(false);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const measure = () => {
      const on = mq.matches && !reduce;
      setHorizontal(on);
      const track = trackRef.current;
      if (track && on) setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const distanceMV = useMotionValue(0);
  useEffect(() => distanceMV.set(horizontal ? distance : 0), [distance, horizontal, distanceMV]);
  const x = useTransform([scrollYProgress, distanceMV] as MotionValue<number>[], ([p, d]: number[]) => -p * d);
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const panels = (
    <>
      <div className="shrink-0 lg:w-[46vw] flex flex-col justify-between gap-10 lg:pr-[6vw]">
        <Label className="text-paper/70">{c.label}</Label>
        <div>
          <h2 className="font-display text-[clamp(3.2rem,9vw,9rem)] leading-[0.9]">
            <MaskLines lines={[c.title.split(' ').slice(0, 1).join(' '), <span key="t" className="text-clay">{c.title.split(' ').slice(1).join(' ')}</span>]} />
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-paper/80 max-w-md">
            <Txt>{c.intro}</Txt>
          </p>
        </div>
      </div>
      {c.items.map((item, i) => (
        <article key={i} className="shrink-0 lg:w-[34vw] flex flex-col gap-6 lg:border-l border-paper/15 lg:pl-10 lg:pr-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">
            <span className="text-clay mr-3">0{i + 1}</span>
            <Txt>{item.period}</Txt>
          </p>
          {item.image ? (
            <div className="w-full aspect-[4/3] overflow-hidden rounded-md bg-[#24221c]">
              <img src={item.image} alt={stripPlaceholder(item.title)} loading="lazy" className={`h-full w-full object-cover ${item.image.includes("/photos/") ? "grayscale" : ""}`} />
            </div>
          ) : (
            <ImagePlaceholder dark label={lang === 'cs' ? `Fotka z charity ${i + 1}` : `Charity photo ${i + 1}`} className="w-full aspect-[4/3] rounded-md" />
          )}
          <h3 className="font-display text-3xl sm:text-4xl leading-tight">
            <Txt>{item.title}</Txt>
          </h3>
          <p className="text-paper/75 leading-relaxed">
            <Txt>{item.text}</Txt>
          </p>
          {item.link && (
            <Link to={item.link.to} className="group inline-flex items-center gap-2 self-start font-mono text-[11px] uppercase tracking-[0.18em] text-clay">
              <span className="link-line pb-0.5">{item.link.label}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
            </Link>
          )}
        </article>
      ))}
      <div className="shrink-0 lg:w-[40vw] flex items-center lg:pl-10">
        <blockquote className="font-display serif-italic text-[clamp(2rem,4vw,3.6rem)] leading-[1.1] text-paper">
          <span className="text-clay">“</span>
          <Txt>{c.quote}</Txt>
          <span className="text-clay">”</span>
        </blockquote>
      </div>
    </>
  );

  return (
    <section
      id="past"
      ref={ref}
      className="bg-ink text-paper relative"
      style={horizontal ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className={horizontal ? 'sticky top-0 h-screen overflow-hidden flex flex-col' : ''}>
        <motion.div
          ref={trackRef}
          style={horizontal ? { x } : undefined}
          className={horizontal ? `flex flex-1 items-stretch ${PAD} pt-28 pb-16 w-max` : `flex flex-col gap-16 sm:gap-20 ${PAD} py-24 sm:py-32`}
        >
          {panels}
        </motion.div>
        {horizontal && (
          <div className={`${PAD} pb-8`}>
            <div className="h-px bg-paper/15 relative">
              <motion.div className="absolute inset-y-0 left-0 bg-clay" style={{ width: bar }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Současnost: Flora Olomouc                                           */
/* ------------------------------------------------------------------ */

type VisualItem = { title: string; note: string; poster: string; video?: string; interactive?: boolean };
type VisualLabels = { play: string; explore: string; exploreHint: string; reset: string };

function VisualCard({ item, labels }: { key?: React.Key; item: VisualItem; labels: VisualLabels }) {
  const [playing, setPlaying] = useState(false);
  const playLabel = item.interactive ? labels.explore : labels.play;
  return (
    <figure>
      <div className="relative overflow-hidden rounded-md bg-paper-deep aspect-video">
        {item.interactive && playing ? (
          <Suspense fallback={null}>
            <Scene3D hint={labels.exploreHint} resetLabel={labels.reset} title={item.title} />
          </Suspense>
        ) : item.video && playing ? (
          <video
            src={item.video}
            poster={item.poster}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            controls
            playsInline
            muted
            loop
          />
        ) : (
          <>
            <img src={item.poster} alt={item.title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            {(item.video || item.interactive) && (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 flex items-center justify-center bg-ink/10 hover:bg-ink/20 transition-colors"
                aria-label={`${playLabel}: ${item.title}`}
              >
                <span className="flex h-20 min-w-20 px-4 items-center justify-center rounded-full bg-paper/90 text-ink font-mono text-[11px] uppercase tracking-[0.18em] transition-transform group-hover:scale-105">
                  {playLabel}
                </span>
              </button>
            )}
          </>
        )}
      </div>
      <figcaption className="mt-4">
        <p className="font-display text-2xl">{item.title}</p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">{item.note}</p>
      </figcaption>
    </figure>
  );
}

function Present() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].present;
  const imgRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'center center'] });
  const inset = useTransform(scrollYProgress, [0, 1], reduce ? ['inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] : ['inset(12% 18% 12% 18%)', 'inset(0% 0% 0% 0%)']);

  return (
    <section id="present" className={`${PAD} py-24 sm:py-36 lg:py-44`}>
      <Label className="mb-10">{c.label}</Label>
      <h2 className="font-display text-[clamp(3rem,10.5vw,10rem)] leading-[0.9]">
        <MaskLines lines={[c.role, <span key="p" className="text-moss text-[0.55em] leading-[1.1] block mt-3">{c.place}</span>]} />
      </h2>

      <motion.div ref={imgRef} style={{ clipPath: inset }} className="mt-14 sm:mt-20">
        <img
          src="/images/flora/hala-ples.webp"
          srcSet="/images/flora/hala-ples-800.webp 800w, /images/flora/hala-ples.webp 1600w, /images/flora/hala-ples-2400.webp 2400w"
          sizes="100vw"
          alt={c.imageAlt}
          loading="lazy"
          decoding="async"
          className="w-full aspect-[4/3] sm:aspect-[21/9] object-cover rounded-md"
        />
      </motion.div>

      <div className="mt-16 sm:mt-24 grid gap-14 lg:grid-cols-12">
        <FadeUp className="lg:col-span-5">
          <p className="text-xl sm:text-2xl leading-snug">
            <Txt>{c.intro}</Txt>
          </p>
        </FadeUp>
        <ol className="lg:col-span-6 lg:col-start-7 border-t border-ink/20">
          {c.duties.map((d, i) => (
            <li key={i} className="border-b border-ink/20">
              <FadeUp delay={i * 0.06} y={16} className="flex gap-6 py-5 text-lg">
                <span className="font-mono text-xs text-clay pt-1.5">0{i + 1}</span>
                <Txt>{d}</Txt>
              </FadeUp>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-20 sm:mt-28 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 border-t border-ink/20 pt-10">
        {c.stats.map((s, i) => (
          <FadeUp key={i} delay={i * 0.08}>
            <p className="font-display text-6xl sm:text-7xl lg:text-8xl leading-none">
              <Txt>{s.value}</Txt>
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">{s.label}</p>
          </FadeUp>
        ))}
      </div>

      <div className="mt-20 sm:mt-28 border-t border-ink/20 pt-10">
        <div className="grid gap-6 lg:grid-cols-12 mb-10 sm:mb-14">
          <div className="lg:col-span-5">
            <Label className="mb-5">{c.gallery.label}</Label>
            <h3 className="font-display text-4xl sm:text-6xl leading-[0.95]">{c.gallery.title}</h3>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 self-end text-lg leading-relaxed text-ink/75">
            <Txt>{c.gallery.text}</Txt>
          </p>
        </div>
        <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4">
          {c.gallery.photos.map((ph, i) => (
            <FadeUp key={ph.src} delay={(i % 4) * 0.06}>
              <figure>
                <div className="overflow-hidden rounded-md bg-paper-deep aspect-[4/3]">
                  <img
                    src={`${ph.src}-800.webp`}
                    srcSet={`${ph.src}-800.webp 800w, ${ph.src}.webp 1600w`}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    alt={ph.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-ink/60">{ph.caption}</figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
      </div>

      <FadeUp className="mt-20 sm:mt-28">
        <Link
          to={c.caseStudy.to}
          className="group grid gap-8 lg:grid-cols-12 items-center border-t border-ink/20 pt-10"
        >
          <div className="lg:col-span-7 overflow-hidden rounded-md bg-paper-deep">
            <img
              src={c.caseStudy.image}
              alt={c.caseStudy.imageAlt}
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="w-full h-auto transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="lg:col-span-5">
            <Label className="mb-5">{c.caseStudy.label}</Label>
            <h3 className="font-display text-4xl sm:text-6xl leading-[0.95]">{c.caseStudy.title}</h3>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              <Txt>{c.caseStudy.text}</Txt>
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] link-line">
              {c.caseStudy.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </span>
          </div>
        </Link>
      </FadeUp>

      <div className="mt-20 sm:mt-28 border-t border-ink/20 pt-10">
        <div className="grid gap-6 lg:grid-cols-12 mb-10 sm:mb-14">
          <div className="lg:col-span-5">
            <Label className="mb-5">{c.visuals.label}</Label>
            <h3 className="font-display text-4xl sm:text-6xl leading-[0.95]">{c.visuals.title}</h3>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 self-end text-lg leading-relaxed text-ink/75">
            <Txt>{c.visuals.text}</Txt>
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {c.visuals.items.map((v, i) => (
            <FadeUp key={v.poster} delay={i * 0.08} className={i === 0 ? 'md:col-span-2' : undefined}>
              <VisualCard item={v} labels={c.visuals} />
            </FadeUp>
          ))}
        </div>
      </div>

      <FadeUp className="mt-20 sm:mt-28 rounded-md bg-moss text-paper p-8 sm:p-12 lg:p-16 grid gap-6 lg:grid-cols-12">
        <h3 className="lg:col-span-5 font-display text-3xl sm:text-5xl leading-[1.05]">
          {c.bridgeTitle}
        </h3>
        <p className="lg:col-span-6 lg:col-start-7 text-lg leading-relaxed text-paper/85">
          <Txt>{c.bridge}</Txt>
        </p>
      </FadeUp>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function useScrollToHashOnMount() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => {
      if (scrollToId(id, true)) window.history.replaceState(null, '', '/');
    }, 120);
    return () => window.clearTimeout(t);
  }, []);
}

/* ───────────────────────── Zápisky (nejnovější) ───────────────────────── */
function NotesTeaser() {
  const { lang } = useLanguage();
  const c = NOTES_COPY[lang];
  const note = NOTES[lang][0];
  if (!note) return null;
  return (
    <section id="notes" className={`${PAD} py-20 sm:py-28 border-t border-ink/15`}>
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4">
          <Label className="text-ink/70">{c.latest}</Label>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55">
            {formatNoteDate(note.date, lang)} · {note.readMinutes} {c.minutes}
          </p>
        </div>
        <FadeUp className="lg:col-span-8">
          <Link to={`/zapisky/${note.slug}`} className="group block">
            <h2 className="font-display text-4xl sm:text-6xl leading-[1] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
              <Txt>{note.title}</Txt>
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-ink/70 leading-relaxed">
              <Txt>{note.perex}</Txt>
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]">
              {c.read}
              <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </Link>
          <Link to="/zapisky" className="mt-10 inline-block link-line pb-1 text-sm text-ink/70">
            {c.all}
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}

export default function Home() {
  useScrollToHashOnMount();
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Work />
      <Past />
      <Present />
      <NotesTeaser />
      <ContactSection />
    </>
  );
}
