import Section from "@/components/ui/Section";
import { featuredProjects } from "@/content/projects";
import ProjectShowcase from "@/features/work/ProjectShowcase";

export default function SelectedWork() {
  return (
    <Section
      id="work"
      title="Selected work"
      intro="The four projects traced in the map above: the problem, my role and the evidence for each. Case studies add the architecture, the decisions and what still doesn't work."
    >
      {featuredProjects.map((project, index) => (
        <ProjectShowcase key={project.slug} project={project} index={index} />
      ))}
    </Section>
  );
}
