// Routes: reads the request, talks to the database, returns a page. The page at / and its accounts are in home/ and api.js
import { lookAgain, takeAway, takeClip, emptyBin } from "./look.js";
import { SITE, PLANS, START, REMIND_DAYS, WATCH, TYPES, FOODS, CONFIRM, daysOf, typeOfPath, enough } from "./config.js";
import { BY_SLUG, findDistrict, plain, km } from "./districts.js";
import { AREAS } from "./areas.js";
import * as view from "./views.js";
import { SAY } from "./say.js";
import { BEST, arrange } from "./order.js";
import { build } from "./tables.js";
import { LIVE, COVER, COLS, isEmail, recount, liveById } from "./common.js";
import { api, meOf, places, writeReview, dropReview, dropPost, freeReviews, keepRanks } from "./api.js";
import { ROBOT, isPerson, weakPassword, siteKey, adminReady, mailReady, maySend, sendCode, sendRecovery, sendReset, sixDigits, waiting, watchSignups } from "./guard.js";
import { backup } from "./backup.js";
import front from "../home/index.html";
import frontEn from "../made/en.html"; // the same page in English: build.mjs makes it
import step1 from "../sql/001.sql";
import step2 from "../sql/002.sql";
import step3 from "../sql/003.sql";
import step4 from "../sql/004.sql";
import step5 from "../sql/005.sql";
import step6 from "../sql/006.sql";
import step7 from "../sql/007.sql";
import step8 from "../sql/008.sql";
import step9 from "../sql/009.sql";
import {
  now, randomHex, hashPassword, checkPassword, PASS_MIN, sameText, sha256, bnNum, tooMany, network, cleanUp, nameKey,
  Stop, readBody, readForm, clean, newCode, hashCode, OWNER, ADMIN, startSession, renewSession, endSession, currentUser, isAdmin,
} from "./lib.js";

const STEPS = [step1, step2, step3, step4, step5, step6, step7, step8, step9];

const HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "private, no-cache",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "strict-transport-security": "max-age=31536000",
  "x-frame-options": "DENY",
  "permissions-policy": "geolocation=(self), camera=(), microphone=(), payment=()",
  "cross-origin-opener-policy": "same-origin",
  "content-security-policy":
    "default-src 'self'; script-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; img-src 'self' data: blob:; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
};
const page = (body, status = 200, cookie) => new Response(body, { status, headers: { ...HEADERS, ...(cookie && { "set-cookie": cookie }) } });
const go = (to, cookie) => new Response(null, { status: 303, headers: { location: to, ...(cookie && { "set-cookie": cookie }) } });
const text = (body, status = 200, type = "text/plain") => new Response(body, { status, headers: { "content-type": `${type}; charset=utf-8`, "x-content-type-options": "nosniff" } });

// What many visitors ask for but changes slowly is read once in a while by each running copy of the site, not on every visit. Nothing found is
// not kept: it costs nothing to look again, and the first place of a new site is seen at once
const kept = new Map();
async function memo(key, seconds, read) {
  const old = kept.get(key);
  if (old && old.until > now()) return old.value;
  const value = await read();
  if (value.length === 0) return value;
  if (kept.size >= 500) kept.clear();
  kept.set(key, { value, until: now() + seconds });
  return value;
}

// The best places first. When there are more than fit, the sponsored ones may be further down and are read as well
async function best(db, where, args, limit) {
  const read = async (more, n) => (await db.prepare(`SELECT ${COLS} FROM listings l WHERE ${LIVE} AND ${where}${more} ORDER BY ${BEST} LIMIT ${n}`).bind(...args).all()).results;
  const all = await read("", limit);
  return arrange(all, { more: all.length < limit ? [] : await read(" AND l.plan = 'max' AND l.paid_until > unixepoch()", 60) });
}
const HAS = "instr('|' || l.tags || '|', '|' || ? || '|') > 0";

/* ---------- public ---------- */

// For every district and area with places how many there are, and how many of them have each kind of food (f0, f1, …). Sample places are counted apart
const spreadOf = (db, type) => memo(`spread|${type}`, 900, async () => (await db.prepare(
  `SELECT l.type, l.district, l.area_en, l.demo, COUNT(*) AS n, MAX(l.updated_at) AS t${type === "restaurant" ? FOODS.map((f, i) => `, SUM(instr('|' || l.tags || '|', '|${f.tag}|') > 0) AS f${i}`).join("") : ""} FROM listings l WHERE ${LIVE} AND l.type = ? GROUP BY l.district, l.area_en, l.demo`,
).bind(type).all()).results);
// The lists in which a place stands, or all places of an area together
function listsOf({ type, district: d, area_en }, hasFood) {
  const district = BY_SLUG[d], area = AREAS[d]?.find((a) => a.en === area_en);
  return [{ type }, { type, district }, ...(area ? [{ type, district, area }] : []), ...(type === "restaurant" ? FOODS.filter(hasFood).flatMap((food) => [{ type, food }, { type, district, food }]) : [])];
}
// Every list that is worth a visit, the larger ones first. n: its places, t: when one of them last changed
async function lists(db) {
  const all = new Map(), count = (what) => all.get(view.listPath(what)).n;
  for (const r of (await Promise.all(Object.keys(TYPES).map((t) => spreadOf(db, t)))).flat().filter((r) => !r.demo)) {
    for (const what of listsOf(r, (f) => r[`f${FOODS.indexOf(f)}`])) {
      const k = view.listPath(what), x = all.get(k) || { what, n: 0, t: 0 };
      all.set(k, { what, n: x.n + (what.food ? r[`f${FOODS.indexOf(what.food)}`] : r.n), t: Math.max(x.t, r.t) });
    }
  }
  return [...all.values()].filter(({ what: { type, district, area, food }, n }) => enough(n, district || food, Math.min(...(area ? [count({ type, district })] : food && district ? [count({ type, district }), count({ type, food })] : []))))
    .sort((a, b) => b.n - a.n);
}

