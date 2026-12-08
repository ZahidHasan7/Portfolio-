# Academic portfolio (Master's / PhD applications)

A one-page academic site for supervisors and scholarship committees: research interests with open questions,
publications, research experience, education, awards, and references. It has its own "manuscript" design and shares
no code with the other two sites.

- Static HTML with **no npm dependencies** and no client-side JavaScript. Node 20+ is the only requirement.
- Light or dark follows the visitor's system setting. Printing the page gives a clean CV.

## Layout

| Path | What it is |
| --- | --- |
| `src/content.mjs` | All text, links and lists. Edit this to update the site. |
| `src/render.mjs` | Turns the content into HTML; every string is escaped. |
| `src/styles.css` | The whole design. |
| `scripts/build.mjs` | Writes `dist/` (index, 404, robots.txt, sitemap.xml, styles, `public/` files). |
| `public/` | Copied as-is: favicon, and `cv.pdf` if you add one. |
| `test/site.test.mjs` | `node --test` checks: escaping, links, ids, metadata, no phone number. |

## Commands

```bash
npm test          # run the checks
npm run build     # build into dist/
npm run preview   # build and serve on http://localhost:4180
```

## Common updates

- **Add a paper or change a status:** edit `publications` in `src/content.mjs`. Statuses come from `STATUS`.
- **Add the CV:** put the PDF at `public/cv.pdf`. The header shows a "CV (PDF)" link only when that file exists.
- **Change the address:** update `SITE_URL` in `src/content.mjs` (it is used for the canonical URL and sitemap).

## Netlify

Base directory `academic`, build command `npm run build`, publish directory `dist`, production branch `main`.
The settings are also in `netlify.toml`.
