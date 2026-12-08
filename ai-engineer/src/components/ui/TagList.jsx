import { cx } from "@/lib/cx";

export default function TagList({ items = [], label = "Technologies", className = "" }) {
  if (!items.length) return null;

  return (
    <ul aria-label={label} className={cx("flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted", className)}>
      {items.map((item) => (
        <li key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
