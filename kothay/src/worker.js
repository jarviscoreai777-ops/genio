// Routes: reads the request, talks to the database, returns a page
import { PLANS, TERMS, costOf, FREE, REMIND_DAYS, TYPES, COLORS, FOODS, typeOfPath } from "./config.js";
import { DISTRICTS, BY_SLUG, findDistrict, nearest, km } from "./districts.js";
import * as view from "./views.js";
import { BEST, mayLead, arrange } from "./order.js";
import { build } from "./tables.js";
import step1 from "../sql/001.sql";
import step2 from "../sql/002.sql";
import step3 from "../sql/003.sql";
import {
  now, randomHex, hashPassword, checkPassword, badPassword, sameText, sha256, bnNum, tooMany, network, cleanUp,
  Stop, readBody, readForm, clean, PERSON, newCode, hashCode, OWNER, ADMIN, startSession, renewSession, endSession, currentUser, isAdmin,
} from "./lib.js";

const STEPS = [step1, step2, step3];

const HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "private, no-cache",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "strict-transport-security": "max-age=31536000",
  "permissions-policy": "geolocation=(self), camera=(), microphone=(), payment=()",
  "cross-origin-opener-policy": "same-origin",
  "content-security-policy":
    "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
};
const page = (body, status = 200, cookie) => new Response(body, { status, headers: { ...HEADERS, ...(cookie && { "set-cookie": cookie }) } });
const go = (to, cookie) => new Response(null, { status: 303, headers: { location: to, ...(cookie && { "set-cookie": cookie }) } });
const text = (body, status = 200, type = "text/plain") => new Response(body, { status, headers: { "content-type": `${type}; charset=utf-8`, "x-content-type-options": "nosniff" } });

// A listing the public can see: approved, and its plan has not run out
const LIVE = "l.status = 'approved' AND l.paid_until > unixepoch()";
const COLS = "l.*, (SELECT MIN(id) FROM photos WHERE listing_id = l.id) AS photo";

// What many visitors ask for but changes slowly is read once in a while by each running copy of the site, not on every visit
const kept = new Map();
async function memo(key, seconds, read) {
  const old = kept.get(key);
  if (old && old.until > now()) return old.value;
  const value = await read();
  if (kept.size >= 500) kept.clear();
  kept.set(key, { value, until: now() + seconds });
  return value;
}

// The best places first. When there are more than fit, the sponsored ones may be further down and are read as well
async function best(db, where, args, limit) {
  const read = async (more, n) => (await db.prepare(`SELECT ${COLS} FROM listings l WHERE ${LIVE} AND ${where}${more} ORDER BY ${BEST} LIMIT ${n}`).bind(...args).all()).results;
  const list = await read("", limit);
  return { list, more: list.length < limit ? [] : await read(" AND l.plan = 'max'", 60) };
}

const mobile = (s) => {
  const digits = String(s || "").replace(/[০-৯]/g, (c) => "০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\D/g, "").replace(/^(00)?88/, "");
  return /^01[3-9]\d{8}$/.test(digits) ? "88" + digits : null;
};
// Businesses may also have a landline or a 09 number
const anyPhone = (s) => {
  const m = mobile(s);
  if (m) return m;
  const digits = String(s || "").replace(/\D/g, "").replace(/^(00)?88/, "");
  return /^0\d{7,10}$/.test(digits) ? "88" + digits : null;
};

// Where the visitor is, when the address of the page says so
function spot(ctx) {
  const lat = parseFloat(ctx.url.searchParams.get("lat")), lng = parseFloat(ctx.url.searchParams.get("lng"));
  return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null;
}
const inCountry = (lat, lng) => lat > 20.4 && lat < 26.8 && lng > 87.9 && lng < 92.8;

// "23.74, 90.37" or a full Google Maps link
function readLocation(s) {
  const m = s.match(/!3d(-?[\d.]+)!4d(-?[\d.]+)/) || s.match(/@(-?[\d.]+),(-?[\d.]+)/) || s.match(/(-?\d+\.\d+)\s*(?:,|%2C)\s*(-?\d+\.\d+)/i);
  if (!m) return null;
  const [lat, lng] = [+m[1], +m[2]];
  return inCountry(lat, lng) ? [lat, lng] : null;
}

function readListing(form) {
  const s = (k, max) => clean(form.get(k), max);
  const v = {
    type: s("type", 20), name: s("name", 80), district: s("district", 40), area: s("area", 60), address: s("address", 160),
    loc: s("loc", 600), phone: s("phone", 30), whatsapp: s("whatsapp", 30), price: s("price", 10), hours: s("hours", 60),
    about: s("about", 1500), tags: form.getAll("tags").map(String),
  };
  const fail = (error) => ({ v, error });
  if (!TYPES[v.type]) return fail("ব্যবসার ধরন বাছুন।");
  if (v.name.length < 2) return fail("ব্যবসার নাম লিখুন।");
  if (!Object.hasOwn(BY_SLUG, v.district)) return fail("জেলা বাছুন।");
  if (!v.area || !v.address) return fail("এলাকা ও ঠিকানা লিখুন।");
  const phone = anyPhone(v.phone);
  if (!phone) return fail("ফোন নম্বর ঠিক নেই। যেমন: 01712345678");
  const whatsapp = v.whatsapp ? mobile(v.whatsapp) : "";
  if (whatsapp === null) return fail("WhatsApp নম্বর ঠিক নেই। না থাকলে খালি রাখুন।");
  if (v.about.length < 40) return fail("ব্যবসা সম্পর্কে অন্তত ৪০ অক্ষর লিখুন।");
  // The map of the page, the distance and the search around a visitor all come from this
  if (!v.loc) return fail("ম্যাপের লোকেশন দিন। ব্যবসার জায়গায় থাকলে শুধু বাটনটা চাপলেই হবে।");
  const loc = readLocation(v.loc);
  if (!loc && /goo\.gl/.test(v.loc)) return fail("Google Maps-এর ছোট লিংক থেকে লোকেশন পড়া যায় না। ম্যাপে জায়গাটা চেপে ধরুন, তারপর যে দুটি সংখ্যা দেখাবে সেগুলো দিন।");
  if (!loc) return fail("লোকেশন পড়া যায়নি। 23.7465, 90.3760 এভাবে দুটি সংখ্যা দিন।");
  const d = BY_SLUG[v.district];
  // No district reaches this far from its middle, islands and hills included
  if (km(loc[0], loc[1], d.lat, d.lng) > 130) return fail(`লোকেশনটা ${d.bn} জেলা থেকে অনেক দূরে, ${nearest(loc[0], loc[1]).bn} জেলার কাছে। জেলা বা লোকেশন ঠিক করুন।`);
  const price = v.price ? parseInt(v.price, 10) : null;
  if (v.price && !(price > 0 && price <= 1000000)) return fail("দাম শুধু সংখ্যায় লিখুন।");
  const tags = TYPES[v.type].tags.filter((t) => v.tags.includes(t)).join("|");
  return { v, row: [v.type, v.name, v.district, v.area, v.address, loc[0], loc[1], phone, whatsapp, v.about, tags, price, v.hours] };
}

const makeSlug = (name, type, district) => {
  const latin = name.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50);
  return `${latin.length > 2 ? latin : type}-${district}-${randomHex(3)}`;
};

