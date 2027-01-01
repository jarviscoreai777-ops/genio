// The pages that stand beside the first page (home/): one for each place, district, area and food, made here so that search engines and slow
// phones get everything at once, in Bangla and under /en in English; and the pages for the password and for the admin
import { shut, whyOf } from "./look.js";
import { SITE, PLANS, REMIND_DAYS, WATCH, TYPES, FOODS, TAG_EN, ORDER, HOLD, enough } from "./config.js";
import { DISTRICTS, BY_SLUG } from "./districts.js";
import { AREAS } from "./areas.js";
import { SAY, shutOn } from "./say.js";
import { rules } from "./rules.js";
import { html, raw, jsonLd, bnNum, taka, bnDate, bnTime, now, PASS_MIN } from "./lib.js";
import { siteKey, mailReady } from "./guard.js";
import { planNow } from "./order.js";
import { roomOf, starting, offerNow } from "./api.js";
import front from "../home/index.html";
import { DISHES } from "../made/dishes.js"; // build.mjs makes it

const word = raw(/<symbol id="word"[^>]*>([\s\S]*?)<\/symbol>/.exec(front)[1]); // the name as it is drawn on the first page
// The badges are drawn there too
const BADGES = Object.fromEntries([["normal", "silver"], ["pro", "gold"], ["max", "diamond"]].map(([plan, n]) => [plan, raw(new RegExp(`<symbol id="i-${n}"[^>]*>([\\s\\S]*?)</symbol>`).exec(front)[1])]));

// The words of a page, and the address of another one in the same language. Bangla is at /, English at /en
const say = (ctx) => SAY[ctx.lang];
const inLang = (lang, path) => (lang === "en" ? `/en${path === "/" ? "" : path}` : path);
export const to = (ctx, path) => inLang(ctx.lang, path);

// What search engines and messengers read in the head. both: the page has a twin in the other language, and each names the two
export function meta(ctx, { title, desc, path, both, image, index = true }) {
  const at = (lang) => ctx.origin + inLang(lang, path), url = at(ctx.lang);
  return html`${index ? html`<link rel="canonical" href="${url}">${both ? html`
<link rel="alternate" hreflang="bn" href="${at("bn")}">
<link rel="alternate" hreflang="en" href="${at("en")}">
<link rel="alternate" hreflang="x-default" href="${at("en")}">` : ""}` : html`<meta name="robots" content="noindex, follow">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${say(ctx).brand}">
<meta property="og:locale" content="${say(ctx).locale}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ctx.origin}${image || "/og.jpg"}">
<meta name="twitter:card" content="summary_large_image">`;
}

// The same for the first page (home/index.html), and what this site is. Its name is written the same way at both addresses
export const frontHead = (ctx, { title, desc }) => html`${meta(ctx, { title: raw(title), desc: raw(desc), path: "/", both: true })}
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${jsonLd({ "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", "@id": `${ctx.origin}/#site`, name: SITE.name, alternateName: SITE.latin, url: `${ctx.origin}/`, inLanguage: ["bn", "en"], publisher: { "@id": `${ctx.origin}/#org` } },
    { "@type": "Organization", "@id": `${ctx.origin}/#org`, name: SITE.latin, alternateName: SITE.name, url: `${ctx.origin}/`, logo: `${ctx.origin}/icon-512.png`, description: say(ctx).tagline, areaServed: { "@type": "Country", name: "Bangladesh" }, ...(ctx.env.CONTACT_EMAIL && { email: ctx.env.CONTACT_EMAIL }) },
  ] })}`;

export function page(ctx, { title, desc, path = ctx.url.pathname, both = false, body, index = true, ld = [], image, bare = false }) {
  const s = say(ctx), en = ctx.lang === "en", other = en ? "bn" : "en", logo = html`<a href="${to(ctx, "/")}"><svg viewBox="0 0 176 54.5" role="img" aria-label="${s.brand}">${word}</svg></a>`;
  return "<!doctype html>\n" + html`<html lang="${ctx.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title.includes(s.brand) ? title : `${title} | ${s.brand}`}</title>
