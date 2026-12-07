import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * Rolagem com inércia suave no mouse e no trackpad. No toque, a rolagem nativa do aparelho.
 * Quem pediu menos movimento no sistema fica com a rolagem nativa.
 */
let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis || typeof window === 'undefined') return lenis;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.09,
    smoothWheel: true,
    // No dedo fica a rolagem nativa do aparelho: ela já tem inércia, e sequestrar o toque
    // causa pulos no iPhone e dentro de iframes. A suavização vale para mouse e trackpad.
    syncTouch: false,
    anchors: { offset: -84 },
    // gesto lateral nos carrosséis continua nativo; a página só responde ao vertical
    gestureOrientation: 'vertical',
    allowNestedScroll: true,
  });
  return lenis;
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}
