import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../router';
import { useLanguage } from '../i18n/LanguageContext';
import { SHOWCASE_PROJECTS as PROJECTS, getProjectImageSrcSet, type Project } from '../shared/data';
import { SITE_CONTENT, PHOTO_SERIES, type CategoryId } from './content';
import { EASE, FadeUp, Label, MaskLines, Txt } from './ui';
import { VisualCard } from './VisualCard';
import { ContactSection } from './Contact';
import { WorkCard } from './WorkCard';
import { ProjectPeek, type PeekItem } from './ProjectPeek';

const PAD = 'px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24';
type Filter = 'all' | CategoryId;
export const CATEGORY_ORDER: CategoryId[] = ['ux', 'vyvoj', 'grafika', '3d', 'video', 'foto'];
const ALL_FILTERS: Filter[] = ['all', ...CATEGORY_ORDER];

function thumb(p: Project) {
  return p.thumbImage ?? p.image;
}

function readFilter(): Filter {
  const v = new URLSearchParams(window.location.search).get('obor');
  return (ALL_FILTERS as string[]).includes(v ?? '') ? (v as Filter) : 'all';
}

export default function WorkPage() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].work;
  const visuals = SITE_CONTENT[lang].present.visuals;
  const [filter, setFilterState] = useState<Filter>(readFilter);
  const [peek, setPeek] = useState<PeekItem | null>(null);
  const closePeek = useCallback(() => setPeek(null), []);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = lang === 'cs' ? 'Práce · Přemysl Horák' : 'Work · Přemysl Horák';
  }, [lang]);

  const setFilter = (f: Filter, scroll = false) => {
    setFilterState(f);
    const url = f === 'all' ? '/prace' : `/prace?obor=${f}`;
    window.history.replaceState(null, '', url);
    if (scroll && barRef.current) {
      const y = barRef.current.getBoundingClientRect().top + window.scrollY - 8;
      if (window.__lenis) window.__lenis.scrollTo(y);
      else window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const catLabel = (id: CategoryId) => c.categories[id].title;

  const counts = useMemo(() => {
    const res: Record<Filter, number> = { all: PROJECTS.length + c.extra.length, ux: 0, grafika: 0, vyvoj: 0, '3d': visuals.items.length, video: c.videos.length, foto: c.photos.length };
    for (const p of PROJECTS) for (const cat of p.categories) res[cat]++;
    for (const e of c.extra) res[e.category]++;
    res.grafika += c.dtp.length;
    return res;
  }, [c, visuals]);

  const projects = PROJECTS.filter((p) => filter === 'all' || p.categories.includes(filter as CategoryId));
  const extras = c.extra.filter((e) => filter === 'all' || e.category === filter);
  const showCards = projects.length + extras.length > 0 && !['3d', 'video', 'foto'].includes(filter);
  const showDtp = filter === 'grafika';
  const showVideo = filter === 'video';
  const showPhotos = filter === 'foto';
  const show3d = filter === '3d';

  const moreTiles: { f: CategoryId; image: string; note: string }[] = [
    { f: 'grafika', image: '/images/dtp/eeree-dl-700.webp', note: c.page.dtpCardNote },
    { f: '3d', image: visuals.items[0].poster, note: c.page.vizCardNote },
    { f: 'video', image: c.videos[0].poster, note: c.videos[0].title },
    { f: 'foto', image: `${c.photos[0].src}-700.webp`, note: c.categories.foto.text },
  ];

  return (
    <>
      <section className={`${PAD} pt-32 sm:pt-40 pb-24 sm:pb-32`}>
        <div className="grid gap-8 lg:grid-cols-12 items-end">
          <div className="lg:col-span-8">
            <Label className="mb-8">{c.page.label}</Label>
            <h1 className="font-display text-[clamp(3.6rem,12vw,11rem)] leading-[0.9]">
              <MaskLines lines={[<span key="t" className="text-moss">{c.page.title}</span>]} />
            </h1>
          </div>
          <FadeUp className="lg:col-span-4 text-lg text-ink/75 max-w-md">
            <p>
              <Txt>{c.page.intro}</Txt>
            </p>
          </FadeUp>
        </div>

        {/* Filtr: přilepený nahoře, na mobilu jeden posuvný řádek */}
        <div
          ref={barRef}
          className="sticky z-40 -mx-5 sm:-mx-8 lg:-mx-12 xl:-mx-16 2xl:-mx-24 mt-12 sm:mt-16 bg-paper/95 backdrop-blur border-b border-ink/10 transition-[top] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ top: 'var(--nav-offset, 0px)' }}
        >
          {/* pozadí i pod viditelnou horní lištou, ať pod ní neprosvítá obsah */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full bg-paper/95 backdrop-blur transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ height: 'var(--nav-offset, 0px)' }} />
          <div
            role="tablist"
            aria-label={lang === 'cs' ? 'Obory' : 'Fields'}
            className="flex gap-2 sm:gap-3 overflow-x-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {ALL_FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f, true)}
                  className={`relative shrink-0 whitespace-nowrap rounded-full border px-4 sm:px-5 py-2.5 text-sm sm:text-[15px] transition-colors duration-300 ${
                    active ? 'border-ink text-paper' : 'border-ink/25 hover:border-ink'
                  }`}
                >
                  {active && <motion.span layoutId="work-filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.5, ease: EASE }} />}
                  <span className="relative">
                    {f === 'all' ? c.all : catLabel(f)}
                    <sup className="ml-1 font-mono text-[10px] opacity-60">{counts[f]}</sup>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {filter !== 'all' && (
            <motion.p
              key={filter}
              className="mt-8 text-ink/70 max-w-xl"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {c.categories[filter].text}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Karty projektů */}
        {showCards && (
          <div key={`cards-${filter}`} className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <WorkCard
                key={p.slug}
                to={`/project/${p.slug}`}
                image={thumb(p)}
                srcSet={getProjectImageSrcSet(p, thumb(p), p.thumbImageWidth ?? p.imageWidth)}
                contain={p.thumbObjectFit === 'contain'}
                title={p.title}
                meta={p.categories.map(catLabel).join(' · ')}
                year={p.year}
              />
            ))}
            {extras.map((e) => (
              <WorkCard
                key={e.title}
                to={e.url ?? '#'}
                onOpen={() =>
                  setPeek({ title: e.title, image: e.image ?? '', meta: `${catLabel(e.category)} · ${e.note}`, year: e.year, url: e.url })
                }
                image={e.image ?? ''}
                title={e.title}
                meta={`${catLabel(e.category)} · ${e.note}`}
                year={e.year}
              />
            ))}
          </div>
        )}

        {/* Pod „Vše“: rozcestník na galerie, které mají vlastní filtr */}
        {filter === 'all' && (
          <div className="mt-24 sm:mt-32">
            <h2 className="font-display text-4xl sm:text-6xl mb-10">{c.page.more}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {moreTiles.map((t) => (
                <button key={t.f} type="button" onClick={() => setFilter(t.f, true)} className="group text-left">
                  <div className="overflow-hidden rounded-md bg-paper-deep aspect-[4/3]">
                    <img src={t.image} alt="" loading="lazy" className={`h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04] ${t.f === 'foto' ? 'grayscale' : ''}`} />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <span className="font-display text-2xl leading-tight group-hover:text-clay transition-colors">{catLabel(t.f)}</span>
                    <span className="font-mono text-xs text-ink/70">{counts[t.f]}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink/65">{t.note}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 3D vizualizace */}
        {show3d && (
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {visuals.items.map((item) => (
              <VisualCard key={item.title} item={item} labels={visuals} />
            ))}
          </div>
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
                      <span className="font-mono text-xs text-ink/70">{d.year}</span>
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
                    <span className="sm:col-span-2 flex items-center justify-end gap-4 font-mono text-xs text-ink/70">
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
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70 flex flex-wrap gap-x-6 gap-y-2">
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
      <ProjectPeek item={peek} onClose={closePeek} />
      <ContactSection />
    </>
  );
}
