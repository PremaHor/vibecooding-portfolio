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
import { Link, useRouter } from '../router';
import { useLanguage } from '../i18n/LanguageContext';
import { SHOWCASE_PROJECTS as PROJECTS, getProjectImageSrcSet, type Project } from '../shared/data';
import { NOTES, NOTES_COPY, formatNoteDate } from './notes';
import { SITE_CONTENT, PHOTO_SERIES, stripPlaceholder, type CategoryId } from './content';
import { EASE, FadeUp, HighlightTxt, ImagePlaceholder, Label, Magnetic, MaskLines, Txt, useDesktopMotion } from './ui';
import { ContactSection } from './Contact';
import { WorkCard } from './WorkCard';

const Scene3D = lazy(() => import('./Scene3D'));
import { scrollToId, useScrollToHashOnMount } from './scroll';
import { introDelay } from './Intro';

const PAD = 'px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24';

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

/**
 * Mrknutí: přes portrét na chvíli prolne stejnou fotku se zavřeným okem.
 * Druhý snímek se stáhne až po načtení stránky (nezdržuje úvod), mrkne poprvé
 * po intru a pak zhruba každých 7–11 s. Při „omezit pohyb“ se nevykreslí.
 */
function Wink({ delay }: { delay: number }) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    const load = () => {
      const img = new Image();
      img.src = window.innerWidth >= 1024 ? '/images/projects/FOTKA-wink-960.webp' : '/images/projects/FOTKA-wink-640.webp';
      img.decode().then(() => !cancelled && setReady(true), () => {});
    };
    if (document.readyState === 'complete') load();
    else window.addEventListener('load', load, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('load', load);
    };
  }, [reduce]);

  useEffect(() => {
    if (!ready) return;
    let t: number;
    const wink = (wait: number) => {
      t = window.setTimeout(() => {
        if (document.visibilityState === 'visible') {
          setClosed(true);
          window.setTimeout(() => setClosed(false), 320);
        }
        wink(7000 + Math.random() * 4000);
      }, wait);
    };
    wink(Math.max(0, delay * 1000 - performance.now()) + 400);
    return () => window.clearTimeout(t);
  }, [ready, delay]);

  if (reduce || !ready) return null;
  return (
    <img
      src="/images/projects/FOTKA-wink-960.webp"
      srcSet="/images/projects/FOTKA-wink-640.webp 640w, /images/projects/FOTKA-wink-960.webp 960w"
      sizes="(min-width: 640px) 22vw, 34vw"
      alt=""
      aria-hidden
      width={960}
      height={720}
      className="absolute inset-0 h-full w-full object-cover object-[50%_20%] grayscale contrast-[0.9] brightness-[1.12] transition-opacity duration-[60ms]"
      style={{ opacity: closed ? 1 : 0 }}
    />
  );
}

function Hero() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].hero;
  const home = SITE_CONTENT[lang].home;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-12%']);
  const d = introDelay();

  // Jemná reakce na myš (jen počítač): jméno a portrét se posunou proti sobě o pár px.
  const desktop = useDesktopMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 });
  const nameX = useTransform(sx, (v) => v * -14);
  const portraitX = useTransform(sx, (v) => v * 22);
  const portraitShiftY = useTransform(sy, (v) => v * 14);
  useEffect(() => {
    if (!desktop) {
      mx.set(0);
      my.set(0);
      return;
    }
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [desktop, mx, my]);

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
        <motion.h1 style={{ y: nameY, x: nameX }} className="relative z-10 font-display leading-[0.86] text-[clamp(4.2rem,19vw,19rem)]">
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
          style={{ x: portraitX, y: portraitShiftY }}
        >
          <motion.div style={{ y: portraitY }} className="relative h-[115%] w-full mix-blend-multiply">
            <img
              src="/images/projects/FOTKA-960.webp"
              srcSet="/images/projects/FOTKA-640.webp 640w, /images/projects/FOTKA-960.webp 960w"
              sizes="(min-width: 640px) 22vw, 34vw"
              alt={c.portraitAlt}
              width={960}
              height={720}
              fetchPriority="high"
              className="h-full w-full object-cover object-[50%_20%] grayscale contrast-[0.9] brightness-[1.12]"
            />
            <Wink delay={d + 2.6} />
          </motion.div>
        </motion.div>
      </div>

      <div className="grid gap-8 sm:grid-cols-12 items-end">
        <motion.p
          className="sm:col-span-6 lg:col-span-5 text-lg sm:text-xl leading-snug text-ink/85"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: d + 0.7 }}
        >
          <HighlightTxt delay={d + 1.5}>{c.lead}</HighlightTxt>
        </motion.p>
        {/* Z: text vlevo dole → role a akce vpravo dole, kde oko končí */}
        <div className="sm:col-span-5 sm:col-start-8 lg:col-span-4 lg:col-start-9">
        <motion.ul
          className="font-mono text-[11px] uppercase tracking-[0.18em] space-y-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: d + 0.9 }}
        >
          {c.roles.map((r, i) => (
            <li key={r} className="flex gap-3 border-b border-ink/15 pb-1.5">
              <span className="text-ink/70">0{i + 1}</span>
              {r}
            </li>
          ))}
        </motion.ul>

      <motion.div
        className="mt-6 flex flex-wrap gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: d + 1.1 }}
      >
        <Magnetic>
        <Link
          to="/prace"
          className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-paper font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-clay transition-colors duration-300"
        >
          {home.ctaWork}
          <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
        </Link>
        </Magnetic>
        <Magnetic>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollToId('contact');
          }}
          className="inline-flex items-center gap-3 rounded-full border border-ink/30 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-ink transition-colors duration-300"
        >
          {home.ctaContact}
        </a>
        </Magnetic>
      </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

