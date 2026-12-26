import React, { use, useState, useEffect, useRef } from 'react';
import { useParams, Link } from '../router';
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { Magnetic, useDesktopMotion } from '../redesign/ui';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { fixCzechTypography, fixDashes } from '../utils/czechTypography';
import { useLanguage } from '../i18n/LanguageContext';
import { translationsPromise } from '../i18n/translations';
import { projectLocaleField } from '../i18n/projectLocale';
import { BoothsAnimation } from './BoothsAnimation';
import { PROJECTS, SHOWCASE_PROJECTS, getImageSrcSet, getProjectImageSrcSet } from '../shared/data';
import { PROJECT_RESULTS } from '../shared/projectResults';

const renderWithBold = (text: string, lang: 'cs' | 'en'): React.ReactNode => {
  const lines = text.split('\n');
  const processedLines = lang === 'cs' ? lines.map((l) => fixCzechTypography(l)) : lines.map((l) => fixDashes(l));
  return processedLines.flatMap((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const content = parts.map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={`${lineIdx}-${i}`} className="font-semibold text-ink/95">{part.slice(2, -2)}</strong>
      ) : (
        part
      )
    );
    return lineIdx === 0 ? content : [<br key={`br-${lineIdx}`} />, ...content];
  });
};

interface StructuredBase {
  goalTitle: string;
  goal: string;
  solutionTitle: string;
  solution: string;
  benefitsTitle: string;
  benefits: readonly string[];
}

interface StructuredExtended extends StructuredBase {
  problemTitle: string;
  problem: readonly string[];
  processTitle: string;
  process: readonly string[];
  challengesTitle: string;
  challenges: readonly string[];
  statsTitle: string;
  stats: readonly string[];
  lessonsTitle: string;
  lessons: readonly string[];
}

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 className="text-[10px] sm:text-[11px] uppercase tracking-[0.35em] font-bold text-ink/70 mb-3 sm:mb-4">{children}</h3>
);

const SectionParagraph = ({ text, lang }: { key?: React.Key; text: string; lang: 'cs' | 'en' }) => (
  <p className="text-sm sm:text-base md:text-lg text-ink/80 leading-[1.7] font-light">{renderWithBold(text, lang)}</p>
);

const SectionList = ({ items, lang }: { items: readonly string[]; lang: 'cs' | 'en' }) => (
  <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base md:text-lg text-ink/80 leading-[1.6] font-light list-disc list-inside marker:text-[var(--color-vibe-orange)]">
    {items.map((item, i) => (
      <li key={i}>{renderWithBold(item, lang)}</li>
    ))}
  </ul>
);

const t_ = (text: string, lang: 'cs' | 'en') => lang === 'cs' ? fixCzechTypography(text) : fixDashes(text);

const isExtended = (tr: StructuredBase): tr is StructuredExtended => 'processTitle' in tr;

