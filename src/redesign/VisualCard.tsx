import type React from 'react';
import { Suspense, lazy, useState } from 'react';

const Scene3D = lazy(() => import('./Scene3D'));

export type VisualItem = { title: string; note: string; poster: string; video?: string; interactive?: boolean };
export type VisualLabels = { play: string; explore: string; exploreHint: string; reset: string };

export function VisualCard({ item, labels }: { key?: React.Key; item: VisualItem; labels: VisualLabels }) {
  const [playing, setPlaying] = useState(false);
  const playLabel = item.interactive ? labels.explore : labels.play;
  return (
    <figure>
      <div className="relative overflow-hidden rounded-md bg-paper-deep aspect-video">
        {item.interactive && playing ? (
          <Suspense fallback={null}>
            <Scene3D hint={labels.exploreHint} resetLabel={labels.reset} title={item.title} />
          </Suspense>
        ) : item.video && playing ? (
          <video
            src={item.video}
            poster={item.poster}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            controls
            playsInline
            muted
            loop
          />
        ) : (
          <>
            <img src={item.poster} alt={item.title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            {(item.video || item.interactive) && (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 flex items-center justify-center bg-ink/10 hover:bg-ink/20 transition-colors"
                aria-label={`${playLabel}: ${item.title}`}
              >
                <span className="flex h-20 min-w-20 px-4 items-center justify-center rounded-full bg-paper/90 text-ink font-mono text-[11px] uppercase tracking-[0.18em] transition-transform group-hover:scale-105">
                  {playLabel}
                </span>
              </button>
            )}
          </>
        )}
      </div>
      <figcaption className="mt-4">
        <p className="font-display text-2xl">{item.title}</p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/70">{item.note}</p>
      </figcaption>
    </figure>
  );
}