const imageType = (b) =>
  b[0] === 0xff && b[1] === 0xd8 ? "image/jpeg"
    : b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 ? "image/png"
      : String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP" ? "image/webp" : null;

// A full database stops every write, logins too. So photos stop first, with room left for the rest
const FULL = "এখন নতুন ছবি নেওয়া যাচ্ছে না। পরে আবার চেষ্টা করুন।";
const PHOTO_ROOM = 400; // MB of the 500 on the free plan; MAX_DB_MB in the settings changes it, for a paid plan 8000
const noRoom = async ({ db, env }) => ((await db.prepare("SELECT 1").run()).meta?.size_after || 0) > (+env.MAX_DB_MB || PHOTO_ROOM) * 1e6;

async function readImage(req) {
  const data = await readBody(req, 700000, "ছবিটি বেশি বড়।");
  const mime = data.byteLength > 12 && imageType(new Uint8Array(data, 0, 12));
  if (!mime) throw new Stop(415, "এটা ছবি নয়।");
  return { mime, data };
}

/* ---------- public ---------- */

async function search(ctx) {
  const p = ctx.url.searchParams, db = ctx.db;
  const type = TYPES[p.get("type")] ? p.get("type") : "restaurant";
  const t = TYPES[type];
  const from = spot(ctx);

  if (from) {
    const { lat, lng } = from;
    if (!inCountry(lat, lng)) {
      return page(view.results(ctx, { type, list: [], heading: "আপনার লোকেশন বাংলাদেশের বাইরে দেখাচ্ছে" }));
    }
    const { results } = await db.prepare(
      `SELECT ${COLS} FROM listings l WHERE l.type = ? AND ${LIVE} AND l.lat BETWEEN ? AND ? AND l.lng BETWEEN ? AND ?
       ORDER BY (l.lat - ?) * (l.lat - ?) + (l.lng - ?) * (l.lng - ?) LIMIT 60`,
    ).bind(type, lat - 0.27, lat + 0.27, lng - 0.3, lng + 0.3, lat, lat, lng, lng).all();
    const list = results.map((l) => ({ ...l, km: km(lat, lng, l.lat, l.lng) })).filter((l) => l.km <= 30);
    if (!list.length) return go(`/${t.path}/${nearest(lat, lng).slug}`);
    return page(view.results(ctx, { type, list: arrange(list), heading: `আপনার কাছের ${t.bn}`, near: from }));
  }

  const q = (p.get("q") || "").normalize("NFC").trim().slice(0, 80);
  if (!q) return go(`/${t.path}`);
  const exact = findDistrict(q);
  if (exact) return go(`/${t.path}/${exact.slug}`);

  // "ধানমন্ডি, ঢাকা": the part that is a district narrows the rest
  const parts = q.split(/[,،]/).map((s) => s.trim()).filter(Boolean);
  const inside = parts.length > 1 ? parts.map(findDistrict).find(Boolean) : null;
  const word = (inside && parts.find((s) => !findDistrict(s))) || q;
  const like = `%${word.replace(/[\\%_]/g, "\\$&")}%`;
  // Looking inside words means reading every place of that kind, so the same question is not asked twice in five minutes
  const { list, more } = await memo(`find|${type}|${inside?.slug ?? ""}|${word.toLowerCase()}`, 300, () => best(db,
    "l.type = ? AND (? IS NULL OR l.district = ?) AND (l.area LIKE ? ESCAPE '\\' OR l.address LIKE ? ESCAPE '\\' OR l.name LIKE ? ESCAPE '\\')",
    [type, inside?.slug ?? null, inside?.slug ?? null, like, like, like], 60));
  return page(view.results(ctx, { type, list: arrange(list, { more }), heading: `“${q}” এলাকার ${t.bn}`, q }));
}

async function districtPage(ctx, type, district) {
  const tag = TYPES[type].tags.find((t) => t === ctx.url.searchParams.get("tag")) || "";
  const max = parseInt(ctx.url.searchParams.get("max"), 10) || 0;
  const { list, more } = await best(ctx.db, "l.type = ? AND l.district = ? AND (? = '' OR '|' || l.tags || '|' LIKE '%|' || ? || '|%') AND (? = 0 OR l.price <= ?)",
    [type, district.slug, tag, tag, max, max], 100);
  return page(view.results(ctx, { type, list: arrange(list, { more }), district, heading: `${district.bn} জেলার ${TYPES[type].bn}`, q: district.bn, filter: { tag, max } }));
}

const HAS = "'|' || l.tags || '|' LIKE '%|' || ? || '|%'";

async function foodPage(ctx, food) {
  const from = spot(ctx), here = from && inCountry(from.lat, from.lng), show = (list) => page(view.results(ctx, { type: "restaurant", list, food, here, away: from && !here, heading: `${food.name}: কোথায় খাবেন` }));
  if (here) {
    // The nearest ones, wherever in the country they are
    const { results } = await ctx.db.prepare(`SELECT ${COLS} FROM listings l WHERE l.type = 'restaurant' AND ${LIVE} AND ${HAS} AND l.lat IS NOT NULL
      ORDER BY (l.lat - ?) * (l.lat - ?) + (l.lng - ?) * (l.lng - ?) LIMIT 60`).bind(food.tag, from.lat, from.lat, from.lng, from.lng).all();
    return show(arrange(results.map((l) => ({ ...l, km: km(from.lat, from.lng, l.lat, l.lng) }))));
  }
  const { list, more } = await memo(`food|${food.tag}`, 300, () => best(ctx.db, `l.type = 'restaurant' AND ${HAS}`, [food.tag], 100));
  return show(arrange(list, { more }));
}

const firstOf = (db, type) => memo(`first|${type}`, 600, () => best(db, "l.type = ?", [type], 12));

// The sponsored places on the home page: every visit shows six of them, taken by chance
async function sponsored(db) {
  const all = await memo("max", 600, async () => (await db.prepare(`SELECT ${COLS} FROM listings l WHERE ${LIVE} AND l.plan = 'max' ORDER BY RANDOM() LIMIT 60`).all()).results);
  return all.filter(mayLead).map((l) => [Math.random(), l]).sort((a, b) => a[0] - b[0]).slice(0, 6).map((x) => ({ ...x[1], ad: true }));
}

const foodCounts = (db) => memo("foods", 600, async () => {
  const row = await db.prepare(`SELECT ${FOODS.map((f, i) => `SUM(${HAS}) AS n${i}`).join(", ")} FROM listings l WHERE l.type = 'restaurant' AND ${LIVE}`).bind(...FOODS.map((f) => f.tag)).first();
  return Object.fromEntries(FOODS.map((f, i) => [f.tag, row[`n${i}`] || 0]));
});

// A place that is not public yet, or not any more, is seen by its owner and the admin only
const mayPreview = async (ctx, ownerId) => {
  const user = ctx.user || await currentUser(ctx.req, ctx.db);
  return (!!user && user.id === ownerId) || !!(await isAdmin(ctx.req, ctx.db, ctx.env.ADMIN_PASSWORD));
};

