// Every page of the site, as functions that return HTML
import { SITE, PLANS, TERMS, costOf, FREE, REMIND_DAYS, TYPES, COLORS, FOODS, ORDER } from "./config.js";
import { mayLead } from "./order.js";
import { DISTRICTS, BY_SLUG, POPULAR, project } from "./districts.js";
import { OUTLINE } from "./outline.js";
import { html, raw, jsonLd, bnNum, taka, bnDate, bnTime, now } from "./lib.js";

// One pin in two halves: a fork for eating, a moon for staying the night (public/icon.svg is the same drawing)
const logo = raw(`<svg viewBox="0 0 64 80" aria-hidden="true"><g class="eat"><path d="M32 78C32 78 4 51 4 30A28 28 0 0 1 32 2Z" fill="#bc6c25"/><path d="M19.500 15v35M13.300 15v8.500a6.200 6.200 0 0 0 12.400 0V15" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><g class="stay"><path d="M32 78C32 78 60 51 60 30A28 28 0 0 0 32 2Z" fill="#dda15e"/><path d="M54.500 38.500A11.500 11.500 0 1 1 47.500 17.500a9.800 9.800 0 0 0 7 21Z" fill="#283618"/></g></svg>`);

export function page(ctx, { title, desc, path, body, index = true, ld = [], image, bare = false }) {
  const url = ctx.origin + (path ?? ctx.url.pathname);
  const pic = image ? ctx.origin + image : ctx.origin + "/og.png";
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
<meta property="og:image" content="${pic}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#283618">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/anek-bengali.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<script src="/app.js" defer></script>
${ld.map(jsonLd)}
</head>
<body>
<a class="skip" href="#main">মূল অংশে যান</a>
<header class="top"><div class="wrap">
  <a class="brand" href="/">${logo}<span>${SITE.name}</span></a>
  <nav aria-label="প্রধান মেনু">
    <a href="/restaurants">রেস্টুরেন্ট</a>
    <a href="/hotels">হোটেল</a>
    ${ctx.user?.role === "customer" ? "" : html`<a class="owner" href="${ctx.user ? "/dashboard" : "/pricing"}">${ctx.user ? "ড্যাশবোর্ড" : "ব্যবসা যোগ করুন"}</a>`}
  </nav>
  <a class="acct" href="${ctx.user ? "/account" : "/login"}">${ctx.user?.face ? html`<img src="/pic/${ctx.user.face}" alt="">` : raw('<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7"/></svg>')}<span>${ctx.user ? "অ্যাকাউন্ট" : "লগইন"}</span></a>
</div></header>
<main id="main"${bare ? raw(' class="wrap narrow"') : ""}>${body}</main>
<footer class="foot"><div class="wrap">
  <div><a class="brand" href="/">${logo}<span>${SITE.name}</span></a><p>${SITE.tagline}</p></div>
  <nav aria-label="জনপ্রিয় জেলা"><b>জনপ্রিয় জেলা</b>${POPULAR.slice(0, 5).map((s) => html`<a href="/hotels/${s}">${BY_SLUG[s].bn} হোটেল</a>`)}</nav>
  <nav aria-label="ব্যবসার মালিক"><b>ব্যবসার মালিক</b><a href="/pricing">প্ল্যান ও দাম</a><a href="/login">লগইন</a><a href="/privacy">গোপনীয়তা ও নিয়ম</a></nav>
</div></footer>
</body></html>`;
}

const message = (text, kind = "bad") => text ? html`<p class="msg ${kind}" role="${kind === "bad" ? "alert" : "status"}">${text}</p>` : "";

/* ---------- map ---------- */

const [HX, HY] = project(BY_SLUG.dhaka.lat, BY_SLUG.dhaka.lng);

// The place on the map, and how far it is from whoever looks. app.js moves the view and adds the visitor, live
const wayPart = (l) => {
  if (l.lat == null) return "";
  const [x, y] = project(l.lat, l.lng);
  return html`<section class="way" data-way="${l.lat},${l.lng}"><h2>লোকেশন</h2>
<svg viewBox="${x - 85} ${y - 62} 170 120" role="img" aria-label="ম্যাপে ${l.name}, ${placeName(l)}"><path class="land" d="${OUTLINE}"/>
<path class="dots" d="${DISTRICTS.map((o) => { const [a, b] = project(o.lat, o.lng); return `M${a} ${b}h.01`; }).join("")}"/>
<g class="towns">${DISTRICTS.map((o) => {
    // names that are seen whole in the first view and do not stand behind the pin
    const [a, b] = project(o.lat, o.lng), dx = Math.abs(a - x), dy = b - y;
    return dx > 66 || dy < -52 || dy > 54 || (dx < 24 && dy > -14 && dy < 6) ? "" : html`<text x="${a}" y="${b - 3}">${o.bn}</text>`;
  })}</g>
<circle class="blur"/><circle class="ring"/><text class="size"></text><line/><g class="me"><circle class="wave" r="9"/><circle r="8"/><text y="-15">আপনি</text></g>
<g class="here" transform="translate(${x} ${y}) scale(.5)"><path d="M0 0C-5-9-15-17-15-28a15 15 0 0 1 30 0C15-17 5-9 0 0Z"/><circle cy="-28" r="5.500"/></g></svg>
<p class="big" data-way-km hidden></p><p role="status" data-way-say></p><button type="button" class="btn line" data-way-ask hidden>আমার থেকে কত দূরে?</button></section>`;
};

const bigMap = () => html`<div class="map" aria-hidden="true">
<svg viewBox="-6 -4 462 628" data-map>
  <defs><clipPath id="country"><path d="${OUTLINE}"/></clipPath>
  <linearGradient id="cloth"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="#fff" stop-opacity=".2"/><stop offset=".6" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
  <g clip-path="url(#country)"><rect class="flag-green" x="-6" y="-4" width="462" height="628"/><circle class="flag-red" cx="206" cy="292" r="104"/><rect class="fold" x="-260" y="-4" width="240" height="628" fill="url(#cloth)"/></g>
  <path class="land" pathLength="1" d="${OUTLINE}"/>
  <path class="route" pathLength="1" d=""/>
  ${DISTRICTS.map((d) => {
    const [x, y] = project(d.lat, d.lng);
    const wait = Math.round(Math.hypot(x - HX, y - HY) * 2.4) + 500;
    return html`<g class="dot" data-d="${d.slug}" data-n="${d.bn}" data-x="${x}" data-y="${y}" transform="translate(${x} ${y})"><circle class="hit" r="17"/><circle class="pt" r="4.5" style="animation-delay:${wait}ms"/></g>`;
  })}
  <g class="bus"><g><rect x="-17" y="-19" width="34" height="17" rx="4"/><path class="glass" d="M-13-15h7v6h-7zM-4-15h7v6h-7zM5-15h8v6H5z"/><circle cx="-9" cy="-2" r="3.500"/><circle cx="9" cy="-2" r="3.500"/></g></g>
  <g class="pin" transform="translate(${HX} ${HY})"><g class="drop"><path d="M0 0C-5-9-15-17-15-28a15 15 0 0 1 30 0C15-17 5-9 0 0Z"/><circle cy="-28" r="5.500"/></g></g>
</svg>
<output class="tag" data-tag></output>
</div>`;

// Drawn inside the pin, around its centre (0, -29)
const ICONS = {
  hotel: raw('<path class="icon" d="M-7-34v10M-7-26.500H7M7-24v-4a2.500 2.500 0 0 0-2.500-2.500H-1.500v4M-5.700-29.500a1.500 1.500 0 1 0 3 0 1.500 1.500 0 1 0-3 0"/>'),
  restaurant: raw('<path class="icon" d="M-3.500-35.500v13M-6-35.500v3.500a2.500 2.500 0 0 0 5 0v-3.500M4-22.500v-13c-2.500 1.500-3 4.500-3 7.500h3"/>'),
};

// Stands in for a missing photo: the part of the map the place is in
function mapCover(l, wide) {
  const d = BY_SLUG[l.district];
  const [x, y] = project(l.lat ?? d.lat, l.lng ?? d.lng);
  return html`<svg class="cover ${l.type}" viewBox="${wide ? `${x - 210} ${y - 90} 420 152` : `${x - 90} ${y - 68} 180 120`}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="ম্যাপে ${d.bn}">
  <path class="land" d="${OUTLINE}"/>
  ${DISTRICTS.map((o) => { const [a, b] = project(o.lat, o.lng); return Math.abs(a - x) < 240 && Math.abs(b - y) < 110 ? html`<circle class="pt" cx="${a}" cy="${b}" r="2.500"/>` : ""; })}
  <g transform="translate(${x} ${y})"><ellipse class="ring" rx="22" ry="9"/><ellipse class="ring two" rx="22" ry="9"/><ellipse class="shade" rx="8" ry="3"/>
  <g class="mark"><path d="M0 0C-5-9-16-18-16-29a16 16 0 0 1 32 0C16-18 5-9 0 0Z"/><circle cy="-29" r="11"/>${ICONS[l.type]}</g></g></svg>`;
}

/* ---------- radar for "near me" ---------- */

const radarBase = raw(`<div class="sweep"></div><svg viewBox="-112 -112 224 224" aria-hidden="true"><g class="rings"><circle r="33.300"/><circle r="66.700"/><circle r="100"/><path d="M-100 0H100M0-100V100"/></g><circle class="wave" r="14"/><circle class="wave two" r="14"/><circle class="me" r="6"/></svg>`);

// The first places of the list, at their true direction and distance from the visitor
function radar({ lat, lng }, list) {
  const shown = list.slice(0, 12);
  const far = Math.max(...shown.map((l) => l.km));
  const reach = [0.9, 1.5, 3, 6, 9, 15, 30].find((n) => n >= far) || 30;
  return html`<div class="radar">${radarBase}<svg viewBox="-112 -112 224 224" role="group" aria-label="কাছের জায়গা, দিক ও দূরত্ব অনুযায়ী">
  ${[1, 2, 3].map((n) => html`<text class="far" x="3" y="${Math.round(-33.3 * n) + 9}">${bnNum(Math.round((reach * n * 10) / 3) / 10)} কিমি</text>`)}
  ${shown.map((l, i) => {
    const x = (((l.lng - lng) * Math.cos((lat * Math.PI) / 180) * 111.2) / reach) * 100;
    const y = (((lat - l.lat) * 111.2) / reach) * 100;
    // The hand starts at the top and turns once in 2.4 s; each pin appears as it passes
    const turn = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1;
    return html`<a href="#p${i + 1}" aria-label="${l.name}, ${bnNum(Math.round(l.km * 10) / 10)} কিমি" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><title>${l.name}</title><g class="blip" style="animation-delay:${Math.round(300 + turn * 2400)}ms"><circle class="hit" cy="-11" r="14"/><path d="M0 0C-3-5-9-9-9-16a9 9 0 0 1 18 0C9-9 3-5 0 0Z"/><text y="-12.300">${bnNum(i + 1)}</text></g></a>`;
  })}</svg></div>`;
}

/* ---------- search ---------- */

export const searchForm = ({ type = "restaurant", q = "", only = false } = {}) => html`<form class="search${only ? " only" : ""}" action="/search" data-search>
  ${only ? html`<input type="hidden" name="type" value="${type}">` : html`<fieldset><legend class="sr">কী খুঁজছেন</legend>
    ${Object.entries(TYPES).map(([k, t]) => html`<label><input type="radio" name="type" value="${k}"${k === type ? raw(" checked") : ""}><span>${t.bn}</span></label>`)}
  </fieldset>`}
  <div class="where">
    <label class="sr" for="q">জেলা বা এলাকা</label>
    <input id="q" name="q" value="${q}" list="places" placeholder="জেলা বা এলাকা" autocomplete="off" required maxlength="80">
    <button class="go">খুঁজুন</button>
  </div>
  <button class="near" type="button" data-near><i><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></i><span>আমার কাছের জায়গা দেখান</span></button>
  <p class="hint" data-near-msg role="status"></p>
  <dialog class="finding" data-finding aria-labelledby="finding"><div class="radar">${radarBase}</div><p id="finding">আপনার লোকেশন খোঁজা হচ্ছে…</p><button type="button" class="btn sun" data-cancel>বাতিল</button></dialog>
  <datalist id="places">${DISTRICTS.map((d) => html`<option value="${d.bn}">${d.en}</option>`)}</datalist>
</form>`;

const placeName = (l) => `${l.area}, ${BY_SLUG[l.district].bn}`;

export const card = (l, i = 9, n = 0) => html`<li class="card"${n ? raw(` id="p${n}"`) : ""}><a href="/place/${l.slug}">
  <div class="pic">${l.photo ? html`<img src="/img/${l.photo}" alt="${l.name}" width="600" height="400"${i > 2 ? raw(' loading="lazy"') : ""}>` : mapCover(l)}
  ${l.demo || l.ad ? html`<span class="flag${l.demo ? " demo" : ""}">${[l.ad && "স্পনসর্ড", l.demo && "নমুনা"].filter(Boolean).join(", ")}</span>` : ""}${n ? html`<b class="nth">${bnNum(n)}</b>` : ""}</div>
  <h3>${l.name}</h3>
  <p>${placeName(l)}${l.km != null ? html` <b class="km">${l.km < 1 ? "১ কিমি-র কম" : `${bnNum(Math.round(l.km * 10) / 10)} কিমি দূরে`}</b>` : ""}</p>
  ${l.reviews ? html`<p class="rate">${rated(average(l))} ${bnNum(average(l))} (${bnNum(l.reviews)})</p>` : html`<p class="rate">${l.created_at > now() - 90 * 86400 ? "নতুন" : "এখনো রিভিউ নেই"}</p>`}
  ${l.price ? html`<p class="price"><b>${taka(l.price)}</b> ${TYPES[l.type].priceUnit}</p>` : ""}
</a></li>`;

// Five stars, filled up to n (4.5 fills half of the last one); read out as "৫-এ ৪.৫ তারা"
const rated = (n) => html`<span class="stars" role="img" aria-label="৫-এ ${bnNum(n)} তারা" style="--n:${n}">★★★★★</span>`;
const average = (l) => Math.round((l.stars / l.reviews) * 10) / 10;

const cards = (list, numbered) => html`<ul class="cards">${list.map((l, i) => card(l, i, numbered && i < 12 ? i + 1 : 0))}</ul>`;

// How the list is sorted, said under it
const sorted = (list, near) => html`<p class="fine">${list.some((l) => l.ad) ? "“স্পনসর্ড” জায়গা টাকা দিয়ে উপরে থাকে, বাকিগুলো" : "জায়গাগুলো"} রিভিউ${near ? " ও দূরত্ব মিলিয়ে" : " দেখে"} সাজানো।</p>`;

const chips = (path, list) => html`<ul class="chips">${list.map((d) => html`<li><a href="/${path}/${d.slug}">${d.bn}</a></li>`)}</ul>`;

const crumbs = (ctx, items) => ({
  view: html`<nav class="crumbs" aria-label="আপনি এখানে"><ol>${items.map(([n, p], i) => html`<li>${i < items.length - 1 ? html`<a href="${p}">${n}</a>` : html`<span aria-current="page">${n}</span>`}</li>`)}</ol></nav>`,
  ld: { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: ctx.origin + p })) },
});

/* ---------- public pages ---------- */

// counts and hotels fill the food table and the hotel photos, the same two that open /restaurants and /hotels
export const home = (ctx, featured, counts, hotels) => page(ctx, {
  title: `${SITE.name}: বাংলাদেশের রেস্টুরেন্ট ও হোটেল খুঁজুন`,
  desc: "জেলা বা এলাকার নাম লিখে, অথবা নিজের লোকেশন দিয়ে কাছের রেস্টুরেন্ট ও হোটেল খুঁজুন। ফোন, ঠিকানা ও দাম দেখে সরাসরি যোগাযোগ করুন।",
  path: "/",
  ld: [{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, alternateName: SITE.latin, url: ctx.origin + "/" }],
  body: html`<section class="hero"><div class="wrap">
    <div class="ask"><h1><span>কোথায় খাবেন,</span> <span>কোথায় থাকবেন?</span></h1>
    <p>জায়গার নাম লিখুন বা ম্যাপে জেলা বাছুন। কাছের রেস্টুরেন্ট ও হোটেল দেখে সরাসরি ফোন করুন।</p>
    ${searchForm()}</div>
    ${bigMap()}
  </div></section>
  ${foodTable(counts, true)}
  ${featured.length ? html`<section class="wrap block"><h2>ঘুরে দেখুন</h2>${cards(featured)}</section>` : ""}
  ${hotelShow(hotels, true)}
  <section class="wrap block split">
    <div><h2>কোথায় থাকবেন</h2><p>জেলা ধরে হোটেল দেখুন।</p>${chips("hotels", POPULAR.map((s) => BY_SLUG[s]))}<a class="more" href="/hotels">সব জেলার হোটেল</a></div>
    <div><h2>কোথায় খাবেন</h2><p>জেলা ধরে রেস্টুরেন্ট দেখুন।</p>${chips("restaurants", POPULAR.map((s) => BY_SLUG[s]))}<a class="more" href="/restaurants">সব জেলার রেস্টুরেন্ট</a></div>
  </section>
  <section class="band"><div class="wrap"><div><h2>আপনার রেস্টুরেন্ট বা হোটেল আছে?</h2><p>যে এলাকায় মানুষ খুঁজছে, সেখানে আপনার ব্যবসা দেখান। প্রথম ${FREE.text} ফ্রি, তারপর মাসে ${taka(PLANS.normal.price)} থেকে।</p></div><a class="btn sun" href="/pricing">প্ল্যান দেখুন</a></div></section>`,
});

/* ---------- the turning table ---------- */

const foodPath = (f) => `/food/${f.slug}`;
const plate = (f, attrs = "") => html`<img src="/dishes/${f.slug}.webp" alt="${f.name}" width="520" height="520" draggable="false"${raw(attrs)}>`;

// Turned by hand only, no buttons. Each item: { to, name, line, note, label, img }
const turning = ({ head, tip, items }) => html`<section class="feast" data-feast><div class="wrap">
  ${head}
  <div class="menu">${items.map((x, i) => html`<article${i ? "" : raw(' class="on"')} data-dish><h2>${x.name}</h2><p>${x.line}</p>${x.note ? html`<p class="note">${x.note}</p>` : ""}</article>`)}</div>
  <span class="ticks" aria-hidden="true">${items.map((x, i) => html`<i${i ? "" : raw(' class="on"')}></i>`)}</span>
  <p class="tip">${tip}</p>
</div>
<div class="stage" style="--n:${items.length}"><div class="round" data-round>${items.map((x, i) => html`<a class="plate${i ? "" : " on"}" style="--i:${i}" href="${x.to}" draggable="false" aria-label="${x.label}">${x.img}</a>`)}</div></div></section>`;

// On the home page these two are sections, not the title of the page
const ask = (words, inner) => (inner ? html`<h2 class="q">${words}</h2>` : html`<h1 class="q">${words}</h1>`);

// counts: how many open restaurants have each food, by tag
const foodTable = (counts, inner) => turning({
  head: ask("আজ কী খাবেন?", inner), tip: "টেবিল টেনে ঘোরান। প্লেটে চাপলে ওই খাবারের রেস্টুরেন্ট দেখাবে।",
  items: FOODS.map((f) => ({ to: foodPath(f), name: f.name, line: f.line, note: counts[f.tag] ? `${bnNum(counts[f.tag])}টি রেস্টুরেন্টে আছে` : "", label: `${f.name}: রেস্টুরেন্ট দেখুন`, img: plate(f) })),
});

// Hotels on their own page: one large photo at a time, a new one every two seconds. The whole slide is the link.
// Slides after the second start hidden, so a phone loads each photo only when its turn is near
const hotelShow = (list, inner) => {
  const some = list.filter((l) => l.photo).slice(0, 8);
  if (some.length < 2) return "";
  return html`<section class="stays" data-stays>${ask(inner ? "আজ রাতে কোথায় থাকবেন?" : "কোথায় থাকবেন?", inner)}
  ${some.map((l, i) => html`<a class="inn${i ? "" : " on"}" href="/place/${l.slug}" draggable="false"${i > 1 ? raw(" hidden") : ""}><span class="about"><b>${l.name}</b><span>${placeName(l)}</span>${l.price ? html`<em>${taka(l.price)} ${TYPES.hotel.priceUnit}</em>` : ""}</span><span class="view"><img src="/img/${l.photo}" alt="" width="1000" height="667" draggable="false"${i ? raw(' loading="lazy"') : ""}></span></a>`)}
  <span class="ticks" aria-hidden="true">${some.map((l, i) => html`<i${i ? "" : raw(' class="on"')}></i>`)}</span></section>`;
};

// best: by reviews alone, for the large photos; list: with the sponsored ones first
export function typeIndex(ctx, type, best, list, counts) {
  const table = type === "hotel" ? hotelShow(best) : foodTable(counts);
  const t = TYPES[type];
  const c = crumbs(ctx, [["হোম", "/"], [t.bn, `/${t.path}`]]);
  return page(ctx, {
    title: `বাংলাদেশের সব জেলার ${t.bn} | ${t.en} in Bangladesh`,
    desc: `৬৪ জেলার ${t.bn} খুঁজুন। ঠিকানা, ফোন নম্বর, দাম ও ছবি দেখে সরাসরি যোগাযোগ করুন।`,
    path: `/${t.path}`, ld: [c.ld],
    body: html`${table
      ? html`${table}<div class="wrap head"><h2>${type === "hotel" ? "কোন জেলায় থাকবেন?" : "কোন জেলায় খাবেন?"}</h2>${searchForm({ type, only: true })}</div>`
      : html`<div class="wrap head">${c.view}<h1>সব জেলার ${t.bn}</h1>${searchForm({ type, only: true })}</div>`}
    ${list.length ? html`<section class="wrap block">${cards(list)}${sorted(list)}</section>` : ""}
    <section class="wrap block"><h2>জেলা বাছুন</h2>${chips(t.path, DISTRICTS)}</section>`,
  });
}

// here: the food list starts with what is near the visitor; away: the visitor is outside the country
export function results(ctx, { type, list, heading, district, food, q = "", filter = {}, near, here, away }) {
  const t = TYPES[type];
  const c = (district || food) && crumbs(ctx, [["হোম", "/"], [t.bn, `/${t.path}`], district ? [district.bn, `/${t.path}/${district.slug}`] : [food.name, foodPath(food)]]);
  const real = list.filter((l) => !l.demo);
  const filtered = !!(filter.tag || filter.max);
  const other = type === "hotel" ? "restaurant" : "hotel";
  return page(ctx, {
    title: district ? `${district.bn} ${t.bn} | ${t.en} in ${district.en}` : heading,
    desc: district
      ? `${district.bn} জেলার ${t.bn}: ঠিকানা, ফোন নম্বর, দাম ও ছবি। ${t.en} in ${district.en}, Bangladesh.`
      : `${heading}: ঠিকানা, ফোন নম্বর ও দাম।`,
    // Empty and filtered pages stay out of Google: thin or repeated pages hurt the whole site
    index: !!c && real.length > 0 && !filtered && !here && !away,
    ld: c && real.length ? [c.ld, { "@context": "https://schema.org", "@type": "ItemList", itemListElement: real.map((l, i) => ({ "@type": "ListItem", position: i + 1, url: `${ctx.origin}/place/${l.slug}`, name: l.name })) }] : [],
    body: html`${near
      ? html`<section class="hero nearby"><div class="wrap"><div class="ask"><h1>${heading}</h1><p>সবচেয়ে কাছেরটা ${bnNum(Math.round(Math.min(...list.map((l) => l.km)) * 10) / 10)} কিমি দূরে। মাঝের গোল বিন্দুটা আপনি, পিনে চাপলে সেই জায়গাটা দেখাবে।</p>${searchForm({ type, q })}</div>${radar(near, list)}</div></section>`
      : food
        ? html`<section class="feast one"><div class="wrap"><div>${c.view}<h1>${heading}</h1><p>${food.line}</p></div>${plate(food, ' class="dish"')}</div></section>`
        : html`<div class="wrap head">${c ? c.view : ""}<h1>${heading}</h1>${searchForm({ type, q })}</div>`}
    <div class="wrap block">
    ${district ? html`<form class="filter"><label>সুবিধা বা ধরন <select name="tag"><option value="">সব</option>${t.tags.map((g) => html`<option${g === filter.tag ? raw(" selected") : ""}>${g}</option>`)}</select></label>
      <label>${t.priceLabel} (সর্বোচ্চ) <input name="max" type="number" min="1" inputmode="numeric" value="${filter.max || ""}" placeholder="টাকা"></label><button class="btn line">ফিল্টার করুন</button></form>` : ""}
    ${list.length
      ? html`<p class="count">${bnNum(list.length)}টি ${t.bn} পাওয়া গেছে</p>${food && (list.length > 1 || here || away) ? (here ? html`<p class="closer"><a class="more" href="${foodPath(food)}">দূরত্ব ছাড়া সাজান</a></p>` : html`<p class="closer"><button type="button" class="btn line" data-closer>আমার কাছেরগুলো আগে দেখান</button> <span role="status" data-closer-msg>${away ? "আপনার লোকেশন বাংলাদেশের বাইরে দেখাচ্ছে।" : ""}</span></p>`) : ""}${cards(list, !!near)}${sorted(list, near || here)}`
      : html`<div class="empty"><h2>${filtered ? "এই ফিল্টারে কিছু মেলেনি" : `এখানে এখনো কোনো ${t.bn} যোগ হয়নি`}</h2><p>${filtered ? "ফিল্টার বদলে দেখুন।" : food ? "টেবিল থেকে অন্য খাবার বেছে দেখুন। আপনার নিজের ব্যবসা থাকলে এখানে প্রথম হতে পারেন।" : "পাশের জেলা খুঁজে দেখুন। আপনার নিজের ব্যবসা থাকলে এখানে প্রথম হতে পারেন।"}</p>${filtered ? html`<a class="btn" href="${ctx.url.pathname}">ফিল্টার মুছুন</a>` : html`<a class="btn" href="/pricing">ব্যবসা যোগ করুন</a>`}</div>`}
    ${food ? html`<h2 class="gap">অন্য খাবার</h2><ul class="chips">${FOODS.filter((f) => f !== food).map((f) => html`<li><a href="${foodPath(f)}">${f.name}</a></li>`)}</ul>` : ""}
    ${district ? html`<p class="more-row"><a class="more" href="/${TYPES[other].path}/${district.slug}">${district.bn} জেলার ${TYPES[other].bn} দেখুন</a></p>` : ""}
    </div>`,
  });
}

const heart = raw('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500S3.500 15.500 3.500 9.300A4.700 4.700 0 0 1 12 6.700a4.700 4.700 0 0 1 8.500 2.600c0 6.200-8.500 11.200-8.500 11.200Z"/></svg>');

// A business whose plan has run out: its name and address only, and out of Google
export const restingPlace = (ctx, l) => page(ctx, {
  title: `${l.name}, ${placeName(l)}`, desc: `${l.name}, ${placeName(l)}`, index: false, bare: true,
  body: html`<h1>${l.name}</h1><p class="lead">${TYPES[l.type].bn}, ${placeName(l)}</p><p>${l.address}</p>${message("ছবি, ফোন ও দাম এখন দেখানো হচ্ছে না।", "info")}
<p><a class="btn" href="/${TYPES[l.type].path}/${l.district}">${BY_SLUG[l.district].bn}: অন্য ${TYPES[l.type].bn} দেখুন</a></p>`,
});

// What people say about a place. mine: the viewer owns it and may answer
function reviewPart(ctx, l, { reviews, own }, live) {
  const mine = !!ctx.user && ctx.user.id === l.user_id, here = `/place/${l.slug}`;
  const tell = (about) => html`<details class="tell"><summary>${about ? "রিপোর্ট করুন" : "এই পেজে ভুল আছে? জানান"}</summary><form method="post" action="/report/${l.id}">${about ? html`<input type="hidden" name="review" value="${about}">` : ""}${field("কী ভুল আছে", "why", "", 'required minlength="5" maxlength="300"')}<button class="btn line">পাঠান</button></form></details>`;
  const write = !ctx.user ? html`<p><a class="btn line" rel="nofollow" href="/login?next=${here}">রিভিউ দিতে লগইন করুন</a></p>`
    : own?.hidden ? message(`আপনার রিভিউ সরানো হয়েছে। কারণ: ${own.hidden}`, "info")
      : html`${ctx.user.role === "customer" ? html`<form method="post" action="/review/${l.id}"><fieldset class="pick"><legend>${own ? "আপনার রিভিউ বদলান" : "আপনার রিভিউ দিন"}</legend>${[5, 4, 3, 2, 1].map((n) => html`<label><input type="radio" name="stars" value="${n}" required${own?.stars === n ? raw(" checked") : ""}> ${bnNum(n)} তারা</label>`)}</fieldset>
<label class="f">কেমন লাগল (না লিখলেও চলে)<textarea name="text" maxlength="600" rows="3">${own?.text || ""}</textarea><small>রিভিউয়ের সাথে আপনার নাম সবাই দেখবে।</small></label><button class="btn">${own ? "সেভ করুন" : "রিভিউ দিন"}</button></form>` : ""}
${own ? html`<form class="drop" method="post" action="/review/${l.id}/delete" data-sure="আপনার রিভিউ মুছে যাবে।"><button class="btn line">রিভিউ মুছুন</button></form>` : ""}`;
  return html`<section id="reviews"><h2>রিভিউ</h2>${l.reviews ? html`<p class="big">${rated(average(l))} <b>${bnNum(average(l))}</b> (${bnNum(l.reviews)}টি রিভিউ)</p>` : html`<p>এখনো কেউ রিভিউ দেননি।</p>`}
${reviews.map((r) => html`<article class="said"><h3>${r.name}</h3><p>${rated(r.stars)} ${bnDate(r.at)}</p>${r.text ? html`<p class="about">${r.text}</p>` : ""}${r.reply ? html`<blockquote><b>মালিকের উত্তর</b><p class="about">${r.reply}</p></blockquote>` : ""}
${mine ? html`<details class="tell"><summary>${r.reply ? "উত্তর বদলান" : "উত্তর দিন"}</summary><form method="post" action="/reply/${r.id}"><label class="f">আপনার উত্তর<textarea name="text" maxlength="600" rows="3">${r.reply}</textarea></label><button class="btn line">সেভ করুন</button></form></details>` : ""}${live && ctx.user && ctx.user.id !== r.user_id ? tell(r.id) : ""}</article>`)}
${live ? html`${write}${ctx.user && !mine ? tell() : ""}` : ""}</section>`;
}

export function place(ctx, l, { photos, reviews, own, saved, preview, note = {} }) {
  const t = TYPES[l.type], d = BY_SLUG[l.district];
  const path = `/place/${l.slug}`;
  const c = crumbs(ctx, [["হোম", "/"], [t.bn, `/${t.path}`], [d.bn, `/${t.path}/${d.slug}`], [l.name, path]]);
  const tags = l.tags ? l.tags.split("|") : [];
  const to = l.lat != null ? `${l.lat},${l.lng}` : `${l.name}, ${l.address}, ${d.en}, Bangladesh`;
  const live = !preview && !l.demo;
  const ld = {
    "@context": "https://schema.org", "@type": t.schema, name: l.name, url: ctx.origin + path, description: l.about,
    telephone: l.phone, address: { "@type": "PostalAddress", streetAddress: l.address, addressLocality: l.area, addressRegion: d.en, addressCountry: "BD" },
    ...(l.lat != null && { geo: { "@type": "GeoCoordinates", latitude: l.lat, longitude: l.lng } }),
    ...(l.price && { priceRange: `৳${l.price}+` }),
    ...(l.reviews && { aggregateRating: { "@type": "AggregateRating", ratingValue: average(l), reviewCount: l.reviews, bestRating: 5, worstRating: 1 } }),
    ...(photos.length && { image: photos.map((p) => `${ctx.origin}/img/${p.id}`) }),
    ...(l.type === "hotel" && tags.length && { amenityFeature: tags.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })) }),
  };
  return page(ctx, {
    title: `${l.name}, ${l.area}, ${d.bn}`,
    desc: `${l.name}: ${l.address}, ${d.bn}। ${l.about}`.slice(0, 155),
    path, index: live, ld: live ? [ld, c.ld] : [], image: photos[0] && `/img/${photos[0].id}`,
    body: html`<div class="wrap place">
    ${message(note.bad)}${message(note.ok, "ok")}${preview ? message("এটা শুধু আপনি দেখছেন। অনুমোদন ও পেমেন্ট শেষ হলে সবাই দেখতে পাবে।", "info") : ""}
    ${l.demo ? message("এটা একটা নমুনা। সত্যিকারের ব্যবসা নয়।", "info") : ""}
    ${c.view}
    <h1>${l.name}</h1><p class="sub">${l.address}, ${placeName(l)}</p>
    ${l.handle ? html`<p class="by">পরিচালনায় <a href="/business/${l.handle}">${l.business}</a></p>` : ""}
    ${photos.length ? html`<div class="shots n${Math.min(photos.length, 3)}">${photos.map((p, i) => html`<img src="/img/${p.id}" alt="${l.name}, ছবি ${bnNum(i + 1)}"${i > 2 ? raw(' loading="lazy"') : ""}>`)}</div>` : html`<div class="shots n0">${mapCover(l, true)}</div>`}
    <div class="cols"><div>
      ${wayPart(l)}
      <h2>${t.bn} সম্পর্কে</h2><p class="about">${l.about}</p>
      ${tags.length ? html`<h2>যা যা আছে</h2><ul class="has">${tags.map((g) => { const f = l.type === "restaurant" && FOODS.find((x) => x.tag === g); return html`<li>${f ? html`<a href="${foodPath(f)}">${g}</a>` : g}</li>`; })}</ul>` : ""}
      ${reviewPart(ctx, l, { reviews, own }, !preview)}
    </div>
    <aside data-hit="${live ? l.id : ""}">
      ${l.price ? html`<p class="big"><b>${taka(l.price)}</b> ${t.priceUnit} থেকে</p>` : ""}
      ${l.hours ? html`<p>খোলা: ${l.hours}</p>` : ""}
      ${l.phone ? html`<a class="btn" data-contact href="tel:+${l.phone}">ফোন করুন</a><p class="num">+${l.phone}</p>` : ""}
      ${l.whatsapp ? html`<a class="btn line" data-contact rel="nofollow noopener" target="_blank" href="https://wa.me/${l.whatsapp}">WhatsApp করুন</a>` : ""}
      <a class="btn line" data-contact rel="nofollow noopener" target="_blank" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(to)}">ম্যাপে রাস্তা দেখুন</a>
      ${ctx.user
        ? html`<form method="post" action="/save/${l.id}"><input type="hidden" name="on" value="${saved ? 0 : 1}"><button class="btn line save${saved ? " on" : ""}">${heart}${saved ? "সেভ করা আছে" : "সেভ করে রাখুন"}</button></form>`
        : html`<a class="btn line save" rel="nofollow" href="/login?next=${path}">${heart}সেভ করে রাখুন</a>`}
      <p class="fine">দাম ও তথ্য মালিকের দেওয়া। যাওয়ার আগে ফোনে নিশ্চিত হোন।</p>
    </aside></div></div>`,
  });
}

const planCards = (action) => html`<div class="plans">${Object.entries(PLANS).map(([k, p]) => html`<section class="plan ${k}"><h2>${p.name}</h2>${k === FREE.plan ? html`<p class="big"><b>${FREE.text} ফ্রি</b></p><p>তারপর মাসে ${taka(p.price)}</p>` : html`<p class="big"><b>${taka(p.price)}</b> মাসে</p>`}<p>একবারে ${TERMS[12].name} নিলে ${taka(costOf(k, 12))}</p><ul>${p.points.map((x) => html`<li>${x}</li>`)}</ul>${action(k, p)}</section>`)}</div>`;

// The same words for owners, before they pay, and for visitors
const ranking = html`<p>টাকা দিয়ে শুধু প্রথম ${bnNum(ORDER.sponsored)}টা জায়গা পাওয়া যায়। সেটা Max প্ল্যানের, আর পাশে “স্পনসর্ড” লেখা থাকে। Max বেশি হলে ${bnNum(ORDER.minutes)} মিনিট পরপর পালা বদলায়। কাছের জায়গা খুঁজলে ${bnNum(ORDER.near)} কিমির মধ্যে থাকলেই উপরে আসে।</p>
  <p>বাকি সবাই রিভিউ দেখে সাজানো। শুধু গড় তারা না, কতজন দিয়েছেন সেটাও ধরা হয়, তাই একজনের ৫ তারা দিয়ে প্রথম হওয়া যায় না। রিভিউ না থাকলে মাঝামাঝি থেকে শুরু। রিভিউ সমান হলে বড় প্ল্যান আগে।</p>
  <p>অন্তত ${bnNum(ORDER.enough)}টা রিভিউ পেয়ে গড় ${bnNum(ORDER.lowest)} তারার নিচে থাকলে Max প্ল্যানেও “স্পনসর্ড” জায়গা পাওয়া যায় না। রেটিং উঠলে আবার পাওয়া যায়।</p>`;

export const pricing = (ctx) => page(ctx, {
  title: "রেস্টুরেন্ট ও হোটেল যোগ করুন: প্ল্যান ও দাম",
  desc: `আপনার রেস্টুরেন্ট বা হোটেল ${SITE.name}-এ যোগ করুন। মাসে ${taka(PLANS.normal.price)}, ${taka(PLANS.pro.price)} ও ${taka(PLANS.max.price)} টাকার তিনটি প্ল্যান। Normal প্রথম ${FREE.text} ফ্রি।`,
  body: html`<div class="wrap head"><h1>আপনার ব্যবসা যোগ করুন</h1><p class="lead">প্রতিটি রেস্টুরেন্ট বা হোটেলের জন্য আলাদা প্ল্যান। ${TERMS[1].name} বা একবারে ${TERMS[12].name}ের জন্য নিন। নিজে থেকে কোনো টাকা কাটে না।</p></div>
  <div class="wrap block">${planCards((k, p) => html`<a class="btn ${k === "max" ? "sun" : "line"}" href="${ctx.user ? "/dashboard" : "/signup/business"}">${p.name} দিয়ে শুরু করুন</a>`)}
  <h2>যেভাবে কাজ করে</h2><ol class="steps"><li>বিজনেস অ্যাকাউন্ট খুলে ব্যবসার তথ্য ও ছবি দিন।</li><li>Normal ${FREE.text} ফ্রি নিন, অথবা Pro বা Max বেছে bKash বা Nagad-এ টাকা পাঠিয়ে TrxID দিন।</li><li>আমরা তথ্য মিলিয়ে চালু করে দেব। ফ্রি সময় গোনা শুরু হয় যেদিন পেজ চালু হয়, সেদিন থেকে।</li><li>ফ্রি সময় শেষ হওয়ার ${bnNum(REMIND_DAYS)} দিন আগে ড্যাশবোর্ডে জানাব। এরপর চালু রাখতে মাসে ${taka(PLANS[FREE.plan].price)}। না নিলে কোনো টাকা লাগবে না, পেজে শুধু নাম ও ঠিকানা থাকবে।</li></ol>
  <h2 class="gap">তালিকায় কে আগে</h2>${ranking}</div>`,
});

export const privacy = (ctx) => page(ctx, {
  title: "গোপনীয়তা ও নিয়ম", desc: `${SITE.name} কোন তথ্য রাখে এবং কীভাবে ব্যবহার করে।`, bare: true,
  body: html`<h1>গোপনীয়তা ও নিয়ম</h1>
  <h2>যারা খোঁজেন</h2><p>খুঁজতে অ্যাকাউন্ট লাগে না। অ্যাকাউন্ট খুললে আপনার নাম, ইমেইল ও সেভ করা জায়গার তালিকা রাখা হয়, আর প্রোফাইলে দিলে ছবি, জেলা ও পরিচিতি। এগুলো অন্য কাউকে দেখানো হয় না। তবে রিভিউ দিলে তার সাথে আপনার নাম সবাই দেখে। “আমার কাছের জায়গা” বা “আমার কাছেরগুলো আগে” চাপলে আপনার আনুমানিক লোকেশন শুধু ওই সার্চের ফল দেখাতে ব্যবহার হয়, আমাদের ডেটাবেসে রাখা হয় না। কোনো জায়গার পেজে “আমার থেকে কত দূরে?” চাপলে হিসাবটা আপনার ফোনেই হয়, লোকেশন আমাদের কাছে আসে না।</p>
  <h2>যারা ব্যবসা যোগ করেন</h2><p>নাম, ইমেইল, ফোন, ব্যবসার তথ্য এবং পেমেন্টের TrxID রাখা হয়। একই ব্যবসা যেন বারবার ফ্রি সময় না নেয়, সেজন্য ফ্রি নেওয়া ব্যবসার নাম ও ফোন মুছে ফেলার পরেও রাখা হয়। ব্যবসার নাম, ঠিকানা, ফোন, ছবি এবং বিজনেস প্রোফাইলের লোগো, কভার, পরিচিতি ও লিংক সবাই দেখতে পায়। লগইনের ইমেইল দেখানো হয় না। পাসওয়ার্ড ও রিকভারি কোড সরাসরি রাখা হয় না, এমন রূপে রাখা হয় যা থেকে আসলটা পড়া যায় না।</p>
  <h2>রিভিউ</h2><p>রিভিউ দেন সাধারণ অ্যাকাউন্টের মানুষ, এক জায়গায় একজন একটাই। বিজনেস অ্যাকাউন্ট থেকে দেওয়া যায় না। মালিক উত্তর দিতে পারেন, মুছতে পারেন না। গালি, মিথ্যা বা অন্যের ব্যক্তিগত তথ্য থাকলে আমরা সরিয়ে দিই। কেউ সেখানে সত্যিই গেছেন কি না আমরা যাচাই করতে পারি না।</p>
  <h2>অ্যাকাউন্ট মুছে ফেলা</h2><p>“ইমেইল ও পাসওয়ার্ড” পেজ থেকে নিজেই মুছতে পারেন। আপনার প্রোফাইল, ব্যবসা, ছবি, রিভিউ ও সেভ করা তালিকা সাথে সাথে সাইট থেকে মুছে যায়। টাকার হিসাবের জন্য পেমেন্টের TrxID, পরিমাণ ও যে নম্বর থেকে টাকা এসেছে সেটা থাকে।</p>
  <h2>তালিকার ক্রম</h2>${ranking}
  <h2>ভুল তথ্য</h2><p>ভুয়া তথ্য, অন্যের ছবি বা অন্যের ব্যবসা যোগ করলে তা সরিয়ে দেওয়া হবে। লগইন করে ওই পেজের নিচ থেকে জানাতে পারেন।</p>
  <h2>খাবারের টেবিলের ছবি</h2><p>ঘোরানো টেবিলের ছবিগুলো শুধু খাবারের ধরন বোঝাতে, কোনো নির্দিষ্ট রেস্টুরেন্টের নয়। ছবিগুলো <a rel="noopener" href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> লাইসেন্সে নেওয়া, গোল করে কেটে প্লেটে বসানো হয়েছে।</p><ul>${FOODS.map(({ name, credit: [title, by, at] }) => html`<li>${name}: <a rel="nofollow noopener" href="${at}">${title || "ছবি"}</a>, ${by}</li>`)}</ul>`,
});

export const notFound = (ctx) => page(ctx, {
  title: "পেজটি পাওয়া যায়নি", desc: "পেজটি নেই।", index: false,
  body: html`<div class="wrap head"><h1>এই পেজটি এখানে নেই</h1><p class="lead">লিংক ভুল হতে পারে, অথবা ব্যবসাটি আর তালিকায় নেই। নিচে আবার খুঁজুন।</p>${searchForm()}</div>`,
});

// Stands on its own: it must still work when the database, or the rest of this file, does not
export const broken = (id) => `<!doctype html><html lang="bn"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>একটু পরে আসুন | ${SITE.name}</title><link rel="stylesheet" href="/style.css"><main class="wrap narrow"><h1>একটা সমস্যা হয়েছে</h1><p class="lead">একটু পর আবার চেষ্টা করুন। এইমাত্র কিছু লিখে থাকলে সেটা সেভ না-ও হতে পারে।</p><p>সমস্যার নম্বর: <b>${id}</b></p><p><a class="btn" href="/">হোম পেজে যান</a></p></main></html>`;

/* ---------- owner pages ---------- */

const field = (label, name, v = "", attrs = "", hint = "") => html`<label class="f">${label}<input name="${name}" value="${v ?? ""}" ${raw(attrs)}>${hint ? html`<small>${hint}</small>` : ""}</label>`;

const priv = (ctx, title, body) => page(ctx, { title, desc: title, index: false, bare: true, body });

const EMAIL = 'type="email" required maxlength="120" autocomplete="email"';
const NEW_PASSWORD = 'type="password" required minlength="8" maxlength="100" autocomplete="new-password"';
const onward = (next) => (next ? html`<input type="hidden" name="next" value="${next}">` : "");

export const signupChoice = (ctx, next = "") => priv(ctx, "অ্যাকাউন্ট খুলুন", html`<h1>কোন অ্যাকাউন্ট খুলবেন?</h1>
<div class="kinds">
<a class="kind" href="/signup/customer${next ? `?next=${next}` : ""}"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="16" r="8"/><path d="M8 42c0-9 7-14 16-14s16 5 16 14"/></svg>
<h2>সাধারণ অ্যাকাউন্ট</h2><p>খাওয়া বা থাকার জায়গা খুঁজছেন? পছন্দের জায়গা সেভ করে রাখুন, পরে সহজে খুঁজে পাবেন।</p><b>ফ্রি, শুধু নাম ও ইমেইল লাগে</b></a>
<a class="kind pro" href="/signup/business"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 19 10 7h28l4 12M9 23v18h30V23M20 41V30h8v11"/><path d="M6 19a4.500 4.500 0 0 0 9 0 4.500 4.500 0 0 0 9 0 4.500 4.500 0 0 0 9 0 4.500 4.500 0 0 0 9 0"/></svg>
<h2>বিজনেস অ্যাকাউন্ট</h2><p>রেস্টুরেন্ট বা হোটেল আছে? ব্যবসা যোগ করুন, ছবি দিন, কতজন দেখল আর যোগাযোগ করল তা জানুন।</p><b>প্রথম ${FREE.text} ফ্রি, তারপর মাসে ${taka(PLANS.normal.price)} থেকে</b></a>
</div><p>আগে থেকেই আছে? <a href="/login${next ? `?next=${next}` : ""}">লগইন করুন</a></p>`);

export const signup = (ctx, role, v = {}, err) => role === "business"
  ? priv(ctx, "বিজনেস অ্যাকাউন্ট খুলুন", html`<h1>বিজনেস অ্যাকাউন্ট খুলুন</h1><p class="lead">এক অ্যাকাউন্টে আপনার সব রেস্টুরেন্ট ও হোটেল চালাতে পারবেন।</p>${message(err)}
