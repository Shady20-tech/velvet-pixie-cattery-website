#!/usr/bin/env node
/**
 * Crawls the running site and checks what search and answer engines read: one
 * unique title and description per page, a self-referencing canonical, an
 * OpenGraph image, parseable JSON-LD, a single h1, alt text on every image, no
 * unresolved [PLACEHOLDER] text, and no page that nothing else links to.
 *
 * Usage: BASE_URL=http://localhost:3000 node scripts/audit-site.mjs
 */

const baseUrl = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");

const failures = [];
const warnings = [];

function fail(page, message) {
  failures.push(`${page}: ${message}`);
}

function warn(page, message) {
  warnings.push(`${page}: ${message}`);
}

const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");

function metaContent(head, key) {
  const patterns = [
    new RegExp(`<meta[^>]+(?:property|name)="${key}"[^>]+content="([^"]*)"`, "i"),
    new RegExp(`<meta[^>]+content="([^"]*)"[^>]+(?:property|name)="${key}"`, "i"),
  ];
  for (const pattern of patterns) {
    const match = head.match(pattern);
    if (match) return decode(match[1]);
  }
  return null;
}

function canonicalOf(head) {
  const match = head.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i);
  return match ? decode(match[1]) : null;
}

function jsonLdBlocks(html) {
  const blocks = [];
  const pattern = /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = pattern.exec(html))) blocks.push(match[1]);
  return blocks;
}

function collectTypes(node, types = []) {
  if (Array.isArray(node)) {
    node.forEach((entry) => collectTypes(entry, types));
  } else if (node && typeof node === "object") {
    const type = node["@type"];
    if (typeof type === "string") types.push(type);
    if (Array.isArray(type)) types.push(...type);
    for (const value of Object.values(node)) collectTypes(value, types);
  }
  return types;
}

function pathOf(url) {
  const { pathname } = new URL(url);
  return pathname.replace(/\/$/, "") || "/";
}

