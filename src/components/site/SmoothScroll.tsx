import Lenis from "lenis";
import { useRouterState } from "@tanstack/react-router";
import { useEffect, useLayoutEffect } from "react";
import { gsap, motionEnabled, ScrollTrigger } from "./motion";

// Browser-only handle so overlays can pause smooth scrolling. Never read during render.
let active: Lenis | null = null;

export function pauseScroll() {
  active?.stop();
}

export function resumeScroll() {
  active?.start();
}

/**
 * Lenis smooth scrolling driven by the GSAP ticker so ScrollTrigger and Lenis share one clock.
 * Skipped entirely for visitors who prefer reduced motion; touch devices keep native scrolling.
 */
export function SmoothScroll() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (!motionEnabled()) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: true });
    active = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      if (active === lenis) active = null;
    };
  }, []);

  // A route change cancels any in-flight glide so the router's scroll restoration wins.
  useLayoutEffect(() => {
    if (!active) return;
    active.stop();
    active.start();
  }, [pathname]);

  return null;
}