<form method="post">${field("ব্যবসা বা প্রতিষ্ঠানের নাম", "business", v.business, 'required maxlength="80" autocomplete="organization"')}${field("আপনার নাম", "name", v.name, 'required maxlength="80" autocomplete="name"', "মালিক বা দায়িত্বে থাকা ব্যক্তি")}${field("ব্যবসার ইমেইল", "email", v.email, EMAIL, "এটা দিয়ে লগইন করবেন")}${field("মোবাইল নম্বর", "phone", v.phone, 'type="tel" required autocomplete="tel" placeholder="01XXXXXXXXX"', "পেমেন্ট বা তথ্য যাচাইয়ে আমরা এই নম্বরে ফোন করতে পারি")}${field("পাসওয়ার্ড", "password", "", NEW_PASSWORD, "কমপক্ষে ৮ অক্ষর, শুধু সংখ্যা নয়")}
<button class="btn">বিজনেস অ্যাকাউন্ট খুলুন</button></form><p>শুধু জায়গা খুঁজছেন? <a href="/signup/customer">সাধারণ অ্যাকাউন্ট খুলুন</a></p>`)
  : priv(ctx, "সাধারণ অ্যাকাউন্ট খুলুন", html`<h1>সাধারণ অ্যাকাউন্ট খুলুন</h1><p class="lead">পছন্দের রেস্টুরেন্ট ও হোটেল সেভ করে রাখুন।</p>${message(err)}
