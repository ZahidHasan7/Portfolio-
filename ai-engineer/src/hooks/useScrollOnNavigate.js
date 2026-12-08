import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/**
 * On route changes, scroll to the hash target (and move focus there so keyboard
 * users land in the right place), or to the top of the page.
 */
export default function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  const previousPathname = useRef(null);

  useEffect(() => {
    const isFirstLoad = previousPathname.current === null;
    const isNewPage = previousPathname.current !== pathname;
    // Jump instantly on page load or page change; animate (via CSS scroll-behavior) only within a page.
    const behavior = isNewPage ? "instant" : "auto";

    // Wait a frame so state changes from the same navigation (e.g. the menu closing) are painted.
    const frame = requestAnimationFrame(() => {
      previousPathname.current = pathname;
      if (!hash) {
        // On first load, leave the browser's own scroll restoration alone.
        if (!isFirstLoad) {
          window.scrollTo({ top: 0, behavior });
          // Start keyboard and screen-reader users at the new page's content.
          document.getElementById("main")?.focus({ preventScroll: true });
        }
        return;
      }

      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;

      target.scrollIntoView({ behavior });
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
}
