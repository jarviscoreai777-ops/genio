// What the page at / asks for and sends (home/app.js): accounts, the page of a business, posts, photos, likes and reviews.
// Everything comes and goes as JSON, photos as they are. Every rule that costs somebody something is decided here, never in the browser
import { PLANS, TYPES, NOTHING, START, SPOT, HOLD, CLIP, OFFER_HOURS, CONFIRM } from "./config.js";
import { BY_SLUG, km } from "./districts.js";
import { AREAS } from "./areas.js";
import { BEST, planNow, score } from "./order.js";
import {
  now, hashPassword, checkPassword, tooMany, Stop, readBody, clean, nameKey, dayStart, weekStart,
  newCode, hashCode, OWNER, startSession, endSession, currentUser,
} from "./lib.js";
import { ROBOT, isPerson, weakPassword, mailReady, maySend, sendCode, sendRecovery, sixDigits, waiting } from "./guard.js";
import { look, warn, askWarnings, warningsOf, warningText, shut } from "./look.js";
import { LIVE, COVER, mobile, inCountry, makeSlug, isEmail, noRoom, readImage, recount, liveById } from "./common.js";

// The kinds of food and stay on the first page, and their names in the database
export const TASTES = {
  restaurant: { biryani: "বিরিয়ানি", bangla: "বাংলা খাবার", kabab: "কাবাব", seafood: "সি-ফুড", chinese: "চাইনিজ", fast: "ফাস্ট ফুড", cafe: "ক্যাফে", sweet: "মিষ্টি ও ডেজার্ট" },
  hotel: { family: "ফ্যামিলি রুম", sea: "সমুদ্রের কাছে", hill: "পাহাড়ের দৃশ্য", pool: "সুইমিং পুল" },
};
const tastesOf = (l) => { const has = l.tags.split("|"); return Object.entries(TASTES[l.type]).filter(([, tag]) => has.includes(tag)).map(([id]) => id); };

// A no in both languages; field says which box of the form it is about
class No extends Stop {
  constructor(status, bn, en, field) { super(status, bn); Object.assign(this, { en, field }); }
}
const no = (bn, en, field, status = 422) => { throw new No(status, bn, en, field); };
const wait = () => no("অনেকবার চেষ্টা হয়েছে। একটু পর আবার করুন।", "Too many tries. Please wait a while.", "", 429);
export const json = (data, status = 200, cookie) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "private, no-store", "x-content-type-options": "nosniff", "cross-origin-resource-policy": "same-origin", ...(cookie && { "set-cookie": cookie }) },
});

async function readJson(req) {
  if (!/^application\/json\b/.test(req.headers.get("content-type") || "")) no("আবার চেষ্টা করুন।", "Please try again.", "", 415);
  try {
    const v = JSON.parse(new TextDecoder().decode(await readBody(req, 20000)));
    if (v && typeof v === "object" && !Array.isArray(v)) return v;
  } catch (e) { if (e instanceof Stop) throw e; }
  no("আবার চেষ্টা করুন।", "Please try again.", "", 400);
}
const idOf = (v) => (Number.isInteger(v) && v > 0 ? v : 0);

/* ---------- what a page may do ---------- */

export const planOf = (l) => PLANS[planNow(l)];
export const starting = (l) => !planOf(l) && l.start_until > now();
export const roomOf = (l) => planOf(l) || (starting(l) ? START : NOTHING);
export const offerNow = (l) => { const [a, b] = OFFER_HOURS[l.offer_at] || OFFER_HOURS[0], h = Math.floor(now() / 3600 + 6) % 24; return roomOf(l).offer && l.offer && h >= a && h < b ? l.offer : ""; };

/* ---------- the places and their news, for everybody ---------- */

const rateOf = (l) => (l.reviews ? Math.round((l.stars / l.reviews) * 10) / 10 : 0);
const offOf = (l) => (l.days_off ? l.days_off.split(",").map(Number) : undefined);
const areaOf = (l) => [l.area, l.area_en || l.area];
export async function places(db) {
  const [list, posts] = await db.batch([
    db.prepare(`SELECT l.id, l.slug, l.type, l.name, l.district, l.area, l.area_en, l.lat, l.lng, l.price, l.stars, l.reviews, l.opens, l.closes, l.days_off, l.tags, l.foods, l.plan, l.paid_until, l.start_until, l.offer, l.offer_at, l.demo,
      ${COVER} FROM listings l WHERE ${LIVE} ORDER BY ${BEST} LIMIT 3000`),
    db.prepare(`SELECT p.id, p.listing_id, p.title, p.text, p.photo, p.film, p.clip, p.at, p.likes FROM posts p JOIN listings l ON l.id = p.listing_id WHERE ${LIVE} AND p.at BETWEEN ? AND ? ORDER BY p.at DESC LIMIT 2000`).bind(now() - 30 * 86400, now()),
  ]);
  const news = new Map();
  for (const p of posts.results) { const l = news.get(p.listing_id) || []; if (l.length < 3) news.set(p.listing_id, [...l, postOf(p)]); }
  return list.results.map((l) => ({
    id: l.id, slug: l.slug, type: l.type, name: l.name, d: l.district, at: [l.lat, l.lng], area: areaOf(l), price: l.price || 0,
    rate: rateOf(l), n: l.reviews, score: Math.round(score(l) * 1000) / 1000,
    h: l.opens == null ? undefined : [l.opens, l.closes], off: offOf(l), likes: tastesOf(l), foods: l.foods ? l.foods.split("|") : undefined,
    img: l.photo || 0, plan: planNow(l) || undefined, offer: offerNow(l) || undefined, demo: l.demo || undefined, news: news.get(l.id),
  }));
}
const postOf = (p) => ({ id: p.id, at: p.at * 1000, title: p.title, text: p.text, photo: p.photo || 0, film: p.film || undefined, clip: p.clip || undefined, likes: p.likes });

