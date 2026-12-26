import { use, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../router';
import { useLanguage } from '../i18n/LanguageContext';
import { translationsPromise } from '../i18n/translations';
import { FadeUp, Label, MaskLines, Txt } from '../redesign/ui';

/** 404 ve stylu webu: krémové pozadí, velké serifové číslo, jedna věta a dvě cesty dál. */
export function NotFoundPage() {
  const { lang } = useLanguage();
  const t = use(translationsPromise);
  const tr = t.notFound;

  useEffect(() => {
    document.title = `${tr.title} · Přemysl Horák`;
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [tr.title]);

  return (
    <section className="min-h-[100svh] flex flex-col justify-center px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 pt-32 pb-24">
      <Label className="mb-8">{tr.label}</Label>
      <h1 className="font-display leading-[0.85] text-[clamp(7rem,30vw,26rem)]" aria-label={`404 · ${tr.title}`}>
        <MaskLines
          immediate
          lines={[
            <span key="n" aria-hidden>
              4<span className="text-moss">0</span>4<span className="text-clay">.</span>
            </span>,
          ]}
        />
      </h1>
      <div className="mt-10 sm:mt-14 grid gap-10 lg:grid-cols-12 items-end">
        <FadeUp className="lg:col-span-6">
          <p className="font-display text-4xl sm:text-5xl leading-[1.05]">{tr.title}</p>
          <p className="mt-5 text-lg text-ink/75 max-w-md">
            <Txt>{tr.description}</Txt>
          </p>
        </FadeUp>
        <FadeUp className="lg:col-span-6 flex flex-wrap gap-3 lg:justify-end" delay={0.1}>
          <Link
            to="/prace"
            className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-paper font-mono text-[11px] uppercase tracking-[0.18em] hover:bg-clay transition-colors duration-300"
          >
            {tr.work}
            <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-full border border-ink/30 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] hover:border-ink transition-colors duration-300"
          >
            {tr.home}
          </Link>
        </FadeUp>
      </div>
      <span className="sr-only">{lang === 'cs' ? 'Stránka nenalezena' : 'Page not found'}</span>
    </section>
  );
}
