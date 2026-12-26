import type React from 'react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../router';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_CONTENT, stripPlaceholder } from './content';
import { FadeUp, ImagePlaceholder, Label, MaskLines, Txt } from './ui';
import { ContactSection } from './Contact';
import { useScrollToHashOnMount } from './scroll';

const PAD = 'px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24';
/** Z Flory stačí tři fotky haly, zbytek patří do Práce. */
const GALLERY_PICK = ['/images/flora/hala-konference', '/images/flora/hala-koncert', '/images/flora/hala-lego'];

function PageHeader() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].aboutPage;
  useEffect(() => {
    document.title = lang === 'cs' ? 'O mně · Přemysl Horák' : 'About · Přemysl Horák';
  }, [lang]);
  return (
    <header className={`${PAD} pt-32 sm:pt-40`}>
      <h1 className="font-display text-[clamp(3.6rem,12vw,11rem)] leading-[0.9]">
        <MaskLines lines={[<span key="t" className="text-moss">{c.title}</span>]} />
      </h1>
    </header>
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
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70 pt-1">{f.k}</dt>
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
        <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-3">
          {c.gallery.photos.filter((ph) => GALLERY_PICK.includes(ph.src)).map((ph, i) => (
            <FadeUp key={ph.src} delay={i * 0.06}>
              <figure>
                <div className="overflow-hidden rounded-md bg-paper-deep aspect-[4/3]">
                  <img
                    src={`${ph.src}-800.webp`}
                    srcSet={`${ph.src}-800.webp 800w, ${ph.src}.webp 1600w`}
                    sizes="(max-width: 640px) 100vw, 33vw"
                    alt={ph.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-ink/70">{ph.caption}</figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
      </div>

      <FadeUp className="mt-20 sm:mt-28 rounded-md bg-moss text-paper p-8 sm:p-12 lg:p-16 grid gap-6 lg:grid-cols-12">
        <h3 className="lg:col-span-5 font-display text-3xl sm:text-5xl leading-[1.05]">
          {c.bridgeTitle}
        </h3>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-lg leading-relaxed text-paper/85">
            <Txt>{c.bridge}</Txt>
          </p>
          <Link to={c.more.to} className="group mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper">
            <span className="link-line pb-0.5">{c.more.label}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
          </Link>
        </div>
      </FadeUp>
    </section>
  );
}


function Career() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].aboutPage;
  return (
    <section id="career" className={`${PAD} pb-24 sm:pb-36`}>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Label>{c.careerLabel}</Label>
        </div>
        <div className="lg:col-span-9">
          <h2 className="font-display text-4xl sm:text-6xl leading-[0.95] max-w-3xl">{c.careerTitle}</h2>
          <ol className="mt-12 sm:mt-16 border-t border-ink/20">
            {c.career.map((r, i) => (
              <li key={r.years + r.org} className="border-b border-ink/20">
                <FadeUp delay={Math.min(i, 4) * 0.05} y={16} className="grid gap-2 sm:gap-6 py-6 sm:grid-cols-[8.5rem_1fr_1.2fr]">
                  <span className="font-mono text-xs text-clay pt-1.5">{r.years}</span>
                  <div>
                    <p className="font-display text-2xl leading-tight">{r.role}</p>
                    <p className="mt-1 text-sm text-ink/70">{r.org}</p>
                  </div>
                  <p className="text-ink/75 leading-relaxed">{r.note}</p>
                </FadeUp>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  useScrollToHashOnMount('/o-mne');
  return (
    <>
      <PageHeader />
      <About />
      <Career />
      <Past />
      <Present />
      <ContactSection />
    </>
  );
}
