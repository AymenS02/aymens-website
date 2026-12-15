"use client";

import { useState } from "react";
import Image from "next/image";
import { experiences } from "@/data/experiences";
import { CONTAINER, SectionHeading, focusRing, useReveal } from "@/components/ui";

type Experience = {
  company: string;
  period: string;
  role: string;
  image: string;
  shown?: number;
  highlights: { text: string }[];
};

const data = experiences as Experience[];
const src = (s: string) => s.replace(/^\.\//, "/");

/* --------------------------------- one job --------------------------------- */
function Job({ e, i }: { e: Experience; i: number }) {
  const [open, setOpen] = useState(false);
  const shown = e.shown ?? 2;
  const visible = e.highlights.slice(0, shown);
  const extra = e.highlights.slice(shown);
  const isCurrent = /present/i.test(e.period);
  const moreId = `job-${i}-more`;

  return (
    <li data-reveal className="border-t border-white/10 py-5 md:py-6">
      <div className="min-w-0">
        <div className="flex flex-col gap-x-8 gap-y-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative h-9 w-9 shrink-0">
              <Image src={src(e.image)} alt="" fill sizes="36px" className="object-contain" />
            </div>
            <div className="min-w-0">
              <h3 className="font-zl text-xl leading-tight text-neutral-100 md:text-2xl">
                {e.company}
              </h3>
              {e.role !== e.company && (
                <p className="mt-1 font-jbm text-xs uppercase tracking-[0.2em] text-neutral-300">
                  {e.role}
                </p>
              )}
            </div>
          </div>

          <p className="inline-flex shrink-0 items-center gap-2 font-jbm text-xs uppercase tracking-[0.2em] text-neutral-400 sm:pt-1.5">
            {isCurrent && (
              <span
                aria-hidden
                className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-neutral-100 motion-reduce:animate-none"
              />
            )}
            {e.period}
          </p>
        </div>

        <ul className="mt-3 flex max-w-[80ch] flex-col gap-2 font-zl leading-snug text-neutral-200">
          {visible.map((h) => (
            <li key={h.text} className="relative pl-4">
              <span aria-hidden className="absolute left-0 top-[0.6em] h-px w-2 bg-white/40" />
              {h.text}
            </li>
          ))}
        </ul>

        {extra.length > 0 && (
          <>
            <ul
              id={moreId}
              hidden={!open}
              className="mt-2 flex max-w-[80ch] flex-col gap-2 font-zl leading-snug text-neutral-300"
            >
              {extra.map((h) => (
                <li key={h.text} className="relative pl-4">
                  <span aria-hidden className="absolute left-0 top-[0.6em] h-px w-2 bg-white/25" />
                  {h.text}
                </li>
              ))}
            </ul>

            <button
              type="button"
              aria-expanded={open}
              aria-controls={moreId}
              onClick={() => setOpen((o) => !o)}
              className={`mt-3 font-jbm text-xs uppercase tracking-[0.2em] text-neutral-400 transition-colors hover:text-neutral-100 ${focusRing}`}
            >
              {open ? "Show less" : `+ ${extra.length} more`}
              <span className="sr-only"> about {e.company}</span>
            </button>
          </>
        )}
      </div>
    </li>
  );
}

/* --------------------------------- section --------------------------------- */
const Work = () => {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} id="work" aria-labelledby="work-title" className="py-12 md:py-16">
      <div className={CONTAINER}>
        <SectionHeading id="work-title" text="Work" />
        <ol className="border-b border-white/10">
          {data.map((e, i) => (
            <Job key={e.company} e={e} i={i} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Work;