<meta name="description" content="${desc}">
${meta(ctx, { title, desc, path, both, image, index })}
<meta name="theme-color" content="#1A4720">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/${en ? "albert" : "noto-bn"}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/pages.css">
<script src="/pages.js" defer></script>
${ld.map(jsonLd)}
</head>
<body>
<a class="skip" href="#main">${s.skip}</a>
<header class="top"><div class="wrap">${logo}<nav aria-label="${s.menu}"><a href="${to(ctx, "/restaurants")}">${s.kind.restaurant}</a><a href="${to(ctx, "/hotels")}">${s.kind.hotel}</a><a href="${to(ctx, "/")}?account">${ctx.user ? s.account : s.login}</a></nav></div></header>
<main id="main" class="wrap${bare ? " narrow" : ""}">${body}</main>
<footer class="foot"><div class="wrap">${logo}<p>${s.tagline}</p>${ctx.env?.CONTACT_EMAIL ? html`<p><a href="mailto:${ctx.env.CONTACT_EMAIL}">${ctx.env.CONTACT_EMAIL}</a></p>` : ""}<p>${both ? html`<a href="${inLang(other, path)}" lang="${other}" hreflang="${other}">${s.other}</a>` : ""}<a href="${to(ctx, "/privacy")}">${s.rules}</a></p></div></footer>
</body></html>`;
}

const placeName = (l) => `${l.area}, ${BY_SLUG[l.district].bn}`; // for the admin
const message = (text, kind = "bad") => (text ? html`<p class="msg ${kind}" role="${kind === "bad" ? "alert" : "status"}">${text}</p>` : "");

/* ---------- lists ---------- */

const townOf = (ctx, l) => BY_SLUG[l.district][ctx.lang], areaOf = (ctx, l) => (ctx.lang === "en" && l.area_en) || l.area;
const average = (l) => Math.round((l.stars / l.reviews) * 10) / 10;
const rated = (ctx, n) => html`<span class="stars" role="img" aria-label="${say(ctx).ofFive(n)}" style="--n:${n}">★★★★★</span>`;
const badge = (ctx, l) => { const p = PLANS[planNow(l)]; return p ? html` <svg class="badge" viewBox="0 0 24 24" role="img" aria-label="${say(ctx).badge(p.name)}">${BADGES[planNow(l)]}</svg>` : ""; };

// under: the cards stand under a heading of their own, on the page of another place; then they say how far it is from there
function card(ctx, l, i, under) {
  const s = say(ctx), name = html`${l.name}${badge(ctx, l)}`, where = s.where(areaOf(ctx, l), townOf(ctx, l));
  return html`<li class="card"><a href="${to(ctx, `/place/${l.slug}`)}">