// Everything about one place that the list does not hold
export async function detailsOf(db, id, who = 0) {
  const l = await db.prepare(`SELECT l.* FROM listings l WHERE l.id = ? AND ${LIVE}`).bind(id).first();
  if (!l) no("জায়গাটা আর নেই।", "This place is not here any more.", "", 404);
  const [posts, said] = await db.batch([
    db.prepare("SELECT * FROM posts WHERE listing_id = ? AND at <= ? ORDER BY at DESC LIMIT 50").bind(id, now()),
    db.prepare("SELECT r.id, r.stars, r.text, r.reply, r.at, u.name, r.user_id = ? AS mine FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.listing_id = ? AND r.hidden = '' AND r.held = 0 ORDER BY r.id DESC LIMIT 50").bind(who, id),
  ]);
  return {
    rate: rateOf(l), n: l.reviews, posts: posts.results.map(postOf),
    reviews: said.results.map((r) => ({ ...r, at: r.at * 1000 })), ...(roomOf(l).contact && l.phone && { call: l.phone, chat: l.whatsapp || (mobile(l.phone) ? l.phone : "") }),
  };
}

/* ---------- me ---------- */

const LAST = "SELECT * FROM listings WHERE user_id = ? ORDER BY id LIMIT 1"; // one account, one business
const mineOf = (db, user) => db.prepare(LAST).bind(user.id).first();

export async function meOf(db, user) {
  if (!user) return null;
  const [saved, likes, said, own] = await db.batch([
    db.prepare("SELECT listing_id AS id FROM saved WHERE user_id = ? ORDER BY at DESC LIMIT 500").bind(user.id),
    db.prepare("SELECT thing FROM likes WHERE user_id = ? LIMIT 2000").bind(user.id),
    db.prepare("SELECT listing_id AS id, stars, text, held, hidden FROM reviews WHERE user_id = ? LIMIT 500").bind(user.id),
    db.prepare(LAST).bind(user.id),
  ]);
  const me = {
    role: user.role, name: user.name, email: user.email, confirm: user.confirm ? true : undefined, photo: user.face ? `/pic/${user.face}` : "",
    saved: saved.results.map((x) => x.id), likes: likes.results.map((x) => x.thing), reviews: Object.fromEntries(said.results.map(({ id, ...r }) => [id, r])),
  };
  const l = own.results[0];
  if (user.role !== "business" || !l) return me;
  const [posts, paid, { results: had }] = await db.batch([
    db.prepare("SELECT * FROM posts WHERE listing_id = ? ORDER BY at DESC LIMIT 100").bind(l.id),
    db.prepare("SELECT created_at, plan, months, amount FROM payments WHERE listing_id = ? AND status = 'approved' ORDER BY id DESC LIMIT 24").bind(l.id),
    askWarnings(db, l.id),
  ]);
  const asks = l.asks ? JSON.parse(l.asks) : null, [wants, months] = l.wants.split(" ");
  return {
    ...me, id: l.id, slug: l.slug, shop: l.name, kind: l.type, foods: l.foods ? l.foods.split("|") : [], tastes: tastesOf(l), phone: l.phone.replace(/^88/, ""), price: l.price || "",
    h: l.opens == null ? null : [l.opens, l.closes], off: offOf(l) || [], status: l.status, note: l.note, warned: had.length && (shut(had.length) || had[0].at > now() - 7 * 86400) ? warningText(had) : null, asks: asks && Object.keys(asks),
    spot: l.lat == null ? null : { at: [l.lat, l.lng], acc: l.acc, town: l.district, near: areaOf(l) }, spotAt: l.spot_at * 1000,
    plan: l.paid_until ? l.plan : null, until: l.paid_until * 1000, start: l.start_until * 1000, wants: wants && { plan: wants, months: +months },
    bills: paid.results.map((b) => ({ at: b.created_at * 1000, plan: b.plan, months: b.months, amount: b.amount })),
    offer: l.offer, offerAt: l.offer_at, posts: posts.results.map((p) => ({ ...postOf(p), made: p.made * 1000, seen: p.seen })), postedAt: l.posted_at * 1000,
  };
}

/* ---------- opening an account and coming back ---------- */

