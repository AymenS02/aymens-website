"use client";

import { useState } from "react";
import Image from "next/image";
import { projects as rawProjects } from "@/data/projects";
import { CONTAINER, SectionHeading, focusRing, useReveal } from "@/components/ui";

type Project = {
  title: string;
  description: string;
  outcome?: string;
  tech: string[];
  liveLink?: string;
  githubLink?: string;
  image: string;
  category: string;
  featured?: boolean;
};

const projects = rawProjects as Project[];
const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

const name = (p: Project) => p.title.split(" — ")[0];

/* ------------------------------ live / code links ----------------------------- */
const ProjectLinks = ({ p }: { p: Project }) => (
  <div className="flex items-center gap-5 font-jbm text-xs uppercase tracking-[0.2em]">
    {p.liveLink && (
      <a
        href={p.liveLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name(p)} live site (opens in a new tab)`}
        className={`border-b border-white/25 pb-0.5 text-neutral-100 transition-colors hover:border-white ${focusRing}`}
      >
        Live ↗
      </a>
    )}
    {p.githubLink && (
      <a
        href={p.githubLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name(p)} source code on GitHub (opens in a new tab)`}
        className={`border-b border-white/25 pb-0.5 text-neutral-300 transition-colors hover:border-white hover:text-neutral-100 ${focusRing}`}
      >
        Code ↗
      </a>
    )}
  </div>
);

/* ------------------------------- featured card ------------------------------- */
const Card = ({ p, first }: { p: Project; first: boolean }) => (
  <li data-reveal className="grid gap-5 md:grid-cols-[16rem_1fr] md:items-start md:gap-8">
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10">
      <Image
        src={p.image}
        alt={`Screenshot of ${name(p)}`}
        fill
        sizes="(min-width: 768px) 256px, 100vw"
        loading={first ? "eager" : "lazy"}
        className="object-cover object-top"
      />
    </div>

    <div className="min-w-0">
      <h3 className="font-zl text-2xl leading-tight text-neutral-100">{name(p)}</h3>
      <p className="mt-2 font-zl leading-snug text-neutral-300">{p.outcome ?? p.description}</p>

      <ul aria-label="Tech" className="mt-4 flex flex-wrap gap-2 font-jbm text-[11px] uppercase tracking-widest text-neutral-300">
        {p.tech.slice(0, 5).map((t) => (
          <li key={t} className="border border-white/15 px-2 py-1">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <ProjectLinks p={p} />
      </div>
    </div>
  </li>
);

/* --------------------------------- section --------------------------------- */
export default function Projects() {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState(false);

  return (
    <section ref={ref} id="projects" aria-labelledby="projects-title" className="py-12 md:py-16">
      <div className={CONTAINER}>
        <SectionHeading id="projects-title" text="Projects" />

        <ul className="flex flex-col gap-10">
          {featured.map((p, i) => (
            <Card key={p.title} p={p} first={i === 0} />
          ))}
        </ul>

        {others.length > 0 && (
          <div className="mt-10 border-t border-white/10 pt-6">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="all-projects"
              onClick={() => setOpen((o) => !o)}
              className={`font-jbm text-xs uppercase tracking-[0.2em] text-neutral-300 transition-colors hover:text-neutral-100 ${focusRing}`}
            >
              {open ? "Hide other projects" : `View all projects (${others.length} more)`}
            </button>

            <ul id="all-projects" hidden={!open} className="mt-6">
              {others.map((p) => (
                <li
                  key={p.title}
                  className="grid gap-x-8 gap-y-2 border-t border-white/10 py-4 md:grid-cols-[1fr_auto] md:items-center"
                >
                  <div className="min-w-0">
                    <h3 className="font-zl text-lg text-neutral-100">{name(p)}</h3>
                    <p className="mt-1 font-jbm text-xs text-neutral-400">
                      {p.tech.slice(0, 4).join(" · ")}
                    </p>
                  </div>
                  <ProjectLinks p={p} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
