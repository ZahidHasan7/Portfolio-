import { CitationContext } from "@/components/citations/CitationContext";
import { featuredProjects } from "@/content/projects";
import { systemEdges, systemPaths } from "@/content/systems";
import ContactSection from "@/features/contact/ContactSection";
import Experience from "@/features/home/Experience";
import Hero from "@/features/home/Hero";
import OtherProjects from "@/features/home/OtherProjects";
import Research from "@/features/home/Research";
import SelectedWork from "@/features/home/SelectedWork";
import Skills from "@/features/home/Skills";
import Testimonials from "@/features/home/Testimonials";
import { buildCitationIndex, homeCitations } from "@/lib/citations";

// Computed once: the homepage's content is static.
const citations = buildCitationIndex(homeCitations(featuredProjects, systemEdges, systemPaths[0]?.project));

export default function HomePage() {
  return (
    <CitationContext.Provider value={citations}>
      <Hero />
      <SelectedWork />
      <OtherProjects />
      <Experience />
      <Testimonials />
      <Skills />
      <Research />
      <ContactSection />
    </CitationContext.Provider>
  );
}
