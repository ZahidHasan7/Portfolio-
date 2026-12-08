import { Link } from "react-router";
import { BUTTON_VARIANT } from "@/constants/enums";
import { cx } from "@/lib/cx";

const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 border px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS = {
  [BUTTON_VARIANT.PRIMARY]: "border-ink bg-ink text-bg hover:bg-ink/85",
  [BUTTON_VARIANT.SECONDARY]: "border-ink bg-surface text-ink hover:bg-ink hover:text-bg",
  [BUTTON_VARIANT.GHOST]: "border-transparent text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink",
};

const buttonClasses = (variant = BUTTON_VARIANT.PRIMARY, className = "") =>
  cx(BASE, VARIANTS[variant] ?? VARIANTS[BUTTON_VARIANT.PRIMARY], className);

export function Button({ variant = BUTTON_VARIANT.PRIMARY, type = "button", className = "", children, ...props }) {
  return (
    <button type={type} className={buttonClasses(variant, className)} {...props}>
      {children}
    </button>
  );
}

/** Internal links go through the router; everything else is a plain anchor. */
export function LinkButton({ to = "", href = "", variant = BUTTON_VARIANT.PRIMARY, className = "", children, ...props }) {
  const classes = buttonClasses(variant, className);
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
