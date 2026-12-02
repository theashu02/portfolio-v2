"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Dynamically initializes Lenis smooth scrolling in the browser
 * while disabling smooth scroll interception under prefers-reduced-motion.
 */
export function LenisScroller() {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    let rafId = 0;
    let isDisposed = false;
    let lenisInstance: {
      raf: (time: number) => void;
      destroy: () => void;
      scrollTo: (
        target: string | number | HTMLElement,
        options?: { offset?: number }
      ) => void;
    } | null = null;

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor || !lenisInstance) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const destination = document.querySelector(hash);
      if (destination instanceof HTMLElement) {
        event.preventDefault();
        lenisInstance.scrollTo(destination, { offset: -72 });
        window.history.pushState(null, "", hash);
      }
    };

    async function initLenis() {
      const { default: Lenis } = await import("lenis");
      if (isDisposed) return;

      lenisInstance = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      const raf = (time: number) => {
        if (isDisposed || !lenisInstance) return;
        lenisInstance.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };

      rafId = window.requestAnimationFrame(raf);
      document.addEventListener("click", handleAnchorClick);
    }

    void initLenis();

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("click", handleAnchorClick);
      lenisInstance?.destroy();
    };
  }, [shouldReduceMotion]);

  return null;
}
