// The pages that stand beside the first page (home/): one for each place, district and food, made here so that search engines and slow
// phones get everything at once; and the pages for the password and for the admin
import { shut, whyOf } from "./look.js";
import { SITE, PLANS, REMIND_DAYS, WATCH, TYPES, FOODS, ORDER, HOLD, SPOT, CONFIRM, enough } from "./config.js";
import { DISTRICTS, BY_SLUG } from "./districts.js";
import { html, raw, jsonLd, bnNum, taka, bnDate, bnTime, now, PASS_MIN } from "./lib.js";
import { siteKey, mailReady } from "./guard.js";
import { planNow } from "./order.js";
import { roomOf, starting, offerNow } from "./api.js";
import front from "../home/index.html";

const word = raw(/<symbol id="word"[^>]*>([\s\S]*?)<\/symbol>/.exec(front)[1]); // the name as it is drawn on the first page
const logo = html`<svg viewBox="0 0 176 54.5" role="img" aria-label="${SITE.name}">${word}</svg>`;
// The badges are drawn there too
const BADGES = Object.fromEntries([["normal", "silver"], ["pro", "gold"], ["max", "diamond"]].map(([plan, n]) => [plan, raw(new RegExp(`<symbol id="i-${n}"[^>]*>([\\s\\S]*?)</symbol>`).exec(front)[1])]));

export function page(ctx, { title, desc, path, body, index = true, ld = [], image, bare = false }) {
  const url = ctx.origin + (path ?? ctx.url.pathname);
  const full = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  return "<!doctype html>\n" + html`<html lang="bn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${full}</title>
<meta name="description" content="${desc}">
${index ? html`<link rel="canonical" href="${url}">` : html`<meta name="robots" content="noindex, follow">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="bn_BD">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ctx.origin}${image || "/og.jpg"}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1A4720">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/noto-bn.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/pages.css">
<script src="/pages.js" defer></script>
${ld.map(jsonLd)}
</head>
<body>
<a class="skip" href="#main">মূল অংশে যান</a>
<header class="top"><div class="wrap"><a href="/">${logo}</a><nav aria-label="প্রধান মেনু"><a href="/restaurants">রেস্টুরেন্ট</a><a href="/hotels">হোটেল</a><a href="/?account">${ctx.user ? "অ্যাকাউন্ট" : "লগইন"}</a></nav></div></header>
<main id="main" class="wrap${bare ? " narrow" : ""}">${body}</main>
<footer class="foot"><div class="wrap"><a href="/">${logo}</a><p>${SITE.tagline}</p>${ctx.env?.CONTACT_EMAIL ? html`<p><a href="mailto:${ctx.env.CONTACT_EMAIL}">${ctx.env.CONTACT_EMAIL}</a></p>` : ""}<p><a href="/privacy">গোপনীয়তা ও নিয়ম</a></p></div></footer>
</body></html>`;
}

const message = (text, kind = "bad") => (text ? html`<p class="msg ${kind}" role="${kind === "bad" ? "alert" : "status"}">${text}</p>` : "");

/* ---------- lists ---------- */

const placeName = (l) => `${l.area}, ${BY_SLUG[l.district].bn}`;
const average = (l) => Math.round((l.stars / l.reviews) * 10) / 10;
const rated = (n) => html`<span class="stars" role="img" aria-label="৫-এ ${bnNum(n)} তারা" style="--n:${n}">★★★★★</span>`;
const badge = (l) => { const p = PLANS[planNow(l)]; return p ? html` <svg class="badge" viewBox="0 0 24 24" role="img" aria-label="${p.name} প্ল্যান">${BADGES[planNow(l)]}</svg>` : ""; };

export const card = (l, i = 9) => html`<li class="card"><a href="/place/${l.slug}">
<div class="pic ${l.type}"><img src="${l.photo ? `/img/${l.photo}` : `/photos/none-${l.type}-s.webp`}" alt="" width="400" height="300"${i > 1 ? raw(' loading="lazy"') : ""}></div>
<div>${l.ad || l.demo ? html`<p class="tag">${[l.ad && "স্পনসর্ড", l.demo && "নমুনা"].filter(Boolean).join(", ")}</p>` : ""}<h2>${l.name}${badge(l)}</h2><p>${placeName(l)}</p>
<p>${l.reviews ? html`<b class="rate">★ ${bnNum(average(l))}</b> ` : ""}${l.price ? html`<b>${taka(l.price)}</b> ${TYPES[l.type].priceUnit}` : ""}</p></div></a></li>`;
const cards = (list) => html`<ul class="cards">${list.map((l, i) => card(l, i))}</ul>`;
const chips = (list) => html`<ul class="chips">${list.map(([href, name]) => html`<li><a href="${href}">${name}</a></li>`)}</ul>`;

const crumbs = (ctx, items) => ({
  view: html`<nav class="crumbs" aria-label="আপনি এখানে"><ol>${items.map(([name, href], i) => html`<li>${i < items.length - 1 ? html`<a href="${href}">${name}</a>` : html`<span aria-current="page">${name}</span>`}</li>`)}</ol></nav>`,
  ld: { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: ctx.origin + href })) },
});

// All restaurants or hotels, those of a district, or those with one kind of food
export function list(ctx, { type, district, food, places }) {
  const t = TYPES[type], here = food ? `/food/${food.slug}` : `/${t.path}${district ? `/${district.slug}` : ""}`;
  const heading = food ? `${food.name}: কোথায় খাবেন` : district ? `${district.bn} জেলার ${t.bn}` : `বাংলাদেশের ${t.bn}`;
  const c = crumbs(ctx, [["হোম", "/"], [t.bn, `/${t.path}`], ...(food ? [[food.name, here]] : district ? [[district.bn, here]] : [])]);
  return page(ctx, {
    title: heading, desc: `${heading}: ছবি, দাম, রিভিউ আর রাস্তা দেখে বাছুন। ${places.length ? `${bnNum(places.length)}টি জায়গা।` : ""}`, path: here,
    index: enough(places.filter((l) => !l.demo).length, district || food),
    ld: [c.ld, ...(places.length ? [{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: places.filter((l) => !l.demo).slice(0, 30).map((l, i) => ({ "@type": "ListItem", position: i + 1, url: `${ctx.origin}/place/${l.slug}`, name: l.name })) }] : [])],
    body: html`${c.view}<h1>${heading}</h1>${food ? html`<p class="lead">${food.line}</p>` : ""}