<form method="post">${onward(v.next)}${field("আপনার নাম", "name", v.name, 'required maxlength="80" autocomplete="name"')}${field("ইমেইল", "email", v.email, EMAIL, "এটা দিয়ে লগইন করবেন")}${field("পাসওয়ার্ড", "password", "", NEW_PASSWORD, "কমপক্ষে ৮ অক্ষর, শুধু সংখ্যা নয়")}
<button class="btn">অ্যাকাউন্ট খুলুন</button></form><p>রেস্টুরেন্ট বা হোটেলের মালিক? <a href="/signup/business">বিজনেস অ্যাকাউন্ট খুলুন</a></p>`);

export const login = (ctx, v = {}, err) => priv(ctx, "লগইন", html`<h1>লগইন</h1><p>সাধারণ ও বিজনেস, দুই অ্যাকাউন্টেই এখান থেকে ঢুকবেন।</p>${message(err)}
<form method="post" action="/login">${onward(v.next)}${field("ইমেইল", "email", v.email, 'type="email" required autocomplete="email"')}${field("পাসওয়ার্ড", "password", "", 'type="password" required autocomplete="current-password"')}<button class="btn">লগইন করুন</button></form><p><a href="/forgot">পাসওয়ার্ড ভুলে গেছেন?</a></p><p>নতুন? <a href="/signup${v.next ? `?next=${v.next}` : ""}">অ্যাকাউন্ট খুলুন</a></p>`);

const logout = html`<form method="post" action="/logout"><button class="btn line">লগআউট</button></form>`;

/* ---------- profile ---------- */

const PRO = (u) => u.role === "business";
const titleOf = (u) => (PRO(u) ? u.business : u.name);
// The first written letter: in Bangla a letter and its vowel sign belong together
const initial = (s) => (Intl.Segmenter ? [...new Intl.Segmenter("bn", { granularity: "grapheme" }).segment(s)][0]?.segment : [...s][0]) || "";
const motif = raw('<svg class="motif" viewBox="0 0 64 80" aria-hidden="true"><path d="M32 78C32 78 4 51 4 30A28 28 0 0 1 32 2Z"/><path d="M32 78C32 78 60 51 60 30A28 28 0 0 0 32 2Z"/></svg>');

const profileHead = (u, sub, side = "") => html`<section class="prof tone-${COLORS[u.color] ? u.color : "olive"}" data-me>
<div class="cover-pic" data-pic-cover>${u.cover ? html`<img src="/pic/${u.cover}" alt="">` : motif}</div>
<div class="who"><span class="face" data-pic-face>${u.face ? html`<img src="/pic/${u.face}" alt="">` : html`<span aria-hidden="true">${initial(titleOf(u))}</span>`}</span>
<div class="names"><h1 data-show="title">${titleOf(u)}</h1><p>${sub}</p></div>${side}</div></section>`;

const missing = (u) => [[u.face, "লোগো"], [u.cover, "কভার ছবি"], [u.about, "পরিচিতি"], [u.website || u.facebook, "ওয়েবসাইট বা Facebook"]].filter((x) => !x[0]).map((x) => x[1]);
function progress(u) {
  const left = missing(u), done = 100 - left.length * 25;
  return left.length ? html`<div class="done"><p><b>প্রোফাইল ${bnNum(done)}% সাজানো।</b> বাকি: ${left.join(", ")}</p><progress max="100" value="${done}">${done}%</progress></div>` : "";
}

export function account(ctx, saved, note) {
  const u = ctx.user, pro = PRO(u);
  return page(ctx, {
    title: "আপনার অ্যাকাউন্ট", desc: "আপনার অ্যাকাউন্ট", index: false,
    body: html`<div class="wrap block">${message(note, "ok")}
    ${profileHead(u, `${pro ? "বিজনেস অ্যাকাউন্ট" : "সাধারণ অ্যাকাউন্ট"}${u.district ? `, ${BY_SLUG[u.district].bn}` : ""}`, logout)}
    ${u.about ? html`<p class="about">${u.about}</p>` : ""}
    ${pro ? progress(u) : ""}
    <div class="acts"><a class="btn" href="/account/edit">প্রোফাইল সাজান</a>${pro ? html`<a class="btn line" href="/account/bill">প্ল্যান ও বিল</a><a class="btn line" href="/business/${u.handle}">সবাই যেমন দেখবে</a>` : ""}<a class="btn line" href="/account/security">ইমেইল ও পাসওয়ার্ড</a></div>
    <h2>সেভ করা জায়গা</h2>
    ${saved.length ? cards(saved) : html`<div class="empty"><h3>এখনো কিছু সেভ করেননি</h3><p>কোনো রেস্টুরেন্ট বা হোটেলের পেজে “সেভ করে রাখুন” চাপলে এখানে জমা হবে।</p><a class="btn" href="/">জায়গা খুঁজুন</a></div>`}</div>
    ${pro ? "" : html`<section class="band"><div class="wrap"><div><h2>আপনার রেস্টুরেন্ট বা হোটেল আছে?</h2><p>এই অ্যাকাউন্টকেই বিজনেস অ্যাকাউন্ট বানাতে পারেন। সেভ করা জায়গা থেকে যাবে।</p></div><a class="btn sun" href="/dashboard">বিজনেস অ্যাকাউন্ট করুন</a></div></section>`}`,
  });
}

const picture = (u, kind, label) => html`<div class="up"><b>${label}</b><label class="btn line upload">${u[kind] ? "বদলান" : "ছবি বাছুন"}<input type="file" accept="image/*" aria-label="${label}" data-upload="/account/pic/${kind}" data-left="1" data-side="${kind === "face" ? 500 : 1400}"></label>
${u[kind] ? html`<form method="post" action="/account/pic/${kind}/delete"><button class="btn line">সরান</button></form>` : ""}<p data-upload-msg role="status"></p></div>`;

// v holds what was typed when the form comes back with an error
export function profileForm(ctx, v = {}, err, note) {
  const u = ctx.user, pro = PRO(u), x = { ...u, phone: u.phone.slice(2), ...v };
  return priv(ctx, "প্রোফাইল সাজান", html`${profileHead(u, pro ? "বিজনেস অ্যাকাউন্ট" : "সাধারণ অ্যাকাউন্ট")}
