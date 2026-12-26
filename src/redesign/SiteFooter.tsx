import { Link } from '../router';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_CONTENT } from './content';
import { scrollToId } from './scroll';

const SOCIAL = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/p%C5%99emysl-hor%C3%A1k-0590a5326' },
  { name: 'Behance', url: 'https://www.behance.net/dobryux' },
  { name: 'GitHub', url: 'https://github.com/PremaHor' },
  { name: 'X', url: 'https://x.com/horakpremysl85' },
];

export function SiteFooter() {
  const { lang } = useLanguage();
  const c = SITE_CONTENT[lang].footer;
  return (
    <footer className="bg-ink text-paper px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 pt-10 pb-8 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-paper/15 pt-8 font-mono text-[11px] uppercase tracking-[0.18em]">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {SOCIAL.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-line pb-0.5 text-paper/80 hover:text-paper">
                {s.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-paper/60">
          <Link to="/ochrana-soukromi" className="link-line pb-0.5 hover:text-paper">
            {c.privacy}
          </Link>
          <button type="button" onClick={() => scrollToId('top')} className="link-line pb-0.5 uppercase hover:text-paper">
            {c.top} ↑
          </button>
        </div>
      </div>
      <p
        className="font-display leading-[0.8] text-[15.5vw] mt-12 pb-[0.14em] whitespace-nowrap select-none text-paper"
        aria-hidden
      >
        Přemysl <span className="text-clay">Horák</span>
      </p>
      <p className="mt-8 sm:mt-12 border-t border-paper/15 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/70">
        © {new Date().getFullYear()} Přemysl Horák · {c.rights}
      </p>
    </footer>
  );
}
