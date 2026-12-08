import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import App from "@/app/App";
import { render } from "@/entry-server";
import { prerenderPaths } from "@/content/meta";

// Prerendered HTML must match what the client renders, or React throws it away
// and re-renders from scratch (losing the benefit of prerendering).
describe("prerendered pages hydrate without mismatches", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    window.history.replaceState(null, "", "/");
  });

  for (const path of prerenderPaths) {
    it(`hydrates ${path}`, async () => {
      window.history.replaceState(null, "", path);
      const container = document.createElement("div");
      container.innerHTML = render(path);
      document.body.appendChild(container);

      const errors = [];
      let root;
      await act(async () => {
        root = hydrateRoot(
          container,
          <BrowserRouter>
            <App />
          </BrowserRouter>,
          { onRecoverableError: (error) => errors.push(error.message) },
        );
      });
      root.unmount();

      expect(errors).toEqual([]);
    });
  }
});
