import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useRouteMatch } from '../router';
import { useLanguage } from '../i18n/LanguageContext';
import { FadeUp, Label, MaskLines, Txt } from './ui';
import { NOTES, NOTES_COPY, formatNoteDate, type Note } from './notes';

const PAD = 'px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24';
const ORIGIN = 'https://premyslhorak.cz';

/** Přepíše title a meta tagy pro sdílení, při odchodu ze stránky je vrátí. */
function usePageMeta(title: string, description: string, path: string, image?: string) {
  useEffect(() => {
    const patches: [string, string, string][] = [
      ['name', 'description', description],
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:url', ORIGIN + path],
      ['name', 'twitter:title', title],
      ['name', 'twitter:description', description],
    ];
    if (image) {
      patches.push(['property', 'og:image', ORIGIN + image], ['name', 'twitter:image', ORIGIN + image]);
    }
    const snapshots: { el: HTMLMetaElement; prev: string | null }[] = [];
    for (const [attr, key, value] of patches) {
      const el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) continue;
      snapshots.push({ el, prev: el.getAttribute('content') });
      el.setAttribute('content', value);
    }
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const prevCanonical = canonical?.getAttribute('href') ?? null;
    canonical?.setAttribute('href', ORIGIN + path);
    const prevTitle = document.title;
    document.title = title;
    return () => {
      document.title = prevTitle;
      if (canonical && prevCanonical) canonical.setAttribute('href', prevCanonical);
      for (const { el, prev } of snapshots) {
        if (prev === null) el.removeAttribute('content');
        else el.setAttribute('content', prev);
      }
    };
  }, [title, description, path, image]);
}

function NoteMeta({ note }: { note: Note }) {
  const { lang } = useLanguage();
  const c = NOTES_COPY[lang];
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">
      <time dateTime={note.date}>{formatNoteDate(note.date, lang)}</time>
      <span className="mx-3" aria-hidden>·</span>
      {note.readMinutes} {c.minutes}
    </p>
  );
}

export function NotesList() {
  const { lang } = useLanguage();
  const c = NOTES_COPY[lang];
  const notes = NOTES[lang];
  usePageMeta(`${c.title} | Přemysl Horák`, c.intro, '/zapisky');

  return (
    <section className={`${PAD} pt-36 sm:pt-44 pb-24 sm:pb-36 min-h-screen`}>
      <Label className="text-ink/70">{c.label}</Label>
      <h1 className="mt-6 font-display text-[18vw] sm:text-[12vw] lg:text-[9vw] leading-[0.9] tracking-[-0.03em]">
        <MaskLines immediate lines={[c.title]} />
      </h1>
      <p className="mt-8 max-w-xl text-lg text-ink/70 leading-relaxed">
        <Txt>{c.intro}</Txt>
      </p>

      <ul className="mt-16 sm:mt-24 border-t border-ink/15">
        {notes.map((n) => (
          <li key={n.slug} className="border-b border-ink/15">
            <FadeUp>
              <Link to={`/zapisky/${n.slug}`} className="group grid sm:grid-cols-12 gap-4 sm:gap-8 py-10 sm:py-14 items-start">
                <div className="sm:col-span-3">
                  <NoteMeta note={n} />
                </div>
                <div className="sm:col-span-8">
                  <h2 className="font-display text-3xl sm:text-5xl leading-[1.02] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                    <Txt>{n.title}</Txt>
                  </h2>
                  <p className="mt-5 max-w-2xl text-ink/70 leading-relaxed">
                    <Txt>{n.perex}</Txt>
                  </p>
                </div>
                <div className="sm:col-span-1 flex sm:justify-end">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]">
                    {c.read}
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </FadeUp>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function NoteDetail({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const c = NOTES_COPY[lang];
  const note = NOTES[lang].find((n) => n.slug === slug);
  usePageMeta(
    note ? `${note.title} | Přemysl Horák` : `${c.title} | Přemysl Horák`,
    note ? note.perex : c.intro,
    note ? `/zapisky/${note.slug}` : '/zapisky',
    note?.image,
  );

  useEffect(() => {
    if (!note) return;
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: note.title,
      description: note.perex,
      datePublished: note.date,
      inLanguage: lang,
      image: note.image ? ORIGIN + note.image : undefined,
      url: `${ORIGIN}/zapisky/${note.slug}`,
      author: { '@id': `${ORIGIN}/#person` },
    });
    document.head.appendChild(el);
    return () => el.remove();
  }, [note, lang]);

  if (!note) {
    return (
      <section className={`${PAD} pt-44 pb-36 min-h-screen`}>
        <p className="font-display text-4xl">{c.notFound}</p>
        <Link to="/zapisky" className="mt-8 inline-flex items-center gap-2 link-line">
          <ArrowLeft className="w-4 h-4" /> {c.all}
        </Link>
      </section>
    );
  }

  return (
    <article className={`${PAD} pt-32 sm:pt-40 pb-24 sm:pb-36`}>
      <div className="max-w-3xl mx-auto">
        <Link to="/zapisky" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70 hover:text-ink">
          <ArrowLeft className="w-4 h-4" /> {c.back}
        </Link>
        <div className="mt-12">
          <NoteMeta note={note} />
        </div>
        <h1 className="mt-6 font-display text-5xl sm:text-7xl leading-[0.98] tracking-[-0.02em]">
          <Txt>{note.title}</Txt>
        </h1>
        <p className="mt-8 text-xl sm:text-2xl text-ink/75 leading-relaxed">
          <Txt>{note.perex}</Txt>
        </p>
      </div>

      {note.image && (
        <FadeUp className="mt-14 sm:mt-20 max-w-5xl mx-auto">
          <img
            src={note.image}
            alt={note.imageAlt ?? ''}
            width={1600}
            height={900}
            className="w-full h-auto rounded-sm bg-ink/5"
            loading="eager"
          />
        </FadeUp>
      )}

      <div className="mt-14 sm:mt-20 max-w-2xl mx-auto text-lg leading-[1.75] text-ink/85">
        {note.body.map((b, i) => {
          if (b.t === 'h2') {
            return (
              <h2 key={i} className="mt-14 mb-5 font-display text-3xl sm:text-4xl leading-tight text-ink">
                <Txt>{b.text}</Txt>
              </h2>
            );
          }
          if (b.t === 'quote') {
            return (
              <blockquote key={i} className="my-12 border-l-2 border-clay pl-6 sm:pl-8 font-display serif-italic text-2xl sm:text-3xl leading-snug text-ink">
                <Txt>{b.text}</Txt>
              </blockquote>
            );
          }
          return (
            <p key={i} className="mb-6">
              <Txt>{b.text}</Txt>
            </p>
          );
        })}

        {note.related && (
          <Link
            to={note.related.to}
            className="group mt-14 flex items-center justify-between gap-6 border-y border-ink/15 py-8 font-display text-2xl sm:text-3xl"
          >
            <Txt>{note.related.label}</Txt>
            <ArrowUpRight className="w-6 h-6 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </article>
  );
}

export function NotesPage() {
  const match = useRouteMatch();
  if (match.name === 'note') return <NoteDetail slug={match.slug} />;
  return <NotesList />;
}