<p><a class="btn" href="/#${food ? `see-${food.taste}` : t.path}">ছবি আর ম্যাপে খুঁজুন</a></p>
${places.length ? cards(places) : html`<p>এখানে এখনো কোনো জায়গা যোগ হয়নি।</p>`}
${type === "restaurant" ? html`<h2>খাবার ধরে</h2>${chips(FOODS.map((f) => [`/food/${f.slug}`, f.name]))}` : ""}
<h2>জেলা ধরে</h2>${chips(DISTRICTS.map((d) => [`/${t.path}/${d.slug}`, d.bn]))}`,
  });
}

/* ---------- one place ---------- */

const HOUR = (h) => { const x = Math.floor(h % 24); return `${x < 4 ? "রাত" : x < 12 ? "সকাল" : x < 16 ? "দুপুর" : x < 18 ? "বিকাল" : "রাত"} ${bnNum(x % 12 || 12)}${h % 1 ? ":৩০" : "টা"}`; };
const DAYS = [["Su", "রবিবার"], ["Mo", "সোমবার"], ["Tu", "মঙ্গলবার"], ["We", "বুধবার"], ["Th", "বৃহস্পতিবার"], ["Fr", "শুক্রবার"], ["Sa", "শনিবার"]];
const shutOn = (l) => (l.days_off ? l.days_off.split(",").map(Number) : []);
const HOURS = (l) => [l.opens === 0 && l.closes === 24 ? "সারাদিন" : `${HOUR(l.opens)} – ${HOUR(l.closes)}`, shutOn(l).length && `${shutOn(l).map((d) => DAYS[d][1]).join(" ও ").replace(/ ও (?=.* ও )/g, ", ")} বন্ধ`].filter(Boolean).join(", ");
const field = (label, name, v = "", attrs = "", hint = "") => html`<label class="f">${label}<input name="${name}" value="${v ?? ""}" ${raw(attrs)}>${hint ? html`<small>${hint}</small>` : ""}</label>`;

// What people say about a place. mine: the viewer owns it and may answer
function reviewPart(ctx, l, { reviews, own }, live) {
  const mine = !!ctx.user && ctx.user.id === l.user_id;
  const tell = (about) => html`<details class="tell"><summary>${about ? "রিপোর্ট করুন" : "এই পেজে ভুল আছে? জানান"}</summary><form method="post" action="/report/${l.id}">${about ? html`<input type="hidden" name="review" value="${about}">` : ""}${field("কী ভুল আছে", "why", "", 'required minlength="5" maxlength="300"')}<button class="btn line">পাঠান</button></form></details>`;
  const write = !ctx.user ? html`<p><a class="btn line" rel="nofollow" href="/?account">রিভিউ দিতে লগইন করুন</a></p>`
    : own?.hidden ? message(`আপনার রিভিউ সরানো হয়েছে। কারণ: ${own.hidden}`, "info")
      : html`${own?.held ? message("আপনার রিভিউ জমা আছে। নতুন অ্যাকাউন্ট, তাই এক দিন পর সবাই দেখবে।", "info") : ""}${ctx.user.role === "customer" ? html`<form method="post" action="/review/${l.id}"><fieldset class="pick"><legend>${own ? "আপনার রিভিউ বদলান" : "আপনার রিভিউ দিন"}</legend>${[5, 4, 3, 2, 1].map((n) => html`<label><input type="radio" name="stars" value="${n}" required${own?.stars === n ? raw(" checked") : ""}> ${bnNum(n)} তারা</label>`)}</fieldset>
<label class="f">কেমন লাগল (না লিখলেও চলে)<textarea name="text" maxlength="600" rows="3">${own?.text || ""}</textarea><small>রিভিউয়ের সাথে আপনার নাম সবাই দেখবে।</small></label><button class="btn line">${own ? "সেভ করুন" : "রিভিউ দিন"}</button></form>` : ""}
${own ? html`<form class="drop" method="post" action="/review/${l.id}/delete" data-sure="আপনার রিভিউ মুছে যাবে।"><button class="btn line">রিভিউ মুছুন</button></form>` : ""}`;
  return html`<section id="reviews"><h2>রিভিউ</h2>${l.reviews ? html`<p class="big">${rated(average(l))} <b>${bnNum(average(l))}</b> (${bnNum(l.reviews)}টি রিভিউ)</p>` : html`<p>এখনো কেউ রিভিউ দেননি।</p>`}
