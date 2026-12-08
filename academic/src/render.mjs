// Pure functions that turn src/content.mjs into HTML strings. All content text goes through esc().
import {
  CV_PATH,
  LAST_UPDATED,
  SECTIONS,
  SITE_URL,
  awards,
  education,
  experience,
  interests,
  otherVersions,
  profile,
  projects,
  publications,
  referees,
  service,
  skills,
} from "./content.mjs";

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ESCAPES[c]);

const isExternal = (href) => /^https?:\/\//.test(href);

export function link(label, href, className = "") {
  const cls = className ? ` class="${className}"` : "";
  const rel = isExternal(href) ? ' rel="noopener"' : "";
  return `<a${cls} href="${esc(href)}"${rel}>${esc(label)}</a>`;
}

const linkList = (links) =>
  links.length ? `<span class="links">${links.map((l) => link(l.label, l.href)).join("")}</span>` : "";

function section(id, title, body) {
  return `
<section id="${id}" aria-labelledby="${id}-h">
  <h2 id="${id}-h">${esc(title)}</h2>
  <div class="body">${body}</div>
</section>`;
}

export function authorList(authors) {
  return authors
    .map((a) => (a === profile.authorName ? `<strong>${esc(a)}</strong>` : esc(a)))
    .join(", ")
    .replace(/, (and co-author|et al\.)$/, " $1");
}

function renderHeader({ hasCv }) {
  const links = [
    link(profile.email, `mailto:${profile.email}`),
    ...(hasCv ? [link("CV (PDF)", CV_PATH)] : []),
    ...profile.links.map((l) => link(l.label, l.href)),
  ];
  return `
<header class="masthead">
  <h1>${esc(profile.name)}</h1>
  <p class="tagline">${esc(profile.tagline)}</p>
  <p class="affiliation">${esc(profile.affiliation)}</p>
  <p class="contact">${links.join("")}</p>
</header>
<nav aria-label="Sections"><ul>${SECTIONS.map((s) => `<li><a href="#${s.id}">${esc(s.label)}</a></li>`).join("")}</ul></nav>`;
}

const renderAbout = () => profile.about.map((p) => `<p>${esc(p)}</p>`).join("");

const renderInterests = () =>
  interests
    .map(
      (i) => `
<article class="interest" id="interest-${i.id}">
  <h3>${esc(i.title)}</h3>
  <p>${esc(i.summary)}</p>
  <p class="label">Open questions</p>
  <ul class="questions">${i.questions.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>
  <p class="evidence"><span class="label">Evidence</span>${linkList(i.evidence)}</p>
</article>`,
    )
    .join("");

const renderPublications = () =>
  `<ol class="pubs">${publications
    .map(
      (p) => `
<li>
  <p class="pub-title">${esc(p.title)}</p>
  <p class="pub-authors">${authorList(p.authors)}</p>
  <p class="pub-venue"><em>${esc(p.venue)}</em>, ${esc(p.year)} <span class="status">${esc(p.status)}</span></p>
  ${p.award ? `<p class="award">${esc(p.award)}</p>` : ""}
  <p class="note">${esc(p.note)}</p>
  ${linkList(p.links)}
</li>`,
    )
    .join("")}</ol>`;

const renderExperience = () =>
  experience
    .map(
      (e) => `
<article class="entry">
  <div class="entry-head"><h3>${esc(e.role)}</h3><span class="date">${esc(e.period)}</span></div>
  <p class="place">${esc(e.place)}</p>
  <p class="detail">${esc(e.detail)}</p>
  <ul>${e.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
  ${linkList(e.links)}
</article>`,
    )
    .join("");

const renderProjects = () =>
  projects
    .map(
      (p) => `
<article class="entry">
  <div class="entry-head"><h3>${esc(p.title)}</h3><span class="date">${esc(p.year)}</span></div>
  <p>${esc(p.summary)}</p>
  ${linkList(p.links)}
</article>`,
    )
    .join("");

const renderEducation = () => `
<article class="entry">
  <div class="entry-head"><h3>${esc(education.degree)}</h3><span class="date">${esc(education.period)}</span></div>
  <p class="place">${esc(education.institution)}</p>
  <p>${esc(education.grade)}</p>
  <p><span class="label-inline">Relevant coursework:</span> ${esc(education.coursework)}</p>
  <p><span class="label-inline">Thesis:</span> ${esc(publications.find((p) => /thesis/i.test(p.venue))?.title)}</p>
</article>`;

const renderAwards = () =>
  `<ul class="plain">${awards
    .map(
      (a) => `
<li class="row"><span>${esc(a.title)}, ${esc(a.event)}${a.href ? ` <span class="links">${link("Certificate", a.href)}</span>` : ""}</span><span class="date">${esc(a.year)}</span></li>`,
    )
    .join("")}</ul>`;

const renderService = () =>
  `<ul class="plain">${service.map((s) => `<li><strong>${esc(s.role)}</strong>, ${esc(s.place)}</li>`).join("")}</ul>`;

const renderSkills = () =>
  `<dl class="skills">${skills.map((s) => `<dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd>`).join("")}</dl>`;

const renderReferences = () =>
  `<ul class="plain">${referees
    .map((r) => `<li><strong>${esc(r.name)}</strong>, ${esc(r.title)}. ${esc(r.relation)}.</li>`)
    .join("")}</ul><p class="note">Contact details are available on request.</p>`;

const BODIES = {
  about: renderAbout,
  interests: renderInterests,
  publications: renderPublications,
  experience: renderExperience,
  projects: renderProjects,
  education: renderEducation,
  awards: renderAwards,
  service: renderService,
  skills: renderSkills,
  references: renderReferences,
};

const TITLES = { interests: "Research interests", publications: "Publications and manuscripts", experience: "Research experience", projects: "Selected research projects", awards: "Honours and awards", service: "Service and leadership" };

function renderFooter() {
  return `
<footer>
  <p>Last updated ${esc(LAST_UPDATED)}.</p>
  <p>Other versions: ${otherVersions.map((v) => link(v.label, v.href)).join(", ")}.</p>
</footer>`;
}

function page({ title, description, path, noIndex = false, body }) {
  const canonical = `${SITE_URL}${path}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noIndex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(canonical)}">`}
<meta name="color-scheme" content="light dark">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:type" content="profile">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${body}
</body>
</html>
`;
}

const description =
  "M. M. Zahid Hasan, prospective Master's and PhD student in NLP: factuality and hallucination in LLMs, structured reasoning for Text-to-SQL, and code-mixed Bangla–English language technology.";

export function renderHome({ hasCv = false } = {}) {
  const sections = SECTIONS.map((s) => section(s.id, TITLES[s.id] ?? s.label, BODIES[s.id]())).join("");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    alumniOf: "Shahjalal University of Science and Technology",
    sameAs: profile.links.map((l) => l.href),
  };
  return page({
    title: `${profile.name}, NLP research`,
    description,
    path: "/",
    body: `${renderHeader({ hasCv })}
<main id="main">${sections}</main>
${renderFooter()}
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
  });
}

export function renderNotFound() {
  return page({
    title: `Page not found, ${profile.name}`,
    description: "This page doesn't exist.",
    path: "/404",
    noIndex: true,
    body: `<main id="main" class="notfound">
<h1>Page not found</h1>
<p>There is nothing at this address. ${link(`Go to ${profile.name}'s homepage`, "/")}.</p>
</main>`,
  });
}