const NAMES = { name: ["নাম লিখুন।", "Write the name."], shop: ["ব্যবসার নাম লিখুন।", "Write the name of the business."] };
const TAKEN = ["এই নাম আরেকজন ব্যবহার করছেন।", "Somebody else uses this name."];
const holder = async (db, key) => (await db.prepare("SELECT user_id FROM names WHERE key = ?").bind(key).first())?.user_id;
function readName(v, field) {
  const name = clean(v[field], 60);
  if (!nameKey(name)) no(...NAMES[field], field);
  return name;
}
// The rest of what a business tells about itself
function readShop(v) {
  const type = Object.hasOwn(TYPES, v.kind) ? v.kind : no("রেস্টুরেন্ট না হোটেল, বাছুন।", "Choose restaurant or hotel.", "kind"), phone = mobile(v.phone);
  if (!phone) no("মোবাইল নম্বর ঠিক নেই। যেমন: 01712345678", "The mobile number is not right. For example: 01712345678", "phone");
  const price = v.price === "" || v.price == null ? null : Number(v.price);
  if (price !== null && !(Number.isInteger(price) && price > 0 && price <= 1000000)) no("দাম শুধু সংখ্যায় লিখুন।", "Write the price in digits only.", "price");
  const list = (x) => (Array.isArray(x) ? x.map((t) => clean(t, 40).replace(/\|/g, " ")).filter(Boolean) : []);
  const foods = type === "restaurant" ? [...new Set(list(v.foods))].slice(0, 40).join("|") : "", tags = list(v.tastes).filter((t) => Object.hasOwn(TASTES[type], t)).map((t) => TASTES[type][t]).join("|");
  return { type, phone, price, foods, tags };
}
const newShop = (db, email, shop, name) => db.prepare(
  `INSERT INTO listings (user_id, type, slug, name, district, area, address, phone, whatsapp, about, tags, price, foods, created_at, updated_at)
   SELECT id, ?2, ?3, ?4, '', '', '', ?5, ?5, '', ?6, ?7, ?8, ?9, ?9 FROM users WHERE email = ?1`,
).bind(email, shop.type, makeSlug(name, shop.type, "bd"), name, shop.phone, shop.tags, shop.price, shop.foods, now());
const holdName = (db, email, kind, name) => db.prepare("INSERT INTO names (key, user_id, kind) SELECT ?, id, ? FROM users WHERE email = ?").bind(nameKey(name), kind, email);
// A batch is all or nothing, so of two people who send the same name in one moment only one gets it
const together = (db, all) => db.batch(all).catch((e) => { if (/UNIQUE/.test(e.message)) no("নাম বা ইমেইলটা এইমাত্র আরেকজন নিয়েছেন। আরেকটা দিন।", "Somebody else has just taken this name or email. Use another one."); throw e; });

async function join(ctx) {
  const { db, req } = ctx, v = await readJson(req);
  if (ctx.user) no("আপনি লগইন করা আছেন।", "You are signed in.");
  const pro = v.role === "business", name = readName(v, "name"), shopName = pro ? readName(v, "shop") : "", shop = pro && readShop(v);
  const email = clean(v.email, 120).toLowerCase(), password = String(v.password ?? "");
  if (!isEmail(email)) no("ইমেইল ঠিক নেই।", "The email is not right.", "email");
  if (v.agree !== true) no("নিয়ম ও গোপনীয়তার ঘরে টিক দিন।", "Tick that you agree to the rules and privacy.", "agree");
  if (pro && nameKey(name) === nameKey(shopName)) no("নিজের নাম আর ব্যবসার নাম আলাদা দিন।", "Your own name and the name of the business must differ.", "shop");
  for (const [field, t] of [["name", name], ["shop", shopName]]) if (t && await holder(db, nameKey(t))) no(...TAKEN, field);
  // Generous, because thousands of phones can share one address with their mobile company
  if (await tooMany(db, `signup:${ctx.ip}`, 30, 3600)) wait();
  const weak = await weakPassword(password, email);
  if (weak) no(...weak, "password");
  if (!(await isPerson(ctx, v.proof, "join"))) no(...ROBOT, "all", 403);
  if (await db.prepare("SELECT 1 FROM users WHERE email = ?").bind(email).first()) no("এই ইমেইলে অ্যাকাউন্ট আছে। লগইন করুন।", "This email has an account. Sign in instead.", "email");
  const code = newCode(), digits = sixDigits(), confirm = mailReady(ctx.env) ? await waiting("new", digits) : "";
  await together(db, [
    db.prepare("INSERT INTO users (role, email, name, phone, business, recovery, pass, confirm, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(pro ? "business" : "customer", email, name, pro ? shop.phone : "", shopName, await hashCode(code), await hashPassword(password), confirm, now()),
    holdName(db, email, "name", name), ...(pro ? [holdName(db, email, "shop", shopName), newShop(db, email, shop, shopName)] : []),
  ]);
  const { id } = await db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
  if (confirm && await maySend(db, email)) ctx.wait(sendCode(ctx.env, email, digits));
  // Where the email is confirmed first, the recovery code comes after that
  return json({ code: confirm ? undefined : code, me: await meOf(db, { id, role: pro ? "business" : "customer", name, email, confirm }) }, 201, await startSession(req, db, OWNER, id));
}

async function login(ctx) {
  const { db, req } = ctx, v = await readJson(req), email = clean(v.email, 120).toLowerCase();
  // The third count is for one account being guessed at from many addresses
  if (await tooMany(db, `login:${email}:${ctx.ip}`, 8, 900) || await tooMany(db, `login:${ctx.ip}`, 100, 900) || await tooMany(db, `login:${email}`, 50, 3600)) wait();
  if (!(await isPerson(ctx, v.proof, "login"))) no(...ROBOT, "all", 403);
  const u = await db.prepare("SELECT id, role, name, email, pass, confirm, (SELECT id FROM pictures WHERE user_id = users.id AND kind = 'face') AS face FROM users WHERE email = ?").bind(email).first();
  // An unknown email takes the same time as a wrong password
  const ok = await checkPassword(String(v.password ?? "").slice(0, 100), u?.pass ?? `${"0".repeat(32)}:x`);
  if (!u || !ok) no("ইমেইল বা পাসওয়ার্ড মেলেনি।", "The email or the password is wrong.", "password", 401);
  if (!mailReady(ctx.env)) u.confirm = "";
  return json({ me: await meOf(db, u) }, 200, await startSession(req, db, OWNER, u.id));
}

// The code from the mail, or the wish for a new one. An address that somebody typed wrongly is changed on the page for email and password
async function confirm(ctx, again) {
  const { db, user, env } = ctx, [kind, until, hash] = user.confirm.split("|");
  if (!kind) return;
  if (again) {
    if (!(await maySend(db, user.email))) wait();
    const code = sixDigits();
    await db.prepare("UPDATE users SET confirm = ? WHERE id = ?").bind(await waiting(kind, code), user.id).run();
    if (!(await sendCode(env, user.email, code))) no("ইমেইলটা পাঠানো যায়নি। একটু পর আবার চেষ্টা করুন।", "The mail could not be sent. Please try again later.", "code", 503);
    return;
  }
  const v = await readJson(ctx.req);
  if (await tooMany(db, `confirm:${user.id}`, CONFIRM.tries, 3600)) wait();
  const digits = clean(v.code, 20).replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)).replace(/\D/g, "");
  if (+until < now()) no("কোডটার সময় শেষ। নতুন কোড নিন।", "This code is too old. Get a new one.", "code");
  if (await hashCode(digits) !== hash) no("কোড মেলেনি।", "The code is not right.", "code");
  // Now it is sure whose mailbox this is: the recovery code is shown and goes there too. One that was sent to an address before ends here
  const code = newCode();
  if (!(await db.prepare("UPDATE users SET confirm = '', recovery = ? WHERE id = ? AND confirm = ? RETURNING id").bind(await hashCode(code), user.id, user.confirm).first())) return;
  ctx.wait(sendRecovery(env, user.email, code));
  return { code };
}

