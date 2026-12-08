import ExternalLink from "@/components/ui/ExternalLink";
import { LINK_LABEL } from "@/constants/enums";
import { cx } from "@/lib/cx";

/** Renders only the links that exist; nothing for an empty list. */
export default function ProjectLinks({ links = [], projectTitle = "", className = "" }) {
  const available = links.filter((link) => link?.href);
  if (!available.length) return null;

  return (
    <ul className={cx("flex flex-wrap gap-x-5 gap-y-2 text-sm", className)}>
      {available.map((link) => (
        <li key={link.href}>
          <ExternalLink href={link.href} aria-label={projectTitle ? `${LINK_LABEL[link.type]}: ${projectTitle}` : undefined}>
            {LINK_LABEL[link.type] ?? "Link"}
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
