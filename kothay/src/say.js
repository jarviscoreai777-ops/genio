// The words of the pages that everyone can open, in Bangla and in English, and how each writes numbers, money, days and hours.
// The pages for the password and for the admin are in Bangla only; their words stand in views.js
import { bnNum, bnDate, taka } from "./lib.js";
import { SITE } from "./config.js";

// "ঢাকার", "সিলেটের", "নওগাঁর", "ঠাকুরগাঁওয়ের"
export const of = (name) => name + (/[\u0985-\u0994]$/.test(name) ? "য়ের" : /[\u09BE-\u09CC]\u0981?$/.test(name) ? "র" : "ের");

const enNum = (n) => Number(n).toLocaleString("en-IN"), enTaka = (n) => `Tk ${enNum(n)}`, some = (n, one, more = `${one}s`) => `${enNum(n)} ${n === 1 ? one : more}`;
const bnHour = (h) => { const x = Math.floor(h % 24); return `${x < 4 ? "রাত" : x < 12 ? "সকাল" : x < 16 ? "দুপুর" : x < 18 ? "বিকাল" : "রাত"} ${bnNum(x % 12 || 12)}${h % 1 ? ":৩০" : "টা"}`; };
const enHour = (h) => { const x = Math.floor(h % 24); return `${x % 12 || 12}${h % 1 ? ":30" : ""} ${x < 12 ? "am" : "pm"}`; };
const all = (list, and) => list.reduce((a, b, i) => `${a}${i < list.length - 1 ? ", " : and}${b}`); // one, two and three

// Hours as the owner gave them: closes may pass 24, and 0 to 24 is the whole day. off: the days it is shut, 0 is Sunday
export const shutOn = (l) => (l.days_off ? l.days_off.split(",").map(Number) : []);
const hours = (l, always, hour, shut) => [l.opens === 0 && l.closes === 24 ? always : `${hour(l.opens)} – ${hour(l.closes)}`, shutOn(l).length && shut(shutOn(l))].filter(Boolean).join(", ");

// A name that is the same as the one after it is said once: a place at the edge of the map has only its district
const spot = (area, town) => (area === town ? "" : `${area}, `);