${message(note, "ok")}${message(err)}
<h2>প্রোফাইল সাজান</h2>
<p>${pro ? "আপনার ব্যবসা চালু হলে এই প্রোফাইল সবাই দেখতে পাবে।" : "এই প্রোফাইল শুধু আপনি দেখেন।"}</p>
<div class="ups">${picture(u, "face", pro ? "লোগো" : "আপনার ছবি")}${picture(u, "cover", "কভার ছবি")}</div>
<form method="post" action="/account/edit" data-profile>
<fieldset class="pick swatches"><legend>প্রোফাইলের রং</legend>${Object.entries(COLORS).map(([k, n]) => html`<label class="tone-${k}"><input type="radio" name="color" value="${k}"${k === x.color ? raw(" checked") : ""}><i></i>${n}</label>`)}</fieldset>
${pro ? field("ব্যবসা বা প্রতিষ্ঠানের নাম", "business", x.business, 'required maxlength="80" data-title') : ""}
${field("আপনার নাম", "name", x.name, `required maxlength="80" autocomplete="name"${pro ? "" : " data-title"}`, pro ? "সবাইকে দেখানো হয় না" : "")}
<label class="f">${pro ? "ব্যবসার পরিচিতি" : "নিজের সম্পর্কে (চাইলে)"}<textarea name="about" maxlength="600" rows="4">${x.about}</textarea>${pro ? html`<small>কবে শুরু, কী বিশেষত্ব, কেন মানুষ আসবে।</small>` : ""}</label>
<label class="f">${pro ? "প্রধান জেলা" : "আপনার জেলা (চাইলে)"}<select name="district"><option value="">বাছুন</option>${DISTRICTS.map((d) => html`<option value="${d.slug}"${d.slug === x.district ? raw(" selected") : ""}>${d.bn} (${d.en})</option>`)}</select></label>
${pro ? html`${field("মোবাইল নম্বর", "phone", x.phone, 'type="tel" required autocomplete="tel"', "শুধু আমরা যোগাযোগের জন্য রাখি")}
${field("ওয়েবসাইট (থাকলে)", "website", x.website, 'maxlength="200" inputmode="url" placeholder="example.com"')}
${field("Facebook পেজের লিংক (থাকলে)", "facebook", x.facebook, 'maxlength="200" inputmode="url" placeholder="facebook.com/..."')}` : ""}
<div class="acts"><button class="btn">সেভ করুন</button><a class="btn line" href="/account">অ্যাকাউন্টে ফিরুন</a></div></form>`);
}

const OLD = 'type="password" required autocomplete="current-password"';
export const security = (ctx, note, err) => priv(ctx, "ইমেইল ও পাসওয়ার্ড", html`<h1>ইমেইল ও পাসওয়ার্ড</h1>${message(note, "ok")}${message(err)}
<h2>ইমেইল বদলান</h2><p>এখন আছে: <b class="mail">${ctx.user.email}</b></p>
<form method="post" action="/account/email">${field("নতুন ইমেইল", "email", "", EMAIL)}${field("এখনকার পাসওয়ার্ড", "old", "", OLD)}<button class="btn">ইমেইল বদলান</button></form>
<h2>পাসওয়ার্ড বদলান</h2>
<form method="post" action="/account/password">${field("এখনকার পাসওয়ার্ড", "old", "", OLD)}${field("নতুন পাসওয়ার্ড", "password", "", NEW_PASSWORD, "কমপক্ষে ৮ অক্ষর, শুধু সংখ্যা নয়। বদলালে অন্য সব ফোন ও কম্পিউটার থেকে লগআউট হবে।")}<button class="btn">পাসওয়ার্ড বদলান</button></form>
<h2>নতুন রিকভারি কোড</h2><p>পাসওয়ার্ড ভুলে গেলে এই কোড দিয়ে নিজেই নতুন পাসওয়ার্ড দিতে পারবেন। কোড হারালে এখান থেকে নতুন নিন, আগেরটা বাতিল হবে।</p>
<form method="post" action="/account/recovery">${field("এখনকার পাসওয়ার্ড", "old", "", OLD)}<button class="btn">নতুন কোড নিন</button></form>
<h2>অ্যাকাউন্ট মুছুন</h2><p>${PRO(ctx.user) ? "প্রোফাইল, সব ব্যবসা ও তাদের ছবি মুছে যাবে। প্ল্যানের বাকি দিনের টাকা ফেরত হবে না।" : "প্রোফাইল, সেভ করা জায়গা ও আপনার রিভিউ মুছে যাবে।"} আর ফেরত আনা যাবে না।</p>
<form method="post" action="/account/delete" data-sure="অ্যাকাউন্ট চিরদিনের জন্য মুছে যাবে।">${field("এখনকার পাসওয়ার্ড", "old", "", OLD)}<button class="btn danger">অ্যাকাউন্ট মুছুন</button></form>
<p><a class="btn line" href="/account">অ্যাকাউন্টে ফিরুন</a></p>`);

export const codePage = (ctx, code, next, heading) => priv(ctx, "রিকভারি কোড", html`<h1>${heading}</h1>
<p class="lead">এই রিকভারি কোডটা লিখে রাখুন, বা স্ক্রিনশট নিন। পাসওয়ার্ড ভুলে গেলে এটা দিয়েই ঢুকতে পারবেন।</p>
<div class="code"><b data-code>${code}</b><button type="button" class="btn sun" data-copy>কপি করুন</button></div>
${message("কোডটা আর দেখানো হবে না। কাউকে দেবেন না, আমরাও কখনো চাইব না।", "info")}
<p><a class="btn" href="${next}">লিখে রেখেছি, এগিয়ে যান</a></p>`);

export const forgot = (ctx, v = {}, err) => priv(ctx, "পাসওয়ার্ড ভুলে গেছেন", html`<h1>নতুন পাসওয়ার্ড দিন</h1><p class="lead">অ্যাকাউন্ট খোলার সময় যে রিকভারি কোড পেয়েছিলেন সেটা লাগবে।</p>${message(err)}
<form method="post" action="/forgot">${field("ইমেইল", "email", v.email, EMAIL)}${field("রিকভারি কোড", "code", v.code, 'required maxlength="30" autocomplete="off" autocapitalize="characters" placeholder="XXXX-XXXX-XXXX"')}${field("নতুন পাসওয়ার্ড", "password", "", NEW_PASSWORD, "কমপক্ষে ৮ অক্ষর, শুধু সংখ্যা নয়")}<button class="btn">পাসওয়ার্ড বদলান</button></form><p>কোড হারিয়ে গেলে আমাদের জানান। আপনি আসল মালিক কি না মিলিয়ে নতুন পাসওয়ার্ড দেব।</p><p><a href="/login">লগইনে ফিরুন</a></p>`);

// The page of a business that everyone can see. The login email, the owner's name and the phone stay out of it.
export function business(ctx, u, list, open) {
  const path = `/business/${u.handle}`, real = open && list.some((l) => !l.demo);
  const links = [[u.website, "ওয়েবসাইট"], [u.facebook, "Facebook"]].filter((x) => x[0]);
  const where = u.district ? BY_SLUG[u.district].bn : "";
  return page(ctx, {
    title: where ? `${u.business}, ${where}` : u.business, desc: `${u.business}: ${u.about || "রেস্টুরেন্ট ও হোটেলের তালিকা"}`.slice(0, 155), path, index: real, image: u.cover && `/pic/${u.cover}`,
    ld: real ? [{ "@context": "https://schema.org", "@type": "Organization", name: u.business, url: ctx.origin + path, ...(u.about && { description: u.about }), ...(u.face && { logo: `${ctx.origin}/pic/${u.face}` }), ...(links.length && { sameAs: links.map((x) => x[0]) }) }] : [],
    body: html`<div class="wrap block">${open ? "" : message("এটা শুধু আপনি দেখছেন। অন্তত একটা ব্যবসা চালু হলে সবাই দেখতে পাবে।", "info")}
    ${profileHead(u, [where, list.length ? `${bnNum(list.length)}টি ব্যবসা` : ""].filter(Boolean).join(", "), ctx.user?.id === u.id ? html`<a class="btn line" href="/account/edit">প্রোফাইল সাজান</a>` : "")}
    ${u.about ? html`<p class="about">${u.about}</p>` : ""}
    ${links.length ? html`<div class="acts">${links.map(([to, name]) => html`<a class="btn line" rel="nofollow ugc noopener" target="_blank" href="${to}">${name}</a>`)}</div>` : ""}
    <h2>আমাদের রেস্টুরেন্ট ও হোটেল</h2>
    ${list.length ? cards(list) : html`<div class="empty"><p>এখনো কোনো ব্যবসা চালু নেই।</p></div>`}</div>`,
  });
}

export const upgrade = (ctx, v = {}, err) => priv(ctx, "বিজনেস অ্যাকাউন্ট করুন", html`<h1>বিজনেস অ্যাকাউন্ট করুন</h1><p class="lead">ব্যবসা যোগ করতে এই দুটি তথ্য লাগবে। ইমেইল ও পাসওয়ার্ড আগেরটাই থাকবে। ব্যবসা চালু হলে আপনার প্রোফাইলের ছবি, কভার ও পরিচিতি তখন সবাই দেখতে পাবে।</p>${message(err)}
<form method="post" action="/account/upgrade">${field("ব্যবসা বা প্রতিষ্ঠানের নাম", "business", v.business, 'required maxlength="80" autocomplete="organization"')}${field("মোবাইল নম্বর", "phone", v.phone, 'type="tel" required autocomplete="tel" placeholder="01XXXXXXXXX"')}<button class="btn">বিজনেস অ্যাকাউন্ট করুন</button></form>`);

function state(l) {
  if (l.status === "rejected") return ["bad", `ফেরত দেওয়া হয়েছে${l.note ? `: ${l.note}` : ""}। তথ্য ঠিক করে আবার সেভ করুন।`];
  if (l.waiting) return ["info", "পেমেন্ট যাচাই চলছে।"];
  if (l.free === 1 && !l.paid_until) return ["info", `তথ্য যাচাই চলছে। পেজ চালু হলে সেদিন থেকে ${FREE.text} ফ্রি।`];
  if (l.paid_until < now()) return ["bad", l.plan ? "প্ল্যানের মেয়াদ শেষ। আবার প্ল্যান নিলে চালু হবে।" : "প্ল্যান নেওয়া হয়নি।"];
  if (l.status === "pending") return ["info", "পেমেন্ট হয়েছে। তথ্য যাচাই চলছে।"];
  const days = Math.ceil((l.paid_until - now()) / 86400), free = l.free_until === l.paid_until;
  if (days <= REMIND_DAYS) return ["info", `${free ? "ফ্রি সময়" : "মেয়াদ"} শেষ হতে ${bnNum(days)} দিন বাকি (${bnDate(l.paid_until)})। এ পর্যন্ত ${bnNum(l.views)} বার আপনার পেজ দেখা হয়েছে, ${bnNum(l.contacts)} বার যোগাযোগের বাটন চাপা হয়েছে। চালু রাখতে মাসে ${taka(PLANS[l.plan].price)}।`];
  if (free) return ["ok", `চালু আছে। ${PLANS[l.plan].name} ফ্রি, ${bnDate(l.paid_until)} পর্যন্ত। তারপর মাসে ${taka(PLANS[l.plan].price)}।`];
  return ["ok", `চালু আছে। ${PLANS[l.plan].name} প্ল্যান, ${bnDate(l.paid_until)} পর্যন্ত।`];
}

// Facebook makes the post from the page's own title and photo
const facebook = (ctx, l) => html`<a class="btn line" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${ctx.origin}/place/${l.slug}`)}">Facebook-এ শেয়ার করুন</a>`;

