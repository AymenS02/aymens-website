"use client";

import Image from "next/image";
import { CONTAINER, SectionHeading, useReveal } from "@/components/ui";

const Education = () => {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} id="education" aria-labelledby="education-title" className="py-16 md:py-20">
      <div className={CONTAINER}>
        <SectionHeading id="education-title" text="Education" />

        <dl className="border-y border-white/10">
          <div
            data-reveal
            className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-[11rem_1fr]"
          >
            <dt className="font-jbm text-xs uppercase tracking-[0.2em] text-neutral-400 md:pt-1.5">
              2021 – 2026
            </dt>
            <dd className="flex items-center gap-4">
              <Image
                src="/mac.png"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 object-contain opacity-80"
              />
              <span>
                <span className="block font-zl text-xl leading-tight text-neutral-100 md:text-2xl">
                  McMaster University
                </span>
                <span className="mt-1 block font-jbm text-xs uppercase tracking-[0.2em] text-neutral-300">
                  Honours B.Sc., Mathematics &amp; Computer Science
                </span>
              </span>
            </dd>
          </div>

          <div
            data-reveal
            className="grid gap-x-10 gap-y-3 border-t border-white/10 py-6 md:grid-cols-[11rem_1fr]"
          >
            <dt className="font-jbm text-xs uppercase tracking-[0.2em] text-neutral-400 md:pt-1.5">
              2026 · Certification
            </dt>
            <dd>
              <span className="block font-zl text-xl leading-tight text-neutral-100 md:text-2xl">
                Microsoft Certified: Azure AI Cloud Developer Associate
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};

export default Education;
