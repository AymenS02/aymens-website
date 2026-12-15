"use client";

import Link from "next/link";
import { LinkRow } from "@/components/Hero";
import { CONTAINER, SectionHeading, focusRing, useReveal } from "@/components/ui";

const Contact = () => {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} id="contact" aria-labelledby="contact-title" className="pb-24 pt-16 md:pb-32 md:pt-20">
      <div className={CONTAINER}>
        <SectionHeading id="contact-title" text="Contact" />

        <div data-reveal className="grid gap-10 border-t border-white/10 pt-8 md:grid-cols-2 md:gap-12">
          <div>
            <p className="max-w-[44ch] font-zl text-lg leading-snug text-neutral-200">
              Born in Toronto, raised in Hamilton. I&apos;m youth president at the Muslim
              Association of Hamilton, and outside work I play pickleball, snowboard and hike.
            </p>
            <Link
              href="/personal-life"
              className={`mt-4 inline-block border-b border-white/25 pb-0.5 font-jbm text-xs uppercase tracking-[0.2em] text-neutral-300 transition-colors hover:border-white hover:text-neutral-100 ${focusRing}`}
            >
              More about me →
            </Link>
          </div>

          <div>
            <p className="font-zl text-lg leading-snug text-neutral-100">
              Open to full-time software roles in Canada &amp; the US.
            </p>
            <a
              href="mailto:shoteriaymen@gmail.com"
              className={`mt-3 inline-block font-jbm text-sm text-neutral-100 underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white ${focusRing}`}
            >
              shoteriaymen@gmail.com
            </a>
            <LinkRow className="mt-6" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