export const dashboard = (ctx, list) => priv(ctx, "ড্যাশবোর্ড", html`<div class="bar"><div><h1>${ctx.user.business}</h1><p>${ctx.user.name}, বিজনেস অ্যাকাউন্ট</p></div>${logout}</div>
${progress(ctx.user)}<div class="acts"><a class="btn line" href="/account/bill">প্ল্যান ও বিল</a><a class="btn line" href="/account/edit">প্রোফাইল সাজান</a><a class="btn line" href="/business/${ctx.user.handle}">প্রোফাইল দেখুন</a></div>
${list.length ? html`<dl class="sums"><div><dt>চালু ব্যবসা</dt><dd>${bnNum(list.filter((l) => l.status === "approved" && l.paid_until > now()).length)}</dd></div><div><dt>মোট দেখা</dt><dd>${bnNum(list.reduce((n, l) => n + l.views, 0))}</dd></div><div><dt>মোট যোগাযোগ</dt><dd>${bnNum(list.reduce((n, l) => n + l.contacts, 0))}</dd></div></dl>` : ""}
${list.length ? list.map((l) => { const [kind, text] = state(l); return html`<section class="mine"><h2><a href="/place/${l.slug}">${l.name}</a></h2><p>${TYPES[l.type].bn}, ${placeName(l)}</p>${message(text, kind)}${l.plan === "max" && l.paid_until > now() && !mayLead(l) ? message(`রেটিং ${bnNum(average(l))}, তাই এখন “স্পনসর্ড” জায়গায় দেখাচ্ছে না। গড় ${bnNum(ORDER.lowest)} তারা বা বেশি হলে আবার দেখাবে।`, "bad") : ""}
<p>${bnNum(l.views)} বার দেখা হয়েছে, ${bnNum(l.contacts)} বার যোগাযোগের বাটন চাপা হয়েছে</p>
<div class="acts"><a class="btn line" href="/dashboard/${l.id}/edit">তথ্য বদলান</a><a class="btn line" href="/dashboard/${l.id}/photos">ছবি</a><a class="btn" href="/dashboard/${l.id}/pay">${l.paid_until > now() ? "মেয়াদ বাড়ান" : "প্ল্যান নিন"}</a>${l.status === "approved" && l.paid_until > now() ? facebook(ctx, l) : ""}</div></section>`; }) : html`<div class="empty"><h2>এখনো কোনো ব্যবসা যোগ করেননি</h2><p>নাম, ঠিকানা ও ফোন নম্বর হাতে নিয়ে শুরু করুন।</p></div>`}
<p><a class="btn sun" href="/dashboard/new">নতুন ব্যবসা যোগ করুন</a></p>`);