// The first page: the same for everyone, with the account of the visitor written into it. The places come in a file of their own that
// all visitors share. Ten of them stand in the page as links too, and the larger lists, for search engines and for a browser without scripts
const DATA = '<script type="application/json" data-live>';
const inScript = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const FRONT = { bn: front, en: frontEn };
async function home(ctx) {
  const page1 = FRONT[ctx.lang], said = (re) => re.exec(page1)[1];
  const early = await memo(`home|${ctx.lang}`, 300, async () => `${view.early(ctx, await best(ctx.db, "l.demo = 0", [], 10), (await lists(ctx.db)).slice(0, 24).map((x) => x.what))}`);
  const live = { me: await meOf(ctx.db, ctx.user), contact: ctx.env.CONTACT_EMAIL || "", guard: siteKey(ctx.env) || undefined, lang: ctx.lang };
  return page(page1
    .replace(/<meta name="claude:search"[^>]*>\n?/, "")
    .replace("</head>", () => `${view.frontHead(ctx, { title: said(/<title>([^<]*)/), desc: said(/<meta name="description" content="([^"]*)"/) })}\n${DATA}${inScript(live)}</script>\n</head>`)
    .replace('<script src="app.js" defer>', '<script src="/places.js" defer></script>\n<script src="app.js" defer>')
    .replace('data-cards></div>', () => `data-cards>${early}</div>`));
}
async function placesFile(ctx) {
  const cache = caches.default, one = new Request(`${ctx.url.origin}/places.js`), old = await cache.match(one);
  if (old) return old;
  const res = new Response(`self.KOTHAY_PLACES = ${inScript(await places(ctx.db))};\n`, {
    headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "public, max-age=30, s-maxage=90", "x-content-type-options": "nosniff", "cross-origin-resource-policy": "same-origin" },
  });
  ctx.wait(cache.put(one, res.clone()));
  return res;
}

// All of a kind, in the country, a district or an area of it; or those with one kind of food, in the country or a district
async function listPage(ctx, { type, district, area, food }) {
  const by = [["l.type = ?", type], food && [HAS, food.tag], district && ["l.district = ?", district.slug], area && ["l.area_en = ?", area.en]].filter(Boolean);
  const real = (some) => ctx.db.prepare(`SELECT COUNT(*) AS n, MIN(l.price) AS lo, MAX(l.price) AS hi FROM listings l WHERE ${LIVE} AND l.demo = 0 AND ${some.map((x) => x[0]).join(" AND ")}`).bind(...some.map((x) => x[1]));
  // The next larger lists: without the area; for a food in a district without the one or without the other
  const larger = area || (food && district) ? [by.slice(0, -1), ...(food ? [by.filter((x) => x[0] !== HAS)] : [])] : [];
  const [found, spread] = await Promise.all([
    memo(`list|${view.listPath({ type, district, area, food })}`, 120, async () => {
      const [places, [sum, ...more]] = await Promise.all([best(ctx.db, by.map((x) => x[0]).join(" AND "), by.map((x) => x[1]), 100), ctx.db.batch([by, ...larger].map(real))]);
      return { places, sum: { ...sum.results[0], of: Math.min(...more.map((x) => x.results[0].n)) } };
    }),
    spreadOf(ctx.db, type),
  ]);
  return page(view.list(ctx, { type, district, area, food, ...found, spread }));
}

// A place that is not public yet, or not any more, is seen by its owner and the admin only
const mayPreview = async (ctx, ownerId) => {
  const user = ctx.user || await currentUser(ctx.req, ctx.db);
  return (!!user && user.id === ownerId) || !!(await isAdmin(ctx.req, ctx.db, ctx.env.ADMIN_PASSWORD));
};

// The nearest hotels around a restaurant, and restaurants around a hotel: what its visitors look for next, and never a rival of its owner
const SIDE = { restaurant: "hotel", hotel: "restaurant" };
const around = (db, l) => memo(`near|${l.id}`, 600, async () => (await db.prepare(
  `SELECT ${COLS} FROM listings l WHERE l.type = ?1 AND l.lat BETWEEN ?2 - .18 AND ?2 + .18 AND l.lng BETWEEN ?3 - .2 AND ?3 + .2 AND ${LIVE} AND l.demo = ?4
   ORDER BY (l.lat - ?2) * (l.lat - ?2) + .83 * (l.lng - ?3) * (l.lng - ?3) LIMIT 6`,
).bind(SIDE[l.type], l.lat, l.lng, l.demo).all()).results.map((x) => ({ ...x, km: km(l.lat, l.lng, x.lat, x.lng) })));

async function placePage(ctx, slug, note, status = 200) {
  const { db } = ctx, l = await db.prepare(`SELECT ${COLS} FROM listings l WHERE slug = ?`).bind(slug).first(), live = l?.status === "approved" && l.lat != null;
  if (!l || (!live && !(await mayPreview(ctx, l.user_id)))) return page(view.notFound(ctx), 404);
  const [[posts, reviews, own], near] = await Promise.all([db.batch([
    db.prepare("SELECT id, title, text, photo, film, clip, at FROM posts WHERE listing_id = ? AND at <= ? ORDER BY at DESC LIMIT 10").bind(l.id, now()),
    db.prepare("SELECT r.id, r.stars, r.text, r.reply, r.at, r.user_id, u.name FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.listing_id = ? AND r.hidden = '' AND r.held = 0 ORDER BY r.id DESC LIMIT 50").bind(l.id),
    db.prepare("SELECT stars, text, hidden, held FROM reviews WHERE listing_id = ? AND user_id = ?").bind(l.id, ctx.user?.id ?? 0),
  ]), live ? around(db, l) : []]);
  return page(view.place(ctx, l, { posts: posts.results, reviews: reviews.results, own: own.results[0], near, preview: !live, note }), status);
}

// Android asks here whether the app belongs to this site. If it does, links to the site open in the app. APP_CERT: the mark of the key it is signed
// with, SHA-256, as the Play Console shows it under App signing; two with a space between them while a copy signed by ourselves is about
function ourApp({ env }) {
  const certs = (env.APP_CERT || "").toUpperCase().split(/[\s,]+/).filter((x) => /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(x));
  if (!certs.length) return text("Not found", 404);
  return new Response(JSON.stringify([{ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: SITE.app, sha256_cert_fingerprints: certs } }]), { headers: { "content-type": "application/json", "cache-control": "public, max-age=3600", "x-content-type-options": "nosniff" } });
}

// Seen by everybody: what stands in a post that is out. What the owner has only sent, or keeps for a later day, is still theirs alone
const OUT = (what) => `(${LIVE} AND EXISTS (SELECT 1 FROM posts WHERE ${what} AND at <= unixepoch()))`;
async function image(ctx, id) {
  // One copy per photo: words added to the address must not make the database read the photo again
  const cache = caches.default, one = new Request(`${ctx.url.origin}/img/${id}`);
  const hit = await cache.match(one);
  if (hit) return hit;
  const row = await ctx.db.prepare(`SELECT p.mime, p.data, l.user_id, ${OUT("photo = p.id")} AS live FROM photos p JOIN listings l ON l.id = p.listing_id WHERE p.id = ?`).bind(id).first();
  if (!row || (!row.live && !(await mayPreview(ctx, row.user_id)))) return text("Not found", 404);
  const res = new Response(new Uint8Array(row.data), {
    // A phone keeps a photo for a week; the shared cache only for an hour, so that a closed place soon loses its photos too
    headers: { "content-type": row.mime, "cache-control": row.live ? "public, max-age=604800, s-maxage=3600" : "private, no-store", "x-content-type-options": "nosniff" },
  });
  if (row.live) ctx.wait(cache.put(one, res.clone()));
  return res;
}

