import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE } from './ui';

const KEY = 'ph-intro-seen';
const DURATION = 1500;

/** Úvodní „preloader“ jen při první návštěvě v relaci a jen na titulní stránce. */
function shouldShowIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.pathname !== '/' || window.location.hash) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem(KEY) !== '1';
  } catch {
    return false;
  }
}

const SHOW = shouldShowIntro();

/** Zpoždění nástupu hero animací (s/bez intra). */
export function introDelay(): number {
  return SHOW ? DURATION / 1000 - 0.15 : 0.1;
}

export function Intro() {
  const [visible, setVisible] = useState(SHOW);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!SHOW) return;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / (DURATION - 300));
      setCount(Math.round(100 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const done = window.setTimeout(() => setVisible(false), DURATION - 200);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(done);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] bg-ink text-paper flex items-end justify-between px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 pb-8"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: EASE }}
          aria-hidden
        >
          <p className="font-display text-2xl sm:text-3xl">
            Přemysl Horák<span className="text-clay">.</span>
          </p>
          <p className="font-display text-[22vw] sm:text-[14vw] leading-[0.8] tabular-nums">{count}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