// Is a name free? If not, a person gets three that are
async function free(ctx) {
  const t = clean(ctx.url.searchParams.get("t"), 60), key = nameKey(t);
  if (await tooMany(ctx.db, `names:${ctx.ip}`, 300, 600)) wait();
  const who = key && await holder(ctx.db, key);
  if (!who || who === ctx.user?.id) return json({ taken: false });
  const bn = /[\u0980-\u09FF]/.test(t), more = Array.from({ length: 30 }, (_, i) => `${t} ${bn ? (i + 2).toLocaleString("bn-BD") : i + 2}`);
  const { results } = await ctx.db.prepare("SELECT key FROM names WHERE key IN (SELECT value FROM json_each(?))").bind(JSON.stringify(more.map(nameKey))).all(), used = new Set(results.map((r) => r.key));
  return json({ taken: true, free: more.filter((x) => !used.has(nameKey(x))).slice(0, 3) });
}

/* ---------- my account ---------- */

// A customer changes the name or becomes a business; a business changes what it tells about itself. Once the page is live, a new name or
// phone number waits for the admin: people know and call the old one
async function profile(ctx) {
  const { db, user } = ctx, v = await readJson(ctx.req), name = readName(v, "name"), pro = v.role === "business" || user.role === "business";
  const l = pro && await mineOf(db, user), live = l && l.status === "approved";
  if (live) v.kind = l.type; // a restaurant does not turn into a hotel under its reviews
  const shopName = pro ? readName(v, "shop") : "", shop = pro && readShop(v);
  if (pro && nameKey(name) === nameKey(shopName)) no("নিজের নাম আর ব্যবসার নাম আলাদা দিন।", "Your own name and the name of the business must differ.", "shop");
  for (const [field, t] of [["name", name], ["shop", shopName]]) if (t && ![undefined, user.id].includes(await holder(db, nameKey(t)))) no(...TAKEN, field);
  if (await tooMany(db, `profile:${user.id}`, 30, 3600)) wait();
  const drop = (kind) => db.prepare("DELETE FROM names WHERE user_id = ? AND kind = ?").bind(user.id, kind), todo = [];
  const asks = live && l.asks ? JSON.parse(l.asks) : {};
  if (live) for (const [k, is, wanted] of [["shop", l.name, shopName], ["phone", l.phone, shop.phone]]) if (is === wanted) delete asks[k]; else asks[k] = wanted;
  const shown = live ? l.name : shopName, phone = live ? l.phone : pro ? shop.phone : "";
  todo.push(db.prepare("UPDATE users SET role = ?, name = ?, business = ?, phone = ? WHERE id = ?").bind(pro ? "business" : "customer", name, shown, phone, user.id), drop("name"));
  if (pro) todo.push(drop("shop"));
  todo.push(holdName(db, user.email, "name", name));
  if (pro) todo.push(holdName(db, user.email, "shop", shown));
  if (l) todo.push(db.prepare(
    `UPDATE listings SET type = ?, name = ?, phone = ?, whatsapp = ?, tags = ?, price = ?, foods = ?, asks = ?, status = CASE status WHEN 'rejected' THEN 'pending' ELSE status END, updated_at = ? WHERE id = ?`,
  ).bind(shop.type, shown, phone, live ? l.whatsapp : phone, shop.tags, shop.price, shop.foods, Object.keys(asks).length ? JSON.stringify(asks) : "", now(), l.id));
  else if (pro) todo.push(newShop(db, user.email, shop, shopName), db.prepare("DELETE FROM reviews WHERE user_id = ? AND held = 1").bind(user.id));
  await together(db, todo);
}

async function face(ctx, off) {
  const { db, user } = ctx;
  if (off) return db.prepare("DELETE FROM pictures WHERE user_id = ? AND kind = 'face'").bind(user.id).run();
  if (await tooMany(db, `pic:${user.id}`, 30, 3600)) wait();
  await full(ctx);
  const { mime, data } = await readImage(ctx.req);
  // REPLACE gives the new picture a new number, so no browser keeps showing the old one
  await db.prepare("INSERT OR REPLACE INTO pictures (user_id, kind, mime, data) VALUES (?, 'face', ?, ?)").bind(user.id, mime, data).run();
}
const full = async (ctx) => { if (await noRoom(ctx)) no("এখন নতুন ছবি নেওয়া যাচ্ছে না। পরে আবার চেষ্টা করুন।", "No new photos can be taken just now. Please try later.", "", 507); };

/* ---------- my business ---------- */

