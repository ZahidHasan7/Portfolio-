# M. M. Zahid Hasan — academic & research portfolio

A static, multi-page academic site built with [Astro](https://astro.build). There is no framework runtime on the client. The only JavaScript is a small script for the theme toggle, the mobile menu, copy-to-clipboard and the case-study table of contents.

## Pages

| Path | Content |
| --- | --- |
| `/` | Profile, research highlights, interests, publications, featured projects, timeline, contact |
| `/research/` | Research statement: eight themes with open questions, research experience, methods |
| `/publications/` | Publications and manuscripts with status, award, role and a copy-citation button |
| `/projects/` | Five case studies plus other projects |
| `/projects/<slug>/` | Case study: problem, contribution, pipeline, decisions, results, limitations and numbered evidence links pinned to commits |
| `/cv/` | Web CV that prints cleanly; links the PDF |
| `/404` | Not-found page |

## Editing content

All content lives in `src/data/`:

- `academic.js`: profile, interests, publications, experience, education, awards, certificates, service, skills, references, timeline
- `featuredProjects.js`, `projects.js`, `evidence.js`, `skills.js`, `testimonials.js`: ported from `ai-engineer/src/content` in the Portfolio- repository, plus the EEG Decoder Benchmark

To add a paper, add an entry to `publications` in `academic.js` and use one of the values in `STATUS`. To replace the CV, overwrite `public/resume.pdf`.

## Commands

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs dist/
npm run preview   # serve the build
```

Needs Node 22.23.4 or later (Astro 7). Set `PUBLIC_SITE_URL` at build time so the canonical URLs, the sitemap and the Open Graph tags use the real domain. Netlify does this through `netlify.toml`.

## Deploying to Netlify

This site lives in `academic/` in the `Portfolio-` repository and has its own Netlify site. Use these settings:

| Setting | Value |
| --- | --- |
| Base directory | `academic` |
| Package directory | *(empty)* |
| Build command | `npm ci && PUBLIC_SITE_URL=$URL npm run build` (from `netlify.toml`) |
| Publish directory | `dist` |
| Production branch | `main` |

`vercel.json` holds equivalent settings in case the site is ever hosted on Vercel.
