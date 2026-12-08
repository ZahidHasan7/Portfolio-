import { Link } from "react-router";
import ExternalLink from "@/components/ui/ExternalLink";
import ProjectLinks from "@/components/ui/ProjectLinks";
import Section from "@/components/ui/Section";
import { awards, certifications, problemSolving, publications } from "@/content/research";

export default function Research() {
  return (
    <Section
      id="research"
      title="Publications, awards and certificates"
      intro="Research is where I learned to measure LLM behaviour before trusting it."
    >
      <ol className="space-y-8">
        {publications.map((paper) => (
          <li key={paper.title} className="max-w-3xl">
            <p className="text-sm font-medium text-accent">{paper.status}</p>
            <h3 className="mt-1 font-semibold leading-snug">{paper.title}</h3>
            <p className="mt-1 text-sm text-muted">
              {paper.authors.replace(/\.$/, "")}. {paper.venue}.
            </p>
            {paper.note && <p className="mt-2 text-sm">{paper.note}</p>}
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {paper.caseStudySlug && (
                <Link to={`/work/${paper.caseStudySlug}`} className="link">
                  Case study
                </Link>
              )}
              <ProjectLinks links={paper.links} projectTitle={paper.title} />
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="mb-4 font-display text-xl font-semibold">Awards and competitions</h3>
          <ul className="space-y-3 text-sm">
            {awards.map((award) => (
              <li key={`${award.event}-${award.year}`} className="flex gap-3">
                <span className="w-10 shrink-0 text-muted">{award.year}</span>
                <span>
                  <span className="font-medium">{award.title}</span>
                  <span className="text-muted">, {award.event}</span>
                  {award.href && (
                    <>
                      {" "}
                      <ExternalLink href={award.href} aria-label={`Certificate: ${award.event}`}>
                        Certificate
                      </ExternalLink>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-display text-xl font-semibold">Certificates and practice</h3>
          <ul className="space-y-3 text-sm">
            {certifications.map((certificate) => (
              <li key={certificate.title}>
                <ExternalLink href={certificate.href}>
                  {certificate.title}, {certificate.issuer}
                </ExternalLink>
              </li>
            ))}
            <li className="text-muted">{problemSolving}</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
