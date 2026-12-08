import ExternalLink from "@/components/ui/ExternalLink";
import { useCitations } from "@/components/citations/CitationContext";

/** The numbered source list for the current page. */
export default function References({ title = "Sources", intro = "" }) {
  const { entries } = useCitations();
  if (!entries.length) return null;

  return (
    <div>
      <h2 className="label mb-3">{title}</h2>
      {intro && <p className="mb-4 max-w-prose text-sm text-muted">{intro}</p>}
      <ol className="grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
        {entries.map((entry) => (
          <li key={entry.key} className="flex gap-2">
            <span className="w-7 shrink-0 font-mono text-xs leading-6 text-muted">[{entry.number}]</span>
            <ExternalLink href={entry.href} className="link text-left">
              {entry.label}
            </ExternalLink>
          </li>
        ))}
      </ol>
    </div>
  );
}
