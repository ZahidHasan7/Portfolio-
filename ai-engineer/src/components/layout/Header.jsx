import { useEffect, useId, useState } from "react";
import { Link, useLocation } from "react-router";
import ThemeToggle from "@/components/layout/ThemeToggle";
import Icon from "@/components/ui/Icon";
import { HOME_SECTIONS, RESUME_FILENAME, RESUME_PATH } from "@/constants/site";
import { profile } from "@/content/profile";
import useActiveSection from "@/hooks/useActiveSection";
import { cx } from "@/lib/cx";

// The hero is tracked too, so no tab is highlighted while it is in view.
const SECTION_IDS = ["systems", ...HOME_SECTIONS.map((section) => section.id)];

/** A section tab; the section currently in view is underlined in the signal colour. */
function SectionTab({ section, isCurrent }) {
  return (
    <Link
      to={`/#${section.id}`}
      aria-current={isCurrent ? "location" : undefined}
      className={cx(
        "group relative flex min-h-11 items-center px-3 text-sm font-medium transition-colors",
        isCurrent ? "text-ink" : "text-muted hover:text-ink",
      )}
    >
      {section.label}
      <span
        aria-hidden="true"
        className={cx(
          "absolute inset-x-3 -bottom-px h-0.5 origin-left bg-signal transition-transform duration-300 motion-reduce:transition-none",
          isCurrent ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50",
        )}
      />
    </Link>
  );
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const scrolledSection = useActiveSection(SECTION_IDS, isHome);
  // Case-study pages belong to the Work section.
  const currentSection = isHome ? scrolledSection : location.pathname.startsWith("/work/") ? "work" : "";

  // Close the mobile menu whenever the route or hash changes.
  useEffect(() => setIsMenuOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const closeOnEscape = (event) => event.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/80 bg-bg/95 backdrop-blur supports-[backdrop-filter]:bg-bg/85">
      <div className="container-page flex h-16 items-stretch justify-between gap-4">
        <Link to="/" className="flex min-h-11 items-center font-display text-lg font-semibold">
          {profile.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-stretch md:flex">
          <ul className="flex items-stretch">
            {HOME_SECTIONS.map((section) => (
              <li key={section.id} className="flex">
                <SectionTab section={section} isCurrent={currentSection === section.id} />
              </li>
            ))}
          </ul>
          <div className="ml-3 flex items-center gap-1 border-l border-ink/30 pl-3">
            <a
              href={RESUME_PATH}
              download={RESUME_FILENAME}
              className="inline-flex min-h-11 items-center gap-2 border border-ink px-3 text-sm font-semibold transition-colors hover:bg-ink hover:text-bg"
            >
              <Icon name="download" />
              CV
            </a>
            <ThemeToggle />
          </div>
        </nav>

        <div className="flex items-center md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center hover:bg-ink/5"
            aria-expanded={isMenuOpen}
            aria-controls={menuId}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <Icon name={isMenuOpen ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Overlay, so opening or closing it never shifts the page underneath. */}
      <nav id={menuId} aria-label="Mobile" hidden={!isMenuOpen} className="absolute inset-x-0 top-full border-b border-ink/80 bg-bg md:hidden">
        <ul className="container-page divide-y divide-ink/15 py-2">
          {HOME_SECTIONS.map((section) => (
            <li key={section.id}>
              <Link
                to={`/#${section.id}`}
                aria-current={currentSection === section.id ? "location" : undefined}
                className="flex min-h-12 items-center font-medium"
              >
                {section.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={RESUME_PATH} download={RESUME_FILENAME} className="flex min-h-12 items-center gap-2 font-medium">
              <Icon name="download" />
              Download CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
