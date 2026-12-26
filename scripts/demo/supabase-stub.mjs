/**
 * DEMO ONLY — a stand-in for Supabase (GoTrue + PostgREST + Storage) that lets
 * the site be previewed with working accounts on a machine that has no
 * Supabase project. It never runs on Vercel: it is started by hand with
 * `npm run demo:stub`.
 *
 * It seeds itself from `src/data/*.ts`, so the preview shows the same records
 * the unconfigured site renders, and adds two demo accounts:
 *
 *   breeder@velvetpixiecattery.com  VelvetPixie2026   (staff: the cattery desk)
 *   adopter@velvetpixiecattery.com  VelvetPixie2026   (adopter: forms unlocked)
 *
 * Nothing here is secure, persistent or remotely like production. Data lives in
 * memory and disappears when the process exits.
 */

import http from "node:http";

import { cats } from "../../src/data/cats.ts";
import { articles } from "../../src/data/care-guides.ts";
import { litters } from "../../src/data/litters.ts";
import { reviews } from "../../src/data/reviews.ts";

const PORT = Number(process.env.DEMO_SUPABASE_PORT ?? 54321);
const PASSWORD = "VelvetPixie2026";

// --- deterministic ids ------------------------------------------------------
function uuidFrom(seed) {
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < seed.length; i += 1) {
    h1 = Math.imul(h1 ^ seed.charCodeAt(i), 0x01000193) >>> 0;
    h2 = Math.imul(h2 + seed.charCodeAt(i), 0x85ebca6b) >>> 0;
  }
  const hex = (h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0")).repeat(2);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

const now = () => new Date().toISOString();

// --- users ------------------------------------------------------------------
const users = [
  {
    id: uuidFrom("demo-user-breeder"),
    email: "breeder@velvetpixiecattery.com",
    password: PASSWORD,
    staff: true,
  },
  {
    id: uuidFrom("demo-user-adopter"),
    email: "adopter@velvetpixiecattery.com",
    password: PASSWORD,
    staff: false,
  },
];

function publicUser(user) {
  return {
    id: user.id,
    aud: "authenticated",
    role: "authenticated",
    email: user.email,
    email_confirmed_at: "2026-01-01T00:00:00Z",
    confirmed_at: "2026-01-01T00:00:00Z",
    phone: "",
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: {},
    identities: [],
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    last_sign_in_at: now(),
  };
}

const sessions = new Map(); // access token -> user id
const refreshTokens = new Map(); // refresh token -> user id

function issueSession(user) {
  const access = `demo.${Buffer.from(user.id).toString("base64url")}.${Math.random().toString(36).slice(2)}`;
  const refresh = `refresh.${Buffer.from(user.id).toString("base64url")}.${Math.random().toString(36).slice(2)}`;
  sessions.set(access, user.id);
  refreshTokens.set(refresh, user.id);
  return {
    access_token: access,
    token_type: "bearer",
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    refresh_token: refresh,
    user: publicUser(user),
  };
}

function userFromAuth(req) {
  const header = req.headers.authorization ?? "";
  const token = header.replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  const id = sessions.get(token);
  return users.find((user) => user.id === id) ?? null;
}

// --- seed -------------------------------------------------------------------
function catRows() {
  return cats.map((cat, index) => {
    const hcm = cat.health.find((test) => test.key === "hcm-echo");
    const felv = cat.health.find((test) => test.key === "felv-fiv");
    const genetic = {};
    for (const test of cat.health) {
      if (["cms", "pkd", "pkd_def"].includes(test.key)) {
        genetic[test.key] = { status: test.status === "clear" ? "clear" : "pending", date: test.date, detail: test.result };
      }
    }
    const weight = Number.parseFloat(cat.weight);

    return {
      id: uuidFrom(`cat-${cat.slug}`),
      slug: cat.slug,
      name: cat.callName,
      registered_name: cat.registeredName,
      breed: cat.breed,
      role: cat.role === "stud" ? "king" : "queen",
      sex: cat.sex,
      birthdate: cat.born,
      color: cat.colour,
      pattern: cat.pattern || null,
      eye_colour: cat.eyeColour || null,
      weight_kg: Number.isFinite(weight) ? weight : null,
      titles: cat.titles,
      registration: cat.registration,
      summary: cat.summary,
      personality: cat.temperament,
      traits: cat.traits,
      pedigree_json: cat.pedigree,
      hcm_scan_date: hcm?.date ?? null,
      hcm_result: hcm ? (hcm.status === "clear" ? "clear" : "pending") : null,
      hcm_detail: hcm?.result ?? null,
      felv_fiv_status: felv ? (felv.status === "negative" ? "negative" : "pending") : null,
      felv_fiv_date: felv?.date ?? null,
      felv_fiv_detail: felv?.result ?? null,
      cms_pkd_results: genetic,
      health_pdf_url: cat.healthRecord?.href ?? null,
      photos_json: cat.photos ?? [],
      is_featured: index === 0,
      sort_order: (index + 1) * 10,
      created_at: "2026-01-01T00:00:00Z",
      updated_at: "2026-01-01T00:00:00Z",
    };
  });
}

const catIdBySlug = new Map(cats.map((cat) => [cat.slug, uuidFrom(`cat-${cat.slug}`)]));

const LITTER_STATUS = { nursery: "current", archived: "past", planned: "planned" };
const KITTEN_STATUS = {
  available: "available",
  "under-evaluation": "under_evaluation",
  reserved: "reserved",
  home: "placed",
};

function litterRows() {
  return litters.map((litter, index) => ({
    id: uuidFrom(`litter-${litter.id}`),
    title: litter.name,
    breed: litter.breed,
    birthdate: litter.born,
    sire_id: catIdBySlug.get(litter.sireSlug) ?? null,
    dam_id: catIdBySlug.get(litter.damSlug) ?? null,
    status: LITTER_STATUS[litter.status] ?? "current",
    description: litter.story,
    go_home_from: litter.goHomeFrom || null,
    photos_json: litter.photos ?? [],
    sort_order: (index + 1) * 10,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  }));
}

function kittenRows() {
  return litters.flatMap((litter) =>
    litter.kittens.map((kitten, index) => ({
      id: uuidFrom(`kitten-${kitten.slug}`),
      litter_id: uuidFrom(`litter-${litter.id}`),
      slug: kitten.slug,
      name: kitten.name,
      sex: kitten.sex,
      color: kitten.colour,
      pattern: kitten.pattern || null,
      status: KITTEN_STATUS[kitten.status] ?? "available",
      temperament: kitten.temperament,
      notes: kitten.note,
      photos_json: kitten.photos ?? [],
      sort_order: (index + 1) * 10,
      created_at: "2026-01-01T00:00:00Z",
      updated_at: "2026-01-01T00:00:00Z",
    })),
  );
}

function reviewRows() {
  const seeded = reviews.map((review) => ({
    id: uuidFrom(`review-${review.id}`),
    client_name: review.family,
    location: [review.city, review.region].filter(Boolean).join(", "),
    kitten_name: review.kittenName || null,
    breed: review.breed,
    litter_id: review.litterId ? uuidFrom(`litter-${review.litterId}`) : null,
    rating: null,
    content: review.quote,
    media_url: review.media?.url ?? null,
    media_type: review.media?.type === "video" || review.format === "video" ? "video" : "photo",
    status: review.status,
    created_at: `${review.submitted}T12:00:00Z`,
    updated_at: `${review.submitted}T12:00:00Z`,
  }));

  // One row in the moderation queue, clearly labelled so nobody mistakes it for
  // a real testimonial.
  seeded.push({
    id: uuidFrom("review-demo-pending"),
    client_name: "Demo submission (pending)",
    location: "Tampa, FL",
    kitten_name: "Demo",
    breed: "devon-rex",
    litter_id: null,
    rating: null,
    content:
      "DEMO — this row exists so the moderation queue is not empty. Approve or decline it to see what the review form does.",
    media_url: null,
    media_type: "photo",
    status: "pending",
    created_at: "2026-12-20T09:00:00Z",
    updated_at: "2026-12-20T09:00:00Z",
  });

  return seeded;
}

function mdxFromSections(sections) {
  const lines = [];
  for (const section of sections) {
    lines.push(`## ${section.title}`, "");
    for (const block of section.blocks) {
      if (block.type === "paragraph") lines.push(block.text, "");
      if (block.type === "list") {
        block.items.forEach((item, index) => {
          lines.push(block.ordered ? `${index + 1}. ${item}` : `- ${item}`);
        });
        lines.push("");
      }
      if (block.type === "callout") {
        lines.push(`> **${block.title}**`);
        lines.push(`> ${block.text}`, "");
      }
      if (block.type === "table") {
        lines.push(`| ${block.head.join(" | ")} |`);
        lines.push(`| ${block.head.map(() => "---").join(" | ")} |`);
        for (const row of block.rows) lines.push(`| ${row.join(" | ")} |`);
        lines.push("");
      }
    }
  }
  return lines.join("\n").trim();
}

function guideRows() {
  return articles.map((article) => ({
    id: uuidFrom(`guide-${article.slug}`),
    slug: article.slug,
    title: article.title,
    breed: article.breed,
    category: article.category,
    excerpt: article.subtitle || article.summary,
    content_mdx: mdxFromSections(article.sections),
    cover_image_url: article.coverImage ?? null,
    read_time: article.readTime,
    author: article.author,
    vet_reviewed: article.vetReviewed,
    takeaways_json: article.takeaways,
    published_at: `${article.published}T09:00:00Z`,
    updated_at: `${article.updated}T09:00:00Z`,
    created_at: `${article.published}T09:00:00Z`,
  }));
}

function applicationRows() {
  const base = {
    phone: null,
    kitten_preference: null,
    breed_preference: "either",
    timeline: "flexible",
    household_members: null,
    home_type: "own",
    other_pets_details: null,
    vet_reference: null,
    breed_experience: null,
    message: null,
    breeding_rights: false,
    user_id: users[1].id,
  };

  return [
    {
      ...base,
      id: uuidFrom("application-1"),
      applicant_name: "Demo applicant — Dana Whitfield",
      email: "dana.demo@example.com",
      location: "Sarasota, FL",
      kitten_preference: "pip-litter-vii",
      breed_preference: "devon-rex",
      timeline: "3-6-months",
      household_members: "Two adults, one child (9)",
      other_pets_details: "One older domestic shorthair",
      vet_reference: "Bayshore Veterinary — Dr. Ellis",
      breed_experience: "Grew up with a Devon Rex; first cat as an adult.",
      message:
        "DEMO — this application exists so the inbox has something in it. Approve it, waitlist it or decline it.",
      status: "pending",
      created_at: "2026-12-21T14:12:00Z",
    },
    {
      ...base,
      id: uuidFrom("application-2"),
      applicant_name: "Demo applicant — Marcus Oyelaran",
      email: "marcus.demo@example.com",
      location: "Chicago, IL",
      breed_preference: "sphynx",
      kitten_preference: "fig-litter-viii",
      timeline: "asap",
      household_members: "Two adults",
      message: "DEMO — second row, already approved, to show the status filter.",
      status: "approved",
      created_at: "2026-12-19T09:30:00Z",
    },
    {
      ...base,
      id: uuidFrom("application-3"),
      applicant_name: "Demo applicant — Priya Raman",
      email: "priya.demo@example.com",
      location: "Austin, TX",
      breed_preference: "either",
      timeline: "6-12-months",
      message: "DEMO — third row, waitlisted.",
      status: "waitlisted",
      created_at: "2026-12-14T18:05:00Z",
    },
    {
      ...base,
      id: uuidFrom("application-4"),
      applicant_name: "Demo applicant — Tomas Reiner",
      email: "tomas.demo@example.com",
      location: "Denver, CO",
      breed_preference: "devon-rex",
      timeline: "flexible",
      message: "DEMO — fourth row, declined, to show the filter.",
      status: "declined",
      created_at: "2026-12-02T11:45:00Z",
    },
  ];
}

const db = {
  staff: [{ user_id: users[0].id, email: users[0].email, created_at: "2026-01-01T00:00:00Z" }],
  cats: catRows(),
  litters: litterRows(),
  kittens: kittenRows(),
  reviews: reviewRows(),
  care_guides: guideRows(),
  applications: applicationRows(),
};

const storage = new Map(); // "bucket/path" -> { body, type }
const log = [];

// --- PostgREST --------------------------------------------------------------
function applyFilters(rows, params) {
  let out = rows;

  for (const [key, raw] of params.entries()) {
    if (["select", "order", "limit", "offset", "columns"].includes(key)) continue;
    const [op, ...rest] = raw.split(".");
    const value = rest.join(".");

    if (op === "eq") out = out.filter((row) => String(row[key]) === value);
    else if (op === "neq") out = out.filter((row) => String(row[key]) !== value);
    else if (op === "is") {
      out =
        value === "null"
          ? out.filter((row) => row[key] === null || row[key] === undefined)
          : out.filter((row) => String(row[key]) === value);
    } else if (op === "not") {
      const [innerOp, ...innerRest] = value.split(".");
      const inner = innerRest.join(".");
      if (innerOp === "is" && inner === "null") {
        out = out.filter((row) => row[key] !== null && row[key] !== undefined);
      }
    } else if (op === "in") {
      const list = value.replace(/^\(|\)$/g, "").split(",").map((entry) => entry.replace(/^"|"$/g, ""));
      out = out.filter((row) => list.includes(String(row[key])));
    } else if (op === "gte") out = out.filter((row) => String(row[key]) >= value);
    else if (op === "lte") out = out.filter((row) => String(row[key]) <= value);
    else if (op === "gt") out = out.filter((row) => String(row[key]) > value);
    else if (op === "lt") out = out.filter((row) => String(row[key]) < value);
    else if (op === "ilike" || op === "like") {
      const pattern = value.replace(/%/g, "").toLowerCase();
      out = out.filter((row) => String(row[key] ?? "").toLowerCase().includes(pattern));
    }
  }

  return out;
}

function sortRows(rows, order) {
  if (!order) return rows;
  const clauses = order.split(",").map((clause) => {
    const [column, ...flags] = clause.trim().split(".");
    return { column, desc: flags.includes("desc"), nullsFirst: flags.includes("nullsfirst") };
  });

  return [...rows].sort((a, b) => {
    for (const { column, desc, nullsFirst } of clauses) {
      const av = a[column];
      const bv = b[column];
      if (av === bv) continue;
      if (av === null || av === undefined) return nullsFirst ? -1 : 1;
      if (bv === null || bv === undefined) return nullsFirst ? 1 : -1;
      const order = av < bv ? -1 : 1;
      return desc ? -order : order;
    }
    return 0;
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks);

  const json = (status, data, headers = {}) => {
    res.writeHead(status, {
      "content-type": "application/json",
      "access-control-allow-origin": "*",
      "access-control-allow-headers": "*",
      "access-control-allow-methods": "GET,POST,PATCH,DELETE,HEAD,OPTIONS",
      "access-control-expose-headers": "content-range",
      ...headers,
    });
    res.end(data === undefined ? "" : JSON.stringify(data));
  };

  if (req.method === "OPTIONS") return json(204);

  let payload = null;
  if (raw.length) {
    try {
      payload = JSON.parse(raw.toString("utf8"));
    } catch {
      payload = null;
    }
  }

  // ---- GoTrue --------------------------------------------------------------
  if (url.pathname === "/auth/v1/token") {
    const grant = url.searchParams.get("grant_type");
    if (grant === "refresh_token") {
      const id = refreshTokens.get(payload?.refresh_token);
      const user = users.find((entry) => entry.id === id);
      if (!user) return json(400, { error: "invalid_grant", error_description: "Invalid Refresh Token" });
      return json(200, issueSession(user));
    }

    const user = users.find(
      (entry) => entry.email.toLowerCase() === String(payload?.email ?? "").toLowerCase(),
    );
    if (!user || user.password !== payload?.password) {
      return json(400, {
        error: "invalid_grant",
        error_description: "Invalid login credentials",
        msg: "Invalid login credentials",
        message: "Invalid login credentials",
      });
    }
    log.push({ auth: "password", email: user.email });
    return json(200, issueSession(user));
  }

  if (url.pathname === "/auth/v1/user") {
    const user = userFromAuth(req);
    if (!user) return json(401, { message: "invalid claim: missing sub claim" });
    return json(200, publicUser(user));
  }

  if (url.pathname === "/auth/v1/logout") {
    const header = req.headers.authorization ?? "";
    sessions.delete(header.replace(/^Bearer\s+/i, "").trim());
    return json(204);
  }

  if (url.pathname === "/auth/v1/signup") {
    const email = String(payload?.email ?? "").trim().toLowerCase();
    if (!email) return json(400, { message: "An email address is required" });
    let user = users.find((entry) => entry.email.toLowerCase() === email);
    if (!user) {
      user = { id: uuidFrom(`demo-user-${email}`), email, password: String(payload?.password ?? ""), staff: false };
      users.push(user);
    }
    log.push({ auth: "signup", email });
    // Auto-confirmed: the demo has no mailbox, so the confirmation link would
    // be a dead end. The UI still says "check your inbox" — sign in instead.
    return json(200, { user: publicUser(user), session: null });
  }

  if (url.pathname === "/auth/v1/resend") {
    return json(200, {});
  }

  if (url.pathname === "/auth/v1/verify") {
    const user = users.find((entry) => entry.email.toLowerCase() === String(payload?.email ?? "").toLowerCase());
    if (!user) return json(400, { error: "invalid_grant", message: "Token has expired or is invalid" });
    return json(200, issueSession(user));
  }

  // ---- Storage -------------------------------------------------------------
  const upload = url.pathname.match(/^\/storage\/v1\/object\/([^/]+)\/(.+)$/);
  if (upload) {
    const key = `${upload[1]}/${upload[2]}`;
    if (req.method === "POST" || req.method === "PUT") {
      storage.set(key, {
        body: raw,
        type: req.headers["content-type"] ?? "application/octet-stream",
      });
      log.push({ storage: "upload", key, bytes: raw.length });
      return json(200, { Key: key, Id: key });
    }
    if (req.method === "DELETE") {
      storage.delete(key);
      return json(200, {});
    }
    if (req.method === "GET") {
      const entry = storage.get(key);
      if (!entry) return json(404, { message: "not found" });
      res.writeHead(200, { "content-type": entry.type, "cache-control": "public, max-age=60" });
      return res.end(entry.body);
    }
  }

  // ---- PostgREST -----------------------------------------------------------
  const table = url.pathname.match(/^\/rest\/v1\/([A-Za-z0-9_]+)$/)?.[1];
  if (table) {
    const rows = db[table];
    if (!rows) return json(404, { message: `relation "${table}" does not exist` });

    const wantsObject = String(req.headers.accept ?? "").includes("vnd.pgrst.object");
    const wantsCount = String(req.headers.prefer ?? "").includes("count=exact");
    const wantsRows = String(req.headers.prefer ?? "").includes("return=representation");
    const filtered = () => applyFilters(rows, url.searchParams);

    if (req.method === "GET" || req.method === "HEAD") {
      const matched = filtered();
      let selected = sortRows(matched, url.searchParams.get("order"));
      const limit = Number(url.searchParams.get("limit") ?? 0);
      if (limit) selected = selected.slice(0, limit);
      const offset = Number(url.searchParams.get("offset") ?? 0);
      if (offset) selected = selected.slice(offset);

      const headers = wantsCount
        ? { "content-range": `0-${Math.max(0, matched.length - 1)}/${matched.length}` }
        : {};

      if (req.method === "HEAD") {
        res.writeHead(200, { "content-type": "application/json", ...headers });
        return res.end();
      }
      if (wantsObject) {
        if (selected.length === 0) {
          return json(
            406,
            {
              code: "PGRST116",
              details: "The result contains 0 rows",
              hint: null,
              message: "JSON object requested, multiple (or no) rows returned",
            },
            headers,
          );
        }
        return json(200, selected[0], headers);
      }
      return json(200, selected, headers);
    }

    if (req.method === "POST") {
      const incoming = Array.isArray(payload) ? payload : [payload];
      const created = incoming.map((entry) => ({
        id: entry?.id ?? crypto.randomUUID(),
        created_at: entry?.created_at ?? now(),
        ...entry,
      }));
      rows.push(...created);
      log.push({ rest: "insert", table, count: created.length });
      if (!wantsRows) return json(201, null);
      return json(201, wantsObject ? created[0] : created);
    }

    if (req.method === "PATCH") {
      const targets = filtered();
      for (const row of targets) Object.assign(row, payload ?? {}, { updated_at: now() });
      log.push({ rest: "update", table, count: targets.length });
      if (!wantsRows) return json(204);
      return json(200, wantsObject ? targets[0] : targets);
    }

    if (req.method === "DELETE") {
      const targets = filtered();
      db[table] = rows.filter((row) => !targets.includes(row));
      log.push({ rest: "delete", table, count: targets.length });
      return json(204);
    }
  }

  // ---- demo helpers --------------------------------------------------------
  if (url.pathname === "/__db") return json(200, db);
  if (url.pathname === "/__log") return json(200, log);
  if (url.pathname === "/__health") return json(200, { ok: true, tables: Object.keys(db) });

  log.push({ unhandled: `${req.method} ${url.pathname}` });
  return json(404, { message: "not found" });
});

server.listen(PORT, () => {
  const counts = Object.entries(db)
    .map(([table, rows]) => `${table}=${rows.length}`)
    .join(" ");
  console.log(`demo supabase listening on http://localhost:${PORT}`);
  console.log(`seeded: ${counts}`);
  console.log("accounts:");
  for (const user of users) {
    console.log(`  ${user.email}  ${PASSWORD}${user.staff ? "  (staff)" : ""}`);
  }
});