// A video, whole or the part that the player asks for: phones of Apple play nothing without the parts
async function reel(ctx, id) {
  const row = await ctx.db.prepare(`SELECT c.mime, c.size, l.user_id, ${OUT("clip = c.id")} AS live FROM clips c JOIN listings l ON l.id = c.listing_id WHERE c.id = ? AND c.size > 0`).bind(id).first();
  if (!row || (!row.live && !(await mayPreview(ctx, row.user_id)))) return text("Not found", 404);
  const [, a = "", b = ""] = /^bytes=(\d*)-(\d*)$/.exec(ctx.req.headers.get("range") || "") || [], part = !!(a || b), end = row.size - 1;
  const from = a ? +a : b ? Math.max(0, row.size - b) : 0, to = a && b ? Math.min(+b, end) : end, whole = from === 0 && to === end;
  if (from > to) return new Response(null, { status: 416, headers: { "content-range": `bytes */${row.size}` } });
  const file = await ctx.env.FILMS.get(`${id}`, { type: whole ? "stream" : "arrayBuffer", cacheTtl: 86400 });
  if (!file) return text("Not found", 404);
  return new Response(whole ? file.pipeThrough(new FixedLengthStream(row.size)) : new Uint8Array(file, from, to - from + 1), {
    status: part ? 206 : 200,
    headers: {
      "content-type": row.mime, "accept-ranges": "bytes", ...(part && { "content-range": `bytes ${from}-${to}/${row.size}` }),
      "cache-control": row.live ? "public, max-age=86400" : "private, no-store", "x-content-type-options": "nosniff",
    },
  });
}

// The face of an account is for its owner alone
async function profilePicture(ctx, id) {
  const row = await ctx.db.prepare("SELECT mime, data, user_id FROM pictures WHERE id = ?").bind(id).first();
  if (!row || (await currentUser(ctx.req, ctx.db))?.id !== row.user_id) return text("Not found", 404);
  return new Response(new Uint8Array(row.data), { headers: { "content-type": row.mime, "cache-control": "private, max-age=86400", "x-content-type-options": "nosniff" } });
}

