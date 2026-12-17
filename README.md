# Shruti Daware — Portfolio

A personal portfolio for an aspiring AI/ML engineer, built with Next.js (App Router), TypeScript and Tailwind CSS v4. Static, fast, and maintained from a few typed content files.

## Quick start

Requires Node.js 18.18 or newer (20 LTS or 22 recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Before publishing, run the full check (lint, type-check, production build):

```bash
npm run check
npm run start   # serves the production build at http://localhost:3000
```

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Development server with hot reload    |
| `npm run lint`      | ESLint (Next.js core-web-vitals rules)|
| `npm run typecheck` | TypeScript, no emit                   |
| `npm run build`     | Production build                      |
| `npm run start`     | Serve the production build            |
| `npm run check`     | lint + typecheck + build              |

## Updating content

You never need to edit components to change what the site says. Everything lives in `src/content/`:

| File            | Holds                                                        |
| --------------- | ------------------------------------------------------------ |
| `satquery.ts`   | The featured SatQuery AI story: pipeline stages with built/scaffolded/planned status, architecture, your contribution, live link, screenshots |
| `site.ts`       | Name, role, headline, intro, résumé, social links, About and Contact copy, site URL |
| `projects.ts`   | Selected work and case-study content                         |
| `skills.ts`     | Technical focus groups                                       |
| `experience.ts` | Hackathons, communities and leadership timeline              |
| `types.ts`      | The data model all of the above follows                      |

### Placeholders

Anything not yet supplied is written as `todo("what to add")`. While `site.showPlaceholders` is `true`, these show on the page as dashed **To add:** markers so nothing gets missed.

When you are ready to publish, set `showPlaceholders: false` in `site.ts`. Any remaining gaps are then hidden cleanly (empty labels, timeline entries, nav links and panels disappear) instead of showing markers.

### Adding a project

Add an object to the `projects` array in `src/content/projects.ts`. A case-study page at `/work/<slug>` is generated automatically. Keep these honest:

- `status`: `"deployed"`, `"prototype"` or `"concept"`. It is shown as a badge on the home page and the case study.
- `highlights`: only things that are built and working.
- `planned`: ideas that are designed but not built. These appear under a separate "Not built yet" heading.
- `stack`: only technologies you can confirm the project uses.

### Adding screenshots

1. Put the image in `public/projects/<slug>/`, for example `public/projects/the-insurance-hub/home.png`.
2. Add it to the project:

```ts
image: {
  src: "/projects/the-insurance-hub/home.png",
  alt: "Home page of The Insurance Hub showing …",
  width: 1600,
  height: 1000,
},
```

The real screenshot then replaces the drawn illustration on both the home page and the case study. Images are served through `next/image` (AVIF/WebP, lazy-loaded, no layout shift because width and height are known).

### Résumé

Copy your PDF to `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `site.ts`. The "View résumé" buttons in the header, hero and footer appear automatically.

## Content still to provide

Verified and filled in: your name, education, skills, GDG, HackSpectra, Miss Fresher and Kathak (from your résumé); LinkedIn and GitHub; The Insurance Hub (from its repository, live site and real screenshots).

Still missing, and hidden until you add it (`showPlaceholders` is `false` in `site.ts`; set it to `true` to see the gaps marked):

- [ ] **NavSure:** your role, stack, what's built (model approach, confidence scores, dashboard), year, team, repo link, and whether "Prototype" is the right status.
- [ ] **dravAI:** what exists (research, designs, prototype) and what's planned, your role, stack and links.
- [ ] **Résumé PDF:** copy to `public/resume.pdf` and set `resumeUrl: "/resume.pdf"`. A download link then appears in the contact section.
- [x] **Email:** shrutidaware06@gmail.com, shown in the contact section.
- [ ] **Site URL:** set `url` in `site.ts` after deploying.
- [ ] **Copy to read in your own voice:** the About paragraphs, the "Decisions" notes on The Insurance Hub, and the team line ("Sole developer, working with the business owners").

## Project structure

```
src/
  app/
    layout.tsx            Fonts, metadata, header and footer
    page.tsx              Home page: section order
    work/[slug]/page.tsx  Case-study pages (statically generated)
    globals.css           Design tokens, base styles, scroll-motion utilities
  components/
    Hero.tsx                     Layered hero with parallax lines and work fragments
    work/PinnedProjectSequence   Pinned project showcase (stacked on small screens)
    work/ProjectStory            One project, used in both layouts
    SkillsSection.tsx            Interactive skills with honest notes
    ExperienceTimeline.tsx       Editorial timeline with a drawn spine
    AboutSection.tsx, ContactFooter.tsx
    SiteHeader.tsx               Nav with scroll-spy, mobile menu, progress bar
    motion/ScrollScene           Writes scroll progress (--p) onto an element
    motion/AnimatedHeading       Word-by-word reveals (on load or on scroll)
    motion/ScrollProgress        Page progress hairline
  content/                All editable content
  lib/scroll.ts           The scroll-progress engine
  lib/todo.ts             Placeholder helpers
public/projects/          Screenshots (The Insurance Hub is real, captured from its build)
```

## The SatQuery AI feature

The home page opens with SatQuery AI (`components/Hero.tsx`) and continues into a short pinned story (`components/satquery/SatQueryStory.tsx`): problem, pipeline, architecture, live demo. Every technical claim comes from the team repository's README and PROJECT_STATUS (October 2026), which state that the AI model layer is not running yet. That's why pipeline stages are labelled Built, Scaffolded or Planned. Update `src/content/satquery.ts` as stages land.

Screenshots of the live app: double-click `capture-satquery.bat` (uses Microsoft Edge in headless mode), then set `screenshot` in `satquery.ts`. Until then, the hero and demo stage show the labelled Earth-observation diagram (`GeoField.tsx`), which is an illustration, never app output.

## Scrolling and navigation

`components/motion/ScrollManager.tsx` decides where the page sits:
- A normal load or refresh opens at the top, on the introduction (the browser's automatic scroll restoration is turned off).
- A link that carries a section, like `/#satquery` or `/#work`, lands on that section once fonts and pinned sections have settled.
- Back and forward restore the previous position.
- In-page links scroll smoothly to just below the sticky header and don't add a `#hash` to the address bar, so refreshing returns to the top.

The page's own scrollbar is styled thin and quiet in `globals.css`; there are no nested scroll containers.

## How the motion works

There is no animation library. `src/lib/scroll.ts` is a ~150-line engine: one passive scroll listener, one `requestAnimationFrame` per frame and an `IntersectionObserver` that skips off-screen elements. It writes a number between 0 and 1 as the CSS variable `--p` onto each `ScrollScene`, and CSS in `globals.css` turns that into transforms, opacity or clip-path.

- **Both directions:** effects come from position, not from "has this fired", so scrolling up plays them backwards.
- **Pinned showcase:** CSS `position: sticky` inside a tall section. Nothing intercepts the wheel or touch scrolling. Below 1024px, or with reduced motion, projects stack as normal sections instead.
- **Safe defaults:** every effect falls back to its finished, visible state when `--p` isn't set. That covers no JavaScript, `prefers-reduced-motion`, and the moment before hydration.
- **Cleanup:** every scene unregisters itself on unmount, and listeners are removed when nothing is tracked.

To add motion to a new section, wrap it in `<ScrollScene mode="enter">` and use the utilities: `reveal-scroll` (via `AnimatedHeading`), `rise`, `px` with `--px-y`/`--px-x`, `draw-y`, `clip-reveal`.

## Design tokens

Ink, bone and alta crimson, defined once in `src/app/globals.css` and used everywhere through Tailwind classes (`bg-paper`, `bg-card`, `text-ink`, `text-accent`, `bg-accent-soft`, `border-rule` and so on). Crimson is a quiet nod to Kathak's alta red; it's kept for the hero object, key buttons and small marks.

| Token | Value | Use |
|---|---|---|
| paper | `#ece6d9` | Page background (bone) |
| card | `#f6f2ea` | Raised surfaces, type on ink |
| paper-deep | `#e2dacb` | Alternate sections |
| ink | `#121417` | Text and dark sections |
| accent | `#c8102e` | Crimson: key buttons, marks, progress |
| accent-soft | `#c9c2a6` | Khaki: type and fills on ink |
| slate | `#8c8670` | Quiet details, scrollbar |
| rule | `#cfc6b4` | Borders and separators |
| graphite | `#5b5648` | Supporting text on bone |
| mist | `#a39d86` | Supporting text on ink |

## Heading scanner

Display headings show a light band sweeping across them while hovered (`.scan` and `.scan-words` in `globals.css`, plus a reusable `TextScanner` in `src/components/ui/text-scanner.tsx`). It's adapted from the "animated-text-10" component without its cursor line, and done in CSS instead of the `motion` package, so it adds no dependency. Word-built headings sweep one word after another. The colour follows each heading's own colour token, and reduced motion shows solid text.

## The opening scene

`components/hero/HeroDeck.tsx` is a scroll-scrubbed introduction in four frames (name, curious, systems, impact). A deck of cards from the real projects rearranges between frames: fanned beside the name, NavSure and dravAI forward for "curious", SatQuery AI for "systems", The Insurance Hub for "impact". The text rises and clips in on a stagger, in reverse on the way up. The stage is CSS sticky, so the page scrolls normally. With reduced motion or no JavaScript, the frames stack with their cards beside them. The scroll-scrub timing is adapted from the "Lycoris Specimen" component you shared.

## Deployment

The site is fully static and works on any Node host. The simplest option is **Vercel**:

1. Push this folder to a GitHub repository.
2. Import the repository at vercel.com/new. Defaults are correct (framework: Next.js, build: `npm run build`).
3. Once deployed, set `url` in `src/content/site.ts` to your real domain and redeploy, so the canonical URLs, sitemap and social cards are correct.

Netlify and Cloudflare Pages also support Next.js with their standard Next.js adapters.

## Verification status

Checked on 21 October 2026 on the development PC (Next.js 15.5.28):

- `npm install`: succeeded.
- `npm run lint`: no ESLint warnings or errors.
- `npm run typecheck`: passed.
- `npm run build`: passed. All 11 routes were prerendered statically, including the three case-study pages. First-load JavaScript is about 112 kB.
- In a headless browser at 1440px, 820px and 390px wide: no horizontal overflow and no console or hydration errors. The mobile menu opens and closes, including with Escape. The skip link is the first keyboard stop.

`run-checks.bat` repeats the install, lint, type-check and build in one go on Windows and writes the output to `check-log.txt`.

Follow-ups:

- `npm install` reported 7 known vulnerabilities (1 moderate, 6 high) in installed packages. Run `npm audit` to see which packages they are in. Avoid `npm audit fix --force`, which can install breaking major versions.
- `next lint` is deprecated as of Next.js 15.5. When you move to Next.js 16, run `npx @next/codemod@canary next-lint-to-eslint-cli .`.
