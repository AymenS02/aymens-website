"use client";

import Image from "next/image";
import { CONTAINER, SectionHeading, useReveal } from "@/components/ui";

const ROW =
  "flex flex-col gap-x-8 gap-y-2 py-5 sm:flex-row sm:items-start sm:justify-between md:py-6";
const DATE =
  "shrink-0 font-jbm text-xs uppercase tracking-[0.2em] text-neutral-400 sm:pt-1.5";

const Education = () => {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} id="education" aria-labelledby="education-title" className="py-12 md:py-16">
      <div className={CONTAINER}>
        <SectionHeading id="education-title" text="Education" />

        <ul className="divide-y divide-white/10 border-y border-white/10">
          <li data-reveal className={ROW}>
            <div className="flex min-w-0 items-center gap-4">
              <Image
                src="/mac.png"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 shrink-0 object-contain opacity-80"
              />
              <div className="min-w-0">
                <h3 className="font-zl text-xl leading-tight text-neutral-100 md:text-2xl">
                  McMaster University
                </h3>
                <p className="mt-1 font-jbm text-xs uppercase tracking-[0.2em] text-neutral-300">
                  Honours B.Sc., Mathematics &amp; Computer Science
                </p>
              </div>
            </div>
            <p className={DATE}>2021 – 2026</p>
          </li>

          <li data-reveal className={ROW}>
            <div className="min-w-0">
              <h3 className="font-zl text-xl leading-tight text-neutral-100 md:text-2xl">
                Azure AI Cloud Developer Associate
              </h3>
              <p className="mt-1 font-jbm text-xs uppercase tracking-[0.2em] text-neutral-300">
                Microsoft Certified
              </p>
            </div>
            <p className={DATE}>2026</p>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Education;
