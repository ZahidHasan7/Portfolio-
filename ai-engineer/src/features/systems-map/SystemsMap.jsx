import { useId, useState } from "react";
import { Link } from "react-router";
import Cite from "@/components/citations/Cite";
import { getProjectBySlug } from "@/content/projects";
import { edgesForProject, nodesForProject, systemEdges, systemNodes, systemPaths } from "@/content/systems";
import { MAP_LAYOUTS, pathLength } from "@/features/systems-map/layouts";
import { cx } from "@/lib/cx";

/** One layout of the drawing. Decorative for assistive tech: the panel beside it carries the same information as text. */
function MapDrawing({ layout, activeProject, className = "" }) {
  const activeEdges = edgesForProject(activeProject);
  const activeEdgeIds = new Set(activeEdges.map((edge) => edge.id));
  const activeNodeIds = new Set(nodesForProject(activeProject));
  const { w, h } = layout.node;

  return (
    <svg viewBox={layout.viewBox} className={cx("h-auto w-full", className)} aria-hidden="true" focusable="false">
      {/* Inactive wires first, so active ones draw on top. */}
      {systemEdges
        .filter((edge) => !activeEdgeIds.has(edge.id))
        .map((edge) => (
          <path key={edge.id} d={layout.edges[edge.id].d} fill="none" className="stroke-ink/30" strokeWidth="1" strokeDasharray="3 4" />
        ))}

      {systemNodes.map((node) => {
        const { x, y } = layout.nodes[node.id];
        const isActive = activeNodeIds.has(node.id);
        return (
          <g key={node.id}>
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              className={cx("fill-surface transition-colors duration-300", isActive ? "stroke-signal" : "stroke-ink/70")}
              strokeWidth={isActive ? 2 : 1}
            />
            {/* Port tick on the block's corner, like a drawn component. Capitals below follow drafting lettering. */}
            <path d={`M${x} ${y + 10} V${y} H${x + 10}`} fill="none" className="stroke-ink" strokeWidth="1" />
            <text x={x + 12} y={y + 24} className={cx("font-display text-[14px] font-semibold uppercase tracking-wide", isActive ? "fill-ink" : "fill-muted")}>
              {node.label}
            </text>
            <text x={x + 12} y={y + 43} className="fill-muted font-mono text-[11px]">
              {node.detail}
            </text>
          </g>
        );
      })}

      {/* Active path: traced wires with numbered callouts matching the list. Re-keyed so the trace replays on change. */}
      <g key={activeProject}>
        {activeEdges.map((edge) => {
          const { d } = layout.edges[edge.id];
          return (
            <path
              key={edge.id}
              d={d}
              fill="none"
              className="wire-trace stroke-signal"
              strokeWidth="2.5"
              style={{ "--wire-length": Math.ceil(pathLength(d)) }}
            />
          );
        })}
        {activeEdges.map((edge, index) => {
          const [cx_, cy] = layout.edges[edge.id].callout;
          return (
            <g key={`${edge.id}-callout`}>
              <circle cx={cx_} cy={cy} r="11" className="fill-bg stroke-signal" strokeWidth="1.5" />
              <text x={cx_} y={cy + 4} textAnchor="middle" className="fill-ink font-mono text-[11px] font-medium">
                {index + 1}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/**
 * The homepage's signature interaction: the five areas of the work as a drawn
 * system, with each featured project traced as the connections it uses.
 */
export default function SystemsMap({ initialProject = systemPaths[0]?.project ?? "" }) {
  const [activeProject, setActiveProject] = useState(initialProject);
  const panelId = useId();
  const project = getProjectBySlug(activeProject);
  const activeEdges = edgesForProject(activeProject);
  const nodeLabel = (id) => systemNodes.find((node) => node.id === id)?.label ?? id;

  return (
    // On phones the explanation comes straight after the buttons, so a tap has a visible result; the drawing follows.
    <div className="flex flex-col gap-5">
      <div role="group" aria-label="Trace a project through the system" className="order-1 flex flex-wrap gap-2">
        {systemPaths.map((path) => {
          const isActive = path.project === activeProject;
          return (
            <button
              key={path.project}
              type="button"
              aria-pressed={isActive}
              aria-controls={panelId}
              onClick={() => setActiveProject(path.project)}
              className={cx(
                "min-h-10 border px-3 text-sm font-medium transition-colors",
                isActive ? "border-accent bg-accent text-on-accent" : "border-ink/40 text-ink hover:border-ink",
              )}
            >
              {path.label}
            </button>
          );
        })}
      </div>

      <div className="order-3 sm:order-2">
        <MapDrawing layout={MAP_LAYOUTS.wide} activeProject={activeProject} className="hidden sm:block" />
        <MapDrawing layout={MAP_LAYOUTS.narrow} activeProject={activeProject} className="mx-auto max-w-[19rem] sm:hidden" />
      </div>

      <div
        id={panelId}
        aria-live="polite"
        className="order-2 grid gap-4 border-y border-ink/60 py-4 sm:order-3 sm:border-b-0 sm:pb-0 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-6"
      >
        {project && (
          <>
            <div>
              <h3 className="font-display text-xl font-semibold leading-tight">{project.title}</h3>
              <p className="mt-1 text-sm text-muted">{project.oneLiner}</p>
              <Link to={`/work/${project.slug}`} className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent">
                Open the case study
                <span className="sr-only">: {project.title}</span>
              </Link>
            </div>
            <ol className="space-y-3 text-sm">
              {activeEdges.map((edge, index) => (
                <li key={edge.id} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-signal font-mono text-xs">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-xs text-muted">
                      {nodeLabel(edge.from)} → {nodeLabel(edge.to)}
                    </span>
                    {edge.label}
                    <Cite keys={edge.cite} />
                  </span>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </div>
  );
}
