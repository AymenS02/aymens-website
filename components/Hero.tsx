"use client";

import { Fragment, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { links } from "@/data/links";
import { CONTAINER, focusRing } from "@/components/ui";

const STACK = ["TypeScript", "React", "Next.js", "Node.js", "MongoDB", "Azure"];

const FACTS = [
  { label: "Now", value: "Technical Lead, Innova Museums" },
  { label: "Degree", value: "Honours B.Sc. Math & Computer Science, McMaster" },
  { label: "Certified", value: "Microsoft Azure AI Cloud Developer Associate" },
];

/* ------------------------------ roll-over link ----------------------------- */
export const RollLink = ({ href, children }: { href: string; children: string }) => {
  const newTab = !href.startsWith("mailto:");

  return (
    <Link
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      aria-label={newTab ? `${children} (opens in a new tab)` : children}
      className={`group inline-flex overflow-hidden border-b border-white/25 pb-0.5 transition-colors duration-300 hover:border-white ${focusRing}`}
    >
      {children.split("").map((char, i) => (
        <span key={i} aria-hidden="true" className="relative inline-block">
          <span
            className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none"
            style={{ transitionDelay: `${i * 20}ms` }}
          >
            {char}
          </span>
          <span
            className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
            style={{ transitionDelay: `${i * 20}ms` }}
          >
            {char}
          </span>
        </span>
      ))}
    </Link>
  );
};

/* -------------------------------- link row --------------------------------- */
export const LinkRow = ({ className = "" }: { className?: string }) => (
  <ul className={`flex flex-wrap items-center gap-x-3 gap-y-2 font-jbm text-sm ${className}`}>
    {links.map((l, i) => (
      <Fragment key={l.label}>
        {i > 0 && (
          <li aria-hidden className="text-neutral-600">
            |
          </li>
        )}
        <li>
          <RollLink href={l.href}>{l.label}</RollLink>
        </li>
      </Fragment>
    ))}
  </ul>
);

/* ------------------------ name: script initial + caps ---------------------- */
const NamePart = ({ initial, rest }: { initial: string; rest: string }) => (
  <span aria-hidden className="inline-flex items-center">
    <span
      data-script
      className="-mr-2 inline-block font-nis text-5xl sm:-mr-3 sm:text-6xl md:text-7xl"
    >
      {initial}
    </span>
    <span className="whitespace-nowrap font-zl text-4xl sm:text-5xl md:text-6xl">
      {rest.split("").map((c, i) => (
        <span
          key={i}
          className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em] align-bottom"
        >
          <span data-char className="inline-block">
            {c}
          </span>
        </span>
      ))}
    </span>
  </span>
);

/* ---------------------------------- hero ---------------------------------- */
const Hero = () => {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const q = (s: string) => root.querySelectorAll(s);
    const mm = gsap.matchMedia();

    // short entrance; reduced motion keeps everything static and visible
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .from(q("[data-script]"), { autoAlpha: 0, scale: 1.2, filter: "blur(8px)", duration: 0.6 })
        .from(q("[data-char]"), { yPercent: 115, duration: 0.5, stagger: 0.02 }, 0.05)
        .from(q("[data-photo]"), { clipPath: "inset(100% 0% 0% 0%)", duration: 0.6, ease: "expo.inOut" }, 0)
        .from(q("[data-meta]"), { autoAlpha: 0, y: 10, duration: 0.4, stagger: 0.05 }, 0.15);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="home"
      aria-label="Introduction"
      className="flex scroll-mt-0 items-center pb-16 pt-24 md:min-h-svh md:py-20"
    >
      <div className={`${CONTAINER} flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-12`}>
        <div className="min-w-0">
          <h1 aria-label="Aymen Shoteri" className="flex flex-wrap items-center gap-x-3">
            <NamePart initial="A" rest="YMEN" />
            <NamePart initial="S" rest="HOTERI" />
          </h1>

          <p
            data-meta
            className="mt-4 font-zl text-xs uppercase tracking-[0.22em] text-neutral-300 sm:text-sm"
          >
            Full-Stack Software Developer
          </p>

          <p data-meta className="mt-6 max-w-[38ch] font-zl text-lg leading-snug md:text-xl">
            I build and ship full-stack web apps, from the database to the interface.
          </p>

          <p data-meta className="mt-3 font-jbm text-sm text-neutral-300">
            <span className="sr-only">Core stack: </span>
            {STACK.join(" · ")}
          </p>

          <dl data-meta className="mt-6 grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1.5 font-jbm text-sm">
            {FACTS.map((f) => (
              <Fragment key={f.label}>
                <dt className="text-neutral-400">{f.label}</dt>
                <dd className="text-neutral-100">{f.value}</dd>
              </Fragment>
            ))}
          </dl>

          <p data-meta className="mt-6 flex items-start gap-2 font-jbm text-sm text-neutral-100">
            <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-100" />
            Open to full-time software roles in Canada &amp; the US · Hamilton, ON
          </p>

          <nav data-meta aria-label="Contact links" className="mt-8">
            <LinkRow />
          </nav>
        </div>

        {/* portrait */}
        <div className="w-40 shrink-0 sm:w-48 md:w-60 xl:w-72">
          <div data-photo className="relative aspect-[6/7] w-full overflow-hidden">
            <Image
              src="/profile.JPG"
              alt="Portrait of Aymen Shoteri"
              fill
              preload
              sizes="(min-width: 1280px) 288px, (min-width: 768px) 240px, 192px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
