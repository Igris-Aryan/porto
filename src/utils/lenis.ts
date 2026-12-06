import Lenis from 'lenis';

export let globalLenis: Lenis | null = null;

export interface LenisOptions {
  duration?: number;
  easing?: (t: number) => number;
}

export function initLenis(): (() => void) | undefined {
  if (typeof window === 'undefined') return undefined;

  // Respect prefers-reduced-motion for accessibility
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    console.log('[Lenis] Reduced motion preferred. Using native browser scrolling.');
    return undefined;
  }

  // Initialize Lenis with cinematic inertial easing (inspired by kookie-kollective.com)
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // exponential ease-out
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.0,
    touchMultiplier: 1.5,
    infinite: false
  });

  globalLenis = lenis;

  let rafId: number;
  function raf(time: number) {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  }
  rafId = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(rafId);
    lenis.destroy();
    globalLenis = null;
  };
}

export function stopLenis(): void {
  if (globalLenis) {
    globalLenis.stop();
  }
}

export function startLenis(): void {
  if (globalLenis) {
    globalLenis.start();
  }
}

export function scrollToElement(elementOrId: HTMLElement | string, offset: number = -70): void {
  const target = typeof elementOrId === 'string' ? document.getElementById(elementOrId) : elementOrId;
  if (!target) return;

  if (globalLenis) {
    globalLenis.scrollTo(target, { offset, duration: 1.2 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}
