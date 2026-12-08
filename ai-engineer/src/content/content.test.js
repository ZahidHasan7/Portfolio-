import { describe, expect, it } from "vitest";
import { LINK_LABEL } from "@/constants/enums";
import { getRouteMeta, prerenderPaths, sitemapPaths } from "@/content/meta";
import { featuredProjects, getProjectBySlug, otherProjects } from "@/content/projects";
import { awards, certifications, publications } from "@/content/research";
import { evidence } from "@/content/evidence";
import { edgesForProject, systemEdges, systemNodes, systemPaths } from "@/content/systems";
import { MAP_LAYOUTS, pathLength } from "@/features/systems-map/layouts";
import { buildCitationIndex, caseStudyCitations, homeCitations } from "@/lib/citations";

const isHttpsUrl = (value) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};

const allLinks = [
  ...featuredProjects.flatMap((p) => p.links),
  ...otherProjects.flatMap((p) => p.links),
  ...publications.flatMap((p) => p.links),
  ...awards.filter((a) => a.href).map((a) => ({ href: a.href })),
  ...certifications.map((c) => ({ href: c.href })),
];

describe("content integrity", () => {
  it("uses unique project slugs", () => {
    const slugs = featuredProjects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("gives every featured project a source-code link and a complete case study", () => {
    for (const project of featuredProjects) {
      expect(project.links.some((link) => link.type === "code"), project.slug).toBe(true);
      const { team, contributions, architecture, decisions, results } = project.caseStudy;
      expect(project.problem && team, project.slug).toBeTruthy();
      expect(contributions.length && architecture.length && decisions.length && results.length, project.slug).toBeTruthy();
    }
  });

  it("only uses absolute https links with known types", () => {
    for (const link of allLinks) {
      expect(isHttpsUrl(link.href), link.href).toBe(true);
      if (link.type) expect(LINK_LABEL[link.type], link.type).toBeDefined();
    }
  });

  it("does not contain placeholder links", () => {
    for (const link of allLinks) expect(link.href).not.toMatch(/^#|example\.com/);
  });

  it("gives images alt text and dimensions", () => {
    for (const { image, slug } of featuredProjects.filter((p) => p.image)) {
      expect(image.alt.length, slug).toBeGreaterThan(20);
      expect(image.width && image.height, slug).toBeTruthy();
    }
  });
});

describe("citations", () => {
  const allCiteKeys = [
    ...featuredProjects.flatMap((project) => [...caseStudyCitations(project), ...homeCitations([project], [])]).flat(),
    ...systemEdges.flatMap((edge) => edge.cite),
  ];

  it("only cites evidence that exists", () => {
    for (const key of allCiteKeys) expect(evidence[key], key).toBeDefined();
  });

  it("pins every GitHub source to a commit", () => {
    for (const [key, item] of Object.entries(evidence)) {
      expect(isHttpsUrl(item.href), key).toBe(true);
      if (item.href.includes("github.com")) expect(item.href, key).toMatch(/\/blob\/[0-9a-f]{40}\//);
    }
  });

  it("numbers citations in first-appearance order without gaps", () => {
    const index = buildCitationIndex([["rgGraph", "rgHyde"], ["rgGraph", "missing", "axApi"]]);
    expect(index.order).toEqual(["rgGraph", "rgHyde", "axApi"]);
    expect(index.numberOf("axApi")).toBe(3);
    expect(index.numberOf("missing")).toBeNull();
  });
});

describe("systems map", () => {
  it("connects real nodes and belongs to featured projects", () => {
    const nodeIds = new Set(systemNodes.map((node) => node.id));
    for (const edge of systemEdges) {
      expect(nodeIds.has(edge.from) && nodeIds.has(edge.to), edge.id).toBe(true);
      expect(getProjectBySlug(edge.project), edge.id).not.toBeNull();
    }
  });

  it("has drawing coordinates for every node and edge in both layouts", () => {
    for (const layout of Object.values(MAP_LAYOUTS)) {
      for (const node of systemNodes) expect(layout.nodes[node.id], node.id).toBeDefined();
      for (const edge of systemEdges) expect(layout.edges[edge.id], edge.id).toBeDefined();
    }
  });

  it("traces every featured project", () => {
    for (const path of systemPaths) expect(edgesForProject(path.project).length, path.project).toBeGreaterThan(0);
  });

  it("measures orthogonal wire length", () => {
    expect(pathLength("M0,0 H10 V5 H4")).toBe(21);
  });
});

describe("route metadata", () => {
  it("has a unique title and a description for every prerendered page", () => {
    const metas = prerenderPaths.map(getRouteMeta);
    expect(new Set(metas.map((m) => m.title)).size).toBe(metas.length);
    for (const meta of metas) {
      expect(meta.description.length).toBeGreaterThan(20);
      expect(meta.description.length).toBeLessThanOrEqual(300);
    }
  });

  it("falls back to the not-found page for unknown paths", () => {
    expect(getRouteMeta("/work/missing").noIndex).toBe(true);
    expect(getProjectBySlug("missing")).toBeNull();
  });

  it("keeps the 404 page out of the sitemap", () => {
    expect(sitemapPaths).not.toContain("/404");
    expect(sitemapPaths).toContain("/");
  });
});
