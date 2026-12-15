"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* content column; on lg+ it leaves room for the fixed right-side nav */
export const CONTAINER =
  "mx-auto w-full max-w-6xl px-6 md:px-10 lg:pr-[calc(8vw+14rem)]";

export const focusRing =
  "outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white/60";

/* ------------------- section heading: script initial + serif ------------------- */
export const SectionHeading = ({ id, text }: { id: string; text: string }) => (
  <h2 id={id} aria-label={text} className="mb-8 flex items-center md:mb-10">
    <span aria-hidden className="-mr-2 font-nis text-5xl md:-mr-3 md:text-6xl">
      {text.charAt(0)}
    </span>
    <span aria-hidden className="font-zl text-3xl md:text-4xl">
      {text.slice(1)}
    </span>
  </h2>
);

/* ----------- short fade-up for [data-reveal] children, once, on scroll ----------- */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      root.querySelectorAll("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 16,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return ref;
}
