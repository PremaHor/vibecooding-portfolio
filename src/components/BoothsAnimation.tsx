import { useEffect, useRef } from 'react';

/**
 * Animace z přihlašovací obrazovky Konfigurátoru Octanorm: v izometrickém rastru
 * se postupně staví stánky (podlaha → sloupky → stěny → čela), po chvíli zmizí
 * a jinde vyrostou nové. Převzato z aplikace (src/app.html, funkce lgAnim).
 *
 * Střed zůstává volný pro ikonu aplikace. Kreslí se jen, když je plátno vidět;
 * při „omezit pohyb“ se vykreslí jeden statický snímek s hotovými stánky.
 */
export function BoothsAnimation({ className = '', clear = { x: 200, y: 125 } }: { className?: string; clear?: { x: number; y: number } }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const x = cv.getContext('2d');
    if (!x) return;
    const red = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const C = Math.cos(Math.PI / 6);
    let U = 30;
    let W = 0;
    let H = 0;
    let raf = 0;
    let running = false;
    type Booth = { gx: number; gy: number; w: number; d: number; t: number; side: boolean; col: string };
    let booths: Booth[] = [];

    const sz = () => {
      const r = window.devicePixelRatio || 1;
      W = cv.clientWidth;
      H = cv.clientHeight;
      U = W < 640 ? 22 : 30;
      cv.width = W * r;
      cv.height = H * r;
      x.setTransform(r, 0, 0, r, 0, 0);
    };
    const P = (gx: number, gy: number, z: number, o: { x: number; y: number }): [number, number] => [
      W / 2 + (gx - gy) * C * U + o.x,
      H / 2 + (gx + gy) * 0.5 * U - z * U + o.y,
    ];
    const spawn = (t: number): Booth | null => {
      for (let k = 0; k < 80; k++) {
        const w = 2 + ((Math.random() * 3) | 0);
        const d = 2 + ((Math.random() * 2) | 0);
        const gx = ((Math.random() * 22) | 0) - 11;
        const gy = ((Math.random() * 22) | 0) - 11;
        const [sx, sy] = P(gx + w / 2, gy + d / 2, 0, { x: 0, y: 0 });
        // volný střed pro ikonu a název (na úzkém displeji užší)
        if (Math.abs(sx - W / 2) < Math.min(clear.x, W * 0.42) && Math.abs(sy - H / 2) < clear.y) continue;
        if (sx < -80 || sx > W + 80 || sy < -40 || sy > H + 80) continue;
        if (booths.some((b) => gx < b.gx + b.w + 3 && b.gx < gx + w + 3 && gy < b.gy + b.d + 3 && b.gy < gy + d + 3)) continue;
        return { gx, gy, w, d, t, side: Math.random() < 0.5, col: ['#ff5c8a', '#8fd3ff', '#ffd166', '#7be0b0'][(Math.random() * 4) | 0] };
      }
      return null;
    };
    const cl = (v: number) => Math.max(0, Math.min(1, v));
    const ease = (v: number) => 1 - Math.pow(1 - cl(v), 3);

    function booth(b: Booth, T: number, o: { x: number; y: number }) {
      const a = T - b.t;
      const life = 12;
      const al = a < 0 ? 0 : a > life - 1 ? cl(life - a) : 1;
      if (al <= 0) return;
      x!.globalAlpha = al;
      const Hh = 1.7;
      const { gx, gy, w, d } = b;
      const q = (pts: [number, number, number][], f: string) => {
        x!.beginPath();
        pts.forEach((p, i) => {
          const [X, Y] = P(p[0], p[1], p[2], o);
          if (i) x!.lineTo(X, Y);
          else x!.moveTo(X, Y);
        });
        x!.closePath();
        x!.fillStyle = f;
        x!.fill();
      };
      const ln = (a1: [number, number, number], a2: [number, number, number], c: string, wd: number) => {
        const [X1, Y1] = P(...a1, o);
        const [X2, Y2] = P(...a2, o);
        x!.beginPath();
        x!.moveTo(X1, Y1);
        x!.lineTo(X2, Y2);
        x!.strokeStyle = c;
        x!.lineWidth = wd;
        x!.lineCap = 'round';
        x!.stroke();
      };
      const f0 = ease(a / 0.5);
      x!.globalAlpha = al * f0;
      q([[gx, gy, 0], [gx + w, gy, 0], [gx + w, gy + d, 0], [gx, gy + d, 0]], b.col + '44');
      x!.globalAlpha = al;
      const up = ease((a - 0.5) / 0.8) * Hh;
      const walls: ['b' | 'l' | 'r', number][] = [];
      for (let i = 0; i < w; i++) walls.push(['b', i]);
      for (let i = 0; i < d; i++) walls.push(['l', i]);
      if (b.side) for (let i = 0; i < d; i++) walls.push(['r', i]);
      walls.forEach(([sd, i], k) => {
        const h = ease((a - 1.3 - k * 0.12) / 0.5) * Hh;
        if (h <= 0 || sd === 'r') return;
        const pts: [number, number, number][] =
          sd === 'b'
            ? [[gx + i, gy, 0], [gx + i + 1, gy, 0], [gx + i + 1, gy, h], [gx + i, gy, h]]
            : [[gx, gy + i, 0], [gx, gy + i + 1, 0], [gx, gy + i + 1, h], [gx, gy + i, h]];
        q(pts, sd === 'b' ? '#f4f8fcd0' : '#c9d9eac0');
      });
      if (up > 0) {
        for (let i = 0; i <= w; i++) ln([gx + i, gy, 0], [gx + i, gy, up], '#8fd3ff', 1.5);
        for (let i = 1; i <= d; i++) ln([gx, gy + i, 0], [gx, gy + i, up], '#8fd3ff', 1.5);
        ln([gx + w, gy + d, 0], [gx + w, gy + d, up], '#8fd3ff', 1.5);
        if (b.side) for (let i = 1; i < d; i++) ln([gx + w, gy + i, 0], [gx + w, gy + i, up], '#8fd3ff', 1.5);
      }
      walls.forEach(([sd, i], k) => {
        if (sd !== 'r') return;
        const h = ease((a - 1.3 - k * 0.12) / 0.5) * Hh;
        if (h > 0) q([[gx + w, gy + i, 0], [gx + w, gy + i + 1, 0], [gx + w, gy + i + 1, h], [gx + w, gy + i, h]], '#dfe9f3c8');
      });
      const fs = ease((a - 1.6 - walls.length * 0.12) / 0.6);
      if (fs > 0) {
        x!.globalAlpha = al * fs;
        const F = 0.35;
        q([[gx, gy + d, Hh - F], [gx + w * fs, gy + d, Hh - F], [gx + w * fs, gy + d, Hh], [gx, gy + d, Hh]], '#ff7aa0');
        if (!b.side) q([[gx + w, gy, Hh - F], [gx + w, gy + d * fs, Hh - F], [gx + w, gy + d * fs, Hh], [gx + w, gy, Hh]], '#ff5c8a');
      }
      x!.globalAlpha = 1;
    }

    function frame(now: number) {
      const T = now / 1000;
      const g = x!.createRadialGradient(W * 0.3, H * 0.2, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
      g.addColorStop(0, '#173a5e');
      g.addColorStop(1, '#0a2540');
      x!.fillStyle = g;
      x!.fillRect(0, 0, W, H);
      const o = { x: 0, y: red ? 0 : (T * 6) % U };
      // rastr
      x!.strokeStyle = '#8fd3ff';
      x!.globalAlpha = 0.09;
      x!.lineWidth = 1;
      x!.beginPath();
      for (let i = -40; i <= 40; i++) {
        let [a1, b1] = P(i, -40, 0, o);
        let [a2, b2] = P(i, 40, 0, o);
        x!.moveTo(a1, b1);
        x!.lineTo(a2, b2);
        [a1, b1] = P(-40, i, 0, o);
        [a2, b2] = P(40, i, 0, o);
        x!.moveTo(a1, b1);
        x!.lineTo(a2, b2);
      }
      x!.stroke();
      x!.globalAlpha = 1;
      booths = booths.filter((b) => T - b.t < 12);
      while (booths.length < 7) {
        const n = spawn(T + (red ? -5 : booths.length ? Math.random() * 3 : 0));
        if (!n) break;
        booths.push(n);
      }
      [...booths].sort((p, q) => p.gx + p.gy - (q.gx + q.gy)).forEach((b) => booth(b, red ? b.t + 5 : T, o));
      if (!red && running) raf = requestAnimationFrame(frame);
    }

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    sz();
    const ro = new ResizeObserver(() => {
      sz();
      booths = [];
      if (red) requestAnimationFrame(frame);
    });
    ro.observe(cv);
    // kreslit jen, když je plátno vidět
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: '100px' });
    io.observe(cv);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
    };
  }, [clear.x, clear.y]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
