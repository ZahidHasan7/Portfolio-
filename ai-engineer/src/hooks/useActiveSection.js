import { useEffect, useState } from "react";

/** Returns the id of the section currently nearest the top of the viewport. */
export default function useActiveSection(ids = [], enabled = true) {
  const [activeId, setActiveId] = useState(ids[0] ?? "");
  const key = ids.join("|");

  useEffect(() => {
    if (!enabled || !("IntersectionObserver" in window)) return undefined;
    const sections = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const visible = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting);
        const first = sections.find((section) => visible.get(section.id));
        if (first) setActiveId(first.id);
      },
      // A band just below the sticky header decides which section is "current".
      { rootMargin: "-96px 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key, enabled]);

  return activeId;
}
