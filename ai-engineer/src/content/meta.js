import { CONTACT_EMAIL, OG_IMAGE_PATH, SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/constants/site";
import { featuredProjects, getProjectBySlug } from "@/content/projects";
import { profile } from "@/content/profile";

export const NOT_FOUND_PATH = "/404";

const homeMeta = {
  path: "/",
  title: `${SITE_NAME} — AI Software Engineer`,
  description:
    "AI software engineer building grounded LLM systems: multi-agent orchestration, retrieval-augmented generation, Text-to-SQL research and Bangla speech pipelines, with full-stack Python and React.",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: SITE_URL,
    email: `mailto:${CONTACT_EMAIL}`,
    alumniOf: "Shahjalal University of Science and Technology",
    sameAs: SOCIAL_LINKS.map((link) => link.href),
  },
};

const notFoundMeta = {
  path: NOT_FOUND_PATH,
  title: `Page not found — ${SITE_NAME}`,
  description: "This page doesn't exist.",
  noIndex: true,
};

const projectMeta = (project) => ({
  path: `/work/${project.slug}`,
  title: `${project.title} — case study by ${SITE_NAME}`,
  description: `${project.oneLiner}. ${project.summary}`.slice(0, 300),
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.oneLiner,
    author: { "@type": "Person", name: profile.name, url: SITE_URL },
    url: `${SITE_URL}/work/${project.slug}`,
  },
});

/** Every path that is prerendered to static HTML. */
export const prerenderPaths = ["/", ...featuredProjects.map((p) => `/work/${p.slug}`), NOT_FOUND_PATH];

/** Paths listed in sitemap.xml. */
export const sitemapPaths = prerenderPaths.filter((path) => path !== NOT_FOUND_PATH);

export function getRouteMeta(pathname = "/") {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return homeMeta;

  const match = path.match(/^\/work\/([^/]+)$/);
  const project = match ? getProjectBySlug(match[1]) : null;
  if (project) return projectMeta(project);

  return notFoundMeta;
}

export const absoluteUrl = (path) => `${SITE_URL}${path === "/" ? "/" : path}`;
export const ogImageUrl = absoluteUrl(OG_IMAGE_PATH);
