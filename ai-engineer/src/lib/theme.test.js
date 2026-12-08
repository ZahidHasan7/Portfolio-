import { describe, expect, it } from "vitest";
import { THEME } from "@/constants/enums";
import { applyTheme, getAppliedTheme, nextTheme } from "@/lib/theme";

const fakeRoot = (theme) => ({ dataset: theme ? { theme } : {} });

describe("theme helpers", () => {
  it("treats anything but dark as light", () => {
    expect(getAppliedTheme(fakeRoot())).toBe(THEME.LIGHT);
    expect(getAppliedTheme(fakeRoot(THEME.DARK))).toBe(THEME.DARK);
  });

  it("toggles between the two themes", () => {
    expect(nextTheme(THEME.LIGHT)).toBe(THEME.DARK);
    expect(nextTheme(THEME.DARK)).toBe(THEME.LIGHT);
  });

  it("still applies the theme when storage throws", () => {
    const root = fakeRoot();
    const brokenStorage = {
      setItem() {
        throw new Error("blocked");
      },
    };
    expect(() => applyTheme(THEME.DARK, root, brokenStorage)).not.toThrow();
    expect(root.dataset.theme).toBe(THEME.DARK);
  });
});