/* ---------- the monthly plan and its bills ---------- */

// Days left, and whether they are free ones
const term = (l) => { const days = Math.max(0, Math.ceil((l.paid_until - now()) / 86400)); return { days, free: days > 0 && l.free_until === l.paid_until }; };

function billOf(l) {
  const p = PLANS[l.plan], { days, free } = term(l), soon = days <= REMIND_DAYS;
  const bill = p && (l.months === 12 ? `${TERMS[12].name}ের ${taka(costOf(l.plan, 12))}` : taka(p.price));
  const say = days ? `আর ${bnNum(days)} দিন বাকি। পরের বিল ${bnDate(l.paid_until)}, ${bill}।`
    : l.free === 1 ? `পেজ চালু হলে সেদিন থেকে ${FREE.text} ফ্রি।`
    : l.paid_until ? `মেয়াদ শেষ হয়েছে ${bnDate(l.paid_until)}। পেজে এখন শুধু নাম ও ঠিকানা দেখাচ্ছে।`
    : l.waiting ? "" : "প্ল্যান নেওয়া হয়নি, তাই পেজ চালু হয়নি।";
  return html`<section class="mine"><h2>${l.name}</h2>
${p ? html`<p class="costs"><b>${p.name}</b> <span>${free ? `এখন ফ্রি, তারপর মাসে ${taka(p.price)}` : `মাসে ${taka(p.price)}`}</span></p>` : ""}
${days ? html`<span class="lasts${soon ? " soon" : ""}" style="--n:${Math.min(100, Math.round((days / (free ? FREE.days : TERMS[l.months].days)) * 100))}%" aria-hidden="true"></span>` : ""}
${say ? html`<p>${say}</p>` : ""}${l.waiting ? message("পেমেন্ট যাচাই চলছে। আবার টাকা পাঠাবেন না।", "info") // no button now, so that nobody pays twice
    : html`<div class="acts"><a class="btn${soon && l.free !== 1 ? "" : " line"}" href="/dashboard/${l.id}/pay">${days ? "মেয়াদ বাড়ান বা প্ল্যান বদলান" : l.paid_until ? "বিল দিয়ে আবার চালু করুন" : "প্ল্যান নিন"}</a></div>`}</section>`;
}