<div class="pic ${l.type}"><img src="${l.photo ? `/img/${l.photo}` : `/photos/none-${l.type}-s.webp`}" alt="" width="400" height="300"${i > 1 || under ? raw(' loading="lazy"') : ""}></div>
<div>${l.ad || l.demo ? html`<p class="tag">${[l.ad && s.ad, l.demo && s.sample].filter(Boolean).join(", ")}</p>` : ""}${under ? html`<h3>${name}</h3>` : html`<h2>${name}</h2>`}<p>${under ? `${where}, ${s.away(l.km)}` : where}</p>
<p>${l.reviews ? html`<b class="rate">★ ${s.num(average(l))}</b> ` : ""}${l.price ? html`<span class="cost"><b>${s.taka(l.price)}</b> ${s.unit[l.type]}</span>` : ""}</p></div></a></li>`;
}
const cards = (ctx, list, under) => html`<ul class="cards">${list.map((l, i) => card(ctx, l, i, under))}</ul>`;
const chips = (ctx, heading, here, all) => { const list = all.filter(([path]) => path !== here); return list.length ? html`<h2>${heading}</h2><ul class="chips">${list.map(([path, name]) => html`<li><a href="${to(ctx, path)}">${name}</a></li>`)}</ul>` : ""; };

const crumbs = (ctx, items) => ({
  view: html`<nav class="crumbs" aria-label="${say(ctx).here}"><ol>${items.map(([name, path], i) => html`<li>${i < items.length - 1 ? html`<a href="${to(ctx, path)}">${name}</a>` : html`<span aria-current="page">${name}</span>`}</li>`)}</ol></nav>`,
  ld: { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: ctx.origin + to(ctx, path) })) },
});

export const listPath = ({ type, district, area, food }) => `/${food ? `food/${food.slug}` : TYPES[type].path}${district ? `/${district.slug}` : ""}${area ? `/${area.slug}` : ""}`;

// All restaurants or hotels, those of a district or an area, or those with one kind of food, in the country or a district.
// sum: how many real places there are, the lowest and the highest price, and `of`, how many the next larger list holds.
// spread: for every district and area with places how many there are, and how many of them (f0, f1, …) have each food
export function list(ctx, { type, district, area, food, places, sum, spread }) {
  const s = say(ctx), t = TYPES[type], what = { type, district, area, food }, here = listPath(what), heading = s.list(what);
  const c = crumbs(ctx, [[s.home, "/"], [s.kind[type], `/${t.path}`], ...(food ? [[s.foodName(food), `/food/${food.slug}`]] : []), ...(district ? [[s.name(district), listPath({ type, district, food })]] : []), ...(area ? [[s.name(area), here]] : [])]);
  const with_ = (f) => (r) => !f || r[`f${FOODS.indexOf(f)}`] > 0, many = (rows) => rows.reduce((n, r) => n + r.n, 0);
  const inTown = district ? spread.filter((r) => r.district === district.slug) : spread;
  const areas = district && !food ? AREAS[district.slug].filter((a) => inTown.some((r) => r.area_en === a.en)) : [];
  const towns = DISTRICTS.map((d) => [d, many(spread.filter((r) => r.district === d.slug && with_(food)(r)))]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
  const facts = sum.n ? s.facts([s.count(type, sum.n), ...(sum.lo ? [s.range(type, sum.lo, sum.hi)] : [])]) : "", top = places.find((l) => !l.ad && !l.demo && l.reviews >= ORDER.enough), real = places.filter((l) => !l.demo);
  return page(ctx, {
    title: s.listTitle(heading, food), desc: cutTo(facts ? s.listDesc(heading, facts, areas.slice(0, 5).map(s.name)) : `${s.facts([heading])} ${s.none}`), path: here, both: true,
    index: enough(sum.n, district || food, area || (food && district) ? sum.of : undefined), image: real.find((l) => l.photo) && `/img/${real.find((l) => l.photo).photo}`,
    ld: [c.ld, ...(real.length ? [{ "@context": "https://schema.org", "@type": "ItemList", name: heading, numberOfItems: sum.n, itemListElement: real.slice(0, 30).map((l, i) => ({ "@type": "ListItem", position: i + 1, url: ctx.origin + to(ctx, `/place/${l.slug}`), name: l.name })) }] : [])],
    body: html`${c.view}<h1>${heading}</h1>${food ? html`<p class="lead">${s.foodLine(food)}</p>` : ""}${facts ? html`<p class="lead">${facts}${top ? html` ${s.top} <a href="${to(ctx, `/place/${top.slug}`)}">${top.name}</a> (★\u00A0${s.num(average(top))}, ${s.reviews(top.reviews)})` : ""}</p>` : ""}
