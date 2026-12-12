type LenisLike = { scrollTo: (target: HTMLElement | number, opts?: { offset?: number; duration?: number; immediate?: boolean }) => void };

declare global {
  interface Window {
    __lenis?: LenisLike;
  }
}

/** Plynulý posun na sekci (přes Lenis, když běží). */
export function scrollToId(id: string, immediate = false) {
  if (id === 'top') {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate });
    else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: 0, immediate });
  else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
  return true;
}
