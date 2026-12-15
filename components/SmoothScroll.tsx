"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type LenisInstance = {
  scrollTo: (
    target: HTMLElement | number | string,
    options?: {
      duration?: number;
      immediate?: boolean;
      force?: boolean;
    }
  ) => void;
  start: () => void;
  stop: () => void;
};

export default function SmoothScroll() {
  useEffect(() => {
    // native scrolling for reduced-motion users
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // light smoothing so the wheel still feels immediate
    const lenis = smooth ? new Lenis({ lerp: 0.15, smoothWheel: true }) : null;
    const update = (time: number) => lenis?.raf(time * 1000);

    if (lenis) {
      (window as unknown as { __lenis?: LenisInstance }).__lenis = {
        scrollTo: lenis.scrollTo.bind(lenis),
        start: lenis.start.bind(lenis),
        stop: lenis.stop.bind(lenis),
      };

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);
    }

    // <html> is h-full, so Lenis's own observer never sees the page grow.
    // Watch <body> instead: re-measure the scroll limit and trigger positions
    // whenever content expands or collapses.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        lenis?.resize();
        ScrollTrigger.refresh();
      });
    });
    observer.observe(document.body);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      if (lenis) {
        (window as unknown as { __lenis?: LenisInstance }).__lenis = undefined;
        gsap.ticker.remove(update);
        lenis.destroy();
      }
    };
  }, []);

  return null;
}

export {};