function WorkTeaser() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].work;
  const visuals = SITE_CONTENT[lang].present.visuals;
  const catLabel = (id: CategoryId) => c.categories[id].title;
  const pick = (slug: string) => PROJECTS.find((p) => p.slug === slug);
  const total = PROJECTS.length + c.extra.length + c.dtp.length + c.videos.length + c.photos.length + visuals.items.length;
  const cards = ['octanorm-konfigurator', 'octanorm-sklad', 'adcalc', 'risklight'].map(pick).filter((p): p is Project => !!p);

  return (
    <section id="work" className={`${PAD} pt-28 sm:pt-40 lg:pt-48 pb-28 sm:pb-40 lg:pb-48`}>
      <div className="grid gap-8 lg:grid-cols-12 items-end">
        <div className="lg:col-span-8">
          <Label className="mb-8 sm:mb-10">{c.label}</Label>
          <h2 className="font-display text-[clamp(3.2rem,11vw,10rem)] leading-[0.9]">
            <MaskLines lines={[c.page.teaserTitle.split(' ')[0], <span key="b" className="text-moss">{c.page.teaserTitle.split(' ').slice(1).join(' ')}</span>]} />
          </h2>
        </div>
        <FadeUp className="lg:col-span-4 text-lg text-ink/75 max-w-md">
          <p>
            <Txt>{c.page.teaserIntro}</Txt>
          </p>
        </FadeUp>
      </div>

      <div className="mt-16 sm:mt-24 lg:mt-28 grid gap-x-6 lg:gap-x-10 gap-y-16 sm:gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((p) => (
          <WorkCard
            key={p.slug}
            to={`/project/${p.slug}`}
            image={projectThumb(p)}
            srcSet={getProjectImageSrcSet(p, projectThumb(p), p.thumbImageWidth ?? p.imageWidth)}
            contain={p.thumbObjectFit === 'contain'}
            title={p.title}
            meta={p.categories.map(catLabel).join(' · ')}
            year={p.year}
          />
        ))}
        <WorkCard to="/prace?obor=3d" image={visuals.items[0].poster} title={catLabel('3d')} meta={c.page.vizCardNote} year="2026" />
        <WorkCard to="/prace?obor=grafika" image="/images/dtp/eeree-dl-700.webp" title={catLabel('grafika')} meta={c.page.dtpCardNote} />
      </div>

      <div className="mt-20 sm:mt-24 flex justify-center sm:justify-end">
        <Magnetic strength={0.25}>
        <Link
          to="/prace"
          className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-paper font-mono text-[12px] uppercase tracking-[0.18em] hover:bg-clay transition-colors duration-300"
        >
          {c.page.viewAll}
          <span className="opacity-60">{total}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
        </Link>
        </Magnetic>
      </div>
    </section>
  );
}

function projectThumb(p: Project) {
  return p.thumbImage ?? p.image;
}

/* ------------------------------------------------------------------ */

const ABOUT_SECTIONS = ['about', 'past', 'present'];

