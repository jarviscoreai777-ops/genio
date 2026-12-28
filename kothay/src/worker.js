// Routes: reads the request, talks to the database, returns a page
import { PLANS, PLAN_DAYS, FREE, REMIND_DAYS, TYPES, COLORS, FOODS, typeOfPath } from "./config.js";
import { DISTRICTS, BY_SLUG, findDistrict, nearest, km } from "./districts.js";
import * as view from "./views.js";
import schema from "../schema.sql";
import {
  now, randomHex, hashPassword, checkPassword, sameText, sha256, bnNum, tooMany,
  PERSON, newCode, hashCode, OWNER, ADMIN, startSession, endSession, currentUser, isAdmin,
} from "./lib.js";

const HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "private, no-cache",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "content-security-policy":
    "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
};
const page = (body, status = 200, cookie) => new Response(body, { status, headers: { ...HEADERS, ...(cookie && { "set-cookie": cookie }) } });
const go = (to, cookie) => new Response(null, { status: 303, headers: { location: to, ...(cookie && { "set-cookie": cookie }) } });
const text = (body, status = 200, type = "text/plain") => new Response(body, { status, headers: { "content-type": `${type}; charset=utf-8` } });

// A listing the public can see: approved, and its plan has not run out
const LIVE = "l.status = 'approved' AND l.paid_until > unixepoch()";
const RANK = `CASE l.plan ${Object.entries(PLANS).map(([k, p]) => `WHEN '${k}' THEN ${p.rank}`).join(" ")} ELSE 0 END`;
const COLS = "l.*, (SELECT MIN(id) FROM photos WHERE listing_id = l.id) AS photo";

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

const inCountry = (lat, lng) => lat > 20.4 && lat < 26.8 && lng > 87.9 && lng < 92.8;

// "23.74, 90.37" or a full Google Maps link
function readLocation(s) {
  const m = s.match(/!3d(-?[\d.]+)!4d(-?[\d.]+)/) || s.match(/@(-?[\d.]+),(-?[\d.]+)/) || s.match(/(-?\d+\.\d+)\s*(?:,|%2C)\s*(-?\d+\.\d+)/i);
  if (!m) return null;
  const [lat, lng] = [+m[1], +m[2]];
  return inCountry(lat, lng) ? [lat, lng] : null;
}

