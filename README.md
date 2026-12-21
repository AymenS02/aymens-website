# Aymen Shoteri — Portfolio

My personal portfolio site: a dark, editorial-style showcase of my work as a full-stack developer, built with Next.js, Tailwind CSS and GSAP.

**Live site:** www.aymenshoteri.com
**Contact:** [shoteriaymen@gmail.com](mailto:shoteriaymen@gmail.com) · [LinkedIn](https://www.linkedin.com/in/aymen-shoteri/) · [GitHub](https://github.com/AymenS02)

---

## Overview

The site is one long scrolling page split into sections:

| Section | What's there |
| --- | --- |
| **Home** | Hero with a script-initial name over a portrait, tagline, location, and social links with a roll-on-hover effect |
| **Work** | Professional experience: company, role, period and highlights |
| **Education** | McMaster University, Honours Mathematics and Computer Science (2021–2026) |
| **Projects** | Featured and categorized projects with tech stack, live demo and source links |
| **Personal** | A bit about me outside of code |

A fixed nav on the right side tracks the current section and jumps between them.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (React, TypeScript)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animation:** [GSAP](https://gsap.com/) with ScrollTrigger
- **Smooth scrolling:** [Lenis](https://lenis.darkroom.engineering/)
- **Deployment:** [Vercel](https://vercel.com/)

## Design

- **Theme:** dark charcoal (`#252525`) with off-white text, going for a quiet, luxury feel
- **Typography:** section headings pair a script capital with serif text (e.g. a script **W** followed by serif **ork**); small text and links use a monospace font
- **Motion:** GSAP reveals, text-roll hovers and scroll-driven transitions, timed to feel smooth rather than flashy

## Getting Started

### Prerequisites

- Node.js 18.18 or newer
- npm, yarn, or pnpm

### Install and run

```bash
git clone https://github.com/AymenS02/<repo-name>.git
cd <repo-name>
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Editing Content

All content is data-driven, so updating the site rarely means touching components.

### Projects

Projects live in a `projects` array. Each entry looks like this:

```ts
{
  title: "Khan's Food",
  description: "Catering and pickup ordering platform with Stripe payments, customer accounts and an admin dashboard.",
  tech: ["Next.js", "TypeScript", "MongoDB", "Stripe"],
  liveLink: "https://...",
  githubLink: "https://github.com/AymenS02/...",
  image: "/projects/khans-food.png",
  category: "production", // "production" | "tools" | "simulations" | "data"
  featured: true,
}
```

- `featured: true` pins a project to the top of the Projects section.
- `category` controls which filter group the project appears under.

### Work Experience

Experience entries live in an `experiences` array:

```ts
{
  company: "Innova Museums",
  period: "Nov 2026 – Present",
  role: "Technical Lead",
  image: "/work/innova.png",
  highlights: [
    { icon: "database", text: "Built the data model for 400+ museum records" },
  ],
}
```

## Deployment

The site deploys to Vercel. Every push to `main` triggers a production deploy, and every pull request gets a preview URL.

To deploy your own copy, import the repo at [vercel.com/new](https://vercel.com/new). No environment variables are required.

## License

© Aymen Shoteri. All rights reserved. The code is public for reference, but please don't reuse the design or content as your own portfolio.