<p><a class="btn" href="${to(ctx, "/")}#${food ? `see-${food.taste}` : district ? `at-${district.slug}${area ? `-${AREAS[district.slug].indexOf(area)}` : ""}` : t.path}">${s.search}</a></p>
${places.length ? cards(ctx, places) : html`<p>${s.none}</p>`}
${areas.length > 1 ? chips(ctx, s.byArea, here, areas.map((a) => [listPath({ type, district, area: a }), s.name(a)])) : ""}
${type === "restaurant" ? chips(ctx, s.byFood, here, FOODS.filter((f) => inTown.some(with_(f))).map((f) => [listPath({ food: f, district }), s.foodName(f)])) : ""}
${area ? "" : chips(ctx, s.byTown, here, towns.map((d) => [listPath({ type, district: d, food }), s.name(d)]))}`,
  });
}

// Stands in the first page until home/app.js draws the cards: for search engines, for programs that run no scripts, and for very old phones
export function early(ctx, places, lists) {
  const s = say(ctx), one = (l) => s.facts([s.place(l.type, areaOf(ctx, l), townOf(ctx, l)), l.price && s.range(l.type, l.price, 0), l.reviews && `${s.ofFive(average(l))} (${s.reviews(l.reviews)})`, l.ad && s.ad].filter(Boolean));
  return places.length ? html`<div class="early"><ul>${places.map((l) => html`<li><a href="${to(ctx, `/place/${l.slug}`)}">${l.name}</a>: ${one(l)}</li>`)}</ul><ul>${lists.map((what) => html`<li><a href="${to(ctx, listPath(what))}">${s.list(what)}</a></li>`)}</ul></div>` : "";
}

// As much as a search engine shows, up to the end of a word
const cutTo = (text, max = 160) => (text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…`);

/* ---------- one place ---------- */

const field = (label, name, v = "", attrs = "", hint = "") => html`<label class="f">${label}<input name="${name}" value="${v ?? ""}" ${raw(attrs)}>${hint ? html`<small>${hint}</small>` : ""}</label>`;
const isoDay = (t) => new Date((t + 21600) * 1000).toISOString().slice(0, 10); // the day in Bangladesh
const when = (ctx, t) => html`<time datetime="${isoDay(t)}">${say(ctx).date(t)}</time>`;
// A tag, or a food as the owner wrote it, in the language of the page where that is known
const WORDS = [...Object.entries(TAG_EN), ...DISHES], DISH = { en: new Map(WORDS), bn: new Map(WORDS.map(([bn, en]) => [en, bn])) };
const inWords = (ctx, x) => DISH[ctx.lang].get(x) || x;

// What people say about a place. mine: the viewer owns it and may answer
function reviewPart(ctx, l, { reviews, own }, live) {
  const s = say(ctx), mine = !!ctx.user && ctx.user.id === l.user_id, form = (path) => html`method="post" action="${to(ctx, path)}"`;
  const tell = (about) => html`<details class="tell"><summary>${about ? s.report : s.wrong}</summary><form ${form(`/report/${l.id}`)}>${about ? html`<input type="hidden" name="review" value="${about}">` : ""}${field(s.why, "why", "", 'required minlength="5" maxlength="300"')}<button class="btn line">${s.send}</button></form></details>`;
  const write = !ctx.user ? html`<p><a class="btn line" rel="nofollow" href="${to(ctx, "/")}?account">${s.loginFirst}</a></p>`
    : own?.hidden ? message(s.gone(own.hidden), "info")
      : html`${own?.held ? message(s.held, "info") : ""}${ctx.user.role === "customer" ? html`<form ${form(`/review/${l.id}`)}><fieldset class="pick"><legend>${own ? s.change : s.give}</legend>${[5, 4, 3, 2, 1].map((n) => html`<label><input type="radio" name="stars" value="${n}" required${own?.stars === n ? raw(" checked") : ""}> ${s.stars(n)}</label>`)}</fieldset>
<label class="f">${s.how}<textarea name="text" maxlength="600" rows="3">${own?.text || ""}</textarea><small>${s.named}</small></label><button class="btn line">${own ? s.save : s.post}</button></form>` : ""}
${own ? html`<form class="drop" ${form(`/review/${l.id}/delete`)} data-sure="${s.dropSure}"><button class="btn line">${s.drop}</button></form>` : ""}`;
  return html`<section id="reviews"><h2>${s.said}</h2>${l.reviews ? html`<p class="big">${rated(ctx, average(l))} <b>${s.num(average(l))}</b> (${s.reviews(l.reviews)})</p>` : html`<p>${s.noReview}</p>`}
${reviews.map((r) => html`<article class="said"><h3>${r.name}</h3><p>${rated(ctx, r.stars)} ${when(ctx, r.at)}</p>${r.text ? html`<p class="about">${r.text}</p>` : ""}${r.reply ? html`<blockquote><b>${s.answer}</b><p class="about">${r.reply}</p></blockquote>` : ""}
${mine ? html`<details class="tell"><summary>${r.reply ? s.changeAnswer : s.giveAnswer}</summary><form ${form(`/reply/${r.id}`)}><label class="f">${s.yourAnswer}<textarea name="text" maxlength="600" rows="3">${r.reply}</textarea></label><button class="btn line">${s.save}</button></form></details>` : ""}${live && ctx.user && ctx.user.id !== r.user_id ? tell(r.id) : ""}</article>`)}
${live ? html`${write}${ctx.user && !mine ? tell() : ""}` : ""}</section>`;
}

