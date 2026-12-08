import Icon from "@/components/ui/Icon";
import { cx } from "@/lib/cx";

/** Opens in a new tab and says so to screen-reader users. */
export default function ExternalLink({ href = "", className = "link", showIcon = true, children, ...props }) {
  if (!href) return null;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cx("inline-flex items-center gap-1", className)} {...props}>
      {children}
      {showIcon && <Icon name="arrowUpRight" className="h-3.5 w-3.5 shrink-0" />}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