async function placePage(ctx, slug, note, status = 200) {
  const l = await ctx.db.prepare("SELECT l.*, u.handle, u.business FROM listings l LEFT JOIN users u ON u.id = l.user_id WHERE l.slug = ?").bind(slug).first();
  if (!l) return page(view.notFound(ctx), 404);
  const live = l.status === "approved" && l.paid_until > now();
  if (!live && !(await mayPreview(ctx, l.user_id))) {
    // When a plan runs out the address stays, so an old link still leads somewhere
    if (l.status === "approved" && l.paid_until) return page(view.restingPlace(ctx, l));
    return page(view.notFound(ctx), 404);
  }
  const me = ctx.user?.id ?? 0;
  const [photos, reviews, own, saved] = await ctx.db.batch([
    ctx.db.prepare("SELECT id FROM photos WHERE listing_id = ? ORDER BY id").bind(l.id),
    ctx.db.prepare("SELECT r.id, r.stars, r.text, r.reply, r.at, r.user_id, u.name FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.listing_id = ? AND r.hidden = '' ORDER BY r.id DESC LIMIT 50").bind(l.id),
    ctx.db.prepare("SELECT stars, text, hidden FROM reviews WHERE listing_id = ? AND user_id = ?").bind(l.id, me),
    ctx.db.prepare("SELECT 1 FROM saved WHERE user_id = ? AND listing_id = ?").bind(me, l.id),
  ]);
  return page(view.place(ctx, l, {
    // After a move to a smaller plan only that plan's number of photos is shown
    photos: photos.results.slice(0, PLANS[l.plan]?.photos ?? PLANS.max.photos),
    reviews: reviews.results, own: own.results[0], saved: saved.results.length > 0, preview: !live, note,
  }), status);
}

async function image(ctx, id) {
  // One copy per photo: words added to the address must not make the database read the photo again
  const cache = caches.default, one = new Request(`${ctx.url.origin}/img/${id}`);
  const hit = await cache.match(one);
  if (hit) return hit;
  const row = await ctx.db.prepare(`SELECT p.mime, p.data, l.user_id, ${LIVE} AS live FROM photos p JOIN listings l ON l.id = p.listing_id WHERE p.id = ?`).bind(id).first();
  if (!row || (!row.live && !(await mayPreview(ctx, row.user_id)))) return text("Not found", 404);
  const res = new Response(new Uint8Array(row.data), {
    // A phone keeps a photo for a week; the shared cache only for an hour, so that a closed place soon loses its photos too
    headers: { "content-type": row.mime, "cache-control": row.live ? "public, max-age=604800, s-maxage=3600" : "private, no-store", "x-content-type-options": "nosniff" },
  });
  if (row.live) ctx.wait(cache.put(one, res.clone()));
  return res;
}

// A business with something live shows its pictures to everyone; all other pictures are for their owner alone
async function profilePicture(ctx, id) {
  const row = await ctx.db.prepare(
    `SELECT p.mime, p.data, p.user_id, u.role = 'business' AND EXISTS (SELECT 1 FROM listings l WHERE l.user_id = u.id AND ${LIVE}) AS open FROM pictures p JOIN users u ON u.id = p.user_id WHERE p.id = ?`,
  ).bind(id).first();
  const open = !!row?.open;
  if (!row || (!open && (await currentUser(ctx.req, ctx.db))?.id !== row.user_id)) return text("Not found", 404);
  return new Response(new Uint8Array(row.data), {
    headers: { "content-type": row.mime, "cache-control": `${open ? "public" : "private"}, max-age=86400`, "x-content-type-options": "nosniff" },
  });
}

async function businessPage(ctx, handle) {
  const u = await ctx.db.prepare(`SELECT ${PERSON} FROM users u WHERE u.handle = ? AND u.role = 'business'`).bind(handle).first();
  if (!u) return page(view.notFound(ctx), 404);
  const { results } = await ctx.db.prepare(`SELECT ${COLS} FROM listings l WHERE l.user_id = ? AND ${LIVE} ORDER BY ${BEST} LIMIT 60`).bind(u.id).all();
  // Nobody else sees a business before the admin has approved something of it
  if (!results.length && ctx.user?.id !== u.id) return page(view.notFound(ctx), 404);
  return page(view.business(ctx, u, results, results.length > 0));
}