// When something on the page of a place last changed: its facts, a post that came out, a review
const CHANGED = `MAX(l.updated_at, IFNULL((SELECT MAX(at) FROM posts WHERE listing_id = l.id AND at <= unixepoch()), 0), IFNULL((SELECT MAX(at) FROM reviews WHERE listing_id = l.id AND hidden = '' AND held = 0), 0))`;
const LANGS = ["bn", "en"];
// Every page that search engines may show, in both languages. A sitemap holds 50,000 addresses at most; the newest places go first
const sitemap = async (ctx) => text(await memo(`sitemap|${ctx.origin}`, 600, async () => {
  const [places, rest] = await Promise.all([ctx.db.prepare(`SELECT l.slug, ${CHANGED} AS t, ${COVER} FROM listings l WHERE ${LIVE} AND l.demo = 0 ORDER BY l.id DESC LIMIT 20000`).all(), lists(ctx.db)]);
  const all = [{ path: "/" }, { path: "/privacy" }, ...rest.slice(0, 4000).map(({ what, t }) => ({ path: view.listPath(what), t })), ...places.results.map((l) => ({ path: `/place/${l.slug}`, t: l.t, photo: l.photo }))];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${all.flatMap(({ path, t, photo }) => LANGS.map((lang) =>
    `<url><loc>${ctx.origin}${view.to({ lang }, path)}</loc>${t ? `<lastmod>${new Date(t * 1000).toISOString().slice(0, 10)}</lastmod>` : ""}${photo ? `<image:image><image:loc>${ctx.origin}/img/${photo}</image:loc></image:image>` : ""}</url>`)).join("\n")}\n</urlset>\n`;
}), 200, "application/xml");

// Once an hour Bing and the others that share news this way (indexnow.org) hear which pages are new or changed; Copilot answers from Bing's pages.
// Google takes no part and reads the sitemap. The key is no secret: it only shows that who sends the news can also put a file on the site
const indexKey = (n) => n.toString(16).padStart(12, "0");
async function indexFile({ db }, name) {
  const mark = await db.prepare("SELECT n FROM marks WHERE key = 'indexnow'").first(), key = mark && indexKey(mark.n);
  return name === `${key}.txt` ? text(key) : text("Not found", 404);
}
async function tellSearch(env) {
  const site = (env.SITE_URL || "").replace(/\/+$/, "");
  if (!site.startsWith("https://")) return;
  const since = await env.DB.prepare("INSERT INTO marks (key, at, n) VALUES ('indexnow', 0, ?) ON CONFLICT (key) DO UPDATE SET n = n RETURNING at, n").bind(parseInt(randomHex(6), 16)).first();
  // A place that was taken away is among them, so that its page is forgotten soon
  const { results } = await env.DB.prepare(`SELECT * FROM (SELECT l.slug, l.type, l.district, l.area_en, l.tags, ${CHANGED} AS t FROM listings l WHERE l.status != 'pending' AND l.lat IS NOT NULL AND l.demo = 0) WHERE t > ?1 AND t < unixepoch() ORDER BY t LIMIT 2000`).bind(since.at).all();
  if (!results.length) return;
  const theirs = new Set(results.flatMap((l) => listsOf(l, (f) => l.tags.split("|").includes(f.tag))).map(view.listPath)), key = indexKey(since.n);
  const paths = ["/", ...(await lists(env.DB)).map((x) => view.listPath(x.what)).filter((p) => theirs.has(p)).slice(0, 2000), ...results.map((l) => `/place/${l.slug}`)];
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, signal: AbortSignal.timeout(10000),
      body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList: paths.flatMap((p) => LANGS.map((lang) => site + view.to({ lang }, p))) }),
    });
    if (!res.ok) throw new Error(`answer ${res.status}`);
    await env.DB.prepare("UPDATE marks SET at = ? WHERE key = 'indexnow'").bind(results.at(-1).t).run();
  } catch (e) { console.error(JSON.stringify({ indexnow: String(e) })); } // the next hour tries again
}

// For programs that read before they answer (llmstxt.org): what this site is and how its addresses are made
const llms = (ctx) => text(`# Kothay (কোথায়)

> Restaurants and hotels in Bangladesh, in Bangla and English: prices, opening hours, foods, exact locations and reviews. Owners keep their own page up to date; visitors write the reviews.

- [Restaurants](${ctx.origin}/en/restaurants) and [hotels](${ctx.origin}/en/hotels)
- By district and area: ${ctx.origin}/en/restaurants/dhaka and ${ctx.origin}/en/restaurants/dhaka/dhanmondi, the same with hotels
- By food: ${FOODS.map((f) => f.slug).join(", ")}, as in ${ctx.origin}/en/food/biryani and ${ctx.origin}/en/food/biryani/dhaka
- Without /en the same pages are in Bangla
- [All pages](${ctx.origin}/sitemap.xml)
`);

async function hit(ctx) {
  let id, kind, posts;
  try { ({ id, kind, posts } = JSON.parse(new TextDecoder().decode(await readBody(ctx.req, 1000)))); } catch { /* counted as nothing */ }
  const col = Object.hasOwn(HITS, kind) && HITS[kind];
  if (col && Number.isInteger(id)) {
    // The same phone, place and day count once. Many phones share one address with their mobile company, so the kind of phone
    // is part of it; and one address can add only so many a day
    const who = `hit:${ctx.ip}|${id}|${kind}`;
    if (!(await tooMany(ctx.db, `${who}|${ctx.req.headers.get("user-agent")}`, 1, 86400)) && !(await tooMany(ctx.db, who, 60, 86400))) {
      // posts: the ones that were on the screen, sent together when the page of the place is left
      if (col === "seen") await ctx.db.prepare(`UPDATE posts SET seen = seen + 1 WHERE id IN (SELECT value FROM json_each(?1)) AND listing_id = (SELECT l.id FROM listings l WHERE l.id = ?2 AND l.user_id IS NOT ?3 AND ${LIVE}) AND at <= ?4`)
        .bind(JSON.stringify(Array.isArray(posts) ? posts.filter(Number.isInteger).slice(0, 50) : []), id, ctx.user?.id ?? 0, now()).run();
      else await ctx.db.prepare(`INSERT INTO visits (listing_id, hour, ${col}) SELECT l.id, unixepoch() / 3600, 1 FROM listings l WHERE l.id = ? AND l.user_id IS NOT ? AND ${LIVE} ON CONFLICT (listing_id, hour) DO UPDATE SET ${col} = ${col} + 1`).bind(id, ctx.user?.id ?? 0).run();
    }
  }
  return new Response(null, { status: 204 });
}
const HITS = { view: "viewed", chat: "chatted", call: "called", posts: "seen" };

/* ---------- email, password and the code ---------- */

const words = (f, k, max = 80) => clean(f.get(k), max);
const ACCOUNT = "/?account"; // opens the account on the first page
const account = (ctx) => go(`${view.to(ctx, "/")}?account`);

// A new recovery code goes to the mailbox too, once that is confirmed. Says whether it does
async function mailed({ env, db, wait }, email, confirm, code) {
  if (!mailReady(env) || confirm || !(await maySend(db, email))) return false;
  wait(sendRecovery(env, email, code));
  return true;
}
async function forgot(ctx, ask) {
  const f = await readForm(ctx.req);
  const v = { email: words(f, "email", 120).toLowerCase(), code: words(f, "code", 30) }, password = String(f.get("password") || "");
  const bad = (e, status = 422) => page(view.forgot(ctx, { ...v, ask }, e), status);
  if (await tooMany(ctx.db, `forgot:${ctx.ip}`, 30, 900)) return bad("অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।", 429);
  if (ask) { // a new code for the mailbox of the account. The answer is the same whether there is such an account or not
    if (!isEmail(v.email)) return bad("ইমেইল ঠিক নেই।");
    if (!(await isPerson(ctx, f.get("cf-turnstile-response"), "forgot"))) return bad(ROBOT[0], 403);
    if (!(await maySend(ctx.db, v.email))) return bad("আজ এই ইমেইলে অনেকবার কোড পাঠানো হয়েছে। কাল আবার চেষ্টা করুন।", 429);
    const code = newCode(), u = await ctx.db.prepare("UPDATE users SET reset = ? WHERE email = ? RETURNING id").bind(`${now() + CONFIRM.minutes * 60}|${await hashCode(code)}`, v.email).first();
    if (u) ctx.wait(sendReset(ctx.env, v.email, code));
    return page(view.forgot(ctx, v, "", "এই ইমেইলে অ্যাকাউন্ট থাকলে একটা কোড যাচ্ছে। স্প্যাম ফোল্ডারও দেখুন।"));
  }
  const weak = await weakPassword(password, v.email);
  if (weak) return bad(weak[0]);
  if (!(await isPerson(ctx, f.get("cf-turnstile-response"), "forgot"))) return bad(ROBOT[0], 403);
  // The recovery code, or the one that was just sent by mail; who has that one has confirmed the address as well
  const code = newCode();
  const u = await ctx.db.prepare("UPDATE users SET pass = ?1, recovery = ?2, reset = '', confirm = CASE WHEN recovery = ?4 THEN confirm ELSE '' END WHERE email = ?3 AND (recovery = ?4 OR (CAST(reset AS INTEGER) > ?5 AND substr(reset, 12) = ?4)) RETURNING id, role, confirm")
    .bind(await hashPassword(password), await hashCode(code), v.email, await hashCode(v.code), now()).first();
  if (!u) return bad("ইমেইল বা কোড মেলেনি, বা কোডের সময় শেষ।", 401);
  await ctx.db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(u.id).run();
  ctx.user = { role: u.role };
  return page(view.codePage(ctx, code, ACCOUNT, "পাসওয়ার্ড বদলানো হয়েছে", await mailed(ctx, v.email, u.confirm, code)), 200, await startSession(ctx.req, ctx.db, OWNER, u.id));
}


async function security(ctx, action, post) {
  const { db, user, req } = ctx;
  if (!user) return go(ACCOUNT);
  if (!post) return action === "security" ? page(view.security(ctx)) : go(ACCOUNT);
  const f = await readForm(req);
  // These ask for the password again, so a phone left open is not enough
  if (["password", "email", "recovery", "delete"].includes(action)) {
    const bad = (e, status = 422) => page(view.security(ctx, "", e), status);
    if (await tooMany(db, `password:${user.id}`, 8, 900)) return bad("অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।", 429);
    const fresh = String(f.get("password") || ""), email = words(f, "email", 120).toLowerCase();
    const weak = action === "password" && await weakPassword(fresh, user.email);
    if (weak) return bad(weak[0]);
    if (action === "email" && !isEmail(email)) return bad("নতুন ইমেইল ঠিক নেই।");
    const { pass } = await db.prepare("SELECT pass FROM users WHERE id = ?").bind(user.id).first();
    if (!(await checkPassword(String(f.get("old") || "").slice(0, 100), pass))) return bad("এখনকার পাসওয়ার্ড মেলেনি।");
    if (action === "delete") {
      const { results } = await db.prepare("SELECT listing_id FROM reviews WHERE user_id = ?").bind(user.id).all();
      // The businesses, photos, reviews and sessions go with the account; payments stay for the accounts, without a name
      await db.batch([db.prepare("DELETE FROM users WHERE id = ?").bind(user.id), recount(db, results.map((x) => x.listing_id))]);
      return go("/", await endSession(req, db, OWNER));
    }
    if (action === "recovery") {
      const code = newCode();
      await db.prepare("UPDATE users SET recovery = ? WHERE id = ?").bind(await hashCode(code), user.id).run();
      return page(view.codePage(ctx, code, "/account/security", "আপনার নতুন কোড", await mailed(ctx, user.email, user.confirm, code)));
    }
    if (action === "email") {
      // A new address is confirmed like the first one. An account that never was goes on being a new one
      const code = sixDigits(), confirm = !mailReady(ctx.env) ? "" : email === user.email ? user.confirm : await waiting(user.confirm.startsWith("new") ? "new" : "old", code);
      const done = await db.prepare("UPDATE OR IGNORE users SET email = ?, confirm = ?, reset = '' WHERE id = ? RETURNING id").bind(email, confirm, user.id).first();
      if (!done) return bad("এই ইমেইলে আরেকটা অ্যাকাউন্ট আছে।");
      if (confirm && email !== user.email && await maySend(db, email)) ctx.wait(sendCode(ctx.env, email, code));
      ctx.user = { ...user, email, confirm };
    } else await db.prepare("UPDATE users SET pass = ?, reset = '' WHERE id = ?").bind(await hashPassword(fresh), user.id).run();
    // Every other phone and computer has to sign in again
    await db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id).run();
    return page(view.security(ctx, action === "email" ? `ইমেইল বদলানো হয়েছে। এখন থেকে নতুন ইমেইল দিয়ে লগইন করবেন।${ctx.user.confirm ? " সেখানে একটা কোড গেছে, অ্যাকাউন্টে গিয়ে সেটা দিন।" : ""}` : "পাসওয়ার্ড বদলানো হয়েছে।"), 200, await startSession(req, db, OWNER, user.id));
  }

  return page(view.notFound(ctx), 404);
}

/* ---------- reviews and reports, from the page of a place ---------- */

const backTo = (ctx, slug) => go(view.to(ctx, `/place/${slug}#reviews`));
async function review(ctx, id, remove) {
  if (!ctx.user) return account(ctx);
  const l = await liveById(ctx.db, id);
  if (!l) return page(view.notFound(ctx), 404);
  if (remove) { await dropReview(ctx, id); return backTo(ctx, l.slug); }
  const f = await readForm(ctx.req);
  try { await writeReview(ctx, id, +f.get("stars"), f.get("text")); } catch (e) { if (e instanceof Stop) return placePage(ctx, l.slug, { bad: (ctx.lang === "en" && e.en) || e.words }, e.status); throw e; }
  return backTo(ctx, l.slug);
}

// The owner of the place answers under a review; an empty answer takes it away
async function reply(ctx, id) {
  if (!ctx.user) return account(ctx);
  const said = words(await readForm(ctx.req), "text", 600);
  const r = await ctx.db.prepare(
    "UPDATE reviews SET reply = ? WHERE id = ? AND hidden = '' AND listing_id IN (SELECT id FROM listings WHERE user_id = ?) RETURNING (SELECT slug FROM listings WHERE id = listing_id) AS slug",
  ).bind(said, id, ctx.user.id).first();
  return r ? backTo(ctx, r.slug) : page(view.notFound(ctx), 404);
}

async function report(ctx, id) {
  const { db, user } = ctx, s = SAY[ctx.lang];
  if (!user) return account(ctx);
  const l = await liveById(db, id);
  if (!l) return page(view.notFound(ctx), 404);
  const f = await readForm(ctx.req), why = words(f, "why", 300), about = +f.get("review") || null;
  if (why.length < 5) return placePage(ctx, l.slug, { bad: s.fewWords }, 422);
  if (await tooMany(db, `report:${user.id}`, 10, 86400)) return placePage(ctx, l.slug, { bad: s.tooOften }, 429);
  // A review of another place is not taken as one of this place
  await db.prepare("INSERT OR IGNORE INTO reports (listing_id, review_id, user_id, why, at) SELECT ?1, ?2, ?3, ?4, ?5 WHERE ?2 IS NULL OR EXISTS (SELECT 1 FROM reviews WHERE id = ?2 AND listing_id = ?1)")
    .bind(l.id, about, user.id, why, now()).run();
  return placePage(ctx, l.slug, { ok: s.thanks });
}

/* ---------- admin ---------- */

// Money that has arrived starts the plan, or makes it longer. Days left on another plan are worth what was paid for them
async function startPlan(db, id, plan, months) {
  if (!Object.hasOwn(PLANS, plan) || !(months >= 1 && months <= 12)) return "প্ল্যান বা মাস ঠিক নেই।";
  const worth = `CASE plan ${Object.entries(PLANS).map(([k, x]) => `WHEN '${k}' THEN ${x.price / PLANS[plan].price}`).join(" ")} ELSE 1 END`;
  const [paid] = await db.batch([
    db.prepare("INSERT INTO payments (listing_id, user_id, plan, months, amount, sender, trxid, status, created_at) SELECT id, user_id, ?2, ?3, ?4, '', ?5, 'approved', ?6 FROM listings WHERE id = ?1 AND status = 'approved' RETURNING id")
      .bind(id, plan, months, PLANS[plan].price * months, `HAND-${randomHex(6)}`, now()),
    db.prepare(`UPDATE listings SET paid_until = CAST(ROUND(?1 + ?2 + MAX(0, paid_until - ?1) * ${worth}) AS INTEGER), plan = ?3, wants = '' WHERE id = ?4 AND status = 'approved'`).bind(now(), daysOf(months) * 86400, plan, id),
  ]);
  return paid.results.length ? `${PLANS[plan].name} চালু হয়েছে।` : "আগে ব্যবসাটা অনুমোদন দিন।";
}

// The first time a page goes live it gets the help for its first days, once for each phone number
const approve = (db, id) => db.batch([
  db.prepare("UPDATE listings SET start_until = ?2 WHERE id = ?1 AND start_until = 0 AND phone NOT IN (SELECT phone FROM free_given)").bind(id, now() + START.days * 86400),
  db.prepare("INSERT INTO free_given (phone, name, at) SELECT phone, name, ?2 FROM listings WHERE id = ?1 AND start_until > ?2 AND phone NOT IN (SELECT phone FROM free_given)").bind(id, now()),
  db.prepare("UPDATE listings SET status = 'approved', note = '', updated_at = ?2 WHERE id = ?1 AND lat IS NOT NULL").bind(id, now()),
]);

// The new name, phone or place that an owner has asked for
async function change(db, id) {
  const l = await db.prepare("SELECT * FROM listings WHERE id = ? AND asks != ''").bind(id).first();
  if (!l) return "আর কিছু বদলানোর নেই।";
  const { shop, phone, spot } = JSON.parse(l.asks), todo = [db.prepare("UPDATE listings SET asks = '', updated_at = ? WHERE id = ?").bind(now(), id)];
  if (shop) todo.push(
    db.prepare("DELETE FROM names WHERE user_id = ? AND kind = 'shop'").bind(l.user_id), db.prepare("INSERT INTO names (key, user_id, kind) VALUES (?, ?, 'shop')").bind(nameKey(shop), l.user_id),
    db.prepare("UPDATE listings SET name = ? WHERE id = ?").bind(shop, id), db.prepare("UPDATE users SET business = ? WHERE id = ?").bind(shop, l.user_id));
  if (phone) todo.push(db.prepare("UPDATE listings SET phone = ?1, whatsapp = ?1 WHERE id = ?2").bind(phone, id), db.prepare("UPDATE users SET phone = ? WHERE id = ?").bind(phone, l.user_id));
  if (spot) todo.push(db.prepare("UPDATE listings SET lat = ?, lng = ?, acc = ?, district = ?, area = ?, area_en = ?, spot_at = ? WHERE id = ?").bind(...spot, now(), id));
  try { await db.batch(todo); } catch (e) { if (/UNIQUE/.test(e.message)) return "এই নামটা এর মধ্যে আরেকজন নিয়েছেন। মালিককে আরেকটা নাম দিতে বলুন।"; throw e; }
  return "নতুন তথ্য এখন সবাই দেখবে।";
}

const logged = (db, what, target) => db.prepare("INSERT INTO log (at, what, target) VALUES (?, ?, ?)").bind(now(), what, String(target ?? "")).run();

async function adminArea(ctx, parts, post) {
  const { db, req, env } = ctx;
  if (parts[0] === "login" && post) {
    if (!adminReady(ctx)) return page(view.adminLogin(ctx, `ADMIN_PASSWORD সেট করা নেই, ${bnNum(PASS_MIN)} অক্ষরের কম, বা পরীক্ষারটাই রয়ে গেছে। README দেখুন।`), 503);
    // The second count is for guesses from many addresses. It stops new logins only: whoever is signed in stays signed in
    if (await tooMany(db, `admin:${ctx.ip}`, 8, 900) || await tooMany(db, "admin", 60, 3600)) return page(view.adminLogin(ctx, "অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।"), 429);
    const f = await readForm(req), given = String(f.get("password") || "");
    if (!(await isPerson(ctx, f.get("cf-turnstile-response"), "admin"))) return page(view.adminLogin(ctx, ROBOT[0]), 403);
    if (!sameText(await sha256(given), await sha256(env.ADMIN_PASSWORD))) return page(view.adminLogin(ctx, "পাসওয়ার্ড মেলেনি।"), 401);
    await logged(db, "login", ctx.ip);
    return go("/admin", await startSession(req, db, ADMIN, null, env.ADMIN_PASSWORD));
  }
  if (!(ctx.seen.admin = adminReady(ctx) && await isAdmin(req, db, env.ADMIN_PASSWORD))) return parts.length ? go("/admin") : page(view.adminLogin(ctx));
  if (!post && parts[0] === "sheet") {
    const c = await db.prepare("SELECT sheet FROM clips WHERE id = ?").bind(+parts[1] || 0).first();
    return c ? new Response(new Uint8Array(c.sheet), { headers: { "content-type": "image/jpeg", "cache-control": "private, max-age=3600", "x-content-type-options": "nosniff" } }) : text("Not found", 404);
  }
  let note = "";
  if (post) {
    const [what, id, action] = parts;
    if (what === "logout") return go("/admin", await endSession(req, db, ADMIN, env.ADMIN_PASSWORD));
    // Read before the change; written down after it. A new password never goes into the log
    let target = what === "listing" ? (await db.prepare("SELECT name FROM listings WHERE id = ?").bind(+id).first())?.name : "";
    if (what === "listing" && action === "approve") {
      await approve(db, +id);
      note = "ব্যবসা অনুমোদিত। এখন সবাই দেখবে।";
    } else if (what === "listing" && action === "plan") {
      const f = await readForm(req);
      note = await startPlan(db, +id, String(f.get("plan")), Math.round(+f.get("months")));
      target = `${target}, ${f.get("plan")} ${f.get("months")}`;
    } else if (what === "listing" && action === "change") note = await change(db, +id);
    else if (what === "listing" && action === "keep") {
      await db.prepare("UPDATE listings SET asks = '' WHERE id = ?").bind(+id).run();
      note = "আগের তথ্যই থাকল।";
    } else if (what === "listing" && action === "reject") {
      const why = words(await readForm(req), "note", 200);
      await db.prepare("UPDATE listings SET status = 'rejected', note = ?, updated_at = ? WHERE id = ?").bind(why, now(), +id).run();
      note = "ব্যবসা বন্ধ করা হয়েছে। মালিক কারণটা দেখতে পাবেন।";
    } else if (what === "post" && action === "drop") {
      const p = await db.prepare("SELECT p.listing_id, l.name FROM posts p JOIN listings l ON l.id = p.listing_id WHERE p.id = ?").bind(+id).first();
      if (p) await dropPost(db, +id, p.listing_id);
      target = p?.name;
      note = p ? "পোস্ট সরানো হয়েছে।" : "পোস্টটা আর নেই।";
    } else if (what === "photo" && action === "drop") {
      const p = await db.prepare("SELECT l.name FROM photos p JOIN listings l ON l.id = p.listing_id WHERE p.id = ?").bind(+id).first();
      if (p) await takeAway(db, +id, "rules");
      await caches.default.delete(new Request(`${ctx.url.origin}/img/${+id}`));
      target = p?.name;
      note = p ? "ছবি সরানো হয়েছে, মালিক সতর্কতা দেখবেন। সব জায়গা থেকে যেতে এক ঘণ্টা লাগতে পারে।" : "ছবিটা আর নেই।";
    } else if (what === "photo" && action === "fine") {
      await db.prepare("UPDATE photos SET checked = 1 WHERE id = ?").bind(+id).run();
      note = "ছবিটা ঠিক আছে বলে লেখা হলো।";
    } else if (what === "clip" && action === "drop") {
      const p = await db.prepare("SELECT l.name FROM clips c JOIN listings l ON l.id = c.listing_id WHERE c.id = ?").bind(+id).first();
      if (p) await takeClip(db, +id, "rules");
      target = p?.name;
      note = p ? "ভিডিও ও তার পোস্ট সরানো হয়েছে, মালিক সতর্কতা দেখবেন।" : "ভিডিওটা আর নেই।";
    } else if (what === "clip" && action === "fine") {
      await db.prepare("UPDATE clips SET checked = 1 WHERE id = ?").bind(+id).run();
      note = "ভিডিওটা ঠিক আছে বলে লেখা হলো।";
    } else if (what === "listing" && action === "forgive") {
      await db.prepare("DELETE FROM warnings WHERE listing_id = ?").bind(+id).run();
      note = "সতর্কতা মুছে গেছে। মালিক আবার ছবি দিতে পারবেন।";
    } else if (what === "review" && action === "show") {
      const r = await db.prepare("UPDATE reviews SET held = 0 WHERE id = ? AND held = 1 RETURNING listing_id").bind(+id).first();
      if (r) await recount(db, [r.listing_id]).run();
      note = "রিভিউটা এখন সবাই দেখবে।";
    } else if (what === "review" && action === "hide") {
      const why = words(await readForm(req), "note", 200) || "নিয়মের বাইরে";
      const r = await db.prepare("SELECT r.listing_id, l.name FROM reviews r JOIN listings l ON l.id = r.listing_id WHERE r.id = ?").bind(+id).first();
      if (r) await db.batch([db.prepare("UPDATE reviews SET hidden = ? WHERE id = ?").bind(why, +id), db.prepare("DELETE FROM reports WHERE review_id = ?").bind(+id), recount(db, [r.listing_id])]);
      target = r?.name;
      note = r ? "রিভিউ সরানো হয়েছে।" : "রিভিউটি আর নেই।";
    } else if (what === "report" && action === "done") {
      await db.prepare("DELETE FROM reports WHERE id = ?").bind(+id).run();
      note = "অভিযোগটি তালিকা থেকে সরানো হয়েছে।";
    } else if (what === "reset") {
      const email = target = words(await readForm(req), "email", 120).toLowerCase();
      const fresh = randomHex(8);
      const u = await db.prepare("UPDATE users SET pass = ?, recovery = '' WHERE email = ? RETURNING id").bind(await hashPassword(fresh), email).first();
      if (u) await db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(u.id).run();
      note = u ? `নতুন পাসওয়ার্ড: ${fresh} (একবারই দেখাবে, মালিককে ফোনে জানান)` : "এই ইমেইলে কোনো অ্যাকাউন্ট নেই।";
    }
    if (note) await logged(db, action ? `${what} ${action}` : what, target);
    kept.clear();
  } else if (parts.length) return go("/admin");

  // Any business by its name or number, a closed one too; without a word the ones that changed last
  const q = (ctx.url.searchParams.get("q") || "").trim().slice(0, 60), like = `%${q.replace(/[\\%_]/g, "\\$&")}%`;
  const [pend, ask, want, held, told, posts, pics, clips, warned, blind, ending, rec, live, money, people, log, marks] = await db.batch([
    db.prepare("SELECT l.*, (SELECT GROUP_CONCAT(name, ', ') FROM free_given g WHERE g.phone = l.phone) AS had FROM listings l WHERE status = 'pending' AND lat IS NOT NULL ORDER BY id LIMIT 50"),
    db.prepare("SELECT * FROM listings WHERE asks != '' AND status = 'approved' LIMIT 50"),
    db.prepare("SELECT * FROM listings WHERE wants != '' AND status = 'approved' LIMIT 50"),
    db.prepare("SELECT r.id, r.stars, r.text, u.name AS who, l.name, l.slug FROM reviews r JOIN listings l ON l.id = r.listing_id JOIN users u ON u.id = r.user_id WHERE r.held = 1 AND r.hidden = '' ORDER BY r.at LIMIT 50"),
    db.prepare("SELECT p.*, l.name, l.slug, r.text, r.stars FROM reports p JOIN listings l ON l.id = p.listing_id LEFT JOIN reviews r ON r.id = p.review_id ORDER BY p.id LIMIT 50"),
    db.prepare("SELECT p.id, p.title, p.photo, p.film, p.clip, p.at, l.name, l.slug FROM posts p JOIN listings l ON l.id = p.listing_id ORDER BY p.id DESC LIMIT 20"),
    db.prepare("SELECT p.id, l.name, l.slug, p.id IN (SELECT id FROM photos WHERE checked = 0) AS blind FROM photos p JOIN listings l ON l.id = p.listing_id WHERE l.status != 'rejected' ORDER BY p.id DESC LIMIT 30"),
    db.prepare("SELECT c.id, l.name, l.slug, c.checked = 0 AS blind FROM clips c JOIN listings l ON l.id = c.listing_id WHERE l.status != 'rejected' AND c.size > 0 ORDER BY c.id DESC LIMIT 12"),
    db.prepare("SELECT l.*, COUNT(*) AS n, GROUP_CONCAT(w.why) AS whys, MAX(w.at) AS last FROM warnings w JOIN listings l ON l.id = w.listing_id WHERE w.at > ? AND l.status != 'rejected' GROUP BY l.id ORDER BY n DESC, last DESC LIMIT 50").bind(now() - WATCH.days * 86400),
    db.prepare("SELECT (SELECT COUNT(*) FROM photos WHERE checked = 0) + (SELECT COUNT(*) FROM clips WHERE checked = 0) AS n"),
    db.prepare(`SELECT * FROM listings l WHERE ${LIVE} AND l.demo = 0 AND l.paid_until BETWEEN ? AND ? ORDER BY l.paid_until LIMIT 50`).bind(now(), now() + REMIND_DAYS * 86400),
    q ? db.prepare("SELECT * FROM listings WHERE lat IS NOT NULL AND (name LIKE ?1 ESCAPE '\\' OR phone LIKE ?1 ESCAPE '\\') ORDER BY updated_at DESC LIMIT 20").bind(like)
      : db.prepare("SELECT * FROM listings WHERE status = 'approved' AND lat IS NOT NULL AND demo = 0 ORDER BY updated_at DESC LIMIT 20"),
    db.prepare(`SELECT COUNT(*) AS n FROM listings l WHERE ${LIVE} AND l.demo = 0`),
    db.prepare("SELECT COALESCE(SUM(amount), 0) AS n FROM payments WHERE status = 'approved' AND created_at > ?").bind(now() - 30 * 86400),
    db.prepare("SELECT COUNT(*) FILTER (WHERE role = 'customer') AS customers, COUNT(*) FILTER (WHERE role = 'business') AS businesses FROM users"),
    db.prepare("SELECT * FROM log ORDER BY id DESC LIMIT 30"),
    db.prepare("SELECT * FROM marks"),
  ]);
  return page(view.admin(ctx, { pending: pend.results, asking: ask.results, wanting: want.results, held: held.results, reports: told.results, posts: posts.results, photos: pics.results, clips: clips.results, warned: warned.results, blind: blind.results[0].n, ending: ending.results, recent: rec.results, q, log: log.results, marks: Object.fromEntries(marks.results.map((m) => [m.key, m])), size: log.meta.size_after, counts: { live: live.results[0].n, money: money.results[0].n, ...people.results[0] } }, note));
}

/* ---------- entry ---------- */

async function handle(req, env, exec, seen) {
  const url = new URL(req.url), db = env.DB;
  const ctx = {
    req, env, db, url, seen, user: null, lang: "bn",
    origin: (env.SITE_URL || url.origin).replace(/\/+$/, ""),
    ip: network(req.headers.get("cf-connecting-ip") || "local"),
    wait: (p) => exec.waitUntil(p),
  };
  const post = req.method === "POST";
  if (!post && req.method !== "GET" && req.method !== "HEAD") return text("Method not allowed", 405);
  // Forms are only accepted from our own pages
  if (post && req.headers.get("origin") !== url.origin) return text("Forbidden", 403);

  // One site, one address: who comes by www or by the first address of Cloudflare is led to the own domain
  if (!post && env.SITE_URL && ctx.origin !== url.origin && /^www\.|\.workers\.dev$/.test(url.hostname)) {
    return new Response(null, { status: 301, headers: { location: ctx.origin + url.pathname + url.search, "cache-control": "max-age=3600" } }); // for an hour only: a wrong SITE_URL can be put right
  }

  const parts = url.pathname.split("/").filter(Boolean);
  if (parts[0] === "en") return english(ctx, parts.slice(1), post);
  const [a, b] = parts;
  if (a === "img" && /^\d+$/.test(b || "") && !post) return image(ctx, +b);
  if (a === "film" && /^\d+$/.test(b || "") && !post) return reel(ctx, +b);
  if (a === "pic" && /^\d+$/.test(b || "") && !post) return profilePicture(ctx, +b);
  if (a === "robots.txt") return text(`User-agent: *\nDisallow: /admin\nDisallow: /account\nDisallow: /api\nDisallow: /backup\n\nSitemap: ${ctx.origin}/sitemap.xml\n`);
  if (a === "sitemap.xml") return sitemap(ctx);
  if (a === "llms.txt") return llms(ctx);
  if (url.pathname === "/.well-known/assetlinks.json") return ourApp(ctx);
  if (/^[0-9a-f]{12}\.txt$/.test(a || "") && !post) return indexFile(ctx, a);
  if (a === "places.js" && !post) return placesFile(ctx);
  if (a === "backup" && !post) return backup(ctx, b, parts[2]);

  // One address per page: no trailing slash
  if (!post && url.pathname.length > 1 && url.pathname.endsWith("/")) return noSlash(url);

  await meet(ctx);
  if (a === "api") return b === "hit" && post ? hit(ctx) : api(ctx, parts.slice(1), post);
  if (a === "admin") return adminArea(ctx, parts.slice(1), post);
  if (a === "account" && parts.length <= 2) return security(ctx, b, post);
  if (a === "forgot" && parts.length === 1) return post ? forgot(ctx) : page(view.forgot(ctx, { ask: mailReady(env) && !url.searchParams.has("code") }));
  if (a === "forgot" && b === "send" && mailReady(env)) return post ? forgot(ctx, true) : go("/forgot");
  if (!post && parts.length === 1 && ["login", "signup", "dashboard"].includes(a)) return go(ACCOUNT);
  return visit(ctx, parts, post);
}
const noSlash = (url) => Response.redirect(`${url.origin}/${url.pathname.split("/").filter(Boolean).join("/")}${url.search}`, 301);
async function meet(ctx) {
  ctx.user = ctx.seen.user = await currentUser(ctx.req, ctx.db);
  if (ctx.user && !mailReady(ctx.env)) ctx.user.confirm = ""; // nobody waits for a mail that cannot come
}

// What everyone may open stands at two addresses: in Bangla, and under /en in English
async function english(ctx, parts, post) {
  ctx.lang = "en";
  if (!post && ctx.url.pathname.endsWith("/")) return noSlash(ctx.url);
  await meet(ctx);
  return visit(ctx, parts, post);
}
const typed = (word = "") => { try { return decodeURIComponent(word); } catch { return word; } };
function visit(ctx, parts, post) {
  const [a, b, c] = parts, n = parts.length, none = () => page(view.notFound(ctx), 404);
  if (post) {
    if (!/^\d+$/.test(b || "") || !["review", "reply", "report"].includes(a)) return none();
    if (ctx.user?.confirm) return account(ctx);
    return a === "review" ? review(ctx, +b, c === "delete") : a === "reply" ? reply(ctx, +b) : report(ctx, +b);
  }
  if (!n) return home(ctx);
  if (a === "privacy" && n === 1) return page(view.privacy(ctx));
  if (a === "place") return n === 2 ? placePage(ctx, b) : none();
  // /restaurants, /restaurants/dhaka, /restaurants/dhaka/dhanmondi and /food/biryani, /food/biryani/dhaka
  const type = typeOfPath(a), food = a === "food" && FOODS.find((f) => f.slug === b), district = findDistrict(typed(type ? b : c)), area = type && n === 3 && district && AREAS[district.slug].find((x) => x.slug === c || [x.en, x.bn].map(plain).includes(plain(typed(c))));
  if (type ? n > 3 || (n > 1 && !district) || (n > 2 && !area) : !food || n > 3 || (n > 2 && !district)) return none();
  const what = { type: type || "restaurant", district, ...(food && { food }), ...(area && { area }) }, path = view.listPath(what);
  // A district may be written in other ways (Dhaka, chittagong, ঢাকা): each leads to the one page that it has
  return path === `/${parts.join("/")}` ? listPage(ctx, what) : Response.redirect(ctx.url.origin + view.to(ctx, path), 301);
}

// The first visit to a new site makes the tables, the first visit after an update changes them
let tables;
const ready = (db) => (tables ||= build(db, STEPS).catch((e) => { tables = null; throw e; }));

// Shown when something breaks. The number is also in the log, so that a message from a visitor leads to the cause
function broken(req, e) {
  const id = randomHex(3);
  console.error(JSON.stringify({ id, method: req.method, path: new URL(req.url).pathname, error: String(e?.stack || e) }));
  const res = (req.headers.get("accept") || "").includes("text/html") ? page(view.broken(id), 503) : text(`একটা সমস্যা হয়েছে। একটু পর আবার চেষ্টা করুন। (${id})`, 503);
  res.headers.set("retry-after", "60");
  return res;
}

export default {
  async fetch(req, env, exec) {
    try {
      await ready(env.DB);
      const seen = {}, res = await handle(req, env, exec, seen);
      // A page that signs somebody in or out has its own cookie
      const again = !res.headers.has("set-cookie") && (seen.admin ? await renewSession(req, env.DB, ADMIN, seen.admin, env.ADMIN_PASSWORD) : await renewSession(req, env.DB, OWNER, seen.user?.session_ends));
      if (!again) return res;
      const fresh = new Response(res.body, res);
      fresh.headers.append("set-cookie", again);
      return fresh;
    } catch (e) {
      return e instanceof Stop ? text(e.words, e.status) : broken(req, e);
    }
  },
  async scheduled(event, env) {
    await ready(env.DB);
    await freeReviews(env.DB);
    await keepRanks(env.DB);
    await cleanUp(env.DB, mailReady(env));
    await lookAgain(env);
    await emptyBin(env);
    await watchSignups(env);
    await tellSearch(env);
  },
};