/** Staré odkazy /#about, /#past, /#present teď vedou na stránku O mně. */
function useLegacyHashRedirect() {
  const { navigate } = useRouter();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (ABOUT_SECTIONS.includes(id)) navigate(`/o-mne#${id}`, { replace: true });
  }, [navigate]);
}

/* ───────────────────────── Co dělám ───────────────────────── */
const DISCIPLINE_IMAGES: Record<CategoryId, string> = {
  ux: '/images/projects/konfigurator-3d-960.webp',
  vyvoj: '/images/projects/octanorm-960.webp',
  grafika: '/images/dtp/eeree-dl-700.webp',
  '3d': '/images/flora/ples-poster.webp',
  video: '/images/video/navod-konfigurator.webp',
  foto: '/images/photos/mezi-nami-01-700.webp',
};

function Disciplines() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang];
  const order: CategoryId[] = ['ux', 'grafika', '3d', 'video', 'foto'];
  return (
    <section className={`${PAD} py-28 sm:py-40 lg:py-48 border-t border-ink/15`}>
      <div className="grid gap-8 lg:grid-cols-12 items-end mb-14 sm:mb-20 lg:mb-24">
        <div className="lg:col-span-7">
          <Label className="mb-6">{c.home.disciplinesLabel}</Label>
          <h2 className="font-display text-5xl sm:text-7xl leading-[0.95]">{c.home.disciplinesTitle}</h2>
        </div>
        <p className="lg:col-span-4 lg:col-start-9 max-w-md text-lg text-ink/75">
          <Txt>{c.home.disciplinesIntro}</Txt>
        </p>
      </div>
      <div className="grid grid-cols-2 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-12 sm:gap-y-14 lg:grid-cols-5">
        {order.map((f, i) => (
          <FadeUp key={f} delay={i * 0.06}>
            <Link to={`/prace?obor=${f}`} className="group block">
              <div className="overflow-hidden rounded-md bg-paper-deep aspect-[4/5]">
                <img
                  src={DISCIPLINE_IMAGES[f]}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04] ${f === 'foto' ? 'grayscale' : ''}`}
                />
              </div>
              <p className="mt-4 font-display text-xl sm:text-2xl leading-tight group-hover:text-clay transition-colors">{f === 'ux' ? c.home.uxTitle : c.work.categories[f].title}</p>
              <p className="mt-1 text-sm text-ink/65">{c.work.categories[f].text}</p>
            </Link>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Příběh ve třech krocích ───────────────────────── */
function Story() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].home;
  return (
    <section className={`bg-ink text-paper ${PAD} py-28 sm:py-40 lg:py-48`}>
      <Label className="mb-6 text-paper/70">{c.storyLabel}</Label>
      <h2 className="font-display text-5xl sm:text-7xl leading-[0.95] max-w-4xl">{c.storyTitle}</h2>
      <ol className="mt-16 sm:mt-24 lg:mt-28 grid gap-14 md:grid-cols-3 md:gap-10 lg:gap-12">
        {c.story.map((s, i) => (
          <FadeUp key={s.label} delay={i * 0.08} as="li" className="list-none">
              <div className="overflow-hidden rounded-md bg-[#24221c] aspect-[4/3]">
                <img src={s.image} alt="" loading="lazy" decoding="async" className={`h-full w-full object-cover ${s.gray ? 'grayscale' : ''}`} />
              </div>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">
                <span className="text-clay mr-3">{i + 1}</span>
                {s.label}
              </p>
              <p className="mt-3 text-lg leading-relaxed text-paper/85">
                <Txt>{s.text}</Txt>
              </p>
          </FadeUp>
        ))}
      </ol>
      <div className="mt-16 sm:mt-20 flex md:justify-end">
        <Link to="/o-mne" className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-clay">
          <span className="link-line pb-0.5">{c.storyMore}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

/* ───────────────────────── Zápisky (nejnovější) ───────────────────────── */
function NotesTeaser() {
  const { lang } = useLanguage();
  const c = NOTES_COPY[lang];
  const note = NOTES[lang][0];
  if (!note) return null;
  return (
    <section id="notes" className={`${PAD} py-24 sm:py-36 lg:py-40 border-t border-ink/15`}>
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4">
          <Label className="text-ink/70">{c.latest}</Label>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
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
  useLegacyHashRedirect();
  useScrollToHashOnMount('/');
  return (
    <>
      <Hero />
      <WorkTeaser />
      <Disciplines />
      <Story />
      <NotesTeaser />
      <ContactSection />
    </>
  );
}
