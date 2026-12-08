import Section from "@/components/ui/Section";
import { testimonials } from "@/content/testimonials";

export default function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <Section id="testimonials" title="What people I've built with say">
      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((item) => (
          <figure key={item.name} className="sheet-panel flex flex-col p-6 sm:p-8">
            <blockquote className="flex-1 leading-relaxed">
              <p>“{item.quote}”</p>
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 text-sm">
              <img src={item.photo} alt="" width="40" height="40" loading="lazy" decoding="async" className="h-10 w-10 border border-ink object-cover grayscale" />
              <span>
                <span className="block font-semibold">{item.name}</span>
                <span className="text-muted">{item.relation}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