// The phone of the owner says where the business stands. Saved once, it stays for 30 days; further than a walk away, the admin has a look first
async function spot(ctx, l) {
  const v = await readJson(ctx.req), [lat, lng] = Array.isArray(v.at) ? v.at.map(Number) : [], acc = Math.round(+v.acc), town = Object.hasOwn(BY_SLUG, v.town) && BY_SLUG[v.town];
  if (![lat, lng].every(Number.isFinite) || !inCountry(lat, lng) || !town || km(lat, lng, town.lat, town.lng) > 130) no("লোকেশন পড়া যায়নি। আবার নিন।", "The location could not be read. Take it again.");
  if (!(acc >= 0 && acc <= SPOT.rough)) no("লোকেশনটা যথেষ্ট ঠিক নয়। দরজার বাইরে গিয়ে আবার নিন।", "The location is not exact enough. Take it again outside the door.");
  if (l.spot_at && now() < l.spot_at + SPOT.days * 86400) no("লোকেশন ৩০ দিনে একবার বদলানো যায়।", "The location can be changed once in 30 days.", "", 409);
  // The area is one that the map knows, else the district alone: what is written there stands on public pages and in their addresses
  const near = Array.isArray(v.near) ? v.near.map((t) => clean(t, 60)) : [], { bn: area, en: area_en } = AREAS[town.slug].find((a) => a.bn === near[0] && a.en === near[1]) || town, live = l.status === "approved";
  if (live && km(lat, lng, l.lat, l.lng) > SPOT.kmAsks) {
    const asks = JSON.stringify({ ...(l.asks && JSON.parse(l.asks)), spot: [lat, lng, acc, town.slug, area, area_en] });
    return ctx.db.prepare("UPDATE listings SET asks = ?, updated_at = ? WHERE id = ?").bind(asks, now(), l.id).run();
  }
  // The address of the page gets its district with the first location; after that links must keep working
  await ctx.db.prepare("UPDATE listings SET lat = ?, lng = ?, acc = ?, district = ?, area = ?, area_en = ?, spot_at = ?, slug = CASE spot_at WHEN 0 THEN ? ELSE slug END, updated_at = ? WHERE id = ?")
    .bind(lat, lng, Math.max(1, acc), town.slug, area, area_en, now(), makeSlug(l.name, l.type, town.slug), now(), l.id).run();
}

const FILM = "(film != '' OR clip IS NOT NULL)", PIC = `(photo IS NOT NULL AND NOT ${FILM})`;
// What the posts of a business hold already: photos of this week, and videos. A post that is taken away gives its place back
const heldBy = (db, id) => db.prepare(`SELECT COUNT(CASE WHEN ${PIC} AND made >= ? THEN 1 END) AS pics, COUNT(CASE WHEN ${FILM} THEN 1 END) AS films FROM posts WHERE listing_id = ?`).bind(weekStart(), id).first();
const noPhoto = () => no("এই সপ্তাহের ছবি শেষ। শনিবার আবার দিতে পারবেন।", "This week's photos are used. New ones on Saturday.", "photo", 409);
const noFilm = () => no("আপনার প্ল্যানে আর ভিডিও দেওয়া যাবে না।", "Your plan holds no more videos.", "film", 409);

// The photo of a post that is being written. ?film: it stands before a video, so it takes no place of the week
async function photo(ctx, l) {
  const { db, user } = ctx, { week } = roomOf(l);
  if (await tooMany(db, `photo:${user.id}`, 60, 3600)) wait();
  await full(ctx);
  const had = await warningsOf(db, l.id);
  if (shut(had.length)) no(...warningText(had), "shut", 403);
  if (week && !ctx.url.searchParams.has("film") && (await heldBy(db, l.id)).pics >= week) noPhoto();
  const { mime, data } = await readImage(ctx.req), saw = await look(ctx.env, mime, data);
  if (saw) no(...await warn(db, l.id, saw), "warned");
  // Counted and saved in one statement, so that several at once cannot pass what one page may send in a day
  const row = await db.prepare("INSERT INTO photos (listing_id, mime, data, at, checked) SELECT ?1, ?2, ?3, ?4, ?5 WHERE (SELECT COUNT(*) FROM photos WHERE listing_id = ?1 AND at > ?4 - 86400) < 60 RETURNING id")
    .bind(l.id, mime, data, now(), +(saw === "")).first();
  if (!row) wait();
  return { id: row.id };
}

// A video from the phone comes in two parts: six moments of it in one picture, which a program looks at, and with the number that
// it got then the file. Nobody but its owner sees it before a post holds it
const isFilm = (b) => String.fromCharCode(...b.slice(4, 8)) === "ftyp" ? "video/mp4" : b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3 ? "video/webm" : null;
async function clip(ctx, l) {
  const { db, user, env, req } = ctx, part = ctx.url.searchParams.get("part"), id = idOf(Number(part));
  if (part) {
    if (!(await db.prepare("SELECT 1 FROM clips WHERE id = ? AND listing_id = ? AND size = 0").bind(id, l.id).first())) no("ভিডিওটা আবার দিন।", "Add the video again.", "clip", 409);
    const data = await readBody(req, CLIP.mb * 1e6, "ভিডিওটা বেশি বড়।"), mime = data.byteLength > 1000 && isFilm(new Uint8Array(data, 0, 12));
    if (!mime) no("এটা ভিডিও নয়।", "This is not a video.", "clip", 415);
    await env.FILMS.put(`${id}`, data);
    await db.prepare("UPDATE clips SET mime = ?, size = ? WHERE id = ?").bind(mime, data.byteLength, id).run();
    return { id };
  }
  if (await tooMany(db, `clip:${user.id}`, 15, 3600)) wait();
  await full(ctx);
  const { sum, own } = await db.prepare("SELECT TOTAL(size) AS sum, TOTAL(CASE WHEN listing_id = ? THEN size END) AS own FROM clips").bind(l.id).first();
  if (own > CLIP.each * 1e6) no("আপনার ভিডিওর জায়গা ভরে গেছে। পুরোনো একটা মুছুন, বা YouTube বা Facebook-এর লিংক দিন।", "Your room for videos is full. Drop an old one, or give a link of YouTube or Facebook.", "clip", 409);
  if (sum > (+env.MAX_FILM_MB || CLIP.room) * 1e6) no("এখন নতুন ভিডিও নেওয়া যাচ্ছে না। YouTube বা Facebook-এর লিংক দিন।", "No new videos can be taken just now. Give a link of YouTube or Facebook.", "clip", 507);
  const had = await warningsOf(db, l.id);
  if (shut(had.length)) no(...warningText(had), "shut", 403);
  if ((await heldBy(db, l.id)).films >= roomOf(l).videos) noFilm();
  const { mime, data } = await readImage(req), saw = await look(env, mime, data);
  if (saw) no(...await warn(db, l.id, saw), "warned");
  return db.prepare("INSERT INTO clips (listing_id, sheet, at, checked) VALUES (?, ?, ?, ?) RETURNING id").bind(l.id, data, now(), +(saw === "")).first();
}

