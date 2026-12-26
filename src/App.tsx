import { useEffect, lazy, Suspense } from 'react';
import { useLocation, useRouteMatch } from './router';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { SiteNav } from './redesign/SiteNav';
import { SiteFooter } from './redesign/SiteFooter';
import { Intro } from './redesign/Intro';
import { Cursor } from './redesign/Cursor';
import Home from './redesign/Home';

const LazyProjectPage = lazy(() => import('./components/ProjectPage').then((m) => ({ default: m.ProjectPage })));
const PrivacyPage = lazy(() => import('./components/PrivacyPage').then((m) => ({ default: m.PrivacyPage })));
const WorkPage = lazy(() => import('./redesign/WorkPage'));
const AboutPage = lazy(() => import('./redesign/AboutPage'));
const PlaygroundPage = lazy(() => import('./redesign/PlaygroundPage'));
const NotesPage = lazy(() => import('./redesign/NotesPage').then((m) => ({ default: m.NotesPage })));
const NotFoundPage = lazy(() => import('./components/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function useLenis() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    let destroyed = false;
    let rafId = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;

    import('@studio-freight/lenis').then(({ default: Lenis }) => {
      if (destroyed) return;
      const instance = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis = instance;
      window.__lenis = instance as unknown as Window['__lenis'];
      const frame = (time: number) => {
        instance.raf(time);
        rafId = requestAnimationFrame(frame);
      };
      rafId = requestAnimationFrame(frame);
    });

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);
}

export default function App() {
  const location = useLocation();
  const match = useRouteMatch();
  useLenis();

  useEffect(() => {
    if (window.location.hash) return;
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="grain relative min-h-screen">
      {match.name === 'home' && <Intro />}
      <SiteNav />
      <div key={location.pathname} className="page-fade-in">
        <main id="main-content">
          {match.name === 'home' && <Home />}
          <Suspense fallback={<div className="min-h-screen" />}>
            {match.name === 'project' && <LazyProjectPage />}
            {match.name === 'privacy' && <PrivacyPage />}
            {match.name === 'work' && <WorkPage />}
              {match.name === 'about' && <AboutPage />}
            {match.name === 'playground' && <PlaygroundPage />}
            {(match.name === 'notes' || match.name === 'note') && <NotesPage />}
            {match.name === 'notfound' && <NotFoundPage />}
          </Suspense>
        </main>
      </div>
      {match.name !== 'playground' && <SiteFooter />}
      <CookieConsentBanner />
      <Cursor />
    </div>
  );
}
