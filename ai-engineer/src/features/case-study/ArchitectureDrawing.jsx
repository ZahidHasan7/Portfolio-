import { useId, useState } from "react";
import Cite from "@/components/citations/Cite";
import { cx } from "@/lib/cx";

/**
 * Interactive architecture: stages drawn as connected blocks. Selecting a stage
 * shows what it does and the code behind it. Arrow keys move between stages.
 */
export default function ArchitectureDrawing({ steps = [], title = "Architecture" }) {
  const [selected, setSelected] = useState(0);
  const baseId = useId();
  if (!steps.length) return null;

  const step = steps[Math.min(selected, steps.length - 1)];

  const handleKeyDown = (event) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (event.key in keys) {
      event.preventDefault();
      const next = (selected + keys[event.key] + steps.length) % steps.length;
      setSelected(next);
      document.getElementById(`${baseId}-stage-${next}`)?.focus();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const next = event.key === "Home" ? 0 : steps.length - 1;
      setSelected(next);
      document.getElementById(`${baseId}-stage-${next}`)?.focus();
    }
  };

  return (
    <div className="sheet-panel p-4 sm:p-6">
      <p className="mb-4 text-sm font-medium">{title}, stage by stage</p>
      <div role="tablist" aria-label={`${title} stages`} aria-orientation="horizontal" onKeyDown={handleKeyDown} className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:items-stretch lg:gap-0">
        {steps.map((item, index) => {
          const isSelected = index === selected;
          return (
            // One equal-width row of connected blocks on large screens; a numbered grid below that.
            <div key={item.label} className="flex items-stretch lg:min-w-0 lg:flex-1">
              <button
                id={`${baseId}-stage-${index}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`${baseId}-panel`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelected(index)}
                className={cx(
                  "flex min-h-14 w-full min-w-0 flex-col justify-start border px-3 py-2 text-left transition-colors",
                  isSelected ? "border-signal bg-accent-soft" : "border-ink/60 bg-surface hover:border-ink",
                )}
              >
                <span className="font-mono text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</span>
                <span className="break-words font-display text-sm font-semibold uppercase leading-tight tracking-wide">{item.label}</span>
              </button>
              {index < steps.length - 1 && (
                <span aria-hidden="true" className="hidden w-4 shrink-0 items-center lg:flex">
                  <span className={cx("h-0.5 w-full", index < selected ? "bg-signal" : "bg-ink/40")} />
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-stage-${selected}`} className="mt-5 border-t border-ink/40 pt-4">
        <p className="text-sm text-muted">
          Stage {selected + 1} of {steps.length}
        </p>
        <p className="mt-1 font-display text-xl font-semibold">{step.label}</p>
        <p className="mt-2 max-w-prose text-muted">
          {step.detail}
          <Cite keys={step.cite} />
        </p>
        {step.branches?.length > 0 && (
          <ul aria-label={`${step.label}: parallel branches`} className="mt-4 flex flex-wrap gap-2">
            {step.branches.map((branch) => (
              <li key={branch} className="border border-signal/70 px-2 py-1 font-mono text-xs">
                {branch}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Every stage in plain text, so the full architecture is readable without interacting. */}
      <details className="mt-5 border-t border-ink/20 pt-3 text-sm">
        <summary className="inline-flex min-h-6 cursor-pointer items-center font-medium text-accent">Show all stages as a list</summary>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted marker:font-mono marker:text-ink">
          {steps.map((item) => (
            <li key={item.label}>
              <span className="font-medium text-ink">{item.label}:</span> {item.detail}
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
