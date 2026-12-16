import { defineConfig } from "astro/config";

export default defineConfig({
  site: (process.env.PUBLIC_SITE_URL || "https://zahid-hasan-academic.vercel.app").replace(/\/$/, ""),
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "auto" },
  compressHTML: true,
});
