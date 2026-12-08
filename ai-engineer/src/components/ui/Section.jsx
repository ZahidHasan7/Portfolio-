import { cx } from "@/lib/cx";

/** A homepage section: a graphite rule, the heading, and an optional one-paragraph intro. */
export default function Section({ id = "", title = "", intro = "", className = "", children }) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section id={id || undefined} aria-labelledby={headingId} className={cx("py-16 sm:py-20", className)}>
      <div className="container-page">
        <header className="mb-10 border-t border-ink pt-6 sm:mb-12">
          <div className="max-w-prose">
            <h2 id={headingId} className="display text-4xl sm:text-5xl">
              {title}
            </h2>
            {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}