function readListing(form) {
  const s = (k, max) => String(form.get(k) || "").normalize("NFC").trim().slice(0, max);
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
  const loc = v.loc ? readLocation(v.loc) : [null, null];
  if (!loc) return fail("লোকেশন পড়া যায়নি। 23.7465, 90.3760 এভাবে দুটি সংখ্যা দিন, অথবা খালি রাখুন।");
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

// Reads an uploaded picture; gives { error } with the answer to send when it is not one
async function readImage(req) {
  if (+req.headers.get("content-length") > 700000) return { error: text("ছবিটি বেশি বড়।", 413) };
  const data = await req.arrayBuffer();
  const mime = data.byteLength > 12 && imageType(new Uint8Array(data, 0, 12));
  if (!mime) return { error: text("এটা ছবি নয়।", 415) };
  if (data.byteLength > 700000) return { error: text("ছবিটি বেশি বড়।", 413) };
  return { mime, data };
}

/* ---------- public ---------- */

async function search(ctx) {
  const p = ctx.url.searchParams, db = ctx.db;
  const type = TYPES[p.get("type")] ? p.get("type") : "restaurant";
  const t = TYPES[type];
  const lat = parseFloat(p.get("lat")), lng = parseFloat(p.get("lng"));

  if (Number.isFinite(lat) && Number.isFinite(lng)) {
    if (!inCountry(lat, lng)) {
      return page(view.results(ctx, { type, list: [], heading: "আপনার লোকেশন বাংলাদেশের বাইরে দেখাচ্ছে" }));
    }
    const { results } = await db.prepare(
      `SELECT ${COLS} FROM listings l WHERE l.type = ? AND ${LIVE} AND l.lat BETWEEN ? AND ? AND l.lng BETWEEN ? AND ?
       ORDER BY (l.lat - ?) * (l.lat - ?) + (l.lng - ?) * (l.lng - ?) LIMIT 60`,
    ).bind(type, lat - 0.27, lat + 0.27, lng - 0.3, lng + 0.3, lat, lat, lng, lng).all();
    const list = results.map((l) => ({ ...l, km: km(lat, lng, l.lat, l.lng) })).filter((l) => l.km <= 30);
    // Sponsored places go first only when they really are near (10 km)
    const top = (l) => (l.plan === "max" && l.km <= 10 ? 0 : 1);
    list.sort((a, b) => top(a) - top(b) || a.km - b.km);
    if (!list.length) return go(`/${t.path}/${nearest(lat, lng).slug}`);
    return page(view.results(ctx, { type, list, heading: `আপনার কাছের ${t.bn}`, near: { lat, lng } }));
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
  const { results } = await db.prepare(
    `SELECT ${COLS} FROM listings l WHERE l.type = ? AND ${LIVE} AND (? IS NULL OR l.district = ?)
     AND (l.area LIKE ? ESCAPE '\\' OR l.address LIKE ? ESCAPE '\\' OR l.name LIKE ? ESCAPE '\\')
     ORDER BY ${RANK} DESC, l.id DESC LIMIT 60`,
  ).bind(type, inside?.slug ?? null, inside?.slug ?? null, like, like, like).all();
  return page(view.results(ctx, { type, list: results, heading: `“${q}” এলাকার ${t.bn}`, q }));
}

async function districtPage(ctx, type, district) {
  const tag = TYPES[type].tags.find((t) => t === ctx.url.searchParams.get("tag")) || "";
  const max = parseInt(ctx.url.searchParams.get("max"), 10) || 0;
  const { results } = await ctx.db.prepare(
    `SELECT ${COLS} FROM listings l WHERE l.type = ? AND l.district = ? AND ${LIVE}
     AND (? = '' OR '|' || l.tags || '|' LIKE '%|' || ? || '|%') AND (? = 0 OR l.price <= ?)
     ORDER BY ${RANK} DESC, l.id DESC LIMIT 100`,
  ).bind(type, district.slug, tag, tag, max, max).all();
  return page(view.results(ctx, { type, list: results, district, heading: `${district.bn} জেলার ${TYPES[type].bn}`, q: district.bn, filter: { tag, max } }));
}

const HAS = "'|' || l.tags || '|' LIKE '%|' || ? || '|%'";

async function foodPage(ctx, food) {
  const { results } = await ctx.db.prepare(`SELECT ${COLS} FROM listings l WHERE l.type = 'restaurant' AND ${LIVE} AND ${HAS} ORDER BY ${RANK} DESC, l.id DESC LIMIT 100`).bind(food.tag).all();
  return page(view.results(ctx, { type: "restaurant", list: results, food, heading: `${food.name}: কোথায় খাবেন` }));
}

const firstOf = async (db, type) => (await db.prepare(`SELECT ${COLS} FROM listings l WHERE l.type = ? AND ${LIVE} ORDER BY ${RANK} DESC, l.id DESC LIMIT 12`).bind(type).all()).results;

async function foodCounts(db) {
  const row = await db.prepare(`SELECT ${FOODS.map((f, i) => `SUM(${HAS}) AS n${i}`).join(", ")} FROM listings l WHERE l.type = 'restaurant' AND ${LIVE}`).bind(...FOODS.map((f) => f.tag)).first();
  return Object.fromEntries(FOODS.map((f, i) => [f.tag, row[`n${i}`] || 0]));
}

async function placePage(ctx, slug) {
  const l = await ctx.db.prepare("SELECT l.*, u.handle, u.business FROM listings l LEFT JOIN users u ON u.id = l.user_id WHERE l.slug = ?").bind(slug).first();
  if (!l) return page(view.notFound(ctx), 404);
  const live = l.status === "approved" && l.paid_until > now();
  if (!live && !(ctx.user && ctx.user.id === l.user_id) && !(await isAdmin(ctx.req, ctx.db))) {
    // When a plan runs out the address stays, so an old link still leads somewhere
    if (l.status === "approved" && l.paid_until) return page(view.restingPlace(ctx, l));
    return page(view.notFound(ctx), 404);
  }
  const { results } = await ctx.db.prepare("SELECT id FROM photos WHERE listing_id = ? ORDER BY id").bind(l.id).all();
  const saved = ctx.user && await ctx.db.prepare("SELECT 1 FROM saved WHERE user_id = ? AND listing_id = ?").bind(ctx.user.id, l.id).first();
  // After a move to a smaller plan only that plan's number of photos is shown
  return page(view.place(ctx, l, results.slice(0, PLANS[l.plan]?.photos ?? PLANS.max.photos), !live, !!saved));
}

async function image(ctx, id) {
  const cache = caches.default;
  const hit = await cache.match(ctx.req);
  if (hit) return hit;
  const row = await ctx.db.prepare("SELECT mime, data FROM photos WHERE id = ?").bind(id).first();
  if (!row) return text("Not found", 404);
  const res = new Response(new Uint8Array(row.data), {
    headers: { "content-type": row.mime, "cache-control": "public, max-age=604800", "x-content-type-options": "nosniff" },
  });
  ctx.wait(cache.put(ctx.req, res.clone()));
  return res;
}

// A business shows its pictures to everyone, a customer's pictures are for that customer alone
async function profilePicture(ctx, id) {
  const row = await ctx.db.prepare("SELECT p.mime, p.data, p.user_id, u.role FROM pictures p JOIN users u ON u.id = p.user_id WHERE p.id = ?").bind(id).first();
  const open = row?.role === "business";
  if (!row || (!open && (await currentUser(ctx.req, ctx.db))?.id !== row.user_id)) return text("Not found", 404);
  return new Response(new Uint8Array(row.data), {
    headers: { "content-type": row.mime, "cache-control": `${open ? "public" : "private"}, max-age=86400`, "x-content-type-options": "nosniff" },
  });
}

async function businessPage(ctx, handle) {
  const u = await ctx.db.prepare(`SELECT ${PERSON} FROM users u WHERE u.handle = ? AND u.role = 'business'`).bind(handle).first();
  if (!u) return page(view.notFound(ctx), 404);
  const { results } = await ctx.db.prepare(`SELECT ${COLS} FROM listings l WHERE l.user_id = ? AND ${LIVE} ORDER BY ${RANK} DESC, l.id DESC LIMIT 60`).bind(u.id).all();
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
  const { id, kind } = await ctx.req.json().catch(() => ({}));
  const col = { view: "views", contact: "contacts" }[kind];
  if (col && Number.isInteger(id)) {
    // Same visitor, same place, same day counts once. The address is only kept as a one-day hash.
    const key = "hit:" + (await sha256([ctx.ip, id, kind, Math.floor(now() / 86400)].join("|")));
    if (!(await tooMany(ctx.db, key, 1, 86400))) {
      await ctx.db.prepare(`UPDATE listings SET ${col} = ${col} + 1 WHERE id = ?`).bind(id).run();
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
const words = (f, k, max = 80) => String(f.get(k) || "").trim().slice(0, max);

async function signup(ctx, role) {
  const f = await ctx.req.formData();
  const v = { business: words(f, "business"), name: words(f, "name"), email: words(f, "email", 120).toLowerCase(), phone: words(f, "phone", 30), next: safeNext(f.get("next")) };
  const password = String(f.get("password") || ""), pro = role === "business";
  const bad = (e, status = 422) => page(view.signup(ctx, role, v, e), status);
  const phone = pro ? mobile(v.phone) : "";
  if (pro && !v.business) return bad("ব্যবসা বা প্রতিষ্ঠানের নাম লিখুন।");
  if (!v.name) return bad("আপনার নাম লিখুন।");
  if (!isEmail(v.email)) return bad("ইমেইল ঠিক নেই।");
  if (phone === null) return bad("মোবাইল নম্বর ঠিক নেই। যেমন: 01712345678");
  if (password.length < 8 || password.length > 100) return bad("পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের দিন।");
  if (await tooMany(ctx.db, `signup:${ctx.ip}`, 10, 3600)) return bad("অনেকবার চেষ্টা হয়েছে। এক ঘণ্টা পর আবার করুন।", 429);
  const code = newCode();
  const row = await ctx.db.prepare("INSERT INTO users (role, email, name, phone, business, handle, recovery, pass, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (email) DO NOTHING RETURNING id")
    .bind(role, v.email, v.name, phone, pro ? v.business : "", pro ? makeHandle(v.business) : null, await hashCode(code), await hashPassword(password), now()).first();
  if (!row) return bad("এই ইমেইলে অ্যাকাউন্ট আছে। লগইন করুন।");
  ctx.user = { role };
  return page(view.codePage(ctx, code, pro ? "/dashboard/new" : v.next || "/account", "অ্যাকাউন্ট তৈরি হয়েছে"), 200, await startSession(ctx.req, ctx.db, OWNER, row.id));
}

// The recovery code stands in for a reset email. It works once: a new one is given each time.
async function forgot(ctx) {
  const f = await ctx.req.formData();
  const v = { email: words(f, "email", 120).toLowerCase(), code: words(f, "code", 30) }, password = String(f.get("password") || "");
  const bad = (e, status = 422) => page(view.forgot(ctx, v, e), status);
  if (password.length < 8 || password.length > 100) return bad("পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের দিন।");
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
  const f = await ctx.req.formData();
  const email = words(f, "email", 120).toLowerCase(), next = safeNext(f.get("next"));
  if (await tooMany(ctx.db, `login:${email}:${ctx.ip}`, 8, 900) || await tooMany(ctx.db, `login:${ctx.ip}`, 40, 900)) {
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

async function account(ctx, [action, kind, extra], post) {
  const { db, user, req } = ctx;
  if (!user) return go("/login");
  if (!post) {
    if (action === "edit" && !kind) return page(view.profileForm(ctx));
    if (action === "security" && !kind) return page(view.security(ctx));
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
    const { mime, data, error } = await readImage(req);
    if (error) return error;
    // REPLACE gives the new picture a new number, so no browser keeps showing the old one
    const row = await db.prepare("INSERT OR REPLACE INTO pictures (user_id, kind, mime, data) VALUES (?, ?, ?, ?) RETURNING id").bind(user.id, kind, mime, data).first();
    return text(`/pic/${row.id}`, 201);
  }
  if (kind) return page(view.notFound(ctx), 404);
  const f = await req.formData();

  // These three ask for the password again, so a phone left open is not enough
  if (["password", "email", "recovery"].includes(action)) {
    const bad = (e, status = 422) => page(view.security(ctx, "", e), status);
    if (await tooMany(db, `password:${user.id}`, 8, 900)) return bad("অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।", 429);
    const fresh = String(f.get("password") || ""), email = words(f, "email", 120).toLowerCase();
    if (action === "password" && (fresh.length < 8 || fresh.length > 100)) return bad("নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের দিন।");
    if (action === "email" && !isEmail(email)) return bad("নতুন ইমেইল ঠিক নেই।");
    const { pass } = await db.prepare("SELECT pass FROM users WHERE id = ?").bind(user.id).first();
    if (!(await checkPassword(String(f.get("old") || "").slice(0, 100), pass))) return bad("এখনকার পাসওয়ার্ড মেলেনি।");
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
  const on = (await ctx.req.formData()).get("on") === "1";
  await ctx.db.prepare(on ? "INSERT OR IGNORE INTO saved (user_id, listing_id, at) VALUES (?, ?, unixepoch())" : "DELETE FROM saved WHERE user_id = ? AND listing_id = ?")
    .bind(ctx.user.id, l.id).run();
  return go(`/place/${l.slug}`);
}

/* ---------- owner ---------- */

// The free months are only for a page with something real on it
const canHaveFree = (l) => !l.free && !l.paid_until;
async function missingForFree(db, l) {
  if (!canHaveFree(l)) return [];
  const { n } = await db.prepare("SELECT COUNT(*) AS n FROM photos WHERE listing_id = ?").bind(l.id).first();
  return [!n && "photo", !l.price && "price", l.lat == null && "place"].filter(Boolean);
}
// Counted from the day the page goes live: it does nothing until the business is approved, and only once
async function startFree(db, id) {
  const until = now() + FREE.days * 86400;
  const l = await db.prepare(
    "UPDATE listings SET free = 2, plan = ?, paid_until = ?, free_until = ? WHERE id = ? AND free = 1 AND status = 'approved' RETURNING phone, name",
  ).bind(FREE.plan, until, until, id).first();
  if (l) await db.prepare("INSERT INTO free_given (phone, name, at) VALUES (?, ?, ?)").bind(l.phone, l.name, now()).run();
}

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
    const { v, row, error } = readListing(await req.formData());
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
    const { v, row, error } = readListing(await req.formData());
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
      const { mime, data, error } = await readImage(req);
      if (error) return error;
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
    if (!post) return page(view.payPage(ctx, l, missing));
    if (photoId === "free") {
      if (!canHaveFree(l)) return page(view.payPage(ctx, l, missing, {}, "এই ব্যবসার ফ্রি সময় আগেই নেওয়া হয়েছে।"), 422);
      if (missing.length) return page(view.payPage(ctx, l, missing), 422);
      await db.prepare("UPDATE listings SET free = 1, updated_at = ? WHERE id = ? AND free = 0 AND paid_until = 0").bind(now(), l.id).run();
      await startFree(db, l.id);
      return go("/dashboard");
    }
    const f = await req.formData();
    const v = { plan: String(f.get("plan")), sender: String(f.get("sender") || "").slice(0, 30), trxid: String(f.get("trxid") || "").trim().toUpperCase().slice(0, 20) };
    const bad = (e) => page(view.payPage(ctx, l, missing, v, e), 422);
    if (!ctx.env.BKASH_NUMBER && !ctx.env.NAGAD_NUMBER) return bad("");
    if (!Object.hasOwn(PLANS, v.plan)) return bad("প্ল্যান বাছুন।");
    const sender = mobile(v.sender);
    if (!sender) return bad("যে নম্বর থেকে পাঠিয়েছেন সেটা ঠিক নেই।");
    if (!/^[A-Z0-9]{8,20}$/.test(v.trxid)) return bad("TrxID ঠিক নেই। SMS দেখে আবার লিখুন।");
    const { n } = await db.prepare("SELECT COUNT(*) AS n FROM payments WHERE listing_id = ? AND status = 'pending'").bind(l.id).first();
    if (n >= 3) return bad("আপনার আগের পেমেন্টগুলোর যাচাই বাকি। একটু অপেক্ষা করুন।");
    // A rejected TrxID may be sent again (after a typing mistake by the admin or a late transfer)
    const row = await db.prepare(
      `INSERT INTO payments (listing_id, user_id, plan, amount, sender, trxid, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (trxid) DO UPDATE SET listing_id = excluded.listing_id, user_id = excluded.user_id, plan = excluded.plan, amount = excluded.amount,
       sender = excluded.sender, status = 'pending', created_at = excluded.created_at WHERE payments.status = 'rejected' RETURNING id`,
    ).bind(l.id, user.id, v.plan, PLANS[v.plan].price, sender, v.trxid, now()).first();
    if (!row) return bad("এই TrxID আগেই জমা হয়েছে।");
    return go("/dashboard");
  }
  return page(view.notFound(ctx), 404);
}

/* ---------- admin ---------- */

async function approvePayment(db, id) {
  // Only the first click changes the row, so one payment can never add two months
  const p = await db.prepare("UPDATE payments SET status = 'approved' WHERE id = ? AND status = 'pending' RETURNING *").bind(id).first();
  if (!p) return "এই পেমেন্ট আগেই দেখা হয়েছে।";
  const l = p.listing_id && await db.prepare("SELECT plan, paid_until, free_until FROM listings WHERE id = ?").bind(p.listing_id).first();
  if (!l) return "পেমেন্ট অনুমোদিত, তবে ব্যবসাটি মালিক মুছে ফেলেছেন।";
  // Days left on another plan are worth what was paid for them. Free days cost nothing, so they stay only with the free plan
  const free = Math.max(0, l.free_until - now()), paid = Math.max(0, l.paid_until - now() - free), keep = p.plan === FREE.plan;
  const left = (keep ? free : 0) + paid * (l.plan ? PLANS[l.plan].price / PLANS[p.plan].price : 1);
  await db.prepare("UPDATE listings SET plan = ?, paid_until = ?, free_until = ?, free = CASE free WHEN 1 THEN 0 ELSE free END WHERE id = ?")
    .bind(p.plan, Math.round(now() + left + PLAN_DAYS * 86400), keep ? l.free_until : 0, p.listing_id).run();
  return "পেমেন্ট অনুমোদিত। প্ল্যান চালু হয়েছে।";
}

async function adminArea(ctx, parts, post) {
  const { db, req, env } = ctx;
  if (parts[0] === "login" && post) {
    if (!env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 12) return page(view.adminLogin(ctx, "ADMIN_PASSWORD সেট করা নেই, বা ১২ অক্ষরের কম। README দেখুন।"), 503);
    if (await tooMany(db, `admin:${ctx.ip}`, 8, 900)) return page(view.adminLogin(ctx, "অনেকবার চেষ্টা হয়েছে। ১৫ মিনিট পর আবার করুন।"), 429);
    const given = String((await req.formData()).get("password") || "");
    if (!sameText(await sha256(given), await sha256(env.ADMIN_PASSWORD))) return page(view.adminLogin(ctx, "পাসওয়ার্ড মেলেনি।"), 401);
    return go("/admin", await startSession(req, db, ADMIN, null));
  }
  if (!(await isAdmin(req, db))) return parts.length ? go("/admin") : page(view.adminLogin(ctx));
  let note = "";
  if (post) {
    const [what, id, action] = parts;
    if (what === "logout") return go("/admin", await endSession(req, db, ADMIN));
    if (what === "payment" && action === "approve") note = await approvePayment(db, +id);
    else if (what === "payment" && action === "reject") {
      await db.prepare("UPDATE payments SET status = 'rejected' WHERE id = ? AND status = 'pending'").bind(+id).run();
      note = "পেমেন্ট বাতিল করা হয়েছে।";
    } else if (what === "listing" && action === "approve") {
      await db.prepare("UPDATE listings SET status = 'approved', note = '' WHERE id = ?").bind(+id).run();
      await startFree(db, +id);
      note = "ব্যবসা অনুমোদিত। প্ল্যান চালু থাকলে এখনই দেখাবে।";
    } else if (what === "listing" && action === "more") {
      // Once for each business, and only while it is still in its free time
      const more = FREE.moreDays * 86400;
      const l = await db.prepare("UPDATE listings SET free = 3, free_until = free_until + ?, paid_until = paid_until + ? WHERE id = ? AND free = 2 AND free_until > ? RETURNING id").bind(more, more, +id, now()).first();
      note = l ? `আরও ${bnNum(FREE.moreDays)} দিন ফ্রি দেওয়া হয়েছে।` : "আর বাড়ানো যাবে না: আগেই বাড়ানো হয়েছে, বা ফ্রি সময় শেষ।";
    } else if (what === "listing" && action === "reject") {
      const why = String((await req.formData()).get("note") || "").slice(0, 200);
      await db.prepare("UPDATE listings SET status = 'rejected', note = ? WHERE id = ?").bind(why, +id).run();
      note = "ব্যবসা বন্ধ করা হয়েছে। মালিক কারণটা দেখতে পাবেন।";
    } else if (what === "reset") {
      const email = String((await req.formData()).get("email") || "").trim().toLowerCase();
      const fresh = randomHex(6);
      const u = await db.prepare("UPDATE users SET pass = ?, recovery = '' WHERE email = ? RETURNING id").bind(await hashPassword(fresh), email).first();
      if (u) await db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(u.id).run();
      note = u ? `নতুন পাসওয়ার্ড: ${fresh} (একবারই দেখাবে, মালিককে ফোনে জানান)` : "এই ইমেইলে কোনো অ্যাকাউন্ট নেই।";
    }
  } else if (parts.length) return go("/admin");

  const [pay, pend, rec, live, money, people, ending] = await db.batch([
    db.prepare("SELECT p.*, l.name FROM payments p LEFT JOIN listings l ON l.id = p.listing_id WHERE p.status = 'pending' ORDER BY p.id LIMIT 50"),
    db.prepare("SELECT l.*, (SELECT GROUP_CONCAT(name, ', ') FROM free_given g WHERE g.phone = l.phone) AS had FROM listings l WHERE status = 'pending' ORDER BY id LIMIT 50"),
    db.prepare("SELECT * FROM listings WHERE status = 'approved' AND demo = 0 ORDER BY updated_at DESC LIMIT 20"),
    db.prepare(`SELECT COUNT(*) AS n FROM listings l WHERE ${LIVE} AND l.demo = 0`),
    db.prepare("SELECT COALESCE(SUM(amount), 0) AS n FROM payments WHERE status = 'approved' AND created_at > ?").bind(now() - 30 * 86400),
    db.prepare("SELECT COUNT(*) FILTER (WHERE role = 'customer') AS customers, COUNT(*) FILTER (WHERE role = 'business') AS businesses FROM users"),
    db.prepare(`SELECT * FROM listings l WHERE ${LIVE} AND l.demo = 0 AND l.paid_until < ? ORDER BY l.paid_until LIMIT 50`).bind(now() + REMIND_DAYS * 86400),
  ]);
  return page(view.admin(ctx, { payments: pay.results, pending: pend.results, ending: ending.results, recent: rec.results, counts: { live: live.results[0].n, money: money.results[0].n, ...people.results[0] } }, note));
}

/* ---------- entry ---------- */

async function handle(req, env, exec) {
  const url = new URL(req.url), db = env.DB;
  const ctx = {
    req, env, db, url, user: null,
    origin: (env.SITE_URL || url.origin).replace(/\/+$/, ""),
    ip: req.headers.get("cf-connecting-ip") || "local",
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

  ctx.user = await currentUser(req, db);
  if (a === "admin") return adminArea(ctx, parts.slice(1), post);
  if (a === "dashboard") return owner(ctx, parts.slice(1), post);

  if (a === "account") return account(ctx, parts.slice(1), post);
  if (a === "business" && !post && parts.length === 2) return businessPage(ctx, b);
  if (a === "forgot" && parts.length === 1) return post ? forgot(ctx) : page(view.forgot(ctx));
  if (a === "save" && post && /^\d+$/.test(b || "")) return save(ctx, +b);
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
      const { results } = await db.prepare(`SELECT ${COLS} FROM listings l WHERE ${LIVE} AND l.plan = 'max' ORDER BY RANDOM() LIMIT 6`).all();
      const [counts, hotels] = await Promise.all([foodCounts(db), firstOf(db, "hotel")]);
      return page(view.home(ctx, results, counts, hotels));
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
    return page(view.typeIndex(ctx, type, await firstOf(db, type), type === "restaurant" && await foodCounts(db)));
  }
  if (type && !post && parts.length === 2 && Object.hasOwn(BY_SLUG, b)) return districtPage(ctx, type, BY_SLUG[b]);
  const food = a === "food" && !post && parts.length === 2 && FOODS.find((f) => f.slug === b);
  if (food) return foodPage(ctx, food);
  if (a === "place" && !post && parts.length === 2) return placePage(ctx, b);
  return page(view.notFound(ctx), 404);
}

// A new site starts with an empty database: the first visit makes the tables. Existing tables are left alone
let tables;
const makeTables = async (db) => {
  if (await db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'index' AND name = 'attempts_key'").first()) return;
  await db.batch(schema.replace(/^\s*--.*$/gm, "").split(";").filter((s) => s.trim()).map((s) => db.prepare(s)));
};

export default {
  async fetch(req, env, exec) {
    try {
      await (tables ||= makeTables(env.DB).catch((e) => { tables = null; throw e; }));
      return await handle(req, env, exec);
    } catch (e) {
      console.error(e);
      return text("একটা সমস্যা হয়েছে। একটু পর আবার চেষ্টা করুন।", 500);
    }
  },
};