${reviews.map((r) => html`<article class="said"><h3>${r.name}</h3><p>${rated(r.stars)} ${bnDate(r.at)}</p>${r.text ? html`<p class="about">${r.text}</p>` : ""}${r.reply ? html`<blockquote><b>মালিকের উত্তর</b><p class="about">${r.reply}</p></blockquote>` : ""}
${mine ? html`<details class="tell"><summary>${r.reply ? "উত্তর বদলান" : "উত্তর দিন"}</summary><form method="post" action="/reply/${r.id}"><label class="f">আপনার উত্তর<textarea name="text" maxlength="600" rows="3">${r.reply}</textarea></label><button class="btn line">সেভ করুন</button></form></details>` : ""}${live && ctx.user && ctx.user.id !== r.user_id ? tell(r.id) : ""}</article>`)}
${live ? html`${write}${ctx.user && !mine ? tell() : ""}` : ""}</section>`;
}

export function place(ctx, l, { posts, reviews, own, preview, note = {} }) {
  const t = TYPES[l.type], d = BY_SLUG[l.district], path = `/place/${l.slug}`, tags = l.tags ? l.tags.split("|") : [], foods = l.foods ? l.foods.split("|") : [];
  const c = crumbs(ctx, [["হোম", "/"], [t.bn, `/${t.path}`], ...(d ? [[d.bn, `/${t.path}/${d.slug}`]] : []), [l.name, path]]);
  const live = !preview && !l.demo, calls = roomOf(l).contact && l.phone, offer = offerNow(l), where = d ? placeName(l) : "লোকেশন দেওয়া হয়নি", has = (foods.length ? foods : tags).join(", ");
  const about = `${l.name}, ${where}। ${t.bn}${has ? `: ${has}` : ""}।`;
  const ld = {
    "@context": "https://schema.org", "@type": t.schema, name: l.name, url: ctx.origin + path, description: about, ...(calls && { telephone: `+${l.phone}` }),
    address: { "@type": "PostalAddress", addressLocality: l.area, addressRegion: d?.en, addressCountry: "BD" }, geo: { "@type": "GeoCoordinates", latitude: l.lat, longitude: l.lng },
    ...(l.price && { priceRange: `৳${l.price}+` }), ...(l.type === "restaurant" && tags.length && { servesCuisine: tags }),
    ...(l.opens != null && { openingHours: `${shutOn(l).length ? DAYS.filter((_, d) => !shutOn(l).includes(d)).map(([d]) => d).join(",") : "Mo-Su"} ${[l.opens, l.closes].map((h) => `${String(h === 24 ? 23 : Math.floor(h % 24)).padStart(2, "0")}:${h === 24 ? "59" : h % 1 ? "30" : "00"}`).join("-")}` }),
    ...(l.reviews && { aggregateRating: { "@type": "AggregateRating", ratingValue: average(l), reviewCount: l.reviews, bestRating: 5, worstRating: 1 } }),
    ...(l.photo && { image: [...new Set([l.photo, ...posts.map((p) => p.photo).filter(Boolean)])].map((id) => `${ctx.origin}/img/${id}`) }),
  };
  return page(ctx, {
    title: `${l.name}, ${where}`, desc: `${about} ছবি, দাম, রিভিউ ও রাস্তা।`.slice(0, 155), path, index: live, ld: live ? [ld, c.ld] : [], image: l.photo && `/img/${l.photo}`,
    body: html`<div class="place"${live ? html` data-hit="${l.id}"` : ""}>
${message(note.bad)}${message(note.ok, "ok")}${preview ? message("এটা এখনো সবাই দেখে না। অনুমোদনের পর দেখবে।", "info") : ""}${l.demo ? message("এটা একটা নমুনা। সত্যিকারের ব্যবসা নয়।", "info") : ""}
${c.view}<h1>${l.name}${badge(l)}</h1><p class="lead">${where}</p>
${l.photo ? html`<img class="cover" src="/img/${l.photo}" alt="${l.name}" width="800" height="600">` : ""}
${l.lat != null ? html`<div class="acts"><a class="btn" rel="nofollow noopener" target="_blank" href="https://www.google.com/maps/dir/?api=1&amp;destination=${l.lat},${l.lng}">রাস্তা দেখুন</a>${calls ? html`<a class="btn line" data-count="call" href="tel:+${l.phone}">কল করুন</a><a class="btn line" data-count="chat" rel="nofollow noopener" target="_blank" href="https://wa.me/${l.whatsapp || l.phone}">WhatsApp</a>` : ""}</div>` : ""}
<dl class="facts">${offer ? html`<dt>অফার</dt><dd><b>${offer}</b></dd>` : ""}${l.price ? html`<dt>দাম</dt><dd><b>${taka(l.price)}</b> ${t.priceUnit}</dd>` : ""}${l.opens == null ? "" : html`<dt>সময়</dt><dd>${HOURS(l)}</dd>`}${has ? html`<dt>${l.type === "hotel" ? "যা আছে" : "খাবার"}</dt><dd>${has}</dd>` : ""}</dl>
${posts.length ? html`<h2>নতুন পোস্ট</h2><ul class="feed">${posts.map((p) => html`<li data-post="${p.id}">${p.clip ? html`<video controls playsinline preload="none" src="/film/${p.clip}"${p.photo ? raw(` poster="/img/${p.photo}"`) : ""}></video>` : p.photo ? html`<img src="/img/${p.photo}" alt="" loading="lazy" width="800" height="600">` : ""}${p.title ? html`<b>${p.title}</b>` : ""}${p.text ? html`<p>${p.text}</p>` : ""}${p.film ? html`<p><a target="_blank" rel="noopener nofollow" href="${p.film}">ভিডিও দেখুন</a></p>` : ""}<small>${bnDate(p.at)}</small></li>`)}</ul>` : ""}
${reviewPart(ctx, l, { reviews, own }, !preview)}
<p class="fine">দাম ও তথ্য মালিকের দেওয়া। যাওয়ার আগে ফোনে নিশ্চিত হোন।</p></div>`,
  });
}

/* ---------- rules ---------- */

export const privacy = (ctx) => page(ctx, {
  title: "গোপনীয়তা ও নিয়ম", desc: `${SITE.name} কোন তথ্য রাখে এবং কীভাবে ব্যবহার করে।`, bare: true,
  body: html`<h1>গোপনীয়তা ও নিয়ম</h1>
