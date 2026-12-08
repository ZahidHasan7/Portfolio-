import Cite from "@/components/citations/Cite";
import { SHOWCASE } from "@/constants/enums";

const FIGURE = "sheet-panel p-4 sm:p-5";
const CAPTION = "mb-4 border-b border-ink/30 pb-2 text-sm font-medium";

/** Real screenshot in a drawn viewport frame. */
function ScreenshotFigure({ project }) {
  const { image, title } = project;
  if (!image) return null;
  return (
    <figure className={FIGURE}>
      <figcaption className={CAPTION}>
        The deployed app's landing page
      </figcaption>
      <div className="overflow-hidden border border-ink/60">
        <img
          src={image.src}
          srcSet={`${image.srcSmall} 800w, ${image.src} 1600w`}
          sizes="(min-width: 1024px) 640px, calc(100vw - 4rem)"
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
      <p className="sr-only">Screenshot of {title}.</p>
    </figure>
  );
}

/** Citation strings models produce, and the source numbers the parser extracts. */
function CitationsFigure({ project }) {
  const { examples = [], examplesCite = [], badges = [], badgesCite = [] } = project.showcase;
  return (
    <figure className={FIGURE}>
      <figcaption className={CAPTION}>
        How citations in a model's answer are parsed and audited
      </figcaption>
      <table className="w-full table-fixed text-left text-sm">
        <caption className="sr-only">Model output and the sources the parser extracts, from the project's unit tests</caption>
        <thead>
          <tr className="text-xs text-muted">
            <th scope="col" className="w-[68%] pb-2 font-medium">Model writes</th>
            <th scope="col" className="pb-2 font-medium">
              Parsed sources
              <Cite keys={examplesCite} />
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/15 font-mono text-xs sm:text-[13px]">
          {examples.map((example) => (
            <tr key={example.input}>
              <td className="break-words py-2 pr-3">{example.input}</td>
              <td className="py-2 text-accent">{example.output.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-5 text-sm font-medium">
        Badges each source receives after the audit
        <Cite keys={badgesCite} />
      </p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {badges.map((badge, index) => (
          <li key={badge.label} className="flex gap-2 text-sm">
            <span aria-hidden="true" className={index === 0 ? "mt-1.5 h-2.5 w-2.5 shrink-0 bg-signal" : "mt-1.5 h-2.5 w-2.5 shrink-0 border border-ink"} />
            <span>
              <span className="font-semibold">{badge.label}:</span> <span className="text-muted">{badge.detail.charAt(0).toLowerCase() + badge.detail.slice(1)}</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Measured results as a bar chart; the numbers are printed, so the chart never stands alone. */
function ResultsFigure({ project }) {
  const { series = [], caption = "", seriesCite = [] } = project.showcase;
  return (
    <figure className={FIGURE}>
      <figcaption className={CAPTION}>
        {caption}
        <Cite keys={seriesCite} />
      </figcaption>
      <ul className="space-y-3">
        {series.map((item) => (
          <li key={item.label} className="grid grid-cols-[8.5rem_minmax(0,1fr)_3.75rem] items-center gap-3 text-sm sm:grid-cols-[11rem_minmax(0,1fr)_4rem]">
            <span className={item.highlight ? "font-semibold" : "text-muted"}>{item.label}</span>
            <span aria-hidden="true" className="relative h-5 border-l border-ink">
              <span
                className={item.highlight ? "absolute inset-y-0 left-0 bg-signal" : "absolute inset-y-0 left-0 bg-ink/25"}
                style={{ width: `${item.value}%` }}
              />
            </span>
            <span className={item.highlight ? "text-right font-mono font-semibold" : "text-right font-mono text-muted"}>
              {item.value.toFixed(2)}%
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">Bars run from 0 to 100% execution accuracy.</p>
    </figure>
  );
}

/** Text before and after a pipeline rule, quoted from the repository. */
function BeforeAfterFigure({ project }) {
  const { examples = [], examplesCite = [] } = project.showcase;
  return (
    <figure className={FIGURE}>
      <figcaption className={CAPTION}>
        Text before and after the normalisation rules
        <Cite keys={examplesCite} />
      </figcaption>
      <ol className="divide-y divide-ink/15">
        {examples.map((example) => (
          <li key={example.before} className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 py-3">
            <span className="font-mono text-base" lang={/[a-z]/i.test(example.before) ? "en" : "bn"}>
              {example.before}
            </span>
            <span aria-hidden="true" className="font-mono text-signal">
              →
            </span>
            <span className="font-mono text-base font-medium" lang={/[a-z]/i.test(example.after) ? "en" : "bn"}>
              <span className="sr-only">becomes </span>
              {example.after}
            </span>
            <span className="col-span-3 text-xs text-muted">
              {example.rule}, in the {example.stage}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

const FIGURES = {
  [SHOWCASE.SCREENSHOT]: ScreenshotFigure,
  [SHOWCASE.CITATIONS]: CitationsFigure,
  [SHOWCASE.RESULTS]: ResultsFigure,
  [SHOWCASE.BEFORE_AFTER]: BeforeAfterFigure,
};

export default function ShowcaseFigure({ project }) {
  const Figure = FIGURES[project?.showcase?.type];
  return Figure ? <Figure project={project} /> : null;
}