const FILMS = /^(www\.|m\.|web\.)?(youtube\.com|youtu\.be|facebook\.com|fb\.watch)$/;
function readFilm(href) {
  const t = clean(href, 300);
  let u;
  if (!t) return "";
  try { u = new URL(t); } catch { /* said below */ }
  if (!u || u.protocol !== "https:" || u.username || u.port || !FILMS.test(u.hostname) || u.pathname.length < 2) no("YouTube বা Facebook ভিডিওর লিংক দিন।", "Give the link of a YouTube or Facebook video.", "film");
  return u.href;
}

// Without a plan one post a day, but not in the first days; the row of the business remembers it, so that taking a post away does not give a second one
async function post(ctx, l) {
  const { db } = ctx, v = await readJson(ctx.req), plan = planOf(l), title = clean(v.title, 80), said = clean(v.text, 500), pic = idOf(v.photo), reel = idOf(v.clip), film = reel ? "" : readFilm(v.film), { week, videos } = roomOf(l), t = now();
  if (!title && !pic && !film && !reel) no("একটা শিরোনাম লিখুন, ছবি বা ভিডিও দিন।", "Write a title, or add a photo or a video.", "title");
  if (pic && !(await db.prepare("SELECT 1 FROM photos WHERE id = ? AND listing_id = ? AND NOT EXISTS (SELECT 1 FROM posts WHERE photo = photos.id)").bind(pic, l.id).first())) no("ছবিটা আবার দিন।", "Add the photo again.", "title");
  if (reel && !(await db.prepare("SELECT 1 FROM clips WHERE id = ? AND listing_id = ? AND size > 0 AND NOT EXISTS (SELECT 1 FROM posts WHERE clip = clips.id)").bind(reel, l.id).first())) no("ভিডিওটা আবার দিন।", "Add the video again.", "clip");
  let at = Math.floor(+v.when / 1000) || 0;
  if (at <= t + 60) at = t;
  else if (!plan?.later || at > t + 8 * 86400) no("পরে দেখানোর সময়টা ঠিক নেই।", "This time for later is not possible.", "when");
  const { pics, films } = await heldBy(db, l.id);
  const moves = !!(film || reel);
  if (moves) { if (films >= videos) noFilm(); } else if (pic && pics >= week) noPhoto();
  const may = await db.prepare("UPDATE listings SET posted_at = ?1, updated_at = ?1 WHERE id = ?2 AND (?3 OR posted_at < ?4) RETURNING id").bind(t, l.id, +!!week, dayStart(t)).first();
  if (!may) no("আজকের ফ্রি পোস্ট হয়ে গেছে। কাল আবার দিন।", "Today's free post is used. Come back tomorrow.", "", 409);
  if (await tooMany(db, `post:${l.id}`, 40, 86400)) wait();
  // Counted once more while saving, so that several at once cannot pass the limits
  const { meta } = await db.prepare(`INSERT INTO posts (listing_id, title, text, photo, film, clip, at, made) SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8
    WHERE (SELECT COUNT(*) FROM posts WHERE listing_id = ?1 AND ${moves ? FILM : `${PIC} AND made >= ?9`}) < ?10`)
    .bind(l.id, title, said, pic || null, film, reel || null, at, t, moves ? 0 : weekStart(), moves ? Math.min(1e6, videos) : (pic && week) || 1e6).run();
  if (!meta.changes) wait();
}
// A post goes with its photo and its likes
export const dropPost = (db, id, listing) => db.batch([
  db.prepare("DELETE FROM likes WHERE thing = ?1 AND EXISTS (SELECT 1 FROM posts WHERE id = ?2 AND listing_id = ?3)").bind(`n${id}`, id, listing),
  db.prepare("DELETE FROM photos WHERE id = (SELECT photo FROM posts WHERE id = ? AND listing_id = ?)").bind(id, listing),
  db.prepare("DELETE FROM posts WHERE id = ? AND listing_id = ?").bind(id, listing),
]);

async function offer(ctx, l) {
  const v = await readJson(ctx.req), said = clean(v.text, 60), at = Object.hasOwn(OFFER_HOURS, v.at) ? +v.at : 0;
  if (said && !roomOf(l).offer) no("অফার দেখাতে Pro বা Max লাগে।", "An offer needs Pro or Max.", "", 403);
  await ctx.db.prepare("UPDATE listings SET offer = ?, offer_at = ?, updated_at = ? WHERE id = ?").bind(said, at, now(), l.id).run();
}