<h2>যারা খোঁজেন</h2><p>খুঁজতে অ্যাকাউন্ট লাগে না। অ্যাকাউন্ট খুললে আপনার নাম, ইমেইল, ছবি (দিলে), সেভ করা জায়গা, লাইক ও রিভিউ রাখা হয়। রিভিউয়ের সাথে আপনার নাম সবাই দেখে, বাকিগুলো শুধু আপনি। আপনি কোথায় আছেন সেটা আমাদের কাছে আসে না: দূরত্ব ও কাছের জায়গার হিসাব আপনার ফোনেই হয়।</p>
<h2>যারা ব্যবসা যোগ করেন</h2><p>নাম, ইমেইল, মোবাইল নম্বর, আর দরজায় দাঁড়িয়ে নেওয়া ব্যবসার লোকেশন রাখা হয়। ব্যবসার নাম, জায়গা, ছবি, পোস্ট, দাম ও খোলার সময় সবাই দেখে। প্ল্যানে কল ও WhatsApp বোতাম থাকলে মোবাইল নম্বরও দেখে। ইমেইল কাউকে দেখানো হয় না।</p>
<h2>বয়স</h2><p>অ্যাকাউন্ট খুলতে বয়স ১৮ বা বেশি হতে হবে।</p>
<h2>অনুমোদন</h2><p>নতুন ব্যবসা আমরা দেখে চালু করি। চালু হওয়ার পর নাম, নম্বর বা দূরের নতুন লোকেশন দিলে সেটাও আগে দেখি। লোকেশন ${bnNum(SPOT.days)} দিনে একবার বদলানো যায়। ভুয়া তথ্য, অন্যের ছবি বা অন্যের ব্যবসা দিলে সরিয়ে দিই।</p>
<h2>ছবি ও ভিডিও</h2><p>ব্যবসার প্রতিটা ছবি, আর প্রতিটা ভিডিওর ৬টা মুহূর্ত, রাখার আগে Cloudflare-এর একটা প্রোগ্রাম দেখে। অশালীন কিছু, রক্ত বা মারামারি, গালি আর মাদক রাখা হয় না, আর মালিককে সতর্ক করা হয়। প্রোগ্রাম ভুল করতে পারে, তাই আমরাও দেখি।</p>
<h2>রিভিউ</h2><p>এক জায়গায় একজনের একটাই রিভিউ, আর ব্যবসার অ্যাকাউন্ট থেকে দেওয়া যায় না। নতুন অ্যাকাউন্টের রিভিউ ${bnNum(HOLD.hours)} ঘণ্টা পর সবাই দেখে। মালিক উত্তর দিতে পারেন, মুছতে পারেন না। গালি, মিথ্যা বা কারও ব্যক্তিগত তথ্য থাকলে আমরা সরাই। কেউ সেখানে সত্যিই গেছেন কি না আমরা যাচাই করতে পারি না।</p>
<h2>কে আগে দেখায়</h2><p>যারা Max প্ল্যান নেন তাদের থেকে সর্বোচ্চ ${bnNum(ORDER.sponsored)}টি জায়গা পালা করে তালিকার উপরে থাকে, সেখানে “স্পনসর্ড” লেখা থাকে। বাকি সব রিভিউ দিয়ে সাজানো; রিভিউ সমান হলে বড় প্ল্যান আগে। নামের পাশের ব্যাজ বলে কে কোন প্ল্যান নিয়েছেন, কে ভালো সেটা নয়।</p>
<h2>গোনা ও নিরাপত্তা</h2><p>কোন পেজ আর পোস্ট কত বার দেখা হলো আর কল বোতাম কত বার চাপা হলো, সেটা গোনা হয়, কে করলেন তা নয়। বারবার ভুল পাসওয়ার্ড ঠেকাতে ইন্টারনেট ঠিকানার একটা সংকেত এক দিন পর্যন্ত থাকে। পাসওয়ার্ড ও রিকভারি কোড এমন রূপে রাখি যা থেকে আসলটা পড়া যায় না। নতুন পাসওয়ার্ড আগে কোথাও ফাঁস হয়েছে কি না haveibeenpwned.com-এর তালিকায় দেখি; পাসওয়ার্ডটা পাঠাই না, শুধু তার সংকেতের প্রথম ৫টা অক্ষর।${siteKey(ctx.env) ? " অ্যাকাউন্ট খোলা, লগইন আর পাসওয়ার্ড বদলের সময় রোবট কি না দেখে Cloudflare Turnstile।" : ""}${mailReady(ctx.env) ? ` ইমেইল যাচাই আর রিকভারি কোড যায় Google-এর মাধ্যমে; ${bnNum(CONFIRM.days)} দিনে যাচাই না হলে অ্যাকাউন্টটা মুছে যায়।` : ""} লগইন মনে রাখতে একটা কুকি লাগে; বিজ্ঞাপনের কুকি নেই। তথ্য থাকে Cloudflare-এর সার্ভারে, দেশের বাইরে।${ctx.env.BACKUP_KEY ? " হারিয়ে গেলে ফেরানোর জন্য একটা কপি থাকে আমাদের Google Drive-এ।" : ""}</p>
<h2>অ্যাকাউন্ট মুছে ফেলা</h2><p>অ্যাকাউন্টের “ইমেইল ও পাসওয়ার্ড” পেজ থেকে নিজেই মুছতে পারেন। প্রোফাইল, ব্যবসা, ছবি, ভিডিও, পোস্ট, রিভিউ, লাইক সব সাথে সাথে মুছে যায়; ছবি আর ভিডিও পুরোপুরি যেতে এক দিন লাগতে পারে।${ctx.env.BACKUP_KEY ? " ব্যাকআপের কপি থেকে যেতে দুই মাস পর্যন্ত লাগে।" : ""} শুধু পেমেন্টের হিসাব থাকে, নাম ছাড়া। একই নম্বরে শুরুর সুবিধা যেন দুইবার না নেওয়া হয়, সেজন্য ব্যবসার নাম ও নম্বরও থাকে।</p>
<h2>আপনার তথ্য, আপনার অধিকার</h2><p>নিজের তথ্য অ্যাকাউন্টে দেখতে, বদলাতে ও মুছতে পারেন। আপনার তথ্য আমরা কাউকে বিক্রি করি না।</p>
<h2>আপনার ছবি কেউ দিয়ে থাকলে</h2><p>আপনার তোলা ছবি বা ভিডিও, বা আপনার ছবি অনুমতি ছাড়া এখানে থাকলে লিখে জানান, সাথে সেই পেজের লিংক দিন।${ctx.env.CONTACT_EMAIL ? html` ঠিকানা: <a href="mailto:${ctx.env.CONTACT_EMAIL}">${ctx.env.CONTACT_EMAIL}</a>।` : ""} আমরা দেখে দ্রুত সরাব আর আপনাকে লিখে উত্তর দেব।</p>
<h2>ভুল তথ্য জানান</h2><p>লগইন করে যেকোনো জায়গার পেজের নিচ থেকে জানাতে পারেন।${ctx.env.CONTACT_EMAIL ? html` অন্য কথা থাকলে <a href="mailto:${ctx.env.CONTACT_EMAIL}">${ctx.env.CONTACT_EMAIL}</a>।` : ""}</p>`,
});

export const notFound = (ctx) => page(ctx, {
  title: "পেজটি পাওয়া যায়নি", desc: "পেজটি নেই।", index: false, bare: true,
  body: html`<h1>এই পেজটি এখানে নেই</h1><p class="lead">লিংক ভুল হতে পারে, অথবা ব্যবসাটি আর তালিকায় নেই।</p><p><a class="btn" href="/">আবার খুঁজুন</a></p>`,
});

// Stands on its own: it must still work when the database, or the rest of this file, does not
export const broken = (id) => `<!doctype html><html lang="bn"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>একটু পরে আসুন | ${SITE.name}</title><link rel="stylesheet" href="/pages.css"><main class="wrap narrow"><h1>একটা সমস্যা হয়েছে</h1><p class="lead">একটু পর আবার চেষ্টা করুন। এইমাত্র কিছু লিখে থাকলে সেটা সেভ না-ও হতে পারে।</p><p>সমস্যার নম্বর: <b>${id}</b></p><p><a class="btn" href="/">হোম পেজে যান</a></p></main></html>`;

/* ---------- email and password ---------- */

const priv = (ctx, title, body) => page(ctx, { title, desc: title, index: false, bare: true, body });
const EMAIL = 'type="email" required maxlength="120" autocomplete="email"';
const NEW_PASSWORD = `type="password" required minlength="${PASS_MIN}" maxlength="100" autocomplete="new-password"`;
const PASS_HINT = `কমপক্ষে ${bnNum(PASS_MIN)} অক্ষর। পাশাপাশি চারটা শব্দ দিলে মনে রাখা সহজ।`;
// Shows itself only when Cloudflare is not sure that a person is there
const proof = (ctx, action) => (siteKey(ctx.env) ? html`<div class="cf-turnstile" data-sitekey="${siteKey(ctx.env)}" data-action="${action}" data-appearance="interaction-only" data-theme="light"></div><script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>` : "");
const OLD = 'type="password" required maxlength="100" autocomplete="current-password"';
const PRO = (u) => u.role === "business";

export const security = (ctx, note, err) => priv(ctx, "ইমেইল ও পাসওয়ার্ড", html`<h1>ইমেইল ও পাসওয়ার্ড</h1>${message(note, "ok")}${message(err)}
<h2>ইমেইল বদলান</h2><p>এখন আছে: <b class="mail">${ctx.user.email}</b>${ctx.user.confirm ? html`। এখনো যাচাই হয়নি: <a href="/?account">কোডটা দিন</a>` : ""}</p>
<form method="post" action="/account/email">${field("নতুন ইমেইল", "email", "", EMAIL)}${field("এখনকার পাসওয়ার্ড", "old", "", OLD)}<button class="btn line">ইমেইল বদলান</button></form>
<h2>পাসওয়ার্ড বদলান</h2>
<form method="post" action="/account/password">${field("এখনকার পাসওয়ার্ড", "old", "", OLD)}${field("নতুন পাসওয়ার্ড", "password", "", NEW_PASSWORD, `${PASS_HINT} বদলালে অন্য সব ফোন ও কম্পিউটার থেকে লগআউট হবে।`)}<button class="btn">পাসওয়ার্ড বদলান</button></form>
<h2>নতুন রিকভারি কোড</h2><p>পাসওয়ার্ড ভুলে গেলে এই কোড দিয়ে নিজেই নতুন পাসওয়ার্ড দিতে পারবেন। কোড হারালে এখান থেকে নতুন নিন, আগেরটা বাতিল হবে।</p>
<form method="post" action="/account/recovery">${field("এখনকার পাসওয়ার্ড", "old", "", OLD)}<button class="btn line">নতুন কোড নিন</button></form>
<h2>অ্যাকাউন্ট মুছুন</h2><p>${PRO(ctx.user) ? "প্রোফাইল, ব্যবসা, পোস্ট, সব ছবি ও ভিডিও মুছে যাবে। প্ল্যানের বাকি দিনের টাকা ফেরত হবে না।" : "প্রোফাইল, সেভ করা জায়গা ও আপনার রিভিউ মুছে যাবে।"} আর ফেরত আনা যাবে না।</p>
<form method="post" action="/account/delete" data-sure="অ্যাকাউন্ট চিরদিনের জন্য মুছে যাবে।">${field("এখনকার পাসওয়ার্ড", "old", "", OLD)}<button class="btn danger">অ্যাকাউন্ট মুছুন</button></form>
<p><a class="btn line" href="/?account">অ্যাকাউন্টে ফিরুন</a></p>`);

export const codePage = (ctx, code, next, heading, mailed) => priv(ctx, "রিকভারি কোড", html`<h1>${heading}</h1>
<p class="lead">এই রিকভারি কোডটা লিখে রাখুন, বা স্ক্রিনশট নিন। পাসওয়ার্ড ভুলে গেলে এটা দিয়েই ঢুকতে পারবেন।</p>
<div class="code"><b data-code>${code}</b><button type="button" class="btn line" data-copy>কপি করুন</button></div>
${message(`${mailed ? "কোডটা আপনার ইমেইলেও যাচ্ছে।" : "কোডটা আর দেখানো হবে না।"} কাউকে দেবেন না, আমরাও কখনো চাইব না।`, "info")}
<p><a class="btn" href="${next}">লিখে রেখেছি, এগিয়ে যান</a></p>`);

// Where mail works there are two steps: ask for a code, then use it. Who still has the recovery code goes straight to the second
export const forgot = (ctx, v = {}, err, note) => priv(ctx, "পাসওয়ার্ড ভুলে গেছেন", v.ask ? html`<h1>পাসওয়ার্ড ভুলে গেছেন?</h1><p class="lead">ইমেইল দিন, সেখানে একটা কোড পাঠাব।</p>${message(err)}
<form method="post" action="/forgot/send">${field("ইমেইল", "email", v.email, EMAIL)}${proof(ctx, "forgot")}<button class="btn">কোড পাঠান</button></form><p><a href="/forgot?code">আমার কাছে কোড আছে</a></p><p><a href="/?account">লগইনে ফিরুন</a></p>` : html`<h1>নতুন পাসওয়ার্ড দিন</h1><p class="lead">${mailReady(ctx.env) ? "ইমেইলে পাওয়া কোডটা দিন।" : "অ্যাকাউন্ট খোলার সময় যে রিকভারি কোড পেয়েছিলেন সেটা লাগবে।"}</p>${message(note, "ok")}${message(err)}
<form method="post" action="/forgot">${field("ইমেইল", "email", v.email, EMAIL)}${field(mailReady(ctx.env) ? "কোড" : "রিকভারি কোড", "code", v.code, 'required maxlength="30" autocomplete="off" autocapitalize="characters" placeholder="XXXX-XXXX-XXXX"')}${field("নতুন পাসওয়ার্ড", "password", "", NEW_PASSWORD, PASS_HINT)}${proof(ctx, "forgot")}<button class="btn">পাসওয়ার্ড বদলান</button></form>${mailReady(ctx.env) ? html`<p><a href="/forgot">নতুন কোড নিন</a></p><p>ইমেইলে ঢুকতে না পারলে আমাদের জানান। আপনি আসল মালিক কি না মিলিয়ে নতুন পাসওয়ার্ড দেব।</p>` : html`<p>কোড হারিয়ে গেলে আমাদের জানান। আপনি আসল মালিক কি না মিলিয়ে নতুন পাসওয়ার্ড দেব।</p>`}<p><a href="/?account">লগইনে ফিরুন</a></p>`);

/* ---------- admin ---------- */

export const adminLogin = (ctx, err) => priv(ctx, "অ্যাডমিন", html`<h1>অ্যাডমিন লগইন</h1>${message(err)}<form method="post" action="/admin/login">${field("পাসওয়ার্ড", "password", "", 'type="password" required autocomplete="current-password"')}${proof(ctx, "admin")}<button class="btn">ঢুকুন</button></form>`);


// Bytes as MB; the free plan of the database holds 500 MB
const FULL = 500;
const DONE = {
  login: "লগইন", alarm: "সতর্কতা, হঠাৎ অনেক অ্যাকাউন্ট", reset: "পাসওয়ার্ড রিসেট", "listing plan": "প্ল্যান চালু", "listing approve": "ব্যবসা অনুমোদন", "listing reject": "ব্যবসা বন্ধ বা ফেরত",
  "listing change": "নতুন তথ্য মেনে নেওয়া", "listing keep": "আগের তথ্য রাখা", "post drop": "পোস্ট সরানো", "photo drop": "ছবি সরানো", "photo fine": "ছবি ঠিক আছে বলা", "clip drop": "ভিডিও সরানো", "clip fine": "ভিডিও ঠিক আছে বলা", "listing forgive": "ছবির সতর্কতা মোছা", "review hide": "রিভিউ সরানো", "review show": "রিভিউ দেখানো", "report done": "অভিযোগ দেখা",
};
const act = (to, words, line = true) => html`<form method="post" action="/admin/${to}"><button class="btn${line ? " line" : ""}">${words}</button></form>`;
const why = (to, words, hint) => html`<form class="inline" method="post" action="/admin/${to}"><input name="note" aria-label="${hint}" placeholder="${hint}" required maxlength="200"><button class="btn line">${words}</button></form>`;
const at = (l, lat = l.lat, lng = l.lng) => html`<a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${lat},${lng}">ম্যাপে দেখুন</a>`;
const head = (l) => html`<h3><a href="/place/${l.slug}">${l.name}</a></h3><p>${TYPES[l.type].bn}, ${placeName(l)}, <a href="tel:+${l.phone}">+${l.phone}</a></p>`;
const planForm = (l) => { const [plan = "pro", months = 1] = l.wants ? l.wants.split(" ") : []; return html`<form class="inline" method="post" action="/admin/listing/${l.id}/plan"><select name="plan" aria-label="প্ল্যান">${Object.entries(PLANS).map(([k, p]) => html`<option value="${k}"${k === plan ? raw(" selected") : ""}>${p.name}, ${taka(p.price)}</option>`)}</select><select name="months" aria-label="কত মাস">${Array.from({ length: 12 }, (_, i) => html`<option value="${i + 1}"${i + 1 === +months ? raw(" selected") : ""}>${i === 11 ? "১ বছর" : `${bnNum(i + 1)} মাস`}</option>`)}</select><button class="btn line">টাকা পেয়েছি, চালু করুন</button></form>`; };
const ASKS = { shop: "নাম", phone: "নম্বর", spot: "লোকেশন" };

