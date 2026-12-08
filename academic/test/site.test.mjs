import { test } from "node:test";
import assert from "node:assert/strict";
import { SECTIONS, STATUS, awards, experience, interests, profile, projects, publications } from "../src/content.mjs";
import { authorList, esc, link, renderHome, renderNotFound } from "../src/render.mjs";

const html = renderHome({ hasCv: true });

test("esc escapes HTML special characters", () => {
  assert.equal(esc(`<a href="x">'&'</a>`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
});

test("external links get rel=noopener, in-page links do not", () => {
  assert.match(link("x", "https://example.org"), /rel="noopener"/);
  assert.doesNotMatch(link("x", "#about"), /rel=/);
});

test("own name is bold in author lists, and 'et al.' is not comma-separated", () => {
  assert.equal(authorList(["S. J. Ema", profile.authorName, "et al."]), `S. J. Ema, <strong>${profile.authorName}</strong> et al.`);
});

test("every author list includes the site owner", () => {
  for (const p of publications) assert.ok(p.authors.includes(profile.authorName), p.title);
});

test("publication statuses are known values", () => {
  for (const p of publications) assert.ok(Object.values(STATUS).includes(p.status), p.title);
});

test("every section is rendered once, with a unique id", () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, "duplicate ids");
  for (const s of SECTIONS) assert.ok(ids.includes(s.id), s.id);
});

test("in-page links point at ids that exist", () => {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(target), `#${target}`);
});

test("external links are https", () => {
  const all = [
    ...profile.links,
    ...interests.flatMap((i) => i.evidence),
    ...publications.flatMap((p) => p.links),
    ...experience.flatMap((e) => e.links),
    ...projects.flatMap((p) => p.links),
    ...awards.filter((a) => a.href).map((a) => ({ href: a.href })),
  ];
  for (const { href } of all) assert.ok(href.startsWith("https://") || href.startsWith("#"), href);
});

test("no phone number or referee email on the public page", () => {
  assert.doesNotMatch(html, /\+?880[-\s]?\d/);
  assert.doesNotMatch(html, /@sust\.edu/);
});

test("CV link appears only when the PDF exists", () => {
  assert.match(html, /href="\/cv\.pdf"/);
  assert.doesNotMatch(renderHome({ hasCv: false }), /cv\.pdf/);
});

test("pages carry the expected head metadata", () => {
  assert.match(html, /<link rel="canonical" href="https:\/\/[^"]+\/">/);
  assert.match(html, /<html lang="en">/);
  const notFound = renderNotFound();
  assert.match(notFound, /<meta name="robots" content="noindex">/);
  assert.doesNotMatch(notFound, /rel="canonical"/);
});

test("no executable scripts (only JSON-LD)", () => {
  const scripts = [...html.matchAll(/<script([^>]*)>/g)].map((m) => m[1]);
  assert.deepEqual(scripts, [' type="application/ld+json"']);
});