// When it is open: whole or half hours, and the days of the week it stays shut. Closing before opening means after midnight
async function hours(ctx, l) {
  const v = await readJson(ctx.req), wrong = () => no("খোলার সময় ঠিক নেই।", "The opening hours are not right."), [opens, closes] = Array.isArray(v.h) && v.h.length === 2 ? v.h : wrong();
  if (![opens, closes].every((x) => Number.isInteger(x * 2) && typeof x === "number" && x >= 0 && x <= 24) || opens === closes || opens === 24) wrong();
  const off = Array.isArray(v.off) ? [...new Set(v.off)].sort() : wrong();
  if (!off.every((d) => Number.isInteger(d) && d >= 0 && d <= 6) || off.length > 6) wrong();
  if (await tooMany(ctx.db, `profile:${ctx.user.id}`, 30, 3600)) wait();
  await ctx.db.prepare("UPDATE listings SET opens = ?, closes = ?, days_off = ?, updated_at = ? WHERE id = ?").bind(opens, closes < opens ? closes + 24 : closes, off.join(), now(), l.id).run();
}

// Nothing is paid on the site yet: the wish is written down, the admin takes the money and starts the plan
async function want(ctx, l) {
  const v = await readJson(ctx.req), months = idOf(v.months);
  if (!Object.hasOwn(PLANS, v.plan) || !(months <= 12 && months)) no("প্ল্যান বাছুন।", "Choose a plan.");
  await ctx.db.prepare("UPDATE listings SET wants = ? WHERE id = ?").bind(`${v.plan} ${months}`, l.id).run();
}

// What the owner sees: the looks and presses of two weeks, the reviews of the last months and the place in the district.
// The place depends on the reviews and never on the plan, so money cannot buy a better number here
async function numbers(ctx, l) {
  const { db } = ctx, hour = Math.floor(now() / 3600), today = Math.floor((hour + 6) / 24), max = planNow(l) === "max", mine = score(l);
  const [days, hours, said, rank, was, posts] = await db.batch([
    db.prepare("SELECT (hour + 6) / 24 AS day, SUM(viewed) AS viewed, SUM(chatted) AS chatted, SUM(called) AS called FROM visits WHERE listing_id = ? AND hour >= ? GROUP BY day").bind(l.id, (today - 13) * 24 - 6),
    db.prepare("SELECT (hour + 6) % 24 AS h, SUM(viewed) AS n FROM visits WHERE listing_id = ? AND hour >= ? GROUP BY h ORDER BY n DESC LIMIT 1").bind(max ? l.id : 0, hour - 28 * 24),
    db.prepare("SELECT at, stars FROM reviews WHERE listing_id = ? AND hidden = '' AND held = 0 AND at > ? ORDER BY at DESC LIMIT 3000").bind(l.id, now() - 215 * 86400),
    db.prepare(`SELECT COUNT(*) AS n, SUM((l.stars + 40.0) / (l.reviews + 10) > ?) AS better FROM listings l WHERE l.type = ? AND l.district = ? AND ${LIVE}`).bind(mine + 1e-9, l.type, l.district),
    db.prepare("SELECT place FROM ranks WHERE listing_id = ? ORDER BY month DESC LIMIT 1").bind(l.id),
    db.prepare("SELECT id, seen, likes FROM posts WHERE listing_id = ? ORDER BY at DESC LIMIT 100").bind(l.id),
  ]);
  const at = new Map(days.results.map((d) => [d.day, d])), row = (k) => Array.from({ length: 14 }, (_, i) => at.get(today - 13 + i)?.[k] || 0);
  return json({
    taps: { viewed: row("viewed"), chatted: row("chatted"), called: row("called") }, hour: hours.results[0]?.h ?? null, reviews: said.results.map((r) => [r.at * 1000, r.stars]),
    rank: l.status === "approved" ? [was.results[0]?.place ?? null, (rank.results[0].better || 0) + 1] : null, stars: l.stars, count: l.reviews,
    posts: posts.results,
  });
}

/* ---------- what everybody with an account may do ---------- */

async function like(ctx) {
  const { db, user } = ctx, v = await readJson(ctx.req), [thing, kind, id] = /^([pn])([1-9]\d{0,14})$/.exec(v.thing) || no("আবার চেষ্টা করুন।", "Please try again.");
  const there = kind === "p" ? await liveById(db, +id) : await db.prepare(`SELECT p.id FROM posts p JOIN listings l ON l.id = p.listing_id WHERE p.id = ? AND p.at <= ? AND ${LIVE}`).bind(+id, now()).first();
  if (!there) no("এটা আর নেই।", "This is not here any more.", "", 404);
  if (await tooMany(db, `like:${user.id}`, 300, 3600)) wait();
  const [, row] = await db.batch([
    db.prepare(v.on ? "INSERT OR IGNORE INTO likes (user_id, thing) VALUES (?, ?)" : "DELETE FROM likes WHERE user_id = ? AND thing = ?").bind(user.id, thing),
    db.prepare(`UPDATE ${kind === "p" ? "listings" : "posts"} SET likes = (SELECT COUNT(*) FROM likes WHERE thing = ?) WHERE id = ? RETURNING likes`).bind(thing, +id),
  ]);
  return json({ likes: row.results[0]?.likes ?? 0 });
}

async function save(ctx) {
  const { db, user } = ctx, v = await readJson(ctx.req), ids = (Array.isArray(v.ids) ? v.ids : [v.id]).map(idOf).filter(Boolean).slice(0, 200); // several: what was saved before signing in
  if (await tooMany(db, `save:${user.id}`, 300, 3600)) wait();
  await db.prepare(v.on
    ? `INSERT OR IGNORE INTO saved (user_id, listing_id, at) SELECT ?1, l.id, unixepoch() FROM listings l WHERE l.id IN (SELECT value FROM json_each(?2)) AND ${LIVE}`
    : "DELETE FROM saved WHERE user_id = ?1 AND listing_id IN (SELECT value FROM json_each(?2))").bind(user.id, JSON.stringify(ids)).run();
  return json({ ok: true });
}

