import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "@/app/App";

export { getRouteMeta, prerenderPaths, sitemapPaths, absoluteUrl, ogImageUrl } from "@/content/meta";

/** Renders one route to an HTML string for scripts/prerender.mjs. */
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
