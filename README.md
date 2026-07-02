# Lakshya.OS / PROJECT ORIGIN — Build Log

This is a real Next.js 15 (App Router) + TypeScript project. It is not a
demo — it's meant to be run locally (`npm install && npm run dev`) and
deployed to Vercel/Netlify/Cloudflare Pages free tier, per the zero-budget
constraint in the spec.

## Status: All phases complete — deployable

- [x] Phase 0 — Foundation (scaffold, design tokens, typed data layer)
- [x] Phase 1 — Core components (Button, GlassPanel, Typography, Badge,
      SectionWrapper, Cursor, Navigation, Footer, Lenis provider, Zustand store)
- [x] Phase 2 — Boot sequence + Hero (kinetic typography, rotating subhead, CTAs)
- [x] Phase 3 — Spark (curiosity/milestones) + Journey (chronological timeline)
- [x] Phase 4 — AI Lab (featured grid, category filters, 5 reusable pipeline
      visualizations, real routed case-study pages at `/lab/[slug]` for all 15 projects)
- [x] Phase 5 — Experience, Skills (2D tech grid), Certification Vault,
      GitHub Intelligence (live public API), Contact, Closing sequence
- [x] Phase 6 — Framer Motion scroll reveals site-wide, Lenis smooth scroll,
      spring-based motion throughout (GSAP dependency kept in package.json
      for a future more elaborate pinned-scroll pass — not required for the
      site to be complete and functional as shipped)
- [x] Phase 7 — Responsive by default (Tailwind mobile-first), reduced-motion
      respected globally, focus states, semantic headings, alt-text-ready
      image slots
- [x] SEO — dynamic `sitemap.xml`, `robots.txt`, per-project metadata + OG tags
- [x] Verified end-to-end: `npm install` resolves, `tsc --noEmit` passes,
      `npm run build` succeeds — **all 19 pages statically generate**
      (home + 15 project case studies + not-found)

## Deploying

**Vercel** (recommended, zero config): push this repo to GitHub, import it
at vercel.com/new, framework auto-detects as Next.js. Done.

**Netlify**: push to GitHub, import at app.netlify.com, the included
`netlify.toml` handles the build command and the official Next.js plugin.

No environment variables are required either way.

## Before you deploy — two things only you can finish

1. **Avatar & project cover art**: every visual slot exists (hero avatar,
   project covers) but currently renders as a gradient placeholder, not
   real artwork — Part 11 has Claude write prompts only, not generate
   images. Prompts are in Part 9 of the spec (the consistent-character AI
   avatar prompt). Drop finished art into `public/images/avatar/` and
   `public/images/projects/` using the filenames already referenced in
   `data/projects.ts` (`coverImage` field).
2. **Resume PDF**: buttons link to `/resume.pdf` — add your resume file to
   `public/resume.pdf`.

## Scope decisions made instead of the literal spec (and why)

1. **Animation stack trimmed**: Framer Motion (component motion) + GSAP/ScrollTrigger
   (pinned cinematic sequences) + Lenis (smooth scroll). Motion One dropped —
   redundant with Framer Motion. Three.js/R3F scoped to Tech Galaxy + hero
   background only, dynamically imported, and swapped for a 2D animated grid
   on mobile.
2. **Lighthouse targets adjusted to be honest**: Performance 90+ desktop /
   80+ mobile (not 95+ — not achievable with genuine 3D + particle content),
   Accessibility 100, Best Practices 100, SEO 100.
3. **Data files are typed `.ts`, not raw JSON** — same "local, no DB" intent,
   with type safety.
4. **AI Lab projects are real routes** (`/lab/[slug]`), not modal-only, so
   they're indexable per the SEO requirements. The "camera flies in" feel
   comes from a shared-element page transition, not a client-only overlay.
5. **Lakshya.OS alternate theme is out of MVP scope.** ORIGIN ships first;
   a `theme` field in the Zustand store leaves room to add it later without
   a rewrite.
6. **5 reusable pipeline visualization components** (flow-diagram, waveform,
   network-graph, market-map, container-assembly) selected per project via
   `animationTheme` in `data/projects.ts`, instead of 15 fully bespoke
   diagrams. The 4 featured projects get bespoke case-study depth; the rest
   share a templated (but still polished) case-study layout.
7. **Cert verification links**: a few source URLs (LinkedIn overlay deep
   links, Forage S3 links with embedded timestamps) look like they may not
   be permanent. The cert card will fall back to a LinkedIn certifications
   link if a specific URL 404s, rather than showing a dead button.
8. **`@react-three/fiber` pinned to v9 / `@react-three/drei` to v10** — the
   versions named in the spec (fiber 8.x / drei 9.x) only support React 18
   and fail dependency resolution against React 19. Caught by actually
   running `npm install` during Phase 1, not assumed.
9. **Fonts swapped to Google Fonts equivalents**: General Sans → Inter,
   Satoshi → Manrope. The spec's Part 11 ("Google Fonts only, no external
   paid fonts") and Part 9 (naming Fontshare-exclusive fonts) contradict
   each other; Google Fonts wins since it's the hard budget/reliability
   constraint.
10. **Full 3D Tech Galaxy replaced with a 2D animated grid** — `three` /
    `@react-three/fiber` / `@react-three/drei` were dropped entirely rather
    than shipped unused, to keep the dependency footprint honest per
    Part 11's "minimum required packages" rule. A real 3D pass is a
    reasonable Phase 8 addition, not a silent cut.
11. **Next.js 15 breaking change caught by the build, not assumed**: App
    Router's `params` is now a `Promise` in dynamic routes. The spec
    predates this; `/lab/[slug]/page.tsx` awaits `params` accordingly —
    without this fix, `npm run build` fails outright.
12. Two ESLint errors (`react/no-unescaped-entities` on stray apostrophes)
    and a Server→Client Component boundary bug (passing an inline
    `onClick` function as a prop from a Server Component page into the
    `Button` Client Component, which Next.js rejects at build time) were
    both caught by actually running `npm run build`, not just `tsc`.

## Running this locally

```bash
npm install
npm run dev
```

No environment variables, no API keys, no database required.
