import { THEME } from "@/constants/enums";

const STORAGE_KEY = "theme";

/** The theme currently applied by the inline script in index.html. */
export function getAppliedTheme(root = document.documentElement) {
  return root.dataset.theme === THEME.DARK ? THEME.DARK : THEME.LIGHT;
}

export function applyTheme(theme, root = document.documentElement, storage = globalThis.localStorage) {
  root.dataset.theme = theme;
  try {
    storage?.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode, blocked site data); the theme still applies for this visit.
  }
}

export const nextTheme = (theme) => (theme === THEME.DARK ? THEME.LIGHT : THEME.DARK);