const ProjectStructuredContent = ({ tr, lang }: { tr: StructuredBase; lang: 'cs' | 'en' }) => {
  const extended = isExtended(tr);

  return (
    <div className="space-y-10 sm:space-y-14 mb-10 sm:mb-16">
      <div>
        <SectionHeading>{t_(tr.goalTitle, lang)}</SectionHeading>
        <SectionParagraph text={tr.goal} lang={lang} />
      </div>

      {extended && (
        <div>
          <SectionHeading>{t_(tr.problemTitle, lang)}</SectionHeading>
          <div className="space-y-3">
            {tr.problem.map((p, i) => (
              <SectionParagraph key={i} text={p} lang={lang} />
            ))}
          </div>
        </div>
      )}

      <div>
        <SectionHeading>{t_(tr.solutionTitle, lang)}</SectionHeading>
        <SectionParagraph text={tr.solution} lang={lang} />
      </div>

      <div>
        <SectionHeading>{t_(tr.benefitsTitle, lang)}</SectionHeading>
        <SectionList items={tr.benefits} lang={lang} />
      </div>

      {extended && (
        <>
          <div className="border-t border-ink/5 pt-10 sm:pt-14">
            <SectionHeading>{t_(tr.processTitle, lang)}</SectionHeading>
            <ol className="space-y-4 sm:space-y-5">
              {tr.process.map((step, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--color-vibe-orange)]/15 text-[var(--color-vibe-orange)] flex items-center justify-center text-xs sm:text-sm font-bold mt-0.5">{i + 1}</span>
                  <p className="text-sm sm:text-base md:text-lg text-ink/80 leading-[1.7] font-light">{renderWithBold(step, lang)}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-ink/5 pt-10 sm:pt-14">
            <SectionHeading>{t_(tr.challengesTitle, lang)}</SectionHeading>
            <div className="space-y-4 sm:space-y-5">
              {tr.challenges.map((ch, i) => (
                <div key={i} className="p-4 sm:p-5 rounded-xl bg-ink/[0.03] border border-ink/5">
                  <p className="text-sm sm:text-base md:text-lg text-ink/80 leading-[1.7] font-light">{renderWithBold(ch, lang)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-ink/5 pt-10 sm:pt-14">
            <SectionHeading>{t_(tr.statsTitle, lang)}</SectionHeading>
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              {tr.stats.map((stat, i) => {
                const match = stat.match(/^\*\*([^*]+)\*\*\s*(.*)/);
                const value = match ? match[1] : stat;
                const label = match ? match[2] : '';
                return (
                  <div key={i} className="text-center p-4 sm:p-6 rounded-xl bg-ink/[0.03] border border-ink/5">
                    <p className="text-lg sm:text-2xl md:text-3xl font-bold text-ink/95 mb-1">{t_(value, lang)}</p>
                    {label && <p className="text-xs sm:text-sm text-ink/70 font-light">{t_(label, lang)}</p>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-ink/5 pt-10 sm:pt-14">
            <SectionHeading>{t_(tr.lessonsTitle, lang)}</SectionHeading>
            <SectionList items={tr.lessons} lang={lang} />
          </div>
        </>
      )}
    </div>
  );
};

export const ProjectPage = () => {
  const { slug } = useParams();
  const { lang } = useLanguage();
  const t = use(translationsPromise);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const projectIndex = PROJECTS.findIndex(p => p.slug === slug);
  const project = PROJECTS[projectIndex];
  // „Další projekt“ jen z ukázek práce; z projektu, který je jen v Playgroundu, vede na první ukázku.
  const showIndex = SHOWCASE_PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = SHOWCASE_PROJECTS[(showIndex + 1) % SHOWCASE_PROJECTS.length];
  const tr = project ? t.projects[project.slug as keyof typeof t.projects] : null;
  const displayTitle = project ? projectLocaleField(lang, tr, 'title', project) : '';
  const displayClient = project ? projectLocaleField(lang, tr, 'client', project) : '';
  const displayRole = project ? projectLocaleField(lang, tr, 'role', project) : '';
  const hasGallery = Boolean(project?.galleryImages && project.galleryImages.length > 0);
  const compactDetailPreview = Boolean(project?.compactDetailPreview);
  const nextTr = t.projects[nextProject.slug as keyof typeof t.projects];
  const nextDisplayTitle = projectLocaleField(lang, nextTr, 'title', nextProject);

  // Pohyb na detailu (paralax jen na počítači s myší, vše vypnuté při „omezit pohyb“)
  const desktop = useDesktopMotion();
  const reduce = useReducedMotion();
  const { scrollYProgress: pageProgress } = useScroll();
  const progress = useSpring(pageProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start end', 'end start'] });
  const heroY = useTransform(heroProgress, [0, 1], desktop ? ['-6%', '6%'] : ['0%', '0%']);
  const nextRef = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress: nextProgress } = useScroll({ target: nextRef, offset: ['start end', 'end start'] });
  const nextY = useTransform(nextProgress, [0, 1], desktop ? ['-12%', '12%'] : ['0%', '0%']);
  const zoomLabel = lang === 'cs' ? 'Zvětšit' : 'Zoom';

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  useEffect(() => {
    if (!project) return;

    const origin = window.location.origin;
    const previewPath = project.detailImage ?? project.image;
    const previewW = project.detailImage
      ? (project.detailImageWidth ?? 1200)
      : (project.imageWidth ?? 1200);
    const previewH = project.detailImage
      ? (project.detailImageHeight ?? 800)
      : (project.imageHeight ?? 800);
    const absImage = `${origin}${previewPath}`;
    const absUrl = `${origin}/project/${project.slug}`;
    const brandTitle = lang === 'cs' ? 'Přemysl Horák' : 'Premysl Horak';
    const pageTitle = `${displayTitle} | ${brandTitle}`;

    const patches: { attr: 'property' | 'name'; key: string; value: string }[] = [
      { attr: 'property', key: 'og:url', value: absUrl },
      { attr: 'property', key: 'og:image', value: absImage },
      { attr: 'property', key: 'og:image:width', value: String(previewW) },
      { attr: 'property', key: 'og:image:height', value: String(previewH) },
      { attr: 'property', key: 'og:title', value: pageTitle },
      { attr: 'name', key: 'twitter:title', value: pageTitle },
      { attr: 'name', key: 'twitter:image', value: absImage },
      { attr: 'name', key: 'twitter:card', value: 'summary_large_image' },
    ];

    const snapshots: { el: HTMLMetaElement; prev: string | null }[] = [];
    for (const { attr, key, value } of patches) {
      const el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (el) {
        snapshots.push({ el, prev: el.getAttribute('content') });
        el.setAttribute('content', value);
      }
    }

    const prevDocTitle = document.title;
    document.title = pageTitle;

    return () => {
      document.title = prevDocTitle;
      for (const { el, prev } of snapshots) {
        if (prev === null) el.removeAttribute('content');
        else el.setAttribute('content', prev);
      }
    };
  }, [project, lang, displayTitle]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
      const onEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setLightboxIndex(null);
          return;
        }
        if (!project?.galleryImages || project.galleryImages.length <= 1) return;
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % project.galleryImages!.length));
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + project.galleryImages!.length) % project.galleryImages!.length));
        }
      };
      window.addEventListener('keydown', onEscape);
      return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onEscape); };
    } else { document.body.style.overflow = ''; }
  }, [lightboxIndex, project]);

  if (!project) return <div>{lang === 'cs' ? fixCzechTypography(t.project.notFound) : fixDashes(t.project.notFound)}</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="min-h-screen bg-paper text-ink">
      {!reduce && (
        <motion.div
          aria-hidden
          className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-[var(--color-vibe-orange)]"
          style={{ scaleX: progress }}
        />
      )}
      <div className="pt-nav-safe pb-0">
        <section className="px-4 sm:px-6 md:px-8 lg:px-12 mb-20 sm:mb-24 md:mb-32">
          <div className="max-w-7xl mx-auto">
            <div className="overflow-hidden mb-8">
              <motion.span initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="text-[var(--color-vibe-orange)] font-mono text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.4em] block">
                {lang === 'cs' ? fixCzechTypography(tr?.category ?? project.category) : fixDashes(tr?.category ?? project.category ?? '')} / {project.year}
              </motion.span>
            </div>
            <h1 className="font-display text-[clamp(1.75rem,8vw,3rem)] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.08] mb-4 sm:mb-6">
              {(lang === 'cs' ? fixCzechTypography(displayTitle) : fixDashes(displayTitle)).split(' ').map((w, i, arr) => (
                <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                  <motion.span
                    className="inline-block"
                    initial={reduce ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 + i * 0.07 }}
                  >
                    {w}
                  </motion.span>
                  {i < arr.length - 1 ? '\u00a0' : ''}
                </span>
              ))}
            </h1>
            {tr && 'subtitle' in tr && tr.subtitle ? (
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }} className="text-base sm:text-lg text-ink/70 font-light max-w-2xl mb-12 sm:mb-20">
                {lang === 'cs' ? fixCzechTypography(tr.subtitle as string) : fixDashes(tr.subtitle as string)}
                {'subtitleLine2' in tr && tr.subtitleLine2 && (<><br className="hidden md:block" /><span className="md:hidden"> </span>{lang === 'cs' ? fixCzechTypography(tr.subtitleLine2 as string) : fixDashes(tr.subtitleLine2 as string)}</> )}
              </motion.p>
            ) : (
              <div className="mb-8 sm:mb-14" />
            )}
            {PROJECT_RESULTS[project.slug] && (() => {
              const st = tr && 'structured' in tr ? (tr.structured as StructuredBase | undefined) : undefined;
              const stats = st && isExtended(st) ? st.stats.slice(0, 3) : [];
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                  className="mb-12 sm:mb-16 grid gap-6 md:grid-cols-12 border-t border-ink/15 pt-6 sm:pt-8"
                >
                  <p className="md:col-span-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
                    {lang === 'cs' ? 'V kostce' : 'In short'}
                  </p>
                  <p className="md:col-span-6 font-display text-2xl sm:text-3xl leading-[1.2] text-ink">
                    {lang === 'cs' ? fixCzechTypography(PROJECT_RESULTS[project.slug].cs) : PROJECT_RESULTS[project.slug].en}
                  </p>
                  {stats.length > 0 && (
                    <ul className="md:col-span-4 grid grid-cols-3 md:grid-cols-1 gap-4 md:gap-3">
                      {stats.map((s, i) => {
                        const m = /^\*\*(.+?)\*\*\s*(.*)$/.exec(s);
                        return (
                          <li key={i} className="md:flex md:items-baseline md:gap-3">
                            <span className="block font-display text-3xl sm:text-4xl leading-none">{m ? m[1] : s}</span>
                            {m && <span className="mt-1 block text-xs sm:text-sm text-ink/70">{lang === 'cs' ? fixCzechTypography(m[2]) : m[2]}</span>}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </motion.div>
              );
            })()}
            <motion.div
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className={
                compactDetailPreview
                  ? `mx-auto w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] rounded-2xl sm:rounded-[2rem] overflow-hidden bg-ink/5 shadow-2xl ${
                      hasGallery ? 'cursor-zoom-in' : ''
                    }`
                  : project.detailImage
                  ? `w-full rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem] overflow-hidden bg-ink/5 shadow-2xl flex justify-center items-start ${hasGallery ? 'cursor-zoom-in' : ''}`
                  : `aspect-[16/9] w-full rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem] overflow-hidden bg-ink/5 shadow-2xl ${hasGallery ? 'cursor-zoom-in' : ''}`
              }
              ref={heroRef}
              data-cursor={hasGallery ? zoomLabel : undefined}
              onClick={hasGallery ? () => setLightboxIndex(0) : undefined}
              role={hasGallery ? 'button' : undefined}
              tabIndex={hasGallery ? 0 : undefined}
              onKeyDown={
                hasGallery
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIndex(0);
                      }
                    }
                  : undefined
              }
              aria-label={hasGallery ? (lang === 'cs' ? 'Otevřít galerii obrázků' : 'Open image gallery') : undefined}
            >
              <motion.img
                style={!compactDetailPreview && !project.detailImage ? { y: heroY, scale: desktop ? 1.12 : 1 } : undefined}
                src={project.detailImage ?? project.image}
                srcSet={getProjectImageSrcSet(
                  project,
                  project.detailImage ?? project.image,
                  project.detailImage
                    ? (project.detailImageWidth ?? 1200)
                    : (project.imageWidth ?? 1200),
                )}
                sizes={
                  compactDetailPreview
                    ? '(max-width: 640px) 280px, (max-width: 768px) 320px, 360px'
                    : project.detailImage
                    ? '(max-width: 768px) 100vw, (max-width: 1920px) min(96vw, 1680px), 1800px'
                    : '(max-width: 768px) 100vw, 1200px'
                }
                alt={lang === 'cs' ? fixCzechTypography(displayTitle) : fixDashes(displayTitle)}
                width={project.detailImage ? (project.detailImageWidth ?? 1200) : 1200}
                height={project.detailImage ? (project.detailImageHeight ?? 800) : 800}
                fetchPriority="high"
                decoding="async"
                className={
                  compactDetailPreview
                    ? 'w-full h-auto object-contain'
                    : project.detailImage
                    ? 'w-full h-auto max-w-[min(100%,min(96vw,1800px))] object-contain object-top rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem]'
                    : 'w-full h-full object-cover rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem]'
                }
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {project.youtubeVideoId && (
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }} className="mt-12 sm:mt-16 md:mt-20">
                <h2 className="text-[10px] sm:text-[11px] uppercase tracking-[0.35em] font-bold text-ink/70 mb-4 sm:mb-5">
                  {lang === 'cs' ? fixCzechTypography(t.project.videoUserFlow) : fixDashes(t.project.videoUserFlow)}
                </h2>
                <div className="aspect-video w-full rounded-2xl sm:rounded-[2rem] overflow-hidden bg-paper border border-ink/10 shadow-2xl">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${project.youtubeVideoId}?rel=0`}
                    title={
                      lang === 'cs'
                        ? fixCzechTypography(
                            tr && 'videoEmbedTitle' in tr && tr.videoEmbedTitle
                              ? (tr.videoEmbedTitle as string)
                              : t.project.videoEmbedTitle,
                          )
                        : fixDashes(
                            tr && 'videoEmbedTitle' in tr && tr.videoEmbedTitle
                              ? (tr.videoEmbedTitle as string)
                              : t.project.videoEmbedTitle,
                          )
                    }
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <p className="mt-4">
                  <a
                    href={`https://www.youtube.com/watch?v=${project.youtubeVideoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-mono text-ink/70 hover:text-[var(--color-vibe-orange)] transition-colors"
                  >
                    {lang === 'cs' ? fixCzechTypography(t.project.openOnYoutube) : fixDashes(t.project.openOnYoutube)}
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </p>
              </motion.div>
            )}

            {project.appIntro && (
              <motion.figure
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="relative mt-12 sm:mt-16 md:mt-20 h-[300px] sm:h-[380px] md:h-[420px] overflow-hidden rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem] bg-[#0a2540] shadow-2xl"
              >
                <BoothsAnimation className="absolute inset-0 h-full w-full" />
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-[#0a2540] via-[#0a2540]/80 to-transparent" />
                <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
                  <img
                    src={project.appIntro.icon}
                    alt={lang === 'cs' ? `Ikona aplikace ${project.appIntro.name}` : `${project.appIntro.name} app icon`}
                    width={96}
                    height={96}
                    className="h-20 w-20 sm:h-24 sm:w-24 rounded-[22%] shadow-[0_10px_30px_#0a254088]"
                  />
                  <p className="mt-4 font-display text-2xl sm:text-3xl text-white">{project.appIntro.name}</p>
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 z-10 px-5 pb-4 sm:pb-5 text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/70">
                  {lang === 'cs' ? fixCzechTypography(project.appIntro.caption.cs) : project.appIntro.caption.en}
                </figcaption>
              </motion.figure>
            )}

            {project.galleryImages && project.galleryImages.length > 0 && !project.hideGalleryPreviewGrid && (
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }} className="mt-12 sm:mt-16 md:mt-20">
                <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                  {project.galleryImages.map((img, idx) => (
                    <motion.button key={`${img.src}-${idx}`} type="button" data-cursor={zoomLabel} initial={reduce ? false : { opacity: 0, y: 40, clipPath: 'inset(10% 6% 10% 6% round 16px)' }} whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 16px)' }} viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1, delay: (idx % 2) * 0.12, ease: [0.16, 1, 0.3, 1] }} onClick={() => setLightboxIndex(idx)} className="overflow-hidden rounded-xl sm:rounded-2xl text-left w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vibe-orange)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-vibe-black)]" aria-label={lang === 'cs' ? `Zvětšit obrázek ${idx + 1}` : `Enlarge image ${idx + 1}`}>
                      <img src={img.src} srcSet={getImageSrcSet(img.src)} sizes={idx === 0 ? '(max-width: 768px) 100vw, 1200px' : '(max-width: 768px) 50vw, 600px'} alt={img.alt} width={1200} height={800} loading="lazy" decoding="async" className="w-full h-auto object-contain" referrerPolicy="no-referrer" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            <AnimatePresence>
              {lightboxIndex !== null && project.galleryImages && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-paper/95 p-4 safe-area-inset" onClick={() => setLightboxIndex(null)} role="dialog" aria-modal="true" aria-label={lang === 'cs' ? 'Zvětšený náhled obrázku' : 'Enlarged image view'}>
                  <button type="button" onClick={() => setLightboxIndex(null)} className="absolute top-4 right-4 z-10 p-2 rounded-full bg-ink/10 text-ink hover:bg-ink/20 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label={lang === 'cs' ? 'Zavřít' : 'Close'}>
                    <X className="w-6 h-6" />
                  </button>
                  {project.galleryImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + project.galleryImages!.length) % project.galleryImages!.length));
                        }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-ink/10 text-ink hover:bg-ink/20 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                        aria-label={lang === 'cs' ? 'Předchozí obrázek' : 'Previous image'}
                      >
                        <ArrowLeft className="w-6 h-6" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % project.galleryImages!.length));
                        }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-ink/10 text-ink hover:bg-ink/20 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                        aria-label={lang === 'cs' ? 'Další obrázek' : 'Next image'}
                      >
                        <ArrowRight className="w-6 h-6" />
                      </button>
                    </>
                  )}
                  <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} transition={{ duration: 0.25 }} className="relative max-w-full max-h-[90vh] w-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
                    <img src={project.galleryImages[lightboxIndex].src} srcSet={getImageSrcSet(project.galleryImages[lightboxIndex].src)} sizes="100vw" alt={project.galleryImages[lightboxIndex].alt} className="max-w-full max-h-[90vh] w-auto h-auto object-contain" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        <section className="px-4 sm:px-6 md:px-8 lg:px-12 mb-24 sm:mb-32 md:mb-40">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-20 sm:gap-28 md:gap-36">
            <div className="md:col-span-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display mb-10 sm:mb-14">{lang === 'cs' ? fixCzechTypography(t.project.about) : fixDashes(t.project.about)}</h2>
              {tr && 'structured' in tr && tr.structured ? (
                <ProjectStructuredContent tr={tr.structured} lang={lang} />
              ) : (
                <p className="text-sm sm:text-base md:text-lg text-ink/80 leading-[1.7] mb-10 sm:mb-16 font-light">
                  {lang === 'cs' ? fixCzechTypography(tr?.fullDescription ?? project.fullDescription) : fixDashes(tr?.fullDescription ?? project.fullDescription ?? '')}
                </p>
              )}
              <div className="grid grid-cols-2 gap-10 sm:gap-14 md:gap-20 border-t border-ink/5 pt-14 sm:pt-20">
                <div>
                  <h4 className="text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em] font-bold text-ink/70 mb-3 sm:mb-4">{lang === 'cs' ? fixCzechTypography(t.project.client) : fixDashes(t.project.client)}</h4>
                  <p className="text-lg sm:text-xl md:text-2xl font-display">{lang === 'cs' ? fixCzechTypography(displayClient) : fixDashes(displayClient)}</p>
                </div>
                <div>
                  <h4 className="text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em] font-bold text-ink/70 mb-3 sm:mb-4">{lang === 'cs' ? fixCzechTypography(t.project.role) : fixDashes(t.project.role)}</h4>
                  <p className="text-lg sm:text-xl md:text-2xl font-display">{lang === 'cs' ? fixCzechTypography(displayRole) : fixDashes(displayRole)}</p>
                </div>
              </div>
            </div>
            <div className="space-y-8 sm:space-y-12">
              <div>
                <h4 className="text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em] font-bold text-ink/70 mb-4 sm:mb-6">{lang === 'cs' ? fixCzechTypography(t.project.tech) : fixDashes(t.project.tech)}</h4>
                {tr && 'techNote' in tr && tr.techNote && (
                  <p className="text-xs sm:text-sm text-ink/70 leading-relaxed mb-4 font-light">
                    {lang === 'cs' ? fixCzechTypography(tr.techNote as string) : fixDashes(tr.techNote as string)}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 sm:px-5 py-1.5 sm:py-2 border border-ink/10 rounded-full text-[10px] sm:text-xs font-mono uppercase tracking-widest bg-ink/5">{tag}</span>
                  ))}
                </div>
              </div>
              {((project.websiteUrls && project.websiteUrls.length > 0) ||
                (project.notionCaseStudyUrl && tr && 'notionCaseStudyLabel' in tr && tr.notionCaseStudyLabel)) && (
                <div>
                  <h4 className="text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em] font-bold text-ink/70 mb-4 sm:mb-6">{lang === 'cs' ? fixCzechTypography(t.project.relatedLinks) : fixDashes(t.project.relatedLinks)}</h4>
                  <div className="flex flex-wrap gap-3">
                    {project.websiteUrls?.map((link) => {
                      const label = t.project.websiteLinkLabels[link.labelKey];
                      if (!label) return null;
                      return (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-2.5 min-h-[44px] border border-ink/20 rounded-full text-sm font-mono text-ink/90 hover:bg-ink/10 hover:border-ink/30 hover:text-ink transition-all break-words max-w-full"
                        >
                          <span className="break-all">{lang === 'cs' ? fixCzechTypography(label) : fixDashes(label)}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      );
                    })}
                    {project.notionCaseStudyUrl && tr && 'notionCaseStudyLabel' in tr && tr.notionCaseStudyLabel && (
                      <a href={project.notionCaseStudyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-2.5 min-h-[44px] border border-ink/20 rounded-full text-sm font-mono text-ink/90 hover:bg-ink/10 hover:border-ink/30 hover:text-ink transition-all break-words max-w-full">
                        <span className="break-all">{lang === 'cs' ? fixCzechTypography(tr.notionCaseStudyLabel as string) : fixDashes(tr.notionCaseStudyLabel as string)}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    )}
                  </div>
                </div>
              )}
              {tr && 'prototypeOnRequest' in tr && tr.prototypeOnRequest && (
                <div>
                  <h4 className="text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em] font-bold text-ink/70 mb-4 sm:mb-6">{lang === 'cs' ? fixCzechTypography(t.project.prototype) : fixDashes(t.project.prototype)}</h4>
                  <p className="text-sm text-ink/75 leading-relaxed font-light">
                    {lang === 'cs' ? fixCzechTypography(tr.prototypeOnRequest as string) : fixDashes(tr.prototypeOnRequest as string)}
                  </p>
                </div>
              )}
              <div className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-ink/5 border border-ink/10">
                <p className="text-xs sm:text-sm text-ink/80 leading-relaxed italic">
                  "{lang === 'cs' ? fixCzechTypography(tr?.quote ?? project.quote ?? t.project.defaultQuote) : fixDashes(tr?.quote ?? project.quote ?? t.project.defaultQuote ?? '')}"
                </p>
              </div>
            </div>
          </div>
        </section>

        <Link ref={nextRef} data-cursor={lang === 'cs' ? 'Další' : 'Next'} to={`/project/${nextProject.slug}`} className="group block relative py-24 sm:py-32 md:py-40 px-4 sm:px-6 md:px-8 lg:px-12 bg-ink text-paper overflow-hidden">
          <motion.div className="absolute -inset-y-[14%] inset-x-0 z-0" style={{ y: nextY }}>
            <img
              src={nextProject.thumbImage ?? nextProject.image}
              srcSet={getProjectImageSrcSet(
                nextProject,
                nextProject.thumbImage ?? nextProject.image,
                nextProject.thumbImageWidth ?? nextProject.imageWidth,
              )}
              sizes="100vw"
              alt=""
              width={nextProject.thumbImageWidth ?? nextProject.imageWidth ?? 1200}
              height={nextProject.thumbImageHeight ?? nextProject.imageHeight ?? 800}
              decoding="async"
              className={`w-full h-full object-top scale-105 group-hover:scale-100 transition-transform duration-700 ease-out ${
                nextProject.thumbObjectFit === "contain" ? "object-contain" : "object-cover"
              }`}
            />
            <div
              className={`absolute inset-0 transition-colors duration-500 ${
                nextProject.thumbObjectFit === "contain"
                  ? "bg-ink/55 group-hover:bg-ink/45"
                  : "bg-ink/80 group-hover:bg-ink/70"
              }`}
              aria-hidden
            />
          </motion.div>
          <div className="absolute inset-0 z-[1] bg-[var(--color-vibe-orange)] translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16, 1, 0.3, 1]" />
          <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.35em] mb-6 text-paper/60 group-hover:text-paper/70 transition-all">{lang === 'cs' ? fixCzechTypography(t.project.nextProject) : fixDashes(t.project.nextProject)}</span>
            <h2 className="font-display text-[clamp(1.75rem,8vw,3rem)] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] mb-10 sm:mb-14 group-hover:text-paper transition-colors">
              {lang === 'cs' ? fixCzechTypography(nextDisplayTitle) : fixDashes(nextDisplayTitle)}
            </h2>
            <Magnetic strength={0.4}>
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full border border-black/10 flex items-center justify-center group-hover:border-black/20 group-hover:scale-110 transition-all duration-500">
              <ArrowRight className="w-8 h-8 sm:w-10 sm:h-10 text-paper group-hover:text-paper transition-colors" />
            </div>
            </Magnetic>
          </div>
        </Link>
      </div>
    </motion.div>
  );
};
