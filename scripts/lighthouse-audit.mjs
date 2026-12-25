#!/usr/bin/env node
/**
 * Runs Lighthouse against the running site and prints a score table.
 * Accessibility, best practices and SEO must be perfect; performance must stay
 * at or above the floor below (Lighthouse mobile throttling, which is harsh).
 *
 * Usage: BASE_URL=http://localhost:3000 node scripts/lighthouse-audit.mjs
 */

import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const baseUrl = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const chromePath = process.env.CHROME_PATH;

const routes = [
  ["/", "Home"],
  ["/kings-and-queens", "Kings & Queens"],
  ["/kittens", "Available Kittens"],
  ["/apply", "Apply"],
  ["/care-guides/devon-rex-coat-care", "Care guide"],
  ["/faq", "FAQ"],
  ["/privacy", "Privacy"],
];

const floors = { performance: 90, accessibility: 100, "best-practices": 100, seo: 100 };
const categories = Object.keys(floors).join(",");

const outputDir = await mkdtemp(path.join(tmpdir(), "vp-lighthouse-"));
const rows = [];
const problems = [];

for (const [route, label] of routes) {
  const outputPath = path.join(outputDir, `${label.replace(/\W+/g, "-").toLowerCase()}.json`);
  const args = [
    "--yes",
    "lighthouse@12",
    `${baseUrl}${route}`,
    "--quiet",
    "--output=json",
    `--output-path=${outputPath}`,
    `--only-categories=${categories}`,
    "--chrome-flags=--headless=new --no-sandbox --disable-dev-shm-usage",
  ];

  await run("npx", args, {
    env: { ...process.env, ...(chromePath ? { CHROME_PATH: chromePath } : {}) },
    maxBuffer: 32 * 1024 * 1024,
  });

  const report = JSON.parse(await readFile(outputPath, "utf8"));
  const scores = Object.fromEntries(
    Object.entries(report.categories).map(([key, value]) => [key, Math.round(value.score * 100)]),
  );

  for (const [category, floor] of Object.entries(floors)) {
    if ((scores[category] ?? 0) < floor) {
      problems.push(`${label} (${route}): ${category} ${scores[category]} < ${floor}`);
    }
  }

  rows.push({
    label,
    route,
    performance: scores.performance,
    accessibility: scores.accessibility,
    "best-practices": scores["best-practices"],
    seo: scores.seo,
    lcp: report.audits["largest-contentful-paint"].displayValue,
    cls: report.audits["cumulative-layout-shift"].displayValue,
    tbt: report.audits["total-blocking-time"].displayValue,
  });
}

await rm(outputDir, { recursive: true, force: true });

const pad = (value, width) => String(value).padEnd(width);
console.log(
  `${pad("PAGE", 18)}${pad("PERF", 6)}${pad("A11Y", 6)}${pad("BP", 6)}${pad("SEO", 6)}${pad("LCP", 8)}${pad("CLS", 6)}TBT`,
);
for (const row of rows) {
  console.log(
    pad(row.label, 18) +
      pad(row.performance, 6) +
      pad(row.accessibility, 6) +
      pad(row["best-practices"], 6) +
      pad(row.seo, 6) +
      pad(row.lcp, 8) +
      pad(row.cls, 6) +
      row.tbt,
  );
}

if (problems.length) {
  console.log(`\n${problems.length} score(s) below the floor:`);
  for (const problem of problems) console.log(`  ✗ ${problem}`);
  process.exit(1);
}

console.log("\nEvery page meets the Lighthouse floors.");
