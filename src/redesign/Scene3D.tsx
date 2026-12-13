import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import type { SceneHandle } from './adventScene';

/** Interaktivní 3D sál. three.js se načte až po kliknutí, aby nezatěžoval úvodní načtení webu. */
export default function Scene3D({ hint, resetLabel, title }: { hint: string; resetLabel: string; title: string }) {
  const host = useRef<HTMLDivElement>(null);
  const handle = useRef<SceneHandle | null>(null);
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import('./adventScene')
      .then(({ mountAdventScene }) => {
        if (cancelled || !host.current) return;
        handle.current = mountAdventScene(host.current, { reduceMotion: !!reduce });
        setReady(true);
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      handle.current?.dispose();
      handle.current = null;
    };
  }, [reduce]);

  return (
    <div className="absolute inset-0">
      <div ref={host} className="absolute inset-0 cursor-grab active:cursor-grabbing" role="img" aria-label={title} />
      {!ready && !failed && (
        <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
          3D…
        </div>
      )}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-ink/70">
          WebGL není k dispozici / WebGL is not available
        </div>
      )}
      {ready && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-3 sm:p-4">
          <span className="rounded-full bg-paper/85 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-ink/80 backdrop-blur">
            {hint}
          </span>
          <button
            type="button"
            onClick={() => handle.current?.reset()}
            className="pointer-events-auto shrink-0 rounded-full bg-ink px-4 py-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-paper hover:bg-moss transition-colors"
          >
            {resetLabel}
          </button>
        </div>
      )}
    </div>
  );
}