// The same facts as in the page, in the form that search engines read (schema.org). Both languages speak of the same place: @id
const WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const clock = (h) => (h === 24 ? "23:59" : `${String(Math.floor(h % 24)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`);
function placeData(ctx, l, { url, about, area, town, kinds, calls, posts, reviews }) {
  const food = l.type === "restaurant" ? kinds.filter((t) => FOODS.some((f) => f.tag === t)) : [], rest = kinds.filter((t) => !food.includes(t)), five = { bestRating: 5, worstRating: 1 };
  return {
    "@context": "https://schema.org", "@type": TYPES[l.type].schema, "@id": `${ctx.origin}/place/${l.slug}#place`, name: l.name, url, description: about, ...(calls && { telephone: `+${l.phone}` }),
    address: { "@type": "PostalAddress", addressLocality: area, addressRegion: town, addressCountry: "BD" }, geo: { "@type": "GeoCoordinates", latitude: l.lat, longitude: l.lng }, hasMap: `https://www.google.com/maps/search/?api=1&query=${l.lat},${l.lng}`,
    ...(l.price && { priceRange: `৳${l.price}+` }), ...(food.length && { servesCuisine: food.map((t) => inWords(ctx, t)) }),
    ...(rest.length && { amenityFeature: rest.map((t) => ({ "@type": "LocationFeatureSpecification", name: inWords(ctx, t), value: true })) }),
    ...(l.opens != null && { openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: WEEK.filter((_, d) => !shutOn(l).includes(d)), opens: clock(l.opens), closes: clock(l.closes) } }),
    ...(l.reviews && { aggregateRating: { "@type": "AggregateRating", ratingValue: average(l), reviewCount: l.reviews, ...five } }),
    ...(reviews.length && { review: reviews.slice(0, 5).map((r) => ({ "@type": "Review", author: { "@type": "Person", name: r.name }, datePublished: isoDay(r.at), reviewRating: { "@type": "Rating", ratingValue: r.stars, ...five }, ...(r.text && { reviewBody: r.text }) })) }),
    ...(l.photo && { image: [...new Set([l.photo, ...posts.map((p) => p.photo).filter(Boolean)])].map((id) => `${ctx.origin}/img/${id}`) }),
  };
}

