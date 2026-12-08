import { useCitations } from "@/components/citations/CitationContext";
import { evidence } from "@/content/evidence";

/**
 * Superscript evidence markers, e.g. [2][5]. Each links to the source file or
 * document; the accessible name says what the source shows.
 */
export default function Cite({ keys = [] }) {
  const { numberOf } = useCitations();
  const items = keys
    .map((key) => ({ key, number: numberOf(key), ...evidence[key] }))
    .filter((item) => item.number && item.href)
    .sort((a, b) => a.number - b.number);
  if (!items.length) return null;

  return (
    <span className="whitespace-nowrap">
      {items.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-0.5 inline-flex min-h-6 min-w-6 items-start justify-center align-super font-mono text-[0.7em] font-medium leading-none text-accent no-underline hover:underline"
          aria-label={`Source ${item.number}: ${item.label} (opens in a new tab)`}
          title={item.label}
        >
          [{item.number}]
        </a>
      ))}
    </span>
  );
}
