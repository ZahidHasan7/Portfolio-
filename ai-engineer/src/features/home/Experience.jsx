import { Link } from "react-router";
import Section from "@/components/ui/Section";
import TagList from "@/components/ui/TagList";
import { experience } from "@/content/experience";
import { education } from "@/content/profile";

export default function Experience() {
  return (
    <Section id="experience" title="Where I've worked and studied">
      <ol className="space-y-12">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="grid gap-4 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
            <p className="text-sm text-muted">{job.period}</p>
            <div className="max-w-prose">
              <h3 className="text-lg font-semibold">{job.role}</h3>
              <p className="text-sm text-muted">
                <span className="font-medium text-ink">{job.company}</span>, {job.location}
              </p>
              <p className="mt-3">{job.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted marker:text-accent">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {job.caseStudySlug && (
                <p className="mt-4 text-sm">
                  <Link to={`/work/${job.caseStudySlug}`} className="link">
                    Read the speech pipeline case study
                  </Link>
                </p>
              )}
              <TagList items={job.stack} className="mt-5" label={`Technologies used at ${job.company}`} />
            </div>
          </li>
        ))}

        <li className="grid gap-4 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
          <p className="text-sm text-muted">{education.period}</p>
          <div className="max-w-prose">
            <h3 className="text-lg font-semibold">{education.degree}</h3>
            <p className="text-sm text-muted">{education.institution}</p>
            <p className="mt-3 text-sm">
              {education.grade}. Coursework: {education.coursework}.
            </p>
          </div>
        </li>
      </ol>
    </Section>
  );
}