// near: hotels around a restaurant, restaurants around a hotel
export function place(ctx, l, { posts, reviews, own, near = [], preview, note = {} }) {
  const s = say(ctx), d = BY_SLUG[l.district], t = TYPES[l.type], path = `/place/${l.slug}`, kinds = l.tags ? l.tags.split("|") : [], foods = l.foods ? l.foods.split("|") : [];
  const area = areaOf(ctx, l), town = d && townOf(ctx, l), where = d ? s.where(area, town) : s.noSpot, kind = d ? s.place(l.type, area, town) : s.noSpot, part = d && AREAS[d.slug].find((a) => a.en === l.area_en);
  const c = crumbs(ctx, [[s.home, "/"], [s.kind[l.type], `/${t.path}`], ...(d ? [[town, listPath({ type: l.type, district: d })]] : []), ...(part ? [[area, listPath({ type: l.type, district: d, area: part })]] : []), [l.name, path]]);
  const live = !preview && !l.demo, calls = roomOf(l).contact && l.phone, offer = offerNow(l), has = [...new Set([...kinds, ...foods].map((x) => inWords(ctx, x)))];
  const about = s.about(l, d && kind, { has: has.slice(0, 6).join(", "), rate: l.reviews ? average(l) : 0 }), changed = Math.max(l.updated_at, ...[posts[0], reviews[0]].map((x) => x?.at || 0));
  // A kind of food leads to the other places in the district that have it
  const list = has.map((x, i) => { const f = d && l.type === "restaurant" && FOODS.find((f) => f.tag === kinds[i]); return html`${i ? ", " : ""}${f ? html`<a href="${to(ctx, listPath({ food: f, district: d }))}">${x}</a>` : x}`; });
  return page(ctx, {
    title: `${l.name}: ${kind}`, desc: cutTo(about), path, both: true, index: live, image: l.photo && `/img/${l.photo}`,
    ld: live ? [placeData(ctx, l, { url: ctx.origin + to(ctx, path), about, area, town, kinds, calls, posts, reviews }), c.ld] : [],
    body: html`<div class="place"${live ? html` data-hit="${l.id}"` : ""}>
${message(note.bad)}${message(note.ok, "ok")}${preview ? message(s.notYet, "info") : ""}${l.demo ? message(s.madeUp, "info") : ""}
${c.view}<h1>${l.name}${badge(ctx, l)}</h1><p class="lead">${where}</p>
${l.photo ? html`<img class="cover" src="/img/${l.photo}" alt="${l.name}, ${where}" width="800" height="600" fetchpriority="high">` : ""}
${l.lat != null ? html`<div class="acts"><a class="btn" rel="nofollow noopener" target="_blank" href="https://www.google.com/maps/dir/?api=1&amp;destination=${l.lat},${l.lng}">${s.way}</a>${calls ? html`<a class="btn line" data-count="call" href="tel:+${l.phone}">${s.call}</a><a class="btn line" data-count="chat" rel="nofollow noopener" target="_blank" href="https://wa.me/${l.whatsapp || l.phone}">WhatsApp</a>` : ""}</div>` : ""}
<dl class="facts">${offer ? html`<dt>${s.offer}</dt><dd><b>${offer}</b></dd>` : ""}${l.price ? html`<dt>${s.price}</dt><dd><b>${s.taka(l.price)}</b> ${s.unit[l.type]}</dd>` : ""}${l.opens == null ? "" : html`<dt>${s.time}</dt><dd>${s.hours(l)}</dd>`}${has.length ? html`<dt>${s.has[l.type]}</dt><dd>${list}</dd>` : ""}</dl>
${posts.length ? html`<h2>${s.posts}</h2><ul class="feed">${posts.map((p) => html`<li data-post="${p.id}">${p.clip ? html`<video controls playsinline preload="none" src="/film/${p.clip}"${p.photo ? raw(` poster="/img/${p.photo}"`) : ""}></video>` : p.photo ? html`<img src="/img/${p.photo}" alt="${l.name}${p.title ? `: ${p.title}` : ""}" loading="lazy" width="800" height="600">` : ""}${p.title ? html`<b>${p.title}</b>` : ""}${p.text ? html`<p>${p.text}</p>` : ""}${p.film ? html`<p><a target="_blank" rel="noopener nofollow" href="${p.film}">${s.film}</a></p>` : ""}<small>${when(ctx, p.at)}</small></li>`)}</ul>` : ""}
${reviewPart(ctx, l, { reviews, own }, !preview)}
<p class="fine">${s.fine} ${s.changed(s.date(changed))}</p>
${near.length ? html`<h2>${s.near[near[0].type]}</h2>${cards(ctx, near, true)}` : ""}</div>`,
  });
}

/* ---------- rules ---------- */

export const privacy = (ctx) => page(ctx, {
  title: say(ctx).rules, desc: say(ctx).rulesDesc, both: true, path: "/privacy", bare: true,
  body: html`<h1>${say(ctx).rules}</h1>${rules(ctx.env).map((part) => html`
<h2>${part[ctx.lang][0]}</h2><p>${part[ctx.lang][1]}</p>`)}`,
});

