"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const excuses = [
  "I checked with reception. Nobody by that name has checked in.",
  "The page went out for pickleball and never came back.",
  "It's somewhere on a hiking trail with no signal.",
  "I looked everywhere. Even behind the self-development books.",
  "It works on my machine.",
  "This route is still in my backlog, right after sleep.",
  "My friends say I smile too much. This page made me stop.",
  "I would blame the intern, but I'm the intern.",
  "Somewhere a missing semicolon is laughing at both of us.",
];

const NotFound = () => {
  const pathname = usePathname();
  const [i, setI] = useState(0);

  const nextExcuse = () => {
    setI((prev) => {
      let n = prev;
      while (n === prev) n = Math.floor(Math.random() * excuses.length);
      return n;
    });
  };

  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-10 px-4 text-center">
      <h1 className="flex items-center" aria-label="404">
        <span className="text-8xl md:text-9xl font-nis -mr-3">4</span>
        <span className="text-7xl md:text-8xl font-zl">0</span>
        <span className="text-8xl md:text-9xl font-nis -ml-1">4</span>
      </h1>

      <div className="flex flex-col items-center gap-4">
        <p className="font-zl text-3xl md:text-4xl">Well, this is awkward.</p>
        <p className="max-w-[40ch] break-all font-zl text-lg text-foreground/60">
          There&apos;s nothing at{" "}
          <span className="text-foreground">{pathname}</span>
        </p>
      </div>

      <p
        key={i}
        aria-live="polite"
        className="min-h-16 max-w-[44ch] font-zti text-xl md:text-2xl leading-relaxed text-foreground/80 motion-safe:animate-pulse motion-safe:[animation-iteration-count:1]"
      >
        &ldquo;{excuses[i]}&rdquo;
      </p>

      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <Link
          href="/"
          className="rounded-full bg-foreground px-8 py-4 font-zl text-lg text-background outline-2 outline-solid outline-foreground outline-offset-8 transition-[outline-offset] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:outline-offset-2 focus-visible:outline-offset-2"
        >
          Take me home
        </Link>
        <button
          type="button"
          onClick={nextExcuse}
          className="cursor-pointer rounded-full border border-foreground/30 px-8 py-4 font-zl text-lg transition-colors duration-300 hover:border-foreground focus-visible:border-foreground focus-visible:outline-none"
        >
          Give me another excuse
        </button>
      </div>
    </section>
  );
};

export default NotFound;