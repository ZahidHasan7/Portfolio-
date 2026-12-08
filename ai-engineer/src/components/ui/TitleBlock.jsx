import { DRAWING_REVISION, LAST_UPDATED } from "@/constants/site";
import { profile } from "@/content/profile";
import { cx } from "@/lib/cx";

const TERM = "text-xs text-muted";

/**
 * The drawing's title block: who drew it, what it shows, when, and which
 * revision. On the hero it carries the portrait in its own cell.
 */
export default function TitleBlock({ title = "Systems map", portrait = null, className = "" }) {
  return (
    <dl
      className={cx(
        "grid border border-ink bg-surface text-left",
        portrait ? "grid-cols-[auto_minmax(0,1fr)_auto]" : "grid-cols-[minmax(0,1fr)_auto]",
        className,
      )}
    >
      {portrait && (
        <div className="row-span-2 border-r border-ink">
          <dt className="sr-only">Portrait</dt>
          {/* Fills the full height of the cell, however the text beside it wraps. */}
          <dd className="h-full">
            <img
              src={portrait.src}
              width={portrait.width}
              height={portrait.height}
              alt={portrait.alt}
              className="h-full min-h-28 w-28 object-cover object-[50%_30%] grayscale sm:w-32"
              fetchPriority="high"
            />
          </dd>
        </div>
      )}
      <div className="border-b border-r border-ink px-3 py-1.5">
        <dt className={TERM}>Drawn by</dt>
        <dd className="font-display font-semibold leading-tight">{profile.name}</dd>
      </div>
      <div className="border-b border-ink px-3 py-1.5">
        <dt className={TERM}>Date</dt>
        <dd className="whitespace-nowrap text-sm">{LAST_UPDATED}</dd>
      </div>
      <div className="border-r border-ink px-3 py-1.5">
        <dt className={TERM}>Title</dt>
        <dd className="text-sm leading-tight">{title}</dd>
      </div>
      <div className="px-3 py-1.5">
        <dt className={TERM}>Revision</dt>
        <dd className="whitespace-nowrap font-mono text-sm">{DRAWING_REVISION.replace("Rev ", "")}</dd>
      </div>
    </dl>
  );
}