export const SAY = {
  bn: {
    locale: "bn_BD", brand: SITE.name, tagline: SITE.tagline, other: "English", num: bnNum, taka, date: bnDate,
    skip: "মূল অংশে যান", menu: "প্রধান মেনু", account: "অ্যাকাউন্ট", login: "লগইন", rules: "গোপনীয়তা ও নিয়ম", rulesDesc: `${SITE.name} কোন তথ্য রাখে আর কীভাবে ব্যবহার করে, কোন রিভিউ থাকে আর তালিকায় কে আগে আসে।`, home: "হোম", here: "আপনি এখানে",
    kind: { restaurant: "রেস্টুরেন্ট", hotel: "হোটেল" }, unit: { restaurant: "জনপ্রতি", hotel: "প্রতি রাত" }, has: { restaurant: "খাবার", hotel: "যা আছে" },
    ad: "স্পনসর্ড", sample: "নমুনা", ofFive: (n) => `৫-এ ${bnNum(n)} তারা`, badge: (p) => `${p} প্ল্যান`, reviews: (n) => `${bnNum(n)}টি রিভিউ`,
    where: (area, town) => `${spot(area, town)}${town}`, away: (km) => (km < 1 ? `${bnNum(Math.max(50, Math.round(km * 20) * 50))} মিটার দূরে` : `${bnNum(Math.round(km * 10) / 10)} কিমি দূরে`),
    // lists
    list: ({ type, district: d, area: a, food: f }) => (f ? `${d ? `${of(d.bn)} ` : ""}${f.name}: কোথায় খাবেন` : `${a ? `${a.bn}, ` : ""}${of(d ? d.bn : "বাংলাদেশ")} ${SAY.bn.kind[type]}`),
    listTitle: (heading, food) => (food ? heading : `${heading}: দাম, রিভিউ ও খোলার সময়`), foodName: (f) => f.name, foodLine: (f) => f.line, name: (x) => x.bn,
    count: (type, n) => `${bnNum(n)}টি ${SAY.bn.kind[type]}`, from: (type, lo) => `${SAY.bn.unit[type]} ${taka(lo)} থেকে`, range: (type, lo, hi) => `${SAY.bn.unit[type]} ${taka(lo)}${hi > lo ? ` থেকে ${taka(hi)}` : ""}`,
    facts: (parts) => `${parts.join(", ")}।`, top: "রিভিউয়ে সবার আগে:", listDesc: (heading, facts, areas) => `${heading}। ${facts} ছবি, রিভিউ, খোলার সময় আর রাস্তা।${areas.length ? ` এলাকা: ${areas.join(", ")}।` : ""}`,
    search: "ছবি আর ম্যাপে খুঁজুন", none: "এখানে এখনো কোনো জায়গা যোগ হয়নি।", byArea: "এলাকা ধরে", byFood: "খাবার ধরে", byTown: "জেলা ধরে",
    // one place
    place: (type, area, town) => `${spot(area, town)}${of(town)} ${SAY.bn.kind[type]}`, noSpot: "লোকেশন দেওয়া হয়নি",
    about: (l, place, { has, rate }) => [place ? `${l.name}, ${place}` : l.name, has && `${SAY.bn.has[l.type]}: ${has}`, l.price && SAY.bn.from(l.type, l.price), rate && `রেটিং ৫-এ ${bnNum(rate)} (${SAY.bn.reviews(l.reviews)})`, l.opens != null && `সময়: ${SAY.bn.hours(l)}`].filter(Boolean).join("। ") + "।",
    hours: (l) => hours(l, "সারাদিন", bnHour, (off) => `${all(off.map((d) => ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"][d]), " ও ")} বন্ধ`),
    notYet: "এটা এখনো সবাই দেখে না। অনুমোদনের পর দেখবে।", madeUp: "এটা একটা নমুনা। সত্যিকারের ব্যবসা নয়।", way: "রাস্তা দেখুন", call: "কল করুন",
    offer: "অফার", price: "দাম", time: "সময়", posts: "নতুন পোস্ট", film: "ভিডিও দেখুন", near: { restaurant: "কাছাকাছি রেস্টুরেন্ট", hotel: "কাছাকাছি হোটেল" },
    fine: "দাম ও তথ্য মালিকের দেওয়া। যাওয়ার আগে ফোনে নিশ্চিত হোন।", changed: (date) => `শেষ বদল: ${date}।`,
    // reviews
    said: "রিভিউ", noReview: "এখনো কেউ রিভিউ দেননি।", answer: "মালিকের উত্তর", changeAnswer: "উত্তর বদলান", giveAnswer: "উত্তর দিন", yourAnswer: "আপনার উত্তর", save: "সেভ করুন",
    report: "রিপোর্ট করুন", wrong: "এই পেজে ভুল আছে? জানান", why: "কী ভুল আছে", send: "পাঠান", loginFirst: "রিভিউ দিতে লগইন করুন",
    gone: (why) => `আপনার রিভিউ সরানো হয়েছে। কারণ: ${why}`, held: "আপনার রিভিউ জমা আছে। নতুন অ্যাকাউন্ট, তাই এক দিন পর সবাই দেখবে।", change: "আপনার রিভিউ বদলান", give: "আপনার রিভিউ দিন", stars: (n) => `${bnNum(n)} তারা`,
    how: "কেমন লাগল (না লিখলেও চলে)", named: "রিভিউয়ের সাথে আপনার নাম সবাই দেখবে।", post: "রিভিউ দিন", drop: "রিভিউ মুছুন", dropSure: "আপনার রিভিউ মুছে যাবে।",
    fewWords: "কী ভুল আছে একটু লিখুন।", tooOften: "আজ অনেকবার জানিয়েছেন। কাল আবার চেষ্টা করুন।", thanks: "ধন্যবাদ। আমরা দেখে ব্যবস্থা নেব।",
    lost: "পেজটি পাওয়া যায়নি", lostHead: "এই পেজটি এখানে নেই", lostText: "লিংক ভুল হতে পারে, অথবা ব্যবসাটি আর তালিকায় নেই।", again: "আবার খুঁজুন",
  },
  en: {
    locale: "en_US", brand: SITE.latin, tagline: SITE.taglineEn, other: "বাংলা", num: enNum, taka: enTaka,
    date: (t) => new Date(t * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" }),
    skip: "Go to the main part", menu: "Main menu", account: "Account", login: "Login", rules: "Privacy and rules", rulesDesc: `What ${SITE.latin} keeps about you and how it is used, which reviews stay, and who comes first in a list.`, home: "Home", here: "You are here",
    kind: { restaurant: "Restaurants", hotel: "Hotels" }, unit: { restaurant: "per person", hotel: "per night" }, has: { restaurant: "Food", hotel: "What it has" },
    ad: "Sponsored", sample: "Sample", ofFive: (n) => `${n} out of 5 stars`, badge: (p) => `${p} plan`, reviews: (n) => some(n, "review"),
    where: (area, town) => `${spot(area, town)}${town}`, away: (km) => (km < 1 ? `${Math.max(50, Math.round(km * 20) * 50)} m away` : `${Math.round(km * 10) / 10} km away`),
    // lists
    list: ({ type, district: d, area: a, food: f }) => { const town = d ? (d.was && !a ? `${d.en} (${d.was})` : d.en) : "Bangladesh"; return f ? `${f.en} in ${town}: where to eat` : `${SAY.en.kind[type]} in ${a ? `${a.en}, ` : ""}${town}`; },
    listTitle: (heading, food) => (food ? heading : `${heading}: prices, reviews and hours`), foodName: (f) => f.en, foodLine: (f) => f.lineEn, name: (x) => x.en,
    count: (type, n) => some(n, type), from: (type, lo) => `from ${enTaka(lo)} ${SAY.en.unit[type]}`, range: (type, lo, hi) => `${enTaka(lo)}${hi > lo ? ` to ${enTaka(hi)}` : ""} ${SAY.en.unit[type]}`,
    facts: (parts) => `${parts.join(", ")}.`, top: "Best reviewed:", listDesc: (heading, facts, areas) => `${heading}. ${facts} Photos, reviews, opening hours and directions.${areas.length ? ` Areas: ${areas.join(", ")}.` : ""}`,
    search: "Search with photos and map", none: "No place has been added here yet.", byArea: "By area", byFood: "By food", byTown: "By district",
    // one place
    place: (type, area, town) => `${type === "hotel" ? "Hotel" : "Restaurant"} in ${spot(area, town)}${town}`, noSpot: "No location yet",
    about: (l, place, { has, rate }) => [place ? `${l.name} is a ${place[0].toLowerCase()}${place.slice(1)}` : l.name, has && `${SAY.en.has[l.type]}: ${has}`, l.price && `From ${enTaka(l.price)} ${SAY.en.unit[l.type]}`, rate && `Rated ${rate} out of 5 (${SAY.en.reviews(l.reviews)})`, l.opens != null && `Hours: ${SAY.en.hours(l)}`].filter(Boolean).join(". ") + ".",
    hours: (l) => hours(l, "Open 24 hours", enHour, (off) => `closed on ${all(off.map((d) => ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d]), " and ")}`),
    notYet: "Not everyone sees this yet. They will after it is approved.", madeUp: "This is a sample, not a real business.", way: "Directions", call: "Call",
    offer: "Offer", price: "Price", time: "Hours", posts: "New posts", film: "Watch the video", near: { restaurant: "Restaurants nearby", hotel: "Hotels nearby" },
    fine: "Prices and details come from the owner. Call before you go.", changed: (date) => `Last changed: ${date}.`,
    // reviews
    said: "Reviews", noReview: "No reviews yet.", answer: "Answer of the owner", changeAnswer: "Change the answer", giveAnswer: "Answer", yourAnswer: "Your answer", save: "Save",
    report: "Report", wrong: "Something wrong on this page? Tell us", why: "What is wrong", send: "Send", loginFirst: "Log in to write a review",
    gone: (why) => `Your review was taken away. Reason: ${why}`, held: "Your review is saved. The account is new, so everyone sees it after a day.", change: "Change your review", give: "Write your review", stars: (n) => some(n, "star"),
    how: "How was it? (not needed)", named: "Everyone sees your name with the review.", post: "Post the review", drop: "Delete the review", dropSure: "Your review will be deleted.",
    fewWords: "Say in a few words what is wrong.", tooOften: "You have told us many times today. Please try again tomorrow.", thanks: "Thank you. We will look at it.",
    lost: "Page not found", lostHead: "This page is not here", lostText: "The link may be wrong, or the business is no longer listed.", again: "Search again",
  },
};
