# Academic portfolio (placeholder)

Not built or deployed yet. This folder reserves the structure so the academic version can be added without
restructuring the repository.

**Current state:** `public/index.html` is a static "being prepared" page marked `noindex`. `netlify.toml` has no
build step and publishes `public/`.

## When you start building it

1. Create the app in this folder, for example with Vite: `npm create vite@latest . -- --template react`.
   Keep all its files (including `package.json`) inside `academic/`, so it stays independent of the other sites.
2. Update `netlify.toml`: `command = "npm ci && npm run build"`, `publish = "dist"`.
3. Check it builds from a clean install: `cd academic && npm ci && npm run build`.
4. Create a new Netlify site linked to this repository with **base directory `academic`** and production branch `main`
   (see the root README for the full checklist).
