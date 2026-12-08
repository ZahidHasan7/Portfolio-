import { evidence } from "@/content/evidence";

/**
 * Numbers evidence keys in first-appearance order, so a page's citations read
 * [1], [2], [3]… top to bottom. Unknown keys are ignored.
 */
export function buildCitationIndex(keyLists = []) {
  const order = [];
  for (const key of keyLists.flat()) {
    if (key && evidence[key] && !order.includes(key)) order.push(key);
  }
  return {
    order,
    numberOf: (key) => order.indexOf(key) + 1 || null,
    entries: order.map((key, index) => ({ key, number: index + 1, ...evidence[key] })),
  };
}

const cites = (items = []) => items.map((item) => item?.cite ?? []);

/** Every citation on a case-study page, in reading order. */
export function caseStudyCitations(project) {
  if (!project) return [];
  const { caseStudy: cs = {}, showcase = {} } = project;
  return [
    ...cites(cs.architecture),
    ...cites(cs.contributions),
    ...cites(cs.decisions),
    ...cites(cs.challenges),
    showcase.examplesCite ?? [],
    showcase.badgesCite ?? [],
    showcase.seriesCite ?? [],
    ...cites(cs.results),
    cs.limitationsCite ?? [],
  ];
}

/**
 * Every citation on the homepage, in reading order. Only the systems map's
 * initially traced path is visible on load, so its edges come first and the
 * other paths' edges are numbered last instead of taking the low numbers.
 */
export function homeCitations(projects = [], edges = [], initialProject = "") {
  const visibleEdges = edges.filter((edge) => edge.project === initialProject);
  const hiddenEdges = edges.filter((edge) => edge.project !== initialProject);
  return [
    ...cites(visibleEdges),
    ...projects.flatMap((project) => [
      ...cites(project.keyFacts),
      project.showcase?.examplesCite ?? [],
      project.showcase?.badgesCite ?? [],
      project.showcase?.seriesCite ?? [],
    ]),
    ...cites(hiddenEdges),
  ];
}
