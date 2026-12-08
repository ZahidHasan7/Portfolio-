# AI-engineer portfolio (zahidhasan7.netlify.app)

Personal portfolio site: an AI software engineer's selected work, case studies, experience and research.
React 19 + Vite + Tailwind CSS, prerendered to static HTML at build time and hosted on Netlify.

Design: the "Systems Sheet" direction — the site is drawn as an engineering
drawing sheet, the hero is an interactive systems map, and factual claims carry bracketed citations that link
to the exact file and commit behind them.

## Local setup

Requires Node.js 20+.

```bash
cd ai-engineer
npm ci
npm run dev        # http://localhost:5173 (client-rendered, hot reload)
```

To see exactly what will be deployed (prerendered HTML):

```bash
npm run build
npm run preview    # http://localhost:4173
```

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Client build → SSR build → `scripts/prerender.mjs` writes one HTML file per route plus `sitemap.xml` |
| `npm run preview` | Serves `dist/` |
| `npm run lint` | ESLint, zero warnings allowed |
| `npm test` | Vitest unit, component, content-integrity and hydration tests |
| `npm run check` | lint + test + build — run before every deploy |

## Editing content

All copy and facts live in `src/content/`, not in components:

| File | Contains |
|---|---|
| `profile.js` | Name, headline, intro, at-a-glance facts, education |
| `projects.js` | Re-exports featured projects (each becomes `/work/<slug>`) and the "More projects" list |
| `experience.js` | Work history |
| `research.js` | Publications, awards, certificates |
| `skills.js` | Grouped skills |
| `testimonials.js` | Teammate quotes |
| `featuredProjects.js` | The four featured projects: showcase figure data, key facts, full case studies |
| `evidence.js` | Every cited source, pinned to a commit — claims reference these by key |
| `systems.js` | Systems-map nodes, the cited relationships between them, and which project uses each |
| `meta.js` | Page titles, descriptions, JSON-LD and the list of prerendered routes |

Adding a featured project adds its case-study page, sitemap entry and metadata automatically.
`src/content/content.test.js` fails if a project is missing a code link, a case-study field or image alt text,
uses a placeholder link, cites evidence that doesn't exist, or links GitHub without pinning a commit.

**Adding a citation:** add an entry to `evidence.js`, then put its key in a `cite: [...]` array next to the claim.
Numbers are assigned per page in reading order.

Site-wide constants (URL, email, social links, CV path) are in `src/constants/site.js`; closed option sets
(link types, button variants, form states) are in `src/constants/enums.js`.

## Structure

```
src/
  app/App.jsx              routes
  components/layout/       Header, Footer, Layout (skip link, metadata, scroll/focus handling), ThemeToggle
  components/ui/           Button, ExternalLink, Icon, ProjectLinks, Section, TagList, TitleBlock
  components/citations/    Cite (bracketed markers), References (numbered source list), CitationContext
  features/home/           homepage sections
  features/systems-map/    interactive systems map and its two drawing layouts
  features/work/           project showcases and their figures (screenshot, walkthrough, results, before/after)
  features/case-study/     case-study page and interactive architecture drawing
  features/contact/        contact form: pure helpers, hook, component
  features/not-found/      404 page
  content/                 all site copy and facts
  constants/               site constants and enums
  hooks/                   useDocumentMeta, useScrollOnNavigate, useActiveSection, useReveal
  lib/                     small utilities (class names, theme, citation numbering)
  styles/index.css         design tokens (light/dark) and base styles
  main.jsx                 client entry (hydrates prerendered HTML)
  entry-server.jsx         server entry used by the prerender script
scripts/prerender.mjs      writes dist/*.html and dist/sitemap.xml
public/                    favicon, OG image, robots.txt, resume.pdf
```

Imports use the `@/` alias for `src/` (configured in `vite.config.js` and `jsconfig.json`).

## Deployment (Netlify)

The `zahidhasan7` Netlify site builds from the repository root on `three-sites`. The root `netlify.toml` runs the
locked install and build in `ai-engineer/` and publishes `ai-engineer/dist/`. When deploying this app separately,
set the base directory to `ai-engineer` to use the configuration in this folder. `public/_headers` provides the
caching and security headers in either setup.

1. Run `npm run check` locally.
2. Push the branch to GitHub; Netlify builds it (a branch deploy or deploy preview, if enabled).
3. **Netlify Forms:** in *Site configuration → Forms*, make sure form detection is enabled. After the first deploy
   a form named `contact` appears. Add an email notification under *Forms → Form notifications* so messages reach
   your inbox. The form only works on Netlify — locally it shows the "didn't send" message by design.
4. After deploying, send one test message from the live site and confirm it arrives.

No environment variables or API keys are needed. The site makes no third-party requests.

## Theme

Dark ("night sheet") by default; the drafting-paper light theme is one click away; the toggle remembers
the choice in `localStorage` (failing silently when storage is blocked). Tokens are RGB channels in
`src/styles/index.css`, exposed to Tailwind as `bg`, `surface`, `ink`, `muted`, `line`, `grid`, `signal` (wires only)
and `accent` (text-safe signal colour). Fonts: IBM Plex Sans, Sans Condensed and Mono, self-hosted, Latin subset.

## Motion

All motion is CSS and respects `prefers-reduced-motion`. There is one orchestrated moment: the systems map's wires
trace once on load and again when a project is chosen. Everything else only responds to actions (tab underline,
stage selection). There are no scroll entrances or page fades, and no animation library.

## Design rules (from the `frontend-design` skill pass)

- The hero is the only drawn sheet: drafting grid, registration marks, title block. The rest of the page is plain paper.
- Labels are sentence case. Capitals appear only inside drawings, where they follow drafting lettering.
- Mono type only for real data: code, file paths, citations, values, diagram ports.
- Numbers only on real sequences: pipeline stages, map callouts, citations.
- No arrows appended to buttons, and no `A · B · C` metadata strings.
