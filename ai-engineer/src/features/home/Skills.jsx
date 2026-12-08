import Section from "@/components/ui/Section";
import { skillGroups } from "@/content/skills";

/** Skills grouped by area, each with the projects that use them. */
export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Grouped by how I've used them, with the projects that show it.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <section key={group.title} aria-labelledby={`skills-${index}`} className="border border-ink/70 bg-surface">
            <header className="border-b border-ink/70 px-4 py-3">
              <h3 id={`skills-${index}`} className="font-display text-lg font-semibold leading-tight">
                {group.title}
              </h3>
            </header>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 px-4 py-3 text-sm">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="border-t border-ink/20 px-4 py-2 text-xs text-muted">Used in {group.usedIn}</p>
          </section>
        ))}
      </div>
    </Section>
  );
}