// Only customers: otherwise a business could praise itself, or mark down the place next door. What a new account writes waits a day,
// so that ten accounts opened for the purpose do nothing at once
export async function writeReview(ctx, id, stars, words) {
  const { db, user } = ctx, l = await liveById(db, id);
  if (!l) no("জায়গাটা আর নেই।", "This place is not here any more.", "", 404);
  if (user.role !== "customer") no("বিজনেস অ্যাকাউন্ট থেকে রিভিউ দেওয়া যায় না।", "A business account cannot write reviews.", "", 403);
  if (![1, 2, 3, 4, 5].includes(stars)) no("কত তারা দেবেন সেটা বাছুন।", "Choose how many stars.", "stars");
  if (await tooMany(db, `review:${user.id}`, 20, 86400) || await tooMany(db, `review:${ctx.ip}|${l.id}`, 10, 86400)) wait();
  const { created_at } = await db.prepare("SELECT created_at FROM users WHERE id = ?").bind(user.id).first(), held = +(created_at > now() - HOLD.young * 86400);
  await db.batch([
    db.prepare(`INSERT INTO reviews (listing_id, user_id, stars, text, at, held) VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT (listing_id, user_id) DO UPDATE SET stars = excluded.stars, text = excluded.text, at = excluded.at, held = excluded.held WHERE hidden = ''`).bind(l.id, user.id, stars, clean(words, 600), now(), held),
    recount(db, [l.id]),
  ]);
  return { held, slug: l.slug };
}
export async function dropReview(ctx, id) {
  await ctx.db.batch([ctx.db.prepare("DELETE FROM reviews WHERE listing_id = ? AND user_id = ? AND hidden = ''").bind(id, ctx.user.id), recount(ctx.db, [id])]);
}
// Every hour: what has waited long enough
export async function freeReviews(db) {
  const { results } = await db.prepare("UPDATE reviews SET held = 0 WHERE held = 1 AND at < ? RETURNING listing_id AS id").bind(now() - HOLD.hours * 3600).all();
  if (results.length) await recount(db, [...new Set(results.map((r) => r.id))]).run();
}
// The first run in a month writes down who stands where
export const keepRanks = (db) => db.prepare(
  `INSERT OR IGNORE INTO ranks (listing_id, month, place) SELECT l.id, strftime('%Y-%m', 'now', '+6 hours'), RANK() OVER (PARTITION BY l.type, l.district ORDER BY (l.stars + 40.0) / (l.reviews + 10) DESC)
   FROM listings l WHERE ${LIVE} AND NOT EXISTS (SELECT 1 FROM ranks WHERE month = strftime('%Y-%m', 'now', '+6 hours'))`).run();

/* ---------- the addresses ---------- */

const MINE = { spot, hours, photo, clip, post, offer, plan: want }; // for the owner of a business, whose page is `l`
export async function api(ctx, [what, extra], isPost) {
  const { db, url } = ctx;
  try {
    if (!isPost) {
      if (what === "place") return json(await detailsOf(db, +url.searchParams.get("id") || 0, ctx.user?.id));
      if (what === "free") return await free(ctx);
      if (what === "me") return json({ me: await meOf(db, ctx.user) });
      if (what === "numbers" && ctx.user) { const l = await mineOf(db, ctx.user); if (l) return await numbers(ctx, l); }
      no("পাওয়া যায়নি।", "Not found.", "", 404);
    }
    if (what === "join") return await join(ctx);
    if (what === "login") return await login(ctx);
    if (!ctx.user) no("আগে লগইন করুন।", "Sign in first.", "login", 401);
    if (what === "leave") return json({ me: null }, 200, await endSession(ctx.req, db, OWNER));
    if (what === "save") return await save(ctx);
    // Before the email is confirmed nothing can be done that others see
    if (what !== "confirm" && ctx.user.confirm) no("আগে ইমেইলে পাঠানো কোডটা দিন।", "First enter the code from the mail.", "confirm", 403);
    if (what === "like") return await like(ctx);
    if (what === "review") {
      const v = await readJson(ctx.req), id = idOf(v.id);
      if (extra === "drop") { await dropReview(ctx, id); return json({ ok: true }); }
      return json(await writeReview(ctx, id, v.stars, v.text));
    }
    let more = {};
    if (what === "profile") await profile(ctx);
    else if (what === "confirm") more = await confirm(ctx, extra === "again") || {};
    else if (what === "face") await face(ctx, extra === "drop");
    else {
      const l = ctx.user.role === "business" && Object.hasOwn(MINE, what) && await mineOf(db, ctx.user);
      if (!l) no("পাওয়া যায়নি।", "Not found.", "", 404);
      if (what !== "spot" && l.lat == null) no("আগে ব্যবসার লোকেশন দিন।", "Give the location of the business first.", "", 409);
      if (extra === "drop") { if (what === "post") await dropPost(db, idOf((await readJson(ctx.req)).id), l.id); } else more = await MINE[what](ctx, l) || {};
    }
    // Every change answers with the whole account as it is now, so the page never has to guess
    return json({ ...(more.id && { id: more.id }), code: more.code, me: await meOf(db, await currentUser(ctx.req, db)) });
  } catch (e) {
    if (e instanceof Stop) return json({ error: [e.words, e.en || e.words], field: e.field || "" }, e.status);
    throw e;
  }
}