async function fetchSitemap() {
  const response = await fetch(`${baseUrl}/sitemap.xml`);
  if (!response.ok) throw new Error(`sitemap.xml returned ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => decode(match[1]));
}

const sitemapUrls = await fetchSitemap();
if (sitemapUrls.length === 0) {
  console.error("No URLs found in the sitemap. Is the site running?");
  process.exit(1);
}

const pages = [];
for (const url of sitemapUrls) {
  const path = pathOf(url);
  const response = await fetch(`${baseUrl}${path}`, { headers: { "user-agent": "vp-audit" } });
  const html = await response.text();
  const head = html.split("</head>")[0] ?? "";
  const body = html.split("</body>")[0] ?? html;

  if (response.status !== 200) fail(path, `returned HTTP ${response.status}`);

  const title = head.match(/<title>([^<]*)<\/title>/)?.[1];
  const description = metaContent(head, "description");
  const canonical = canonicalOf(head);
  const ogImage = metaContent(head, "og:image");
  const ogTitle = metaContent(head, "og:title");
  const twitterImage = metaContent(head, "twitter:image");
  const robots = metaContent(head, "robots") ?? "";

  if (!title) fail(path, "missing <title>");
  if (!description) fail(path, "missing meta description");
  if (description && (description.length < 70 || description.length > 320)) {
    warn(path, `description is ${description.length} characters`);
  }
  if (!canonical) fail(path, "missing canonical link");
  if (canonical && pathOf(canonical) !== path) fail(path, `canonical points at ${canonical}`);
  if (!ogImage) fail(path, "missing og:image");
  if (!ogTitle) fail(path, "missing og:title");
  if (!twitterImage) warn(path, "missing twitter:image");
  if (robots.includes("noindex")) fail(path, "is marked noindex but is in the sitemap");

  if (html.includes("[PLACEHOLDER")) fail(path, "renders unresolved [PLACEHOLDER] text");

  const h1s = body.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) fail(path, `has ${h1s.length} h1 elements`);

  const lang = html.match(/<html[^>]+lang="([^"]+)"/)?.[1];
  if (!lang) fail(path, "missing html lang attribute");

  const images = [...body.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
  const missingAlt = images.filter((tag) => !/\balt=/.test(tag));
  if (missingAlt.length) fail(path, `${missingAlt.length} image(s) without alt text`);
  const unsized = images.filter(
    (tag) => !(/\bwidth="\d+"/.test(tag) && /\bheight="\d+"/.test(tag)),
  );
  if (unsized.length) warn(path, `${unsized.length} image(s) without width/height`);

  const types = [];
  for (const block of jsonLdBlocks(html)) {
    try {
      collectTypes(JSON.parse(block), types);
    } catch {
      fail(path, "has invalid JSON-LD");
    }
  }

  const links = new Set();
  for (const match of body.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const href = decode(match[1]);
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    if (href.startsWith("/api") || href.startsWith("/admin")) continue;
    // Query strings are filters, and assets are not pages.
    if (href.includes("?")) continue;
    if (/\.(pdf|png|jpe?g|webp|svg|zip)$/i.test(href)) continue;
    const target = href.split("#")[0].replace(/\/$/, "") || "/";
    if (target !== path) links.add(target);
  }

  pages.push({
    path,
    title: title ? decode(title) : null,
    description,
    canonical,
    ogImage,
    types: [...new Set(types)],
    images: images.length,
    links: [...links],
    bytes: html.length,
  });
}

// --- site-wide checks -------------------------------------------------------
const titles = new Map();
const descriptions = new Map();
for (const page of pages) {
  if (page.title) {
    if (titles.has(page.title)) fail(page.path, `title duplicates ${titles.get(page.title)}`);
    else titles.set(page.title, page.path);
  }
  if (page.description) {
    if (descriptions.has(page.description)) {
      fail(page.path, `description duplicates ${descriptions.get(page.description)}`);
    } else {
      descriptions.set(page.description, page.path);
    }
  }
}

const known = new Set(pages.map((page) => page.path));
for (const page of pages) {
  for (const link of page.links) {
    if (!known.has(link) && !link.startsWith("/account") && !link.startsWith("/auth")) {
      warn(page.path, `links to ${link}, which is not in the sitemap`);
    }
  }
}

for (const page of pages) {
  const inbound = pages.filter((other) => other.links.includes(page.path)).length;
  page.inbound = inbound;
  if (inbound < 2 && page.path !== "/") {
    fail(page.path, `has only ${inbound} inbound internal link(s)`);
  }
}

const requiredSchema = {
  "/": ["Organization", "WebSite", "LocalBusiness"],
  "/faq": ["FAQPage"],
};
for (const [path, required] of Object.entries(requiredSchema)) {
  const page = pages.find((entry) => entry.path === path);
  if (!page) {
    fail(path, "is missing from the sitemap");
    continue;
  }
  for (const type of required) {
    if (!page.types.includes(type)) fail(path, `JSON-LD is missing ${type}`);
  }
}

// --- report ----------------------------------------------------------------
const pad = (value, width) => String(value).padEnd(width);
console.log(
  `${pad("PAGE", 40)}${pad("TITLE", 7)}${pad("DESC", 6)}${pad("OG:IMG", 8)}${pad("LINKS", 7)}${pad("IN", 4)}JSON-LD`,
);
for (const page of pages) {
  console.log(
    pad(page.path, 40) +
      pad(page.title ? "ok" : "MISS", 7) +
      pad(page.description ? "ok" : "MISS", 6) +
      pad(page.ogImage ? "ok" : "MISS", 8) +
      pad(page.links.length, 7) +
      pad(page.inbound, 4) +
      page.types.join(", "),
  );
}

const totalImages = pages.reduce((sum, page) => sum + page.images, 0);
const totalLinks = pages.reduce((sum, page) => sum + page.links.length, 0);
console.log(`\n${pages.length} pages, ${totalImages} images, ${totalLinks} internal links.`);

if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const warning of warnings) console.log(`  ~ ${warning}`);
}

if (failures.length) {
  console.log(`\n${failures.length} failure(s):`);
  for (const failure of failures) console.log(`  ✗ ${failure}`);
  process.exit(1);
}

console.log("\nAll SEO, structured-data and internal-linking checks passed.");
