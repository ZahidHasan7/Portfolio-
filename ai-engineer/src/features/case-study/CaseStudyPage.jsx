import { Link } from "react-router";
import { CitationContext } from "@/components/citations/CitationContext";
import Cite from "@/components/citations/Cite";
import References from "@/components/citations/References";
import { LinkButton } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ProjectLinks from "@/components/ui/ProjectLinks";
import TagList from "@/components/ui/TagList";
import TitleBlock from "@/components/ui/TitleBlock";
import { BUTTON_VARIANT } from "@/constants/enums";
import { CONTACT_EMAIL } from "@/constants/site";
import { featuredProjects } from "@/content/projects";
import ArchitectureDrawing from "@/features/case-study/ArchitectureDrawing";
import ShowcaseFigure from "@/features/work/ShowcaseFigures";
import { buildCitationIndex, caseStudyCitations } from "@/lib/citations";

function Block({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="grid gap-4 border-t border-ink py-10 sm:py-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
      <h2 id={id} className="font-display text-2xl font-semibold leading-tight">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function TitledList({ items = [] }) {
  return (
    <div className="grid max-w-3xl gap-6 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="border-l border-ink pl-4">
          <h3 className="font-semibold">{item.title}</h3>
          <p className="mt-1.5 text-muted">
            {item.body}
            <Cite keys={item.cite} />
          </p>
        </div>
      ))}
    </div>
  );
}

export default function CaseStudyPage({ project }) {
  if (!project) return null;

  const { slug, title, oneLiner, period, role, summary, problem, stack, links, caseStudy } = project;
  const index = featuredProjects.findIndex((item) => item.slug === slug);
  const nextProject = featuredProjects[(index + 1) % featuredProjects.length];
  const citations = buildCitationIndex(caseStudyCitations(project));

  return (
    <CitationContext.Provider value={citations}>
      <article className="container-page pb-16">
        <nav aria-label="Breadcrumb" className="pt-6 text-sm">
          <ol className="flex flex-wrap items-center gap-2 text-muted">
            <li>
              <Link to="/#work" className="inline-flex min-h-11 items-center hover:text-ink">
                Work
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {title}
            </li>
          </ol>
        </nav>

        <header className="grid gap-8 pb-10 pt-4 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-sm text-muted">Case study. {period}.</p>
            <h1 className="display mt-3 text-5xl sm:text-7xl">{title}</h1>
            <p className="mt-4 max-w-2xl text-lg sm:text-xl">{oneLiner}</p>
            <p className="mt-5 max-w-prose text-muted">{summary}</p>
            <ProjectLinks links={links} projectTitle={title} className="mt-6 text-base" />
          </div>
          <dl className="grid content-start gap-5 border-t border-ink pt-5 text-sm lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <dt className="label text-ink">Problem</dt>
              <dd className="mt-1">{problem}</dd>
            </div>
            <div>
              <dt className="label text-ink">My role</dt>
              <dd className="mt-1">{role}</dd>
            </div>
            <div>
              <dt className="label text-ink">Team</dt>
              <dd className="mt-1 text-muted">{caseStudy.team}</dd>
            </div>
            <div>
              <dt className="label mb-1 text-ink">Built with</dt>
              <dd>
                <TagList items={stack} label={`${title} technologies`} />
              </dd>
            </div>
          </dl>
        </header>

        <div className="mb-12">
          <ShowcaseFigure project={project} />
        </div>

        <Block id="architecture" title="Architecture">
          <ArchitectureDrawing steps={caseStudy.architecture} title={`${title} pipeline`} />
        </Block>

        <Block id="constraints" title="Constraints">
          <ul className="grid max-w-3xl gap-3 md:grid-cols-2">
            {caseStudy.constraints.map((item) => (
              <li key={item} className="border-l border-ink/50 pl-3 text-muted">
                {item}
              </li>
            ))}
          </ul>
        </Block>

        <Block id="contribution" title="What I built">
          <ul className="max-w-prose list-disc space-y-3 pl-5 text-muted marker:text-ink">
            {caseStudy.contributions.map((item) => (
              <li key={item.text}>
                {item.text}
                <Cite keys={item.cite} />
              </li>
            ))}
          </ul>
        </Block>

        <Block id="decisions" title="Key decisions">
          <TitledList items={caseStudy.decisions} />
        </Block>

        <Block id="challenges" title="Challenges">
          <TitledList items={caseStudy.challenges} />
        </Block>

        <Block id="results" title="Results">
          <dl className="max-w-3xl space-y-4">
            {caseStudy.results.map((result) => (
              <div key={result.label} className="grid gap-1 border-l-2 border-signal pl-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm font-semibold">{result.label}</dt>
                <dd className="text-muted">
                  {result.value}
                  <Cite keys={result.cite} />
                </dd>
              </div>
            ))}
          </dl>
          {caseStudy.limitations && (
            <div className="mt-8 max-w-3xl border border-ink bg-surface p-5">
              <h3 className="font-semibold">Limitations</h3>
              <p className="mt-2 text-sm text-muted">
                {caseStudy.limitations}
                <Cite keys={caseStudy.limitationsCite} />
              </p>
            </div>
          )}
        </Block>

        {caseStudy.next?.length > 0 && (
          <Block id="next" title="What I'd do next">
            <ul className="max-w-prose list-disc space-y-2 pl-5 text-muted marker:text-signal">
              {caseStudy.next.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
        )}

        <section aria-label="Sources" className="border-t border-ink py-10">
          <References title="Sources for this case study" intro="Each bracketed number above links here; links are pinned to a specific commit." />
        </section>

        <footer className="grid gap-6 border-t border-ink pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="flex flex-wrap gap-3">
            <LinkButton href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`About ${title}`)}`}>
              <Icon name="mail" />
              Ask me about this project
            </LinkButton>
            {nextProject && nextProject.slug !== slug && (
              <LinkButton to={`/work/${nextProject.slug}`} variant={BUTTON_VARIANT.SECONDARY}>
                Next case study: {nextProject.title}
              </LinkButton>
            )}
          </div>
          <TitleBlock title={title} className="md:w-80" />
        </footer>
      </article>
    </CitationContext.Provider>
  );
}