export function notFound(ctx) {
  const s = say(ctx);
  return page(ctx, {
    title: s.lost, desc: s.lostHead, index: false, bare: true,
    body: html`<h1>${s.lostHead}</h1><p class="lead">${s.lostText}</p><p><a class="btn" href="${to(ctx, "/")}">${s.again}</a></p>`,
  });
}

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
<h2>নতুন অ্যাকাউন্টের রিভিউ (${bnNum(held.length)})</h2><p>${bnNum(HOLD.hours)} ঘণ্টা পর নিজে থেকেই সবাই দেখবে।</p>${held.map((r) => html`<section class="mine"><h3><a href="/place/${r.slug}">${r.name}</a></h3><p>${rated(ctx, r.stars)} ${r.who}: ${r.text || "(লেখা নেই)"}</p><div class="acts">${act(`review/${r.id}/show`, "এখনই দেখান")}${why(`review/${r.id}/hide`, "সরান", "সরানোর কারণ")}</div></section>`)}
<h2>অভিযোগ (${bnNum(reports.length)})</h2>${reports.map((p) => html`<section class="mine"><h3><a href="/place/${p.slug}">${p.name}</a></h3><p>${p.why}</p>${p.review_id ? html`<p>যে রিভিউ নিয়ে: ${rated(ctx, p.stars)} ${p.text || "(লেখা নেই)"}</p>` : ""}<div class="acts">${p.review_id ? why(`review/${p.review_id}/hide`, "রিভিউ সরান", "সরানোর কারণ") : why(`listing/${p.listing_id}/reject`, "ব্যবসা বন্ধ করুন", "বন্ধের কারণ")}${act(`report/${p.id}/done`, "দেখেছি, বাদ দিন")}</div></section>`)}
<h2>ছবির সতর্কতা (${bnNum(warned.length)})</h2><p>খারাপ ছবি নিজে থেকেই বাদ যায়। ${bnNum(WATCH.days)} দিনে ${bnNum(WATCH.most)} বার হলে ওই ব্যবসার ছবি দেওয়া বন্ধ থাকে।</p>${warned.map((l) => html`<section class="mine">${head(l)}<p>${bnNum(l.n)} বার: ${[...new Set(l.whys.split(","))].map(whyOf).join(", ")}। শেষবার ${bnTime(l.last)}।${shut(l.n) ? " এখন ছবি দেওয়া বন্ধ।" : ""}</p><div class="acts">${act(`listing/${l.id}/forgive`, shut(l.n) ? "আবার ছবি দিতে দিন" : "সতর্কতা মুছুন")}${why(`listing/${l.id}/reject`, "ব্যবসা বন্ধ করুন", "বন্ধের কারণ")}</div></section>`)}
<h2>শেষ পোস্ট</h2><ul>${posts.map((p) => html`<li><a href="/place/${p.slug}">${p.name}</a>: ${p.title || (p.photo ? "(ছবি)" : "(ভিডিও)")}, ${bnDate(p.at)}${p.film ? html`, <a target="_blank" rel="noopener nofollow" href="${p.film}">ভিডিওটা দেখুন</a>` : ""}${p.clip ? html`, <a target="_blank" href="/film/${p.clip}">ভিডিওটা দেখুন</a>` : ""} ${act(`post/${p.id}/drop`, "সরান")}</li>`)}</ul>
<h2>শেষ ৩০টি ছবি</h2><p>খারাপ ছবি, বা অন্যের দোকানের ছবি দেখলে সরান। বারবার দিলে নিচে নাম দিয়ে খুঁজে ব্যবসাটাই বন্ধ করুন।</p>${blind ? message(`${bnNum(blind)}টি ছবি বা ভিডিও এখনো নিজে থেকে পরীক্ষা হয়নি। প্রতি ঘণ্টায় আবার চেষ্টা হয়। তত দিন নিচে নিজে দেখে নিন।`, "info") : ""}<ul class="pics">${photos.map((p) => html`<li><a href="/img/${p.id}" target="_blank"><img src="/img/${p.id}" alt="${p.name}-এর ছবি" loading="lazy" width="400" height="300"></a><a href="/place/${p.slug}">${p.name}</a>${p.blind ? html`<small>পরীক্ষা হয়নি</small>` : ""}<div class="acts">${act(`photo/${p.id}/drop`, "সরান")}${p.blind ? act(`photo/${p.id}/fine`, "ঠিক আছে") : ""}</div></li>`)}</ul>
${clips.length ? html`<h2>শেষ ভিডিও</h2><p>প্রতিটা ভিডিওর ৬টা মুহূর্ত। চাপলে পুরোটা চলে।</p><ul class="pics">${clips.map((c) => html`<li><a href="/film/${c.id}" target="_blank"><img src="/admin/sheet/${c.id}" alt="${c.name}-এর ভিডিও" loading="lazy" width="400" height="300"></a><a href="/place/${c.slug}">${c.name}</a>${c.blind ? html`<small>পরীক্ষা হয়নি</small>` : ""}<div class="acts">${act(`clip/${c.id}/drop`, "সরান")}${c.blind ? act(`clip/${c.id}/fine`, "ঠিক আছে") : ""}</div></li>`)}</ul>` : ""}
<h2>মেয়াদ শেষ হচ্ছে (${bnNum(ending.length)})</h2><p>আগামী ${bnNum(REMIND_DAYS)} দিনে যাদের প্ল্যান শেষ।</p>${ending.map((l) => html`<section class="mine">${head(l)}<p>${PLANS[l.plan].name}, ${bnDate(l.paid_until)} পর্যন্ত</p>${planForm(l)}</section>`)}
<h2 id="find">ব্যবসা খুঁজুন</h2><form class="inline" action="/admin#find"><input name="q" type="search" value="${q}" aria-label="নাম বা ফোন নম্বর" placeholder="নাম বা ফোন নম্বর" maxlength="60"><button class="btn line">খুঁজুন</button></form><p>${!q ? "সম্প্রতি যাদের তথ্য বদলেছে:" : recent.length ? "" : "এই নামে বা নম্বরে কোনো ব্যবসা নেই।"}</p>
${recent.map((l) => l.status !== "approved" ? html`<section class="mine">${head(l)}<p>${l.status === "pending" ? "অনুমোদনের অপেক্ষায়" : `বন্ধ${l.note ? `: ${l.note}` : ""}`}</p>${act(`listing/${l.id}/approve`, l.status === "pending" ? "অনুমোদন দিন" : "আবার চালু করুন")}</section>` : html`<section class="mine">${head(l)}<p>${planNow(l) ? `${PLANS[l.plan].name}, ${bnDate(l.paid_until)} পর্যন্ত` : starting(l) ? `শুরুর সুবিধা, ${bnDate(l.start_until)} পর্যন্ত` : "ফ্রি পেজ"}</p>${planForm(l)}${why(`listing/${l.id}/reject`, "বন্ধ করুন", "বন্ধের কারণ")}</section>`)}
<h2>পাসওয়ার্ড রিসেট</h2><p>যিনি পাসওয়ার্ড আর রিকভারি কোড দুটোই হারিয়েছেন, শুধু তাঁর জন্য। আগে ফোনে নিশ্চিত হোন তিনিই আসল মালিক। পুরনো রিকভারি কোড বাতিল হয়ে যাবে।</p><form method="post" action="/admin/reset">${field("মালিকের ইমেইল", "email", "", 'type="email" required')}<button class="btn line">নতুন পাসওয়ার্ড বানান</button></form>
<h2>শেষ ৩০টি কাজ</h2><p>এখানে অচেনা লগইন বা কাজ দেখলে সাথে সাথে Cloudflare-এ ADMIN_PASSWORD বদলান। তাতে সব ফোনের অ্যাডমিন লগইন বন্ধ হয়।</p><ul>${log.map((x) => html`<li>${DONE[x.what] || x.what}: ${x.target}, ${bnTime(x.at)}</li>`)}</ul>`);