async function sitemap(ctx) {
  const { results } = await ctx.db.prepare(
    `SELECT l.slug, l.type, l.tags, l.district, l.updated_at, u.handle FROM listings l LEFT JOIN users u ON u.id = l.user_id WHERE ${LIVE} AND l.demo = 0 LIMIT 40000`).all();
  const urls = new Map([["/", 0], ["/restaurants", 0], ["/hotels", 0], ["/pricing", 0]]);
  for (const l of results) {
    const area = `/${TYPES[l.type].path}/${l.district}`;
    urls.set(area, Math.max(urls.get(area) || 0, l.updated_at));
    urls.set(`/place/${l.slug}`, l.updated_at);
    for (const f of FOODS) if (l.type === "restaurant" && l.tags.split("|").includes(f.tag)) urls.set(`/food/${f.slug}`, Math.max(urls.get(`/food/${f.slug}`) || 0, l.updated_at));
    if (l.handle) urls.set(`/business/${l.handle}`, 0);
  }
  return text(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls].map(([p, t]) =>
      `<url><loc>${ctx.origin}${p}</loc>${t ? `<lastmod>${new Date(t * 1000).toISOString().slice(0, 10)}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`,
    200, "application/xml");
}

async function hit(ctx) {
  let id, kind;
  try { ({ id, kind } = JSON.parse(new TextDecoder().decode(await readBody(ctx.req, 500)))); } catch { /* counted as nothing */ }
  const col = { view: "views", contact: "contacts" }[kind];
  if (col && Number.isInteger(id)) {
    // The same phone, place and day count once. Many phones share one address with their mobile company, so the kind of phone
    // is part of it; and one address can add only so many a day
    const who = `hit:${ctx.ip}|${id}|${kind}`;
    if (!(await tooMany(ctx.db, `${who}|${ctx.req.headers.get("user-agent")}`, 1, 86400)) && !(await tooMany(ctx.db, who, 60, 86400))) {
      await ctx.db.prepare(`UPDATE listings AS l SET ${col} = ${col} + 1 WHERE id = ? AND ${LIVE}`).bind(id).run();
    }
  }
  return new Response(null, { status: 204 });
}

/* ---------- accounts ---------- */

// Only a place page may be returned to, so a link can never lead to another site
const safeNext = (s) => (/^\/place\/[a-z0-9-]+$/.test(s || "") ? s : "");
const homeOf = (role) => (role === "business" ? "/dashboard" : "/account");
const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const makeHandle = (name) => makeSlug(name, "business", "bd");
const words = (f, k, max = 80) => clean(f.get(k), max);

async function signup(ctx, role) {
  const f = await readForm(ctx.req);
  const v = { business: words(f, "business"), name: words(f, "name"), email: words(f, "email", 120).toLowerCase(), phone: words(f, "phone", 30), next: safeNext(f.get("next")) };
  const password = String(f.get("password") || ""), pro = role === "business";
  const bad = (e, status = 422) => page(view.signup(ctx, role, v, e), status);
  const phone = pro ? mobile(v.phone) : "";
  if (pro && !v.business) return bad("ব্যবসা বা প্রতিষ্ঠানের নাম লিখুন।");
  if (!v.name) return bad("আপনার নাম লিখুন।");
  if (!isEmail(v.email)) return bad("ইমেইল ঠিক নেই।");
  if (phone === null) return bad("মোবাইল নম্বর ঠিক নেই। যেমন: 01712345678");
  const weak = badPassword(password, v.email);
  if (weak) return bad(weak);
  // Generous, because thousands of phones can share one address with their mobile company
  if (await tooMany(ctx.db, `signup:${ctx.ip}`, 30, 3600)) return bad("অনেকবার চেষ্টা হয়েছে। এক ঘণ্টা পর আবার করুন।", 429);
  const code = newCode();
  const row = await ctx.db.prepare("INSERT INTO users (role, email, name, phone, business, handle, recovery, pass, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (email) DO NOTHING RETURNING id")
    .bind(role, v.email, v.name, phone, pro ? v.business : "", pro ? makeHandle(v.business) : null, await hashCode(code), await hashPassword(password), now()).first();
  if (!row) return bad("এই ইমেইলে অ্যাকাউন্ট আছে। লগইন করুন।");
  ctx.user = { role };
  return page(view.codePage(ctx, code, pro ? "/dashboard/new" : v.next || "/account", "অ্যাকাউন্ট তৈরি হয়েছে"), 200, await startSession(ctx.req, ctx.db, OWNER, row.id));
}

// The recovery code stands in for a reset email. It works once: a new one is given each time.
async function forgot(ctx) {
  const f = await readForm(ctx.req);
  const v = { email: words(f, "email", 120).toLowerCase(), code: words(f, "code", 30) }, password = String(f.get("password") || "");
  const bad = (e, status = 422) => page(view.forgot(ctx, v, e), status);
  const weak = badPassword(password, v.email);
  if (weak) return bad(weak);
  if (await tooMany(ctx.db, `forgot:${ctx.ip}`, 10, 900)) return bad("অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।", 429);
  const code = newCode();
  const u = await ctx.db.prepare("UPDATE users SET pass = ?, recovery = ? WHERE email = ? AND recovery = ? RETURNING id, role")
    .bind(await hashPassword(password), await hashCode(code), v.email, await hashCode(v.code)).first();
  if (!u) return bad("ইমেইল বা রিকভারি কোড মেলেনি।", 401);
  await ctx.db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(u.id).run();
  ctx.user = { role: u.role };
  return page(view.codePage(ctx, code, homeOf(u.role), "পাসওয়ার্ড বদলানো হয়েছে"), 200, await startSession(ctx.req, ctx.db, OWNER, u.id));
}

async function login(ctx) {
  const f = await readForm(ctx.req);
  const email = words(f, "email", 120).toLowerCase(), next = safeNext(f.get("next"));
  // The third count is for one account being guessed at from many addresses
  if (await tooMany(ctx.db, `login:${email}:${ctx.ip}`, 8, 900) || await tooMany(ctx.db, `login:${ctx.ip}`, 100, 900) || await tooMany(ctx.db, `login:${email}`, 50, 3600)) {
    return page(view.login(ctx, { email, next }, "অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।"), 429);
  }
  const u = await ctx.db.prepare("SELECT id, role, pass FROM users WHERE email = ?").bind(email).first();
  // An unknown email takes the same time as a wrong password
  const ok = await checkPassword(String(f.get("password") || "").slice(0, 100), u?.pass ?? `${"0".repeat(32)}:x`);
  if (!u || !ok) return page(view.login(ctx, { email, next }, "ইমেইল বা পাসওয়ার্ড মেলেনি।"), 401);
  return go(next || homeOf(u.role), await startSession(ctx.req, ctx.db, OWNER, u.id));
}

// A web address typed with or without https://, or "" when empty, or null when it is not one
function readLink(s, host) {
  if (!s) return "";
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    const ok = /^https?:$/.test(u.protocol) && !u.username && !u.password && /\.[a-z]{2,}$/i.test(u.hostname) && (!host || host.test(u.hostname));
    return ok ? u.href.slice(0, 300) : null;
  } catch { return null; }
}

// Whether the last bill of a listing was for a month or a year
const LAST_TERM = "COALESCE((SELECT p.months FROM payments p WHERE p.listing_id = l.id AND p.status = 'approved' ORDER BY p.id DESC LIMIT 1), 1)";

async function account(ctx, [action, kind, extra], post) {
  const { db, user, req } = ctx;
  if (!user) return go("/login");
  if (!post) {
    if (action === "edit" && !kind) return page(view.profileForm(ctx));
    if (action === "security" && !kind) return page(view.security(ctx));
    if (action === "bill" && !kind && user.role === "business") {
      const [mine, paid, sum] = await db.batch([
        db.prepare(`SELECT l.id, l.name, l.type, l.plan, l.status, l.paid_until, l.free, l.free_until,
          EXISTS (SELECT 1 FROM payments p WHERE p.listing_id = l.id AND p.status = 'pending') AS waiting, ${LAST_TERM} AS months FROM listings l WHERE l.user_id = ? ORDER BY l.paid_until, l.id`).bind(user.id),
        db.prepare("SELECT p.*, l.name FROM payments p LEFT JOIN listings l ON l.id = p.listing_id WHERE p.user_id = ? ORDER BY p.created_at DESC, p.id DESC LIMIT 60").bind(user.id),
        db.prepare("SELECT COALESCE(SUM(amount), 0) AS n FROM payments WHERE user_id = ? AND status = 'approved'").bind(user.id),
      ]);
      return page(view.billPage(ctx, mine.results, paid.results, sum.results[0].n));
    }
    if (action) return go("/account");
    const { results } = await db.prepare(`SELECT ${COLS} FROM saved s JOIN listings l ON l.id = s.listing_id WHERE s.user_id = ? AND ${LIVE} ORDER BY s.at DESC LIMIT 100`).bind(user.id).all();
    return page(view.account(ctx, results));
  }

  if (action === "pic" && (kind === "face" || kind === "cover")) {
    if (extra === "delete") {
      await db.prepare("DELETE FROM pictures WHERE user_id = ? AND kind = ?").bind(user.id, kind).run();
      return go("/account/edit");
    }
    if (await tooMany(db, `pic:${user.id}`, 30, 3600)) return text("অনেকবার ছবি বদলেছেন। এক ঘণ্টা পর আবার করুন।", 429);
    if (await noRoom(ctx)) return text(FULL, 507);
    const { mime, data } = await readImage(req);
    // REPLACE gives the new picture a new number, so no browser keeps showing the old one
    const row = await db.prepare("INSERT OR REPLACE INTO pictures (user_id, kind, mime, data) VALUES (?, ?, ?, ?) RETURNING id").bind(user.id, kind, mime, data).first();
    return text(`/pic/${row.id}`, 201);
  }
  if (kind) return page(view.notFound(ctx), 404);
  const f = await readForm(req);

  // These ask for the password again, so a phone left open is not enough
  if (["password", "email", "recovery", "delete"].includes(action)) {
    const bad = (e, status = 422) => page(view.security(ctx, "", e), status);
    if (await tooMany(db, `password:${user.id}`, 8, 900)) return bad("অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।", 429);
    const fresh = String(f.get("password") || ""), email = words(f, "email", 120).toLowerCase();
    const weak = action === "password" && badPassword(fresh, user.email);
    if (weak) return bad(weak);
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
      return page(view.codePage(ctx, code, "/account/security", "আপনার নতুন কোড"));
    }
    if (action === "email") {
      const done = await db.prepare("UPDATE OR IGNORE users SET email = ? WHERE id = ? RETURNING id").bind(email, user.id).first();
      if (!done) return bad("এই ইমেইলে আরেকটা অ্যাকাউন্ট আছে।");
      ctx.user = { ...user, email };
    } else await db.prepare("UPDATE users SET pass = ? WHERE id = ?").bind(await hashPassword(fresh), user.id).run();
    // Every other phone and computer has to sign in again
    await db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(user.id).run();
    return page(view.security(ctx, action === "email" ? "ইমেইল বদলানো হয়েছে। এখন থেকে নতুন ইমেইল দিয়ে লগইন করবেন।" : "পাসওয়ার্ড বদলানো হয়েছে।"), 200, await startSession(req, db, OWNER, user.id));
  }

  const v = { business: words(f, "business"), name: words(f, "name"), phone: words(f, "phone", 30) }, phone = mobile(v.phone);
  if (action === "upgrade") {
    if (user.role === "business") return go("/dashboard");
    if (!v.business) return page(view.upgrade(ctx, v, "ব্যবসা বা প্রতিষ্ঠানের নাম লিখুন।"), 422);
    if (!phone) return page(view.upgrade(ctx, v, "মোবাইল নম্বর ঠিক নেই। যেমন: 01712345678"), 422);
    await db.prepare("UPDATE users SET role = 'business', business = ?, phone = ?, handle = ? WHERE id = ?").bind(v.business, phone, makeHandle(v.business), user.id).run();
    return go("/dashboard");
  }
  if (action === "edit") {
    const pro = user.role === "business";
    Object.assign(v, { about: words(f, "about", 600), district: words(f, "district", 40), color: words(f, "color", 20), website: words(f, "website", 200), facebook: words(f, "facebook", 200) });
    const bad = (e) => page(view.profileForm(ctx, v, e), 422);
    if (!v.name || (pro && !v.business)) return bad("নাম খালি রাখা যাবে না।");
    if (pro && !phone) return bad("মোবাইল নম্বর ঠিক নেই। যেমন: 01712345678");
    if (v.district && !Object.hasOwn(BY_SLUG, v.district)) return bad("জেলা আবার বাছুন।");
    if (!Object.hasOwn(COLORS, v.color)) v.color = "olive";
    const website = pro ? readLink(v.website) : "", facebook = pro ? readLink(v.facebook, /(^|\.)(facebook|fb)\.com$/i) : "";
    if (website === null) return bad("ওয়েবসাইটের ঠিকানা ঠিক নেই। না থাকলে খালি রাখুন।");
    if (facebook === null) return bad("Facebook লিংক ঠিক নেই। যেমন: facebook.com/yourpage");
    const next = { name: v.name, business: pro ? v.business : "", phone: pro ? phone : "", about: v.about, district: v.district, color: v.color, website, facebook };
    await db.prepare("UPDATE users SET name = ?, business = ?, phone = ?, about = ?, district = ?, color = ?, website = ?, facebook = ? WHERE id = ?").bind(...Object.values(next), user.id).run();
    ctx.user = { ...user, ...next };
    return page(view.profileForm(ctx, {}, "", "প্রোফাইল সেভ হয়েছে।"));
  }
  return page(view.notFound(ctx), 404);
}

async function save(ctx, id) {
  if (!ctx.user) return go("/login");
  const l = await ctx.db.prepare(`SELECT l.id, l.slug FROM listings l WHERE l.id = ? AND ${LIVE}`).bind(id).first();
  if (!l) return page(view.notFound(ctx), 404);
  const on = (await readForm(ctx.req)).get("on") === "1";
  await ctx.db.prepare(on ? "INSERT OR IGNORE INTO saved (user_id, listing_id, at) VALUES (?, ?, unixepoch())" : "DELETE FROM saved WHERE user_id = ? AND listing_id = ?")
    .bind(ctx.user.id, l.id).run();
  return go(`/place/${l.slug}`);
}

/* ---------- reviews and reports ---------- */

// Sets the star total and the number of reviews of these places again, always together with the change that made it necessary
const recount = (db, ids) => db.prepare(
  `UPDATE listings SET reviews = (SELECT COUNT(*) FROM reviews r WHERE r.listing_id = listings.id AND r.hidden = ''),
   stars = (SELECT COALESCE(SUM(r.stars), 0) FROM reviews r WHERE r.listing_id = listings.id AND r.hidden = '') WHERE id IN (SELECT value FROM json_each(?))`,
).bind(JSON.stringify(ids));

const liveById = (db, id) => db.prepare(`SELECT l.id, l.slug, l.user_id FROM listings l WHERE l.id = ? AND ${LIVE}`).bind(id).first();

async function review(ctx, id, remove) {
  const { db, user } = ctx;
  if (!user) return go("/login");
  const l = await liveById(db, id);
  if (!l) return page(view.notFound(ctx), 404);
  const f = await readForm(ctx.req), stars = +f.get("stars"), said = words(f, "text", 600);
  const bad = (e, status = 422) => placePage(ctx, l.slug, { bad: e }, status);
  if (!remove) {
    // Otherwise a business could praise itself, or mark down the place next door
    if (user.role !== "customer") return bad("বিজনেস অ্যাকাউন্ট থেকে রিভিউ দেওয়া যায় না।", 403);
    if (![1, 2, 3, 4, 5].includes(stars)) return bad("কত তারা দেবেন সেটা বাছুন।");
    if (await tooMany(db, `review:${user.id}`, 20, 86400) || await tooMany(db, `review:${ctx.ip}|${l.id}`, 10, 86400)) return bad("আজ অনেক রিভিউ দেওয়া হয়েছে। কাল আবার চেষ্টা করুন।", 429);
  }
  await db.batch([
    remove ? db.prepare("DELETE FROM reviews WHERE listing_id = ? AND user_id = ? AND hidden = ''").bind(l.id, user.id)
      : db.prepare("INSERT INTO reviews (listing_id, user_id, stars, text, at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (listing_id, user_id) DO UPDATE SET stars = excluded.stars, text = excluded.text, at = excluded.at WHERE hidden = ''")
        .bind(l.id, user.id, stars, said, now()),
    recount(db, [l.id]),
  ]);
  return go(`/place/${l.slug}#reviews`);
}

// The owner of the place answers under a review; an empty answer takes it away
async function reply(ctx, id) {
  if (!ctx.user) return go("/login");
  const said = words(await readForm(ctx.req), "text", 600);
  const r = await ctx.db.prepare(
    "UPDATE reviews SET reply = ? WHERE id = ? AND hidden = '' AND listing_id IN (SELECT id FROM listings WHERE user_id = ?) RETURNING (SELECT slug FROM listings WHERE id = listing_id) AS slug",
  ).bind(said, id, ctx.user.id).first();
  return r ? go(`/place/${r.slug}#reviews`) : page(view.notFound(ctx), 404);
}

async function report(ctx, id) {
  const { db, user } = ctx;
  if (!user) return go("/login");
  const l = await liveById(db, id);
  if (!l) return page(view.notFound(ctx), 404);
  const f = await readForm(ctx.req), why = words(f, "why", 300), about = +f.get("review") || null;
  if (why.length < 5) return placePage(ctx, l.slug, { bad: "কী ভুল আছে একটু লিখুন।" }, 422);
  if (await tooMany(db, `report:${user.id}`, 10, 86400)) return placePage(ctx, l.slug, { bad: "আজ অনেকবার জানিয়েছেন। কাল আবার চেষ্টা করুন।" }, 429);
  // A review of another place is not taken as one of this place
  await db.prepare("INSERT OR IGNORE INTO reports (listing_id, review_id, user_id, why, at) SELECT ?1, ?2, ?3, ?4, ?5 WHERE ?2 IS NULL OR EXISTS (SELECT 1 FROM reviews WHERE id = ?2 AND listing_id = ?1)")
    .bind(l.id, about, user.id, why, now()).run();
  return placePage(ctx, l.slug, { ok: "ধন্যবাদ। আমরা দেখে ব্যবস্থা নেব।" });
}

/* ---------- owner ---------- */

// The free months are only for a page with something real on it
const canHaveFree = (l) => !l.free && !l.paid_until;
async function missingForFree(db, l) {
  if (!canHaveFree(l)) return [];
  const { n } = await db.prepare("SELECT COUNT(*) AS n FROM photos WHERE listing_id = ?").bind(l.id).first();
  return [!n && "photo", !l.price && "price"].filter(Boolean);
}
// Counted from the day the page goes live: it does nothing until the business is approved, and only once
const startFree = (db, id) => [
  db.prepare("INSERT INTO free_given (phone, name, at) SELECT phone, name, ? FROM listings WHERE id = ? AND free = 1 AND status = 'approved'").bind(now(), id),
  db.prepare("UPDATE listings SET free = 2, plan = ?2, paid_until = ?3, free_until = ?3 WHERE id = ?1 AND free = 1 AND status = 'approved'").bind(id, FREE.plan, now() + FREE.days * 86400),
];

async function owner(ctx, parts, post) {
  const { db, user, req } = ctx;
  if (!user) return go("/login");
  if (user.role !== "business") return page(view.upgrade(ctx));
  const [id, action, photoId] = parts;

  if (!id) {
    const { results } = await db.prepare(
      "SELECT l.*, EXISTS (SELECT 1 FROM payments p WHERE p.listing_id = l.id AND p.status = 'pending') AS waiting FROM listings l WHERE user_id = ? ORDER BY id DESC",
    ).bind(user.id).all();
    return page(view.dashboard(ctx, results));
  }

  if (id === "new") {
    if (!post) return page(view.listingForm(ctx, { phone: user.phone.slice(2) }));
    const { v, row, error } = readListing(await readForm(req));
    if (error) return page(view.listingForm(ctx, v, error), 422);
    const { n } = await db.prepare("SELECT COUNT(*) AS n FROM listings WHERE user_id = ? AND paid_until = 0").bind(user.id).first();
    if (n >= 5) return page(view.listingForm(ctx, v, "আপনার ৫টি ব্যবসার প্ল্যান নেওয়া বাকি। আগে সেগুলো শেষ করুন।"), 422);
    const made = await db.prepare(
      `INSERT INTO listings (type, name, district, area, address, lat, lng, phone, whatsapp, about, tags, price, hours, user_id, slug, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
    ).bind(...row, user.id, makeSlug(v.name, v.type, v.district), now(), now()).first();
    return go(`/dashboard/${made.id}/photos`);
  }

  // Every action below is on a listing this owner owns
  const l = /^\d+$/.test(id) ? await db.prepare("SELECT * FROM listings WHERE id = ? AND user_id = ?").bind(+id, user.id).first() : null;
  if (!l) return page(view.notFound(ctx), 404);

  if (action === "edit") {
    if (!post) {
      return page(view.listingForm(ctx, { ...l, phone: l.phone.slice(2), whatsapp: l.whatsapp.slice(2), tags: l.tags.split("|"), loc: l.lat != null ? `${l.lat}, ${l.lng}` : "" }, "", l.id));
    }
    const { v, row, error } = readListing(await readForm(req));
    if (error) return page(view.listingForm(ctx, v, error, l.id), 422);
    await db.prepare(
      `UPDATE listings SET type = ?, name = ?, district = ?, area = ?, address = ?, lat = ?, lng = ?, phone = ?, whatsapp = ?, about = ?, tags = ?, price = ?, hours = ?,
       status = CASE status WHEN 'rejected' THEN 'pending' ELSE status END, updated_at = ? WHERE id = ?`,
    ).bind(...row, now(), l.id).run();
    return go("/dashboard");
  }

  if (action === "delete" && post) {
    await db.prepare("DELETE FROM listings WHERE id = ?").bind(l.id).run();
    return go("/dashboard");
  }

  if (action === "photos") {
    const limit = l.paid_until > now() ? PLANS[l.plan].photos : PLANS.normal.photos;
    if (photoId && post && parts[3] === "delete") {
      await db.prepare("DELETE FROM photos WHERE id = ? AND listing_id = ?").bind(+photoId || 0, l.id).run();
      return go(`/dashboard/${l.id}/photos`);
    }
    if (post) {
      if (await tooMany(db, `photo:${user.id}`, 60, 3600)) return text("অনেক ছবি দিয়েছেন। এক ঘণ্টা পর আবার করুন।", 429);
      if (await noRoom(ctx)) return text(FULL, 507);
      const { mime, data } = await readImage(req);
      // Count and insert in one statement, so parallel uploads cannot pass the limit
      const res = await db.prepare("INSERT INTO photos (listing_id, mime, data) SELECT ?, ?, ? WHERE (SELECT COUNT(*) FROM photos WHERE listing_id = ?) < ?")
        .bind(l.id, mime, data, l.id, limit).run();
      if (!res.meta.changes) return text(`এই প্ল্যানে সর্বোচ্চ ${bnNum(limit)}টি ছবি দেওয়া যায়।`, 409);
      await db.prepare("UPDATE listings SET updated_at = ? WHERE id = ?").bind(now(), l.id).run();
      return text("ok", 201);
    }
    const { results } = await db.prepare("SELECT id FROM photos WHERE listing_id = ? ORDER BY id").bind(l.id).all();
    return page(view.photosPage(ctx, l, results, limit));
  }

  if (action === "pay") {
    const missing = await missingForFree(db, l);
    l.months = (await db.prepare(`SELECT ${LAST_TERM} AS n FROM listings l WHERE l.id = ?`).bind(l.id).first()).n;
    if (!post) return page(view.payPage(ctx, l, missing));
    if (photoId === "free") {
      if (!canHaveFree(l)) return page(view.payPage(ctx, l, missing, {}, "এই ব্যবসার ফ্রি সময় আগেই নেওয়া হয়েছে।"), 422);
      if (missing.length) return page(view.payPage(ctx, l, missing), 422);
      await db.batch([db.prepare("UPDATE listings SET free = 1, updated_at = ? WHERE id = ? AND free = 0 AND paid_until = 0").bind(now(), l.id), ...startFree(db, l.id)]);
      return go("/dashboard");
    }
    const f = await readForm(req);
    const v = { plan: String(f.get("plan")), months: String(f.get("months") || 1), sender: String(f.get("sender") || "").slice(0, 30), trxid: String(f.get("trxid") || "").trim().toUpperCase().slice(0, 20) };
    const bad = (e) => page(view.payPage(ctx, l, missing, v, e), 422);
    if (!ctx.env.BKASH_NUMBER && !ctx.env.NAGAD_NUMBER) return bad("");
    if (!Object.hasOwn(PLANS, v.plan)) return bad("প্ল্যান বাছুন।");
    if (!Object.hasOwn(TERMS, v.months)) return bad("কত দিনের জন্য নেবেন, বাছুন।");
    const sender = mobile(v.sender);
    if (!sender) return bad("যে নম্বর থেকে পাঠিয়েছেন সেটা ঠিক নেই।");
    if (!/^[A-Z0-9]{8,20}$/.test(v.trxid)) return bad("TrxID ঠিক নেই। SMS দেখে আবার লিখুন।");
    const { n } = await db.prepare("SELECT COUNT(*) AS n FROM payments WHERE listing_id = ? AND status = 'pending'").bind(l.id).first();
    if (n >= 3) return bad("আপনার আগের পেমেন্টগুলোর যাচাই বাকি। একটু অপেক্ষা করুন।");
    // A rejected TrxID may be sent again (after a typing mistake by the admin or a late transfer)
    const row = await db.prepare(
      `INSERT INTO payments (listing_id, user_id, plan, months, amount, sender, trxid, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (trxid) DO UPDATE SET listing_id = excluded.listing_id, user_id = excluded.user_id, plan = excluded.plan, months = excluded.months, amount = excluded.amount,
       sender = excluded.sender, status = 'pending', created_at = excluded.created_at WHERE payments.status = 'rejected' RETURNING id`,
    ).bind(l.id, user.id, v.plan, +v.months, costOf(v.plan, v.months), sender, v.trxid, now()).first();
    if (!row) return bad("এই TrxID আগেই জমা হয়েছে।");
    return go("/account/bill");
  }
  return page(view.notFound(ctx), 404);
}

/* ---------- admin ---------- */

async function approvePayment(db, id) {
  const p = await db.prepare("SELECT * FROM payments WHERE id = ? AND status = 'pending'").bind(id).first();
  if (!p) return "এই পেমেন্ট আগেই দেখা হয়েছে।";
  // Days left on another plan are worth what was paid for them. Free days cost nothing, so they stay only with the free plan
  const worth = `CASE plan ${Object.entries(PLANS).map(([k, x]) => `WHEN '${k}' THEN ${x.price / PLANS[p.plan].price}`).join(" ")} ELSE 1 END`;
  // Both changes or neither: money is never marked as received without its days, and a second click finds nothing to do
  const [days, done] = await db.batch([
    db.prepare(
      `UPDATE listings SET plan = ?2, free_until = free_until * ?4, free = CASE free WHEN 1 THEN 0 ELSE free END,
       paid_until = CAST(ROUND(?1 + ?3 + ?4 * MAX(0, free_until - ?1) + MAX(0, paid_until - MAX(?1, free_until)) * ${worth}) AS INTEGER)
       WHERE id = (SELECT listing_id FROM payments WHERE id = ?5 AND status = 'pending')`,
    ).bind(now(), p.plan, TERMS[p.months].days * 86400, p.plan === FREE.plan ? 1 : 0, id),
    db.prepare("UPDATE payments SET status = 'approved' WHERE id = ? AND status = 'pending'").bind(id),
  ]);
  if (!done.meta.changes) return "এই পেমেন্ট আগেই দেখা হয়েছে।";
  return days.meta.changes ? "পেমেন্ট অনুমোদিত। প্ল্যান চালু হয়েছে।" : "পেমেন্ট অনুমোদিত, তবে ব্যবসাটি মালিক মুছে ফেলেছেন।";
}

const logged = (db, what, target) => db.prepare("INSERT INTO log (at, what, target) VALUES (?, ?, ?)").bind(now(), what, String(target ?? "")).run();

async function adminArea(ctx, parts, post) {
  const { db, req, env } = ctx;
  if (parts[0] === "login" && post) {
    if (!env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 12) return page(view.adminLogin(ctx, "ADMIN_PASSWORD সেট করা নেই, বা ১২ অক্ষরের কম। README দেখুন।"), 503);
    if (await tooMany(db, `admin:${ctx.ip}`, 8, 900)) return page(view.adminLogin(ctx, "অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।"), 429);
    const given = String((await readForm(req)).get("password") || "");
    if (!sameText(await sha256(given), await sha256(env.ADMIN_PASSWORD))) return page(view.adminLogin(ctx, "পাসওয়ার্ড মেলেনি।"), 401);
    await logged(db, "login", ctx.ip);
    return go("/admin", await startSession(req, db, ADMIN, null, env.ADMIN_PASSWORD));
  }
  if (!(ctx.seen.admin = await isAdmin(req, db, env.ADMIN_PASSWORD))) return parts.length ? go("/admin") : page(view.adminLogin(ctx));
  let note = "";
  if (post) {
    const [what, id, action] = parts;
    if (what === "logout") return go("/admin", await endSession(req, db, ADMIN, env.ADMIN_PASSWORD));
    // Read before the change; written down after it. A new password never goes into the log
    let target = what === "listing" ? (await db.prepare("SELECT name FROM listings WHERE id = ?").bind(+id).first())?.name
      : what === "payment" ? (await db.prepare("SELECT trxid FROM payments WHERE id = ?").bind(+id).first())?.trxid : "";
    if (what === "payment" && action === "approve") note = await approvePayment(db, +id);
    else if (what === "payment" && action === "reject") {
      await db.prepare("UPDATE payments SET status = 'rejected' WHERE id = ? AND status = 'pending'").bind(+id).run();
      note = "পেমেন্ট বাতিল করা হয়েছে।";
    } else if (what === "listing" && action === "approve") {
      await db.batch([db.prepare("UPDATE listings SET status = 'approved', note = '' WHERE id = ?").bind(+id), ...startFree(db, +id)]);
      note = "ব্যবসা অনুমোদিত। প্ল্যান চালু থাকলে এখনই দেখাবে।";
    } else if (what === "listing" && action === "more") {
      // Once for each business, and only while it is still in its free time
      const more = FREE.moreDays * 86400;
      const l = await db.prepare("UPDATE listings SET free = 3, free_until = free_until + ?, paid_until = paid_until + ? WHERE id = ? AND free = 2 AND free_until > ? RETURNING id").bind(more, more, +id, now()).first();
      note = l ? `আরও ${bnNum(FREE.moreDays)} দিন ফ্রি দেওয়া হয়েছে।` : "আর বাড়ানো যাবে না: আগেই বাড়ানো হয়েছে, বা ফ্রি সময় শেষ।";
    } else if (what === "listing" && action === "reject") {
      const why = words(await readForm(req), "note", 200);
      await db.prepare("UPDATE listings SET status = 'rejected', note = ? WHERE id = ?").bind(why, +id).run();
      note = "ব্যবসা বন্ধ করা হয়েছে। মালিক কারণটা দেখতে পাবেন।";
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
      const fresh = randomHex(6);
      const u = await db.prepare("UPDATE users SET pass = ?, recovery = '' WHERE email = ? RETURNING id").bind(await hashPassword(fresh), email).first();
      if (u) await db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(u.id).run();
      note = u ? `নতুন পাসওয়ার্ড: ${fresh} (একবারই দেখাবে, মালিককে ফোনে জানান)` : "এই ইমেইলে কোনো অ্যাকাউন্ট নেই।";
    }
    if (note) await logged(db, action ? `${what} ${action}` : what, target);
    kept.clear();
  } else if (parts.length) return go("/admin");

  const [pay, pend, rec, live, money, people, ending, told, log] = await db.batch([
    db.prepare("SELECT p.*, l.name FROM payments p LEFT JOIN listings l ON l.id = p.listing_id WHERE p.status = 'pending' ORDER BY p.id LIMIT 50"),
    db.prepare("SELECT l.*, (SELECT GROUP_CONCAT(name, ', ') FROM free_given g WHERE g.phone = l.phone) AS had FROM listings l WHERE status = 'pending' ORDER BY id LIMIT 50"),
    db.prepare("SELECT * FROM listings WHERE status = 'approved' AND demo = 0 ORDER BY updated_at DESC LIMIT 20"),
    db.prepare(`SELECT COUNT(*) AS n FROM listings l WHERE ${LIVE} AND l.demo = 0`),
    db.prepare("SELECT COALESCE(SUM(amount), 0) AS n FROM payments WHERE status = 'approved' AND created_at > ?").bind(now() - 30 * 86400),
    db.prepare("SELECT COUNT(*) FILTER (WHERE role = 'customer') AS customers, COUNT(*) FILTER (WHERE role = 'business') AS businesses FROM users"),
    db.prepare(`SELECT * FROM listings l WHERE ${LIVE} AND l.demo = 0 AND l.paid_until < ? ORDER BY l.paid_until LIMIT 50`).bind(now() + REMIND_DAYS * 86400),
    db.prepare("SELECT p.*, l.name, l.slug, r.text, r.stars FROM reports p JOIN listings l ON l.id = p.listing_id LEFT JOIN reviews r ON r.id = p.review_id ORDER BY p.id LIMIT 50"),
    db.prepare("SELECT * FROM log ORDER BY id DESC LIMIT 30"),
  ]);
  return page(view.admin(ctx, { payments: pay.results, pending: pend.results, ending: ending.results, recent: rec.results, reports: told.results, log: log.results, size: pay.meta.size_after, counts: { live: live.results[0].n, money: money.results[0].n, ...people.results[0] } }, note));
}

/* ---------- entry ---------- */

async function handle(req, env, exec, seen) {
  const url = new URL(req.url), db = env.DB;
  const ctx = {
    req, env, db, url, seen, user: null,
    origin: (env.SITE_URL || url.origin).replace(/\/+$/, ""),
    ip: network(req.headers.get("cf-connecting-ip") || "local"),
    wait: (p) => exec.waitUntil(p),
  };
  const post = req.method === "POST";
  if (!post && req.method !== "GET" && req.method !== "HEAD") return text("Method not allowed", 405);
  // Forms are only accepted from our own pages
  if (post && req.headers.get("origin") !== url.origin) return text("Forbidden", 403);

  const parts = url.pathname.split("/").filter(Boolean);
  const [a, b] = parts;
  if (a === "img" && /^\d+$/.test(b || "") && !post) return image(ctx, +b);
  if (a === "pic" && /^\d+$/.test(b || "") && !post) return profilePicture(ctx, +b);
  if (a === "robots.txt") return text(`User-agent: *\nDisallow: /dashboard\nDisallow: /admin\nDisallow: /account\nDisallow: /search\n\nSitemap: ${ctx.origin}/sitemap.xml\n`);
  if (a === "sitemap.xml") return sitemap(ctx);
  if (a === "api" && b === "hit" && post) return hit(ctx);

  // One address per page: no trailing slash
  if (!post && url.pathname.length > 1 && url.pathname.endsWith("/")) return Response.redirect(`${url.origin}/${parts.join("/")}${url.search}`, 301);

  ctx.user = seen.user = await currentUser(req, db);
  if (a === "admin") return adminArea(ctx, parts.slice(1), post);
  if (a === "dashboard") return owner(ctx, parts.slice(1), post);

  if (a === "account") return account(ctx, parts.slice(1), post);
  if (a === "business" && !post && parts.length === 2) return businessPage(ctx, b);
  if (a === "forgot" && parts.length === 1) return post ? forgot(ctx) : page(view.forgot(ctx));
  if (post && /^\d+$/.test(b || "")) {
    if (a === "save") return save(ctx, +b);
    if (a === "review") return review(ctx, +b, parts[2] === "delete");
    if (a === "reply") return reply(ctx, +b);
    if (a === "report") return report(ctx, +b);
  }
  if (a === "signup" && (b === "customer" || b === "business") && parts.length === 2) {
    if (ctx.user) return go(homeOf(ctx.user.role));
    return post ? signup(ctx, b) : page(view.signup(ctx, b, { next: safeNext(url.searchParams.get("next")) }));
  }

  if (parts.length <= 1) {
    if (post) {
      if (a === "login") return login(ctx);
      if (a === "logout") return go("/", await endSession(req, db, OWNER));
      return page(view.notFound(ctx), 404);
    }
    if (!a) {
      const [featured, counts, hotels] = await Promise.all([sponsored(db), foodCounts(db), firstOf(db, "hotel")]);
      return page(view.home(ctx, featured, counts, hotels.list)); // the large hotel photos are not for sale: best reviews first
    }
    if (a === "search") return search(ctx);
    if (a === "pricing") return page(view.pricing(ctx));
    if (a === "privacy") return page(view.privacy(ctx));
    if (a === "signup" || a === "login") {
      const next = safeNext(url.searchParams.get("next"));
      if (ctx.user) return go(next || homeOf(ctx.user.role));
      return page(a === "login" ? view.login(ctx, { next }) : view.signupChoice(ctx, next));
    }
  }
  const type = typeOfPath(a);
  if (type && !post && parts.length === 1) {
    const { list, more } = await firstOf(db, type);
    return page(view.typeIndex(ctx, type, list, arrange(list, { more }), type === "restaurant" && await foodCounts(db)));
  }
  if (type && !post && parts.length === 2 && Object.hasOwn(BY_SLUG, b)) return districtPage(ctx, type, BY_SLUG[b]);
  const food = a === "food" && !post && parts.length === 2 && FOODS.find((f) => f.slug === b);
  if (food) return foodPage(ctx, food);
  if (a === "place" && !post && parts.length === 2) return placePage(ctx, b);
  return page(view.notFound(ctx), 404);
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
    await cleanUp(env.DB);
  },
};