export const admin = (ctx, { pending, asking, wanting, held, reports, posts, photos, clips, warned, blind, ending, recent, q, log, marks, size, counts }, note) => priv(ctx, "অ্যাডমিন", html`<div class="bar"><h1>অ্যাডমিন</h1>${act("logout", "লগআউট")}</div>${message(note, "ok")}
<p>চালু ব্যবসা ${bnNum(counts.live)}টি। গত ৩০ দিনে টাকা ${taka(counts.money)}। সাধারণ অ্যাকাউন্ট ${bnNum(counts.customers)}টি, ব্যবসার অ্যাকাউন্ট ${bnNum(counts.businesses)}টি।</p>
${ctx.env.CONTACT_EMAIL ? "" : message("যোগাযোগের ইমেইল দেওয়া নেই। সবার জন্য খোলার আগে Cloudflare-এ CONTACT_EMAIL বসান।")}
${marks.alarm?.at > now() - 86400 ? message(`হঠাৎ অনেক অ্যাকাউন্ট খুলেছে: ${bnTime(marks.alarm.at)}-এর আগের এক ঘণ্টায় ${bnNum(marks.alarm.n)}টি। ভুয়া কি না দেখুন।`) : ""}
${ctx.env.BACKUP_KEY && marks.backup?.at > now() - 2 * 86400 ? "" : message(ctx.env.BACKUP_KEY ? (marks.backup ? `শেষ ব্যাকআপ হয়েছে ${bnTime(marks.backup.at)}। দুই দিনের বেশি হলো, script.google.com-এ দেখুন।` : "এখনো কোনো ব্যাকআপ শেষ হয়নি। script.google.com-এ দেখুন।") : "ব্যাকআপ চালু নেই। README-র “ব্যাকআপ” অংশ দেখুন।")}
${siteKey(ctx.env) && mailReady(ctx.env) ? "" : message(`এখনো চালু হয়নি: ${[!siteKey(ctx.env) && "রোবট আটকানো (Turnstile)", !mailReady(ctx.env) && "ইমেইল যাচাই"].filter(Boolean).join(", ")}। কোথায় কোন চাবি বসাতে হয় KEYS.md-তে আছে।`, "info")}
${size > FULL * 0.7e6 ? message(`ডেটাবেসে ${bnNum(Math.round(size / 1e6))} MB জমেছে। ফ্রি প্ল্যানে ${bnNum(FULL)} MB পর্যন্ত রাখা যায়। ছবি R2-তে সরানোর সময় হয়েছে।`) : ""}
<h2>নতুন ব্যবসা (${bnNum(pending.length)})</h2>${pending.map((l) => html`<section class="mine">${head(l)}<p>${at(l)}, ${bnNum(l.acc)} মিটার এদিক-ওদিক</p>${l.had ? message(`এই নম্বরে আগেও শুরুর সুবিধা নেওয়া হয়েছে: ${l.had}। এবার পাবে না।`, "info") : ""}<div class="acts">${act(`listing/${l.id}/approve`, "অনুমোদন দিন", false)}${why(`listing/${l.id}/reject`, "ফেরত দিন", "কারণ")}</div></section>`)}
<h2>তথ্য বদলাতে চান (${bnNum(asking.length)})</h2>${asking.map((l) => { const a = JSON.parse(l.asks); return html`<section class="mine">${head(l)}<p>${Object.keys(a).map((k) => html`নতুন ${ASKS[k]}: ${k === "spot" ? html`${a.spot[4]}, ${BY_SLUG[a.spot[3]].bn}, ${at(l, a.spot[0], a.spot[1])}` : html`<b>${k === "phone" ? "+" : ""}${a[k]}</b>`}<br>`)}</p><div class="acts">${act(`listing/${l.id}/change`, "মেনে নিন", false)}${act(`listing/${l.id}/keep`, "আগেরটা রাখুন")}</div></section>`; })}
<h2>প্ল্যান চান (${bnNum(wanting.length)})</h2>${wanting.map((l) => html`<section class="mine">${head(l)}${planForm(l)}</section>`)}
<h2>নতুন অ্যাকাউন্টের রিভিউ (${bnNum(held.length)})</h2><p>${bnNum(HOLD.hours)} ঘণ্টা পর নিজে থেকেই সবাই দেখবে।</p>${held.map((r) => html`<section class="mine"><h3><a href="/place/${r.slug}">${r.name}</a></h3><p>${rated(r.stars)} ${r.who}: ${r.text || "(লেখা নেই)"}</p><div class="acts">${act(`review/${r.id}/show`, "এখনই দেখান")}${why(`review/${r.id}/hide`, "সরান", "সরানোর কারণ")}</div></section>`)}
<h2>অভিযোগ (${bnNum(reports.length)})</h2>${reports.map((p) => html`<section class="mine"><h3><a href="/place/${p.slug}">${p.name}</a></h3><p>${p.why}</p>${p.review_id ? html`<p>যে রিভিউ নিয়ে: ${rated(p.stars)} ${p.text || "(লেখা নেই)"}</p>` : ""}<div class="acts">${p.review_id ? why(`review/${p.review_id}/hide`, "রিভিউ সরান", "সরানোর কারণ") : why(`listing/${p.listing_id}/reject`, "ব্যবসা বন্ধ করুন", "বন্ধের কারণ")}${act(`report/${p.id}/done`, "দেখেছি, বাদ দিন")}</div></section>`)}
<h2>ছবির সতর্কতা (${bnNum(warned.length)})</h2><p>খারাপ ছবি নিজে থেকেই বাদ যায়। ${bnNum(WATCH.days)} দিনে ${bnNum(WATCH.most)} বার হলে ওই ব্যবসার ছবি দেওয়া বন্ধ থাকে।</p>${warned.map((l) => html`<section class="mine">${head(l)}<p>${bnNum(l.n)} বার: ${[...new Set(l.whys.split(","))].map(whyOf).join(", ")}। শেষবার ${bnTime(l.last)}।${shut(l.n) ? " এখন ছবি দেওয়া বন্ধ।" : ""}</p><div class="acts">${act(`listing/${l.id}/forgive`, shut(l.n) ? "আবার ছবি দিতে দিন" : "সতর্কতা মুছুন")}${why(`listing/${l.id}/reject`, "ব্যবসা বন্ধ করুন", "বন্ধের কারণ")}</div></section>`)}
<h2>শেষ পোস্ট</h2><ul>${posts.map((p) => html`<li><a href="/place/${p.slug}">${p.name}</a>: ${p.title || (p.photo ? "(ছবি)" : "(ভিডিও)")}, ${bnDate(p.at)}${p.film ? html`, <a target="_blank" rel="noopener nofollow" href="${p.film}">ভিডিওটা দেখুন</a>` : ""}${p.clip ? html`, <a target="_blank" href="/film/${p.clip}">ভিডিওটা দেখুন</a>` : ""} ${act(`post/${p.id}/drop`, "সরান")}</li>`)}</ul>
<h2>শেষ ৩০টি ছবি</h2><p>খারাপ ছবি, বা অন্যের দোকানের ছবি দেখলে সরান। বারবার দিলে নিচে নাম দিয়ে খুঁজে ব্যবসাটাই বন্ধ করুন।</p>${blind ? message(`${bnNum(blind)}টি ছবি বা ভিডিও এখনো নিজে থেকে পরীক্ষা হয়নি। প্রতি ঘণ্টায় আবার চেষ্টা হয়। তত দিন নিচে নিজে দেখে নিন।`, "info") : ""}<ul class="pics">${photos.map((p) => html`<li><a href="/img/${p.id}" target="_blank"><img src="/img/${p.id}" alt="${p.name}-এর ছবি" loading="lazy" width="400" height="300"></a><a href="/place/${p.slug}">${p.name}</a>${p.blind ? html`<small>পরীক্ষা হয়নি</small>` : ""}<div class="acts">${act(`photo/${p.id}/drop`, "সরান")}${p.blind ? act(`photo/${p.id}/fine`, "ঠিক আছে") : ""}</div></li>`)}</ul>
${clips.length ? html`<h2>শেষ ভিডিও</h2><p>প্রতিটা ভিডিওর ৬টা মুহূর্ত। চাপলে পুরোটা চলে।</p><ul class="pics">${clips.map((c) => html`<li><a href="/film/${c.id}" target="_blank"><img src="/admin/sheet/${c.id}" alt="${c.name}-এর ভিডিও" loading="lazy" width="400" height="300"></a><a href="/place/${c.slug}">${c.name}</a>${c.blind ? html`<small>পরীক্ষা হয়নি</small>` : ""}<div class="acts">${act(`clip/${c.id}/drop`, "সরান")}${c.blind ? act(`clip/${c.id}/fine`, "ঠিক আছে") : ""}</div></li>`)}</ul>` : ""}
<h2>মেয়াদ শেষ হচ্ছে (${bnNum(ending.length)})</h2><p>আগামী ${bnNum(REMIND_DAYS)} দিনে যাদের প্ল্যান শেষ।</p>${ending.map((l) => html`<section class="mine">${head(l)}<p>${PLANS[l.plan].name}, ${bnDate(l.paid_until)} পর্যন্ত</p>${planForm(l)}</section>`)}
<h2 id="find">ব্যবসা খুঁজুন</h2><form class="inline" action="/admin#find"><input name="q" type="search" value="${q}" aria-label="নাম বা ফোন নম্বর" placeholder="নাম বা ফোন নম্বর" maxlength="60"><button class="btn line">খুঁজুন</button></form><p>${!q ? "সম্প্রতি যাদের তথ্য বদলেছে:" : recent.length ? "" : "এই নামে বা নম্বরে কোনো ব্যবসা নেই।"}</p>
${recent.map((l) => l.status !== "approved" ? html`<section class="mine">${head(l)}<p>${l.status === "pending" ? "অনুমোদনের অপেক্ষায়" : `বন্ধ${l.note ? `: ${l.note}` : ""}`}</p>${act(`listing/${l.id}/approve`, l.status === "pending" ? "অনুমোদন দিন" : "আবার চালু করুন")}</section>` : html`<section class="mine">${head(l)}<p>${planNow(l) ? `${PLANS[l.plan].name}, ${bnDate(l.paid_until)} পর্যন্ত` : starting(l) ? `শুরুর সুবিধা, ${bnDate(l.start_until)} পর্যন্ত` : "ফ্রি পেজ"}</p>${planForm(l)}${why(`listing/${l.id}/reject`, "বন্ধ করুন", "বন্ধের কারণ")}</section>`)}
<h2>পাসওয়ার্ড রিসেট</h2><p>যিনি পাসওয়ার্ড আর রিকভারি কোড দুটোই হারিয়েছেন, শুধু তাঁর জন্য। আগে ফোনে নিশ্চিত হোন তিনিই আসল মালিক। পুরনো রিকভারি কোড বাতিল হয়ে যাবে।</p><form method="post" action="/admin/reset">${field("মালিকের ইমেইল", "email", "", 'type="email" required')}<button class="btn line">নতুন পাসওয়ার্ড বানান</button></form>
<h2>শেষ ৩০টি কাজ</h2><p>এখানে অচেনা লগইন বা কাজ দেখলে সাথে সাথে Cloudflare-এ ADMIN_PASSWORD বদলান। তাতে সব ফোনের অ্যাডমিন লগইন বন্ধ হয়।</p><ul>${log.map((x) => html`<li>${DONE[x.what] || x.what}: ${x.target}, ${bnTime(x.at)}</li>`)}</ul>`);
