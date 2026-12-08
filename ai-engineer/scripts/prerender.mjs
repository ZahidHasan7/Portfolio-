// Renders every route to static HTML after `vite build` and `vite build --ssr`,
// then writes sitemap.xml. Run via `npm run build`.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const serverEntry = join(root, "dist-server", "entry-server.js");

const escapeHtml = (value = "") =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// JSON-LD lives inside a <script>; escaping "<" prevents closing the tag early.
const serializeJsonLd = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

function headTags(meta, { absoluteUrl, ogImageUrl }) {
  const url = absoluteUrl(meta.path);
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:type" content="${meta.path === "/" ? "profile" : "article"}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (meta.noIndex) tags.push(`<meta name="robots" content="noindex" />`);
  if (meta.jsonLd) tags.push(`<script type="application/ld+json">${serializeJsonLd(meta.jsonLd)}</script>`);
  return tags.join("\n    ");
}

// Flat files (work/slug.html) are served at the clean URL /work/slug by Netlify and
// by `vite preview`, so the canonical URL never needs a trailing slash.
const outputFileFor = (path) => (path === "/" ? join(distDir, "index.html") : join(distDir, `${path}.html`));

function sitemap(paths, absoluteUrl) {
  const urls = paths.map((path) => `  <url><loc>${absoluteUrl(path)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function main() {
  const template = await readFile(join(distDir, "index.html"), "utf8");
  if (!template.includes("<!--app-html-->") || !template.includes("<!--app-head-->")) {
    throw new Error("dist/index.html is missing the <!--app-head--> or <!--app-html--> placeholder.");
  }

  const server = await import(pathToFileURL(serverEntry).href);
  const { render, getRouteMeta, prerenderPaths, sitemapPaths } = server;

  for (const path of prerenderPaths) {
    const html = template
      .replace("<!--app-head-->", headTags(getRouteMeta(path), server))
      .replace("<!--app-html-->", render(path));
    const file = outputFileFor(path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
    console.log(`prerendered ${path} → ${file.replace(`${root}/`, "")}`);
  }

  await writeFile(join(distDir, "sitemap.xml"), sitemap(sitemapPaths, server.absoluteUrl));
  console.log("wrote dist/sitemap.xml");

  await rm(join(root, "dist-server"), { recursive: true, force: true });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
