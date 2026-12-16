import { SITE } from "../data/academic.js";
export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`, { headers: { "Content-Type": "text/plain" } });
}
