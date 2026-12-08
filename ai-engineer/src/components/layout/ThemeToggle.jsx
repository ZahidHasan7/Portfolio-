import Icon from "@/components/ui/Icon";
import { applyTheme, getAppliedTheme, nextTheme } from "@/lib/theme";

// Icons switch through CSS on [data-theme], so server and client markup stay identical.
export default function ThemeToggle() {
  const handleClick = () => applyTheme(nextTheme(getAppliedTheme()));

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex h-11 w-11 items-center justify-center text-muted transition-colors hover:bg-ink/5 hover:text-ink"
      aria-label="Switch between light and dark theme"
    >
      <span className="theme-icon-light">
        <Icon name="moon" className="h-5 w-5" />
      </span>
      <span className="theme-icon-dark">
        <Icon name="sun" className="h-5 w-5" />
      </span>
    </button>
  );
}
