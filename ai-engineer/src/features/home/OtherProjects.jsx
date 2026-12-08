import ProjectLinks from "@/components/ui/ProjectLinks";
import Section from "@/components/ui/Section";
import { otherProjects } from "@/content/projects";

export default function OtherProjects() {
  return (
    <Section id="more-work" title="Other things I've built">
      <ul className="divide-y divide-ink/20 border-y border-ink/30">
        {otherProjects.map((project) => (
          <li key={project.title} className="grid gap-2 py-5 md:grid-cols-[14rem_minmax(0,1fr)_auto] md:gap-8">
            <div>
              <h3 className="font-semibold">{project.title}</h3>
              <p className="text-xs text-muted">{project.period}</p>
            </div>
            <div className="max-w-prose text-sm">
              <p className="text-muted">{project.description}</p>
              <p className="mt-2 text-xs text-muted">Built with {project.stack.join(", ")}</p>
            </div>
            <ProjectLinks links={project.links} projectTitle={project.title} className="md:justify-end" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
