# Portfolio-

One repository, three independently deployed portfolio sites. Each lives in its own folder, with its own
`package.json` and `netlify.toml`, and is a separate Netlify site. They share no code or layout.

| Site | Folder | Netlify site | URL | Status |
|---|---|---|---|---|
| Industry | `my-portfolio/` | `zahid7` | https://zahid7.netlify.app | Live |
| AI engineer | `ai-engineer/` | `zahidhasan7` | https://zahidhasan7.netlify.app | Configured |
| Academic | `academic/` | `zahid7-academic` (proposed name, not created yet) | https://zahid7-academic.netlify.app | Built, not deployed |

## Netlify settings per site

| Site | Base directory | Build command | Publish directory | Production branch |
|---|---|---|---|---|
| Industry | `my-portfolio` | `npm install && npm run build` (from its `netlify.toml`) | `dist` | `main` |
| AI engineer | Repository root | `npm --prefix ai-engineer ci && npm --prefix ai-engineer run build` | `ai-engineer/dist` | `three-sites` |
| Academic | `academic` | `npm ci && PUBLIC_SITE_URL=$URL npm run build` (from its `netlify.toml`; Node 24) | `dist` | `main` |

Leave **package directory** empty for all three. `zahidhasan7` uses the root `netlify.toml` to build and publish the
AI engineer portfolio. Sites with a configured base directory use the `netlify.toml` in that directory, with
publish paths relative to the base.

**Builds stay independent.** When a base directory is set, Netlify compares that folder with its last build and
skips the build if nothing in it changed. A commit that only touches `ai-engineer/` doesn't rebuild the industry
site. If a site ever rebuilds unnecessarily, add
`ignore = "git diff --quiet $CACHED_COMMIT_REF $COMMIT_REF ."` to that site's `[build]` section (for the industry
site, set it in the Netlify UI instead so its folder stays untouched).

## How to update a version

1. Work on a branch. Keep app changes inside that site's folder.
2. Check it builds from a clean install, for example `cd ai-engineer && npm ci && npm run build`.
3. Open a pull request into the site's production branch. Netlify builds a deploy preview if enabled.
4. Merge to deploy.

## How to add a new version

1. Create a folder at the repository root (e.g. `academic/`) containing the app, its `package.json` and a
   `netlify.toml` with `command` and `publish` (no `base`: that's a site setting).
2. Check `cd <folder> && npm ci && npm run build` works from a clean clone.
3. In Netlify: *Add new site → Import from Git → ZahidHasan7/Portfolio-*. Set **base directory** to the folder,
   leave package directory empty, production branch `main`.
4. Do a draft deploy first and check it before linking or publishing.

## Rolling back

- A site: Netlify *Deploys* → pick the previous published deploy → *Publish deploy* (instant, no rebuild).
- Code: `git revert -m 1 <merge-commit>` on `main`. Tag `baseline-pre-upgrade` marks the state before the
  three-site restructure.

## Other folders

- `docs/` (local only, not in the repository) — audit, design proposals and reports.
- `.claude/skills/` — Claude Code project skills used while designing (not part of any site).
- Root `package.json` / `package-lock.json` — older files; the portfolio builds use their own app dependencies.
