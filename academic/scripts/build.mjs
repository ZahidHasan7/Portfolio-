// Builds the static academic site into dist/. No dependencies: Node 20+ only.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CV_PATH, SITE_URL } from "../src/content.mjs";
import { renderHome, renderNotFound } from "../src/render.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const hasCv = existsSync(join(root, "public", CV_PATH.slice(1)));

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
cpSync(join(root, "public"), dist, { recursive: true });
cpSync(join(root, "src", "styles.css"), join(dist, "styles.css"));

writeFileSync(join(dist, "index.html"), renderHome({ hasCv }));
writeFileSync(join(dist, "404.html"), renderNotFound());
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_URL}/</loc></url>\n</urlset>\n`,
);

console.log(`Built dist/ (${hasCv ? "with" : "without"} cv.pdf)`);