const BILL = { pending: "যাচাই চলছে", approved: "টাকা পেয়েছি", rejected: "টাকা মেলেনি" };

// list: the soonest to end comes first; paid: every payment sent, the newest first; sum: what was really received
export function billPage(ctx, list, paid, sum) {
  const monthly = list.reduce((n, l) => { const t = term(l); return n + (t.days && !t.free ? PLANS[l.plan].price : 0); }, 0);
  return priv(ctx, "প্ল্যান ও বিল", html`<h1>প্ল্যান ও বিল</h1>
${list.length ? html`<dl class="sums"><div><dt>এখন মাসে মোট</dt><dd>${taka(monthly)}</dd></div><div><dt>এ পর্যন্ত দিয়েছেন</dt><dd>${taka(sum)}</dd></div></dl>${list.map(billOf)}`
  : html`<div class="empty"><h2>এখনো কোনো ব্যবসা যোগ করেননি</h2><p>প্রতিটি রেস্টুরেন্ট বা হোটেলের প্ল্যান আলাদা। আগে ব্যবসা যোগ করুন।</p><a class="btn" href="/dashboard/new">ব্যবসা যোগ করুন</a></div>`}
${paid.length ? html`<h2 class="gap">আগের বিল</h2><ul class="bills">${paid.map((p) => html`<li><p><b>${PLANS[p.plan]?.name ?? p.plan} ${TERMS[p.months].name}, ${p.name || "মুছে ফেলা ব্যবসা"}</b><span>${bnDate(p.created_at)}</span><span>TrxID ${p.trxid}</span></p><p><b>${taka(p.amount)}</b><span class="${p.status}">${BILL[p.status]}</span></p>${p.status === "rejected" && p.listing_id ? html`<a href="/dashboard/${p.listing_id}/pay">TrxID মিলিয়ে আবার পাঠান</a>` : ""}</li>`)}</ul>` : ""}
<p class="fine">${TERMS[1].name} মানে ${bnNum(TERMS[1].days)} দিন, ${TERMS[12].name} মানে ${bnNum(TERMS[12].days)} দিন। নিজে থেকে কোনো টাকা কাটে না। শেষ হওয়ার ${bnNum(REMIND_DAYS)} দিন আগে এখানে ও ড্যাশবোর্ডে মনে করিয়ে দেব।</p>
<p><a class="btn line" href="/dashboard">ড্যাশবোর্ড</a></p>`);
}

export function listingForm(ctx, v = {}, err, id) {
  const type = TYPES[v.type] ? v.type : "restaurant";
  const has = [].concat(v.tags || []);
  return priv(ctx, id ? "তথ্য বদলান" : "নতুন ব্যবসা", html`<h1>${id ? "তথ্য বদলান" : "নতুন ব্যবসা যোগ করুন"}</h1>${message(err)}
<form method="post" data-listing>
<fieldset class="pick"><legend>ব্যবসার ধরন</legend>${Object.entries(TYPES).map(([k, t]) => html`<label><input type="radio" name="type" value="${k}"${k === type ? raw(" checked") : ""}> ${t.bn}</label>`)}</fieldset>
${field("ব্যবসার নাম", "name", v.name, 'required maxlength="80"')}
<label class="f">জেলা<select name="district" required><option value="">বাছুন</option>${DISTRICTS.map((d) => html`<option value="${d.slug}"${d.slug === v.district ? raw(" selected") : ""}>${d.bn} (${d.en})</option>`)}</select></label>
${field("এলাকা", "area", v.area, 'required maxlength="60" placeholder="যেমন: ধানমন্ডি"')}
${field("ঠিকানা", "address", v.address, 'required maxlength="160" placeholder="বাড়ি, রোড, কাছের পরিচিত জায়গা"')}
<div class="f"><label for="loc">ম্যাপের লোকেশন</label><button type="button" class="btn line" data-here>এখন ব্যবসায় আছি, লোকেশন নিন</button><input id="loc" name="loc" value="${v.loc || ""}" required placeholder="23.7465, 90.3760" maxlength="600"><small data-here-msg role="status">ব্যবসার জায়গায় দাঁড়িয়ে বাটনটা চাপুন। দূরে থাকলে Google Maps-এ জায়গাটা চেপে ধরুন, দুটি সংখ্যা পাবেন, সেগুলো লিখুন।</small><a data-here-map hidden target="_blank" rel="noopener">ম্যাপে দেখে নিন ঠিক আছে কি না</a><small>এটা দিলেই আপনার পেজে ম্যাপ, আর গ্রাহকের থেকে কত দূরে সেটা নিজে থেকে দেখাবে।</small></div>
${field("ফোন নম্বর", "phone", v.phone, 'type="tel" required placeholder="01XXXXXXXXX"', "সবাই দেখতে পাবে")}
${field("WhatsApp নম্বর (থাকলে)", "whatsapp", v.whatsapp, 'type="tel" placeholder="01XXXXXXXXX"')}
${field("দাম (টাকা)", "price", v.price, 'type="number" min="1" max="1000000" inputmode="numeric"', "রেস্টুরেন্ট: জনপ্রতি আনুমানিক খরচ। হোটেল: এক রাতের সর্বনিম্ন ভাড়া।")}
${field("খোলার সময় (থাকলে)", "hours", v.hours, 'maxlength="60" placeholder="সকাল ১০টা থেকে রাত ১১টা"')}
<label class="f">ব্যবসা সম্পর্কে<textarea name="about" required minlength="40" maxlength="1500" rows="6">${v.about || ""}</textarea><small>কী আলাদা, কী খাবার বা রুম আছে, কীভাবে আসবে। নিজের ভাষায় লিখলে Google-এ ভালো কাজ করে।</small></label>
${Object.entries(TYPES).map(([k, t]) => html`<fieldset class="pick tags" data-for="${k}"><legend>${t.bn}: যা যা আছে</legend>${t.tags.map((g) => html`<label><input type="checkbox" name="tags" value="${g}"${has.includes(g) && k === type ? raw(" checked") : ""}> ${g}</label>`)}</fieldset>`)}
<button class="btn">সেভ করুন</button></form>
${id ? html`<form method="post" action="/dashboard/${id}/delete" data-sure="ব্যবসাটি ও এর সব ছবি মুছে যাবে। বাকি মেয়াদও চলে যাবে।"><button class="btn danger">ব্যবসাটি মুছুন</button></form>` : ""}`);
}

export const photosPage = (ctx, l, photos, limit) => priv(ctx, "ছবি", html`<h1>${l.name}: ছবি</h1><p>${bnNum(photos.length)}টি দেওয়া হয়েছে, সর্বোচ্চ ${bnNum(limit)}টি। প্রথম ছবিটা তালিকায় দেখাবে।</p>
<div class="thumbs">${photos.map((p) => html`<figure><img src="/img/${p.id}" alt=""><form method="post" action="/dashboard/${l.id}/photos/${p.id}/delete"><button class="btn line">মুছুন</button></form></figure>`)}</div>
${photos.length < limit ? html`<label class="btn upload">ছবি বাছুন<input type="file" accept="image/*" multiple data-upload="/dashboard/${l.id}/photos" data-left="${limit - photos.length}"></label><p data-upload-msg role="status"></p>` : html`<p>আরও ছবি দিতে বড় প্ল্যান নিন।</p>`}
<p><a class="btn" href="/dashboard/${l.id}/pay">প্ল্যান বাছুন</a> <a class="btn line" href="/dashboard">ড্যাশবোর্ড</a></p>`);

