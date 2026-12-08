import { Link } from "react-router";
import Cite from "@/components/citations/Cite";
import ProjectLinks from "@/components/ui/ProjectLinks";
import TagList from "@/components/ui/TagList";
import ShowcaseFigure from "@/features/work/ShowcaseFigures";
import { cx } from "@/lib/cx";

/**
 * One featured project: the case on one side, its evidence on the other.
 * Figures alternate sides on wide screens; each figure fits its project's evidence.
 */
export default function ProjectShowcase({ project, index = 0 }) {
  if (!project) return null;

  const { slug, title, oneLiner, period, role, problem, keyFacts = [], stack = [], links = [] } = project;
  const isFlipped = index % 2 === 1;

  return (
    <article
      aria-labelledby={`${slug}-title`}
      className="grid gap-8 border-t border-ink/30 py-12 first-of-type:border-t-0 first-of-type:pt-0 lg:grid-cols-12 lg:gap-10"
    >
      <div className={cx("lg:col-span-5", isFlipped && "lg:order-2 lg:col-start-8")}>
        <p className="text-sm text-muted">{period}</p>
        <h3 id={`${slug}-title`} className="display mt-2 text-4xl">
          <Link to={`/work/${slug}`} className="hover:text-accent">
            {title}
          </Link>
        </h3>
        <p className="mt-3 text-lg leading-snug">{oneLiner}</p>

        <dl className="mt-6 space-y-4 text-sm">
          <div>
            <dt className="label text-ink">Problem</dt>
            <dd className="mt-1 text-muted">{problem}</dd>
          </div>
          <div>
            <dt className="label text-ink">My role</dt>
            <dd className="mt-1 text-muted">{role}</dd>
          </div>
        </dl>

        {keyFacts.length > 0 && (
          <ul className="mt-6 space-y-2.5 border-l border-ink pl-4 text-sm">
            {keyFacts.map((fact) => (
              <li key={fact.text}>
                {fact.text}
                <Cite keys={fact.cite} />
              </li>
            ))}
          </ul>
        )}

        <TagList items={stack} className="mt-6" label={`${title} technologies`} />

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to={`/work/${slug}`}
            className="inline-flex min-h-11 items-center border border-ink bg-ink px-4 text-sm font-semibold text-bg transition-colors hover:bg-ink/85"
          >
            Read the case study
            <span className="sr-only">: {title}</span>
          </Link>
          <ProjectLinks links={links} projectTitle={title} />
        </div>
      </div>

      <div className={cx("lg:col-span-7", isFlipped && "lg:order-1 lg:col-start-1")}>
        <ShowcaseFigure project={project} />
      </div>
    </article>
  );
}
