// Name, prices and plan limits: change them here and the whole site follows.
export const SITE = {
  name: "কোথায়",
  latin: "Kothay",
  tagline: "বাংলাদেশের রেস্টুরেন্ট ও হোটেল খোঁজার জায়গা।",
};

// For how long a plan can be bought at once: 1 to 12 months of 30 days; twelve are a whole year
export const daysOf = (months) => (months === 12 ? 365 : months * 30);
export const REMIND_DAYS = 15;

// A page without a plan is free for good: one post a day with a photo in it, nobody pays for being found.
// week: how many of its posts may bring a photo in one week, counted anew every Saturday; videos: how many of its posts may
// hold one, from the phone or as a link to YouTube or Facebook. A post with a video counts as a video, not as a photo. Where a week is given, one may post as often as one likes
export const NOTHING = { videos: 0 };
// Every new business has this for its first days, once, beside the free page: about four tenths of Pro. Only its owner is told, with the last day
export const START = { days: 90, week: 12, videos: 1, contact: true };
// A location comes from the phone of the owner at the door: not further off than this, and it stays for some days
export const SPOT = { rough: 50, days: 30, kmAsks: 1 }; // moved further than kmAsks: the admin has a look first
// A program looks at every photo (src/look.js). After `most` warnings in `days` days no new photo is taken until the admin has looked.
// seconds: how long one model may think; hourly: how many photos the hourly job looks at when that did not work at first
export const WATCH = { most: 3, days: 30, seconds: 8, hourly: 10 };
// A review of an account younger than `young` days is seen by everyone after `hours`
export const HOLD = { young: 7, hours: 24 };
// The code that goes to a new email is good for so many minutes; mails: how many one address gets in a day; days: an account whose email was never confirmed goes after that
export const CONFIRM = { minutes: 60, tries: 10, mails: 5, days: 3 };
// More than `least` new accounts in an hour, and `times` as many as usual, is an alarm for the admin, once in `quiet` hours
export const ALARM = { least: 20, times: 5, quiet: 6 };
export const OFFER_HOURS = [[0, 24], [8, 12], [12, 16], [16, 19], [19, 24]];

// A video from the phone: the browser makes it smaller and keeps its first seconds (home/video/). mb: the largest file that is taken;
// each: how many MB one business may fill, about
// 25 of them; links have no end. room: the same for all of them together, a little less than what Workers KV gives for free. MAX_FILM_MB in
// the settings changes it
export const CLIP = { seconds: 30, mb: 15, each: 150, room: 900 };

// The order of a list (src/order.js). The first `sponsored` places belong to Max and are marked; when more have paid they
// take turns, a new turn every `minutes`. A place with at least `enough` reviews and less than `lowest` stars does not get one.
// All others are sorted by reviews: each place starts as if `weight` people had given it `middle` stars.
// For a visitor who gave a location: Max leads only within `near` km, and `kmPerStar` km weigh as much as one star
export const ORDER = { sponsored: 2, minutes: 10, enough: 5, lowest: 3.5, middle: 4, weight: 10, near: 10, kmPerStar: 10 };

// rank: between places with equal reviews the higher one is first. The same plans, with their words, are in home/app.js; test.mjs compares them
export const PLANS = {
  normal: { name: "Normal", price: 150, week: 15, videos: 0, rank: 1, contact: true },
  pro: { name: "Pro", price: 350, week: 30, videos: 3, rank: 2, contact: true, offer: true, later: true },
  max: { name: "Max", price: 550, week: 50, videos: Infinity, rank: 3, contact: true, offer: true, later: true },
};

export const TYPES = {
  restaurant: {
    path: "restaurants", bn: "রেস্টুরেন্ট", en: "Restaurants", schema: "Restaurant",
    priceLabel: "জনপ্রতি আনুমানিক খরচ", priceUnit: "জনপ্রতি",
    tags: ["বাংলা খাবার", "বিরিয়ানি", "কাবাব", "চাইনিজ", "ফাস্ট ফুড", "সি-ফুড", "ক্যাফে", "মিষ্টি ও ডেজার্ট", "ফ্যামিলি কেবিন", "হোম ডেলিভারি", "পার্কিং"],
  },
  hotel: {
    path: "hotels", bn: "হোটেল", en: "Hotels", schema: "Hotel",
    priceLabel: "এক রাতের সর্বনিম্ন ভাড়া", priceUnit: "প্রতি রাত",
    tags: ["এসি রুম", "ওয়াইফাই", "সকালের নাস্তা", "ফ্যামিলি রুম", "কাপল রুম", "সুইমিং পুল", "সমুদ্রের কাছে", "পাহাড়ের দৃশ্য", "লিফট", "জেনারেটর", "পার্কিং"],
  },
};

// The kinds of food that have a page of their own. tag is one of the restaurant tags above, taste the name of the same kind in home/app.js
export const FOODS = [
  { slug: "biryani", taste: "biryani", tag: "বিরিয়ানি", name: "বিরিয়ানি", line: "কাচ্চি, তেহারি বা মোরগ পোলাও। দুপুরের দাওয়াত হোক বা রাতের আড্ডা।" },
  { slug: "bangla", taste: "bangla", tag: "বাংলা খাবার", name: "বাংলা খাবার", line: "গরম ভাত, ভর্তা, ডাল আর ঝোল। ঘরের বাইরে ঘরের স্বাদ।" },
  { slug: "kabab", taste: "kabab", tag: "কাবাব", name: "কাবাব", line: "কয়লার আগুনে শিক, বটি আর তন্দুরি, সাথে গরম নান।" },
  { slug: "seafood", taste: "seafood", tag: "সি-ফুড", name: "সি-ফুড", line: "চিংড়ি, রূপচাঁদা, কোরাল। ভাজা বা ভুনা, যেমন চান।" },
  { slug: "chinese", taste: "chinese", tag: "চাইনিজ", name: "চাইনিজ", line: "ফ্রাইড রাইস, চাউমিন আর গরম স্যুপ। পরিবার নিয়ে বসার খাবার।" },
  { slug: "fast-food", taste: "fast", tag: "ফাস্ট ফুড", name: "ফাস্ট ফুড", line: "বার্গার, ফ্রাই, স্যান্ডউইচ। হাতে সময় কম থাকলে।" },
  { slug: "cafe", taste: "cafe", tag: "ক্যাফে", name: "কফি ও ক্যাফে", line: "এক কাপ কফি, নিরিবিলি টেবিল আর লম্বা আড্ডা।" },
  { slug: "mishti", taste: "sweet", tag: "মিষ্টি ও ডেজার্ট", name: "মিষ্টি ও ডেজার্ট", line: "গোলাপজাম, রসগোল্লা বা কেক। শেষ পাতে একটু মিষ্টি।" },
];

// A list with fewer places than this is not shown to search engines: they take thin pages for a sign of a poor site
export const enough = (places, narrow) => places >= (narrow ? 3 : 1);
export const typeOfPath = (path) => Object.keys(TYPES).find((t) => TYPES[t].path === path);