const NEEDED = { photo: ["photos", "অন্তত একটা আসল ছবি দিন"], price: ["edit", "দাম লিখুন"] };
const freeOffer = (l, missing) => html`<section class="plan pro"><h2>${PLANS[FREE.plan].name}: প্রথম ${FREE.text} ফ্রি</h2><p>পেজ চালু হওয়ার দিন থেকে ${FREE.text}। তারপর চালু রাখতে মাসে ${taka(PLANS[FREE.plan].price)}। নিজে থেকে কোনো টাকা কাটে না।</p>${missing.length
    ? html`<p>ফ্রি নিতে আগে এগুলো দিন:</p><ul>${missing.map((m) => html`<li><a href="/dashboard/${l.id}/${NEEDED[m][0]}">${NEEDED[m][1]}</a></li>`)}</ul>`
    : html`<form method="post" action="/dashboard/${l.id}/pay/free"><button class="btn">${FREE.text} ফ্রি নিন</button></form>`}</section>`;

export function payPage(ctx, l, missing, v = {}, err) {
  const offer = !l.free && !l.paid_until, freeNow = l.free_until > now();
  const nums = [["bKash", ctx.env.BKASH_NUMBER], ["Nagad", ctx.env.NAGAD_NUMBER]].filter((n) => n[1]);
  return priv(ctx, "প্ল্যান নিন", html`<h1>${l.name}: প্ল্যান</h1>${message(err)}${offer ? html`${freeOffer(l, missing)}<h2>অথবা টাকা দিয়ে নিন</h2>` : ""}
${nums.length ? html`<form method="post"><fieldset class="pick rows"><legend>প্ল্যান</legend>${Object.entries(PLANS).map(([k, p]) => html`<label><input type="radio" name="plan" value="${k}" required${k === (v.plan || l.plan || (offer ? "pro" : "normal")) ? raw(" checked") : ""}> <b>${p.name}</b> মাসে ${taka(p.price)}, ${TERMS[12].name}ে ${taka(costOf(k, 12))}</label>`)}</fieldset>
<fieldset class="pick rows"><legend>কত দিনের জন্য?</legend>${Object.entries(TERMS).map(([k, t]) => html`<label><input type="radio" name="months" value="${k}" required${k === String(v.months || l.months) ? raw(" checked") : ""}> <b>${t.name}</b> ${bnNum(t.days)} দিন</label>`)}</fieldset>
<p class="total" data-total="${JSON.stringify(Object.fromEntries(Object.keys(PLANS).map((k) => [k, Object.fromEntries(Object.keys(TERMS).map((m) => [m, taka(costOf(k, m))]))])))}" hidden>মোট পাঠাবেন: <b role="status"></b></p>
<p>টাকা এই নম্বরে “Send Money” করুন:</p><ul class="nums">${nums.map(([n, x]) => html`<li>${n}: <b>${x}</b></li>`)}</ul>
${field("যে নম্বর থেকে পাঠিয়েছেন", "sender", v.sender, 'type="tel" required placeholder="01XXXXXXXXX"')}${field("TrxID", "trxid", v.trxid, 'required minlength="8" maxlength="20" autocapitalize="characters"', "টাকা পাঠানোর পর SMS-এ পাবেন")}
<button class="btn">পেমেন্টের তথ্য পাঠান</button></form><p class="fine">মেয়াদ থাকতে প্ল্যান বদলালে বাকি দিনগুলো নতুন দামের হিসাবে যোগ হবে।${freeNow ? ` ফ্রি সময়ের মধ্যে ${PLANS[FREE.plan].name}-এর টাকা দিলে ফ্রি দিনগুলো থাকবে। Pro বা Max নিলে বাকি ফ্রি দিন থাকবে না।` : ""}</p>` : message("পেমেন্ট এখনো চালু হয়নি। আপনার তথ্য সেভ আছে, পরে এসে প্ল্যান নিতে পারবেন।", "info")}
<p><a class="btn line" href="/dashboard">ড্যাশবোর্ড</a></p>`);
}

/* ---------- admin ---------- */

export const adminLogin = (ctx, err) => priv(ctx, "অ্যাডমিন", html`<h1>অ্যাডমিন লগইন</h1>${message(err)}<form method="post" action="/admin/login">${field("পাসওয়ার্ড", "password", "", 'type="password" required autocomplete="current-password"')}<button class="btn">ঢুকুন</button></form>`);

// Bytes as MB; the free plan of the database holds 500 MB
const FULL = 500;
const DONE = {
  login: "লগইন", reset: "পাসওয়ার্ড রিসেট", "payment approve": "পেমেন্ট অনুমোদন", "payment reject": "পেমেন্ট বাতিল", "listing approve": "ব্যবসা অনুমোদন",
  "listing reject": "ব্যবসা বন্ধ বা ফেরত", "listing more": "আরও ফ্রি দিন", "review hide": "রিভিউ সরানো", "report done": "অভিযোগ দেখা",
};

export const admin = (ctx, { payments, pending, ending, recent, reports, log, size, counts }, note) => priv(ctx, "অ্যাডমিন", html`<div class="bar"><h1>অ্যাডমিন</h1><form method="post" action="/admin/logout"><button class="btn line">লগআউট</button></form></div>${message(note, "ok")}
<p>চালু ব্যবসা ${bnNum(counts.live)}টি। গত ৩০ দিনে অনুমোদিত পেমেন্ট ${taka(counts.money)}। সাধারণ অ্যাকাউন্ট ${bnNum(counts.customers)}টি, বিজনেস অ্যাকাউন্ট ${bnNum(counts.businesses)}টি।</p>
${size > FULL * 0.8e6 ? message(`ডেটাবেসে ${bnNum(Math.round(size / 1e6))} MB জমেছে। ফ্রি প্ল্যানে ${bnNum(FULL)} MB পর্যন্ত রাখা যায়। ছবি R2-তে সরানোর সময় হয়েছে।`) : ""}
<h2>পেমেন্ট যাচাই (${bnNum(payments.length)})</h2>${payments.map((p) => html`<section class="mine"><p><b>${p.name || "মুছে ফেলা ব্যবসা"}</b>, ${PLANS[p.plan].name} ${TERMS[p.months].name}, ${taka(p.amount)}</p><p>TrxID <b>${p.trxid}</b>, পাঠিয়েছে ${p.sender}, ${bnDate(p.created_at)}</p><div class="acts"><form method="post" action="/admin/payment/${p.id}/approve"><button class="btn">টাকা পেয়েছি</button></form><form method="post" action="/admin/payment/${p.id}/reject"><button class="btn line">পাইনি</button></form></div></section>`)}
<h2>নতুন ব্যবসা (${bnNum(pending.length)})</h2>${pending.map((l) => html`<section class="mine"><h3><a href="/place/${l.slug}">${l.name}</a></h3><p>${TYPES[l.type].bn}, ${placeName(l)}, +${l.phone}</p>${l.lat != null ? html`<p><a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${l.lat},${l.lng}">লোকেশন ম্যাপে মিলিয়ে দেখুন</a></p>` : ""}<p>${l.about}</p><p>${l.free === 1 ? `${FREE.text} ফ্রি চেয়েছেন। অনুমোদন দিলে আজ থেকে শুরু।` : l.paid_until > now() ? "প্ল্যান নেওয়া আছে।" : "এখনো প্ল্যান বাছেননি।"}</p>${l.had ? message(`এই ফোন নম্বরে আগেও ফ্রি নেওয়া হয়েছে: ${l.had}`) : ""}<div class="acts"><form method="post" action="/admin/listing/${l.id}/approve"><button class="btn">অনুমোদন দিন</button></form><form class="inline" method="post" action="/admin/listing/${l.id}/reject"><input name="note" aria-label="ফেরত দেওয়ার কারণ" placeholder="কারণ" required maxlength="200"><button class="btn line">ফেরত দিন</button></form></div></section>`)}
<h2>অভিযোগ (${bnNum(reports.length)})</h2>${reports.map((p) => html`<section class="mine"><h3><a href="/place/${p.slug}">${p.name}</a></h3><p>${p.why}</p>${p.review_id ? html`<p>যে রিভিউ নিয়ে: ${rated(p.stars)} ${p.text || "(লেখা নেই)"}</p>` : ""}<div class="acts">${p.review_id ? html`<form class="inline" method="post" action="/admin/review/${p.review_id}/hide"><input name="note" aria-label="রিভিউ সরানোর কারণ" placeholder="সরানোর কারণ" required maxlength="200"><button class="btn line">রিভিউ সরান</button></form>` : ""}<form method="post" action="/admin/report/${p.id}/done"><button class="btn line">দেখেছি, বাদ দিন</button></form></div></section>`)}
<h2>মেয়াদ শেষ হচ্ছে (${bnNum(ending.length)})</h2><p>আগামী ${bnNum(REMIND_DAYS)} দিনে যাদের শেষ। ফোন করে জানান কতজন পেজ দেখেছে।</p>${ending.map((l) => html`<section class="mine"><h3><a href="/place/${l.slug}">${l.name}</a></h3><p>${PLANS[l.plan].name}${l.free_until === l.paid_until ? " (ফ্রি)" : ""}, ${bnDate(l.paid_until)} পর্যন্ত। ${bnNum(l.views)} বার দেখা, ${bnNum(l.contacts)} বার যোগাযোগ।</p><div class="acts"><a class="btn line" href="tel:+${l.phone}">ফোন করুন</a>${l.free === 2 && l.free_until > now() ? html`<form method="post" action="/admin/listing/${l.id}/more"><button class="btn line">আরও ${bnNum(FREE.moreDays)} দিন ফ্রি দিন</button></form>` : ""}</div></section>`)}
<h2>সম্প্রতি বদলানো</h2><ul>${recent.map((l) => html`<li><a href="/place/${l.slug}">${l.name}</a>, ${bnDate(l.updated_at)} <form class="inline" method="post" action="/admin/listing/${l.id}/reject"><input name="note" aria-label="বন্ধ করার কারণ" placeholder="বন্ধের কারণ" required maxlength="200"><button class="btn line">বন্ধ করুন</button></form></li>`)}</ul>
<h2>পাসওয়ার্ড রিসেট</h2><p>যিনি পাসওয়ার্ড আর রিকভারি কোড দুটোই হারিয়েছেন, শুধু তাঁর জন্য। আগে ফোনে নিশ্চিত হোন তিনিই আসল মালিক। পুরনো রিকভারি কোড বাতিল হয়ে যাবে।</p><form method="post" action="/admin/reset">${field("মালিকের ইমেইল", "email", "", 'type="email" required')}<button class="btn line">নতুন পাসওয়ার্ড বানান</button></form>
<h2>শেষ ৩০টি কাজ</h2><p>এখানে অচেনা লগইন বা কাজ দেখলে সাথে সাথে Cloudflare-এ ADMIN_PASSWORD বদলান। তাতে সব ফোনের অ্যাডমিন লগইন বন্ধ হয়।</p><ul>${log.map((x) => html`<li>${DONE[x.what] || x.what}: ${x.target}, ${bnTime(x.at)}</li>`)}</ul>`);
