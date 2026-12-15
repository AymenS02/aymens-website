"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* ---------- small pieces ---------- */

const Heading = ({
  initial,
  rest,
  className = "",
}: {
  initial: string;
  rest: string;
  className?: string;
}) => (
  <h2 className={`flex items-center ${className}`}>
    <span className="text-6xl md:text-7xl 2xl:text-8xl font-nis -mr-2">{initial}</span>
    <span className="text-4xl md:text-5xl font-zl">{rest}</span>
  </h2>
);

const Photo = ({
  src,
  alt,
  className = "",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) => (
  <div data-reveal className={`relative overflow-hidden rounded-sm ${className}`}>
    <Image
      data-reveal-img
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover"
    />
  </div>
);

const Body = ({ children }: { children: React.ReactNode }) => (
  <p className="max-w-[60ch] font-zl text-lg md:text-xl leading-relaxed text-foreground/75">
    {children}
  </p>
);

/* ---------- page ---------- */

const Page = () => {
  const root = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cover = coverRef.current;
      if (!cover) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduced: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { reduced } = ctx.conditions as { motion: boolean; reduced: boolean };

          const finishCover = () => {
            gsap.set(cover, { display: "none" });
            document.documentElement.style.overflow = "";
            ScrollTrigger.refresh();
          };

          if (reduced) {
            finishCover();
            return;
          }

          /* 1. Intro: white cover shrinks, then the hero settles in */
          gsap
            .timeline({ delay: 0.1 })
            .fromTo(
              cover,
              { clipPath: "circle(75% at 50% 50%)" },
              {
                clipPath: "circle(0% at 50% 50%)",
                duration: 0.9,
                ease: "expo.out",
                onComplete: finishCover,
              }
            )
            .from(
              "[data-hero]",
              { y: 40, opacity: 0, filter: "blur(8px)", duration: 1, stagger: 0.12, ease: "expo.out" },
              "-=0.55"
            );

          /* 2. Photos wipe up into place as they arrive */
          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
            const img = el.querySelector("[data-reveal-img]");
            gsap
              .timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } })
              .fromTo(
                el,
                { clipPath: "inset(100% 0% 0% 0%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut" }
              )
              .fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.6, ease: "expo.out" }, "<0.2");
          });

          /* 3. The five moves: line draws with scroll, each home lights up as it's passed */
          const nodes = gsap.utils.toArray<HTMLElement>("[data-move-fill]");
          const moves = gsap.timeline({
            scrollTrigger: {
              trigger: "[data-moves]",
              start: "top 75%",
              end: "bottom 45%",
              scrub: 0.6,
            },
          });
          moves.fromTo(
            "[data-move-line]",
            { scaleX: 0 },
            { scaleX: 1, duration: nodes.length - 1, ease: "none" },
            0
          );
          nodes.forEach((n, i) => {
            moves.fromTo(n, { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(3)" }, i);
          });
        }
      );

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="bg-background text-foreground">
      {/* Cover from the previous page's burst */}
      <div
        ref={coverRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-50 bg-foreground"
      />

      {/* ---------- Hero ---------- */}
      <section className="relative flex min-h-screen flex-col items-center justify-center gap-10 px-4 text-center">
        <div data-hero className="flex flex-wrap items-center justify-center gap-6">
          <h1 className="flex items-center">
            <span className="text-7xl 2xl:text-9xl font-nis -mr-4">P</span>
            <span className="text-6xl font-zl">ersonal</span>
          </h1>
          <span className="flex items-center" aria-hidden>
            <span className="text-7xl 2xl:text-9xl font-nis -mr-2">L</span>
            <span className="text-6xl font-zl">ife</span>
          </span>
        </div>
        <p data-hero className="max-w-xl font-zl text-xl md:text-2xl leading-relaxed text-foreground/70">
          Born in Toronto, raised across Hamilton, and trying to make every day useful.
        </p>
        <p data-hero className="font-jbm text-sm text-foreground/40">
          Scroll to read
        </p>
      </section>

      {/* ---------- Roots ---------- */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:grid-cols-12 md:gap-16 md:px-8 md:py-32">
        <Photo
          src="/personal/raised.jpeg"
          alt="Aymen growing up in Hamilton"
          className="aspect-[4/5] md:col-span-5"
          sizes="(min-width: 768px) 40vw, 100vw"
        />
        <div className="flex flex-col justify-center gap-8 md:col-span-7">
          <Heading initial="R" rest="oots" />
          <Body>
            I was born in Toronto and raised in Hamilton. My parents immigrated to Canada in 2000,
            which makes me first generation. We&apos;re a family of four, and I have one younger
            brother who I love very much.
          </Body>
          <Body>
            Money was tight growing up, so we moved five times around Hamilton. Back then it felt
            like starting over again and again. Looking back, it was a blessing in disguise: it got
            me used to not being comfortable.
          </Body>
        </div>
      </section>

      {/* ---------- Five moves ---------- */}
      <section data-moves className="mx-auto max-w-5xl px-4 py-16 md:px-8 md:py-24">
        <p className="mb-14 text-center font-zl text-3xl md:text-4xl">Five homes, one city</p>

        <div className="relative">
          {/* track */}
          <div className="absolute left-[10%] right-[10%] top-1/2 h-px -translate-y-1/2 bg-foreground/15" />
          <div
            data-move-line
            className="absolute left-[10%] right-[10%] top-1/2 h-px origin-left -translate-y-1/2 bg-foreground"
          />
          {/* homes */}
          <ol className="relative grid grid-cols-5">
            {[1, 2, 3, 4, 5].map((n) => (
              <li key={n} className="flex flex-col items-center">
                <span className="relative flex size-5 items-center justify-center rounded-full border border-foreground/40 bg-background md:size-6">
                  <span data-move-fill className="size-full rounded-full bg-foreground" />
                </span>
              </li>
            ))}
          </ol>
          <ol className="mt-4 grid grid-cols-5 text-center font-jbm text-xs text-foreground/50 md:text-sm">
            {["Home 1", "Home 2", "Home 3", "Home 4", "Home 5"].map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ol>
        </div>

        <p className="mx-auto mt-14 max-w-[52ch] text-center font-zl text-lg md:text-xl leading-relaxed text-foreground/75">
          Every move meant a new school, and every new school meant learning how to make friends
          from scratch.
        </p>
      </section>

      {/* ---------- People ---------- */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:grid-cols-12 md:gap-16 md:px-8 md:py-32">
        <div className="order-2 flex flex-col justify-center gap-8 md:order-1 md:col-span-6">
          <Heading initial="P" rest="eople" />
          <Body>
            All that practice shaped who I am. I&apos;m an extrovert through and through, and I
            genuinely enjoy meeting new people.
          </Body>
          <blockquote className="border-l border-foreground/30 pl-6 font-zl text-2xl md:text-3xl leading-snug">
            My friends say I smile too much. I think it&apos;s fine.
          </blockquote>
        </div>
        <Photo
          src="/personal/friends.jpeg"
          alt="Aymen with his friends"
          className="order-1 aspect-[3/2] md:order-2 md:col-span-6 md:self-center"
        />
      </section>

      {/* ---------- Faith & service ---------- */}
      <section className="border-y border-foreground/10">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:grid-cols-12 md:gap-16 md:px-8 md:py-32">
          <Photo
            src="/personal/muslim.jpeg"
            alt="Aymen at the mosque"
            className="aspect-[4/5] md:col-span-5"
            sizes="(min-width: 768px) 40vw, 100vw"
          />
          <div className="flex flex-col justify-center gap-8 md:col-span-7">
            <Heading initial="F" rest="aith" />
            <Body>
              I love my religion. Islam is where my sense of purpose comes from: help others
              wherever I can, and be someone who is useful to the society around me.
            </Body>
            <Body>
              I&apos;m the youth president at the Muslim Association of Hamilton, the biggest
              Muslim association in the city. I work with our youth to put together things that
              help them grow and feel at home.
            </Body>
            <ul className="flex flex-wrap gap-3">
              {["Activities", "Events", "Lectures", "Workshops"].map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-foreground/25 px-5 py-2 font-zl text-lg"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Newlywed ---------- */}
      <section className="px-4 py-24 md:px-8 md:py-32">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-12 text-center">
          <Heading initial="N" rest="ewlywed" className="justify-center" />
          <Photo
            src="/personal/marriage.jpeg"
            alt="Aymen on his wedding day"
            className="aspect-[16/10] w-full"
            sizes="(min-width: 1024px) 64rem, 100vw"
          />
          <Body>
            I recently got married, and starting this new chapter is something I&apos;m grateful
            for every single day.
          </Body>
        </div>
      </section>

      {/* ---------- Outside ---------- */}
      <section className="mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Heading initial="O" rest="utside" />
          <p className="max-w-[44ch] font-zl text-lg text-foreground/75">
            When I&apos;m not working, I&apos;m usually moving.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {[
            { src: "/personal/pickleball.jpg", title: "Pickleball", alt: "Aymen playing pickleball", offset: "" },
            { src: "/personal/snowboard.jpg", title: "Snowboarding", alt: "Aymen snowboarding", offset: "md:mt-24" },
            { src: "/personal/hike.jpg", title: "Hiking", alt: "Aymen on a hike", offset: "md:mt-12" },
          ].map((h) => (
            <figure key={h.title} className={`flex flex-col gap-4 ${h.offset}`}>
              <Photo
                src={h.src}
                alt={h.alt}
                className="aspect-[3/4]"
                sizes="(min-width: 768px) 33vw, 100vw"
              />
              <figcaption className="font-zl text-2xl">{h.title}</figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-16 max-w-[60ch] font-zl text-lg md:text-xl leading-relaxed text-foreground/60">
          I also really like video games, though these days I rarely find the time.
        </p>
      </section>

      {/* ---------- Books ---------- */}
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:grid-cols-12 md:gap-16 md:px-8 md:py-32">
        <div className="order-2 flex flex-col justify-center gap-8 md:order-1 md:col-span-6">
          <Heading initial="B" rest="ooks" />
          <Body>
            I have a big book collection and I read across a lot of subjects, just not much
            fiction. Most of my shelf is self-development, Islamic books, and history.
          </Body>
          <ul className="flex flex-col divide-y divide-foreground/10 border-y border-foreground/10 font-zl text-xl md:text-2xl">
            {["Self-development", "Islamic books", "History"].map((g) => (
              <li key={g} className="py-4">
                {g}
              </li>
            ))}
          </ul>
        </div>
        <Photo
          src="/personal/books.jpeg"
          alt="Aymen's book collection"
          className="order-1 aspect-[4/5] md:order-2 md:col-span-6"
        />
      </section>

      {/* ---------- Now & next ---------- */}
      <section className="border-t border-foreground/10 px-4 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">
          <div className="flex flex-col gap-6">
            <Heading initial="N" rest="ow" />
            <Body>
              I work as a receptionist at Limeworth, where I also train new receptionists.
            </Body>
          </div>
          <div className="flex flex-col gap-6">
            <Heading initial="N" rest="ext" />
            <Body>
              My goal is to become a software engineer at a company that makes a difference and build innovation that brings about positive change.
            </Body>
          </div>
        </div>

        <p className="mx-auto mt-32 max-w-4xl text-center font-zl text-4xl md:text-6xl leading-tight">
          Sedelous Software Engineer. <br className="hidden md:block" /> Lifelong Learner. <br className="hidden md:block" />
        </p>
      </section>
    </div>
  );
};

export default Page;