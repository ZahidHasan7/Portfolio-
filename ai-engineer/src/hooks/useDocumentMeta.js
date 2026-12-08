import { useEffect } from "react";
import { absoluteUrl } from "@/content/meta";

const setMetaContent = (selector, value) => {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute("content", value);
};

/**
 * Keeps the title, description and canonical URL in sync during client-side
 * navigation. The first load already has them from the prerendered HTML.
 */
export default function useDocumentMeta(meta) {
  const { title = "", description = "", path = "/" } = meta ?? {};

  useEffect(() => {
    if (!title) return;
    document.title = title;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:url"]', absoluteUrl(path));
    document.head.querySelector('link[rel="canonical"]')?.setAttribute("href", absoluteUrl(path));
  }, [title, description, path]);
}
