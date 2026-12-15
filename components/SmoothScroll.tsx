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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // light smoothing so the wheel still feels immediate
    const lenis = new Lenis({
      lerp: 0.15,
      smoothWheel: true,
    });

    (window as unknown as { __lenis?: LenisInstance }).__lenis = {
      scrollTo: lenis.scrollTo.bind(lenis),
      start: lenis.start.bind(lenis),
      stop: lenis.stop.bind(lenis),
    };

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      (window as unknown as { __lenis?: LenisInstance }).__lenis = undefined;
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return null;
}

export {};