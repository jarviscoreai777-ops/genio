// Name, prices and plan limits: change them here and the whole site follows.
export const SITE = {
  name: "কোথায়",
  latin: "Kothay",
  tagline: "কাছের রেস্টুরেন্ট ও হোটেল খুঁজুন",
};

// For how long a plan can be bought at once. pay: how many months' money it costs, so 10 for a year would give two months off
export const TERMS = {
  1: { name: "১ মাস", days: 30, pay: 1 },
  12: { name: "১ বছর", days: 365, pay: 12 },
};
export const costOf = (plan, months) => PLANS[plan].price * TERMS[months].pay;

// A new business gets this plan free, once, from the day its page goes live. The owner is told before it ends;
// the admin may add one more stretch for a page that few people have seen
export const FREE = { plan: "normal", days: 90, text: "৩ মাস", moreDays: 30 };
export const REMIND_DAYS = 15;

// The order of a list (src/order.js). The first `sponsored` places belong to Max and are marked; when more have paid they
// take turns, a new turn every `minutes`. A place with at least `enough` reviews and less than `lowest` stars does not get one.
// All others are sorted by reviews: each place starts as if `weight` people had given it `middle` stars.
// For a visitor who gave a location: Max leads only within `near` km, and `kmPerStar` km weigh as much as one star
export const ORDER = { sponsored: 2, minutes: 10, enough: 5, lowest: 3.5, middle: 4, weight: 10, near: 10, kmPerStar: 10 };

// rank: between places with equal reviews the higher one is first
export const PLANS = {
  normal: {
    name: "Normal", price: 150, photos: 3, rank: 1,
    points: ["সার্চে ও জেলার পেজে দেখাবে", "৩টি ছবি", "কল, WhatsApp ও ম্যাপ বাটন", "কতজন দেখল, কতজন যোগাযোগ করল"],
  },
  pro: {
    name: "Pro", price: 500, photos: 8, rank: 2,
    points: ["Normal-এর সবকিছু", "৮টি ছবি", "রিভিউ সমান হলে Normal-এর আগে"],
  },
  max: {
    name: "Max", price: 900, photos: 15, rank: 3,
    points: ["Pro-এর সবকিছু", "১৫টি ছবি", "তালিকার প্রথম ২টা “স্পনসর্ড” জায়গায় পালা করে", "হোম পেজে দেখানোর সুযোগ"],
  },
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

// The round table on the restaurants page: one plate for each kind of food. tag is one of the restaurant tags above.
// Pictures are in public/dishes; the photo of each plate is by someone else, under CC BY 2.0 (credit: title, author, page).
export const FOODS = [
  { slug: "biryani", tag: "বিরিয়ানি", name: "বিরিয়ানি", line: "কাচ্চি, তেহারি বা মোরগ পোলাও। দুপুরের দাওয়াত হোক বা রাতের আড্ডা।",
    credit: ["Kyrgyzstan 9/2007", "Thomas Depenbusch", "https://www.flickr.com/photos/depenbusch/2462342855"] },
  { slug: "bangla", tag: "বাংলা খাবার", name: "বাংলা খাবার", line: "গরম ভাত, ভর্তা, ডাল আর ঝোল। ঘরের বাইরে ঘরের স্বাদ।",
    credit: ["Panang curry soup with rice", "Vee Satayamas", "https://www.flickr.com/photos/vscript/19357668058"] },
  { slug: "kabab", tag: "কাবাব", name: "কাবাব", line: "কয়লার আগুনে শিক, বটি আর তন্দুরি, সাথে গরম নান।",
    credit: ["Cravings Chicken Tandoori", "Yvette  Tan", "https://www.flickr.com/photos/glossmania/8527994760"] },
  { slug: "seafood", tag: "সি-ফুড", name: "সি-ফুড", line: "চিংড়ি, রূপচাঁদা, কোরাল। ভাজা বা ভুনা, যেমন চান।",
    credit: ["Udang", "Irwandy Mazwir", "https://www.flickr.com/photos/irwandy/2251454463"] },
  { slug: "chinese", tag: "চাইনিজ", name: "চাইনিজ", line: "ফ্রাইড রাইস, চাউমিন আর গরম স্যুপ। পরিবার নিয়ে বসার খাবার।",
    credit: ["onion oil la mian", "Yosomono", "https://www.flickr.com/photos/preetamrai/3685231"] },
  { slug: "fast-food", tag: "ফাস্ট ফুড", name: "ফাস্ট ফুড", line: "বার্গার, ফ্রাই, স্যান্ডউইচ। হাতে সময় কম থাকলে।",
    credit: ["Thanksgiving lunch", "Hanna Iris Tolonen", "https://www.flickr.com/photos/hitolonen/3062809675"] },
  { slug: "cafe", tag: "ক্যাফে", name: "কফি ও ক্যাফে", line: "এক কাপ কফি, নিরিবিলি টেবিল আর লম্বা আড্ডা।",
    credit: ["Cappuccino! #lunch", "Walter Lim", "https://www.flickr.com/photos/coolinsights/15256923880"] },
  { slug: "mishti", tag: "মিষ্টি ও ডেজার্ট", name: "মিষ্টি ও ডেজার্ট", line: "গোলাপজাম, রসগোল্লা বা কেক। শেষ পাতে একটু মিষ্টি।",
    credit: ["•Gulab Jamun•  Indian dessert made of milk-based balls soaked in sweet syrup", "Debbie Tingzon", "https://www.flickr.com/photos/ilove9and23/16314771038"] },
];

// Profile colours; the values are the .tone-… lines in style.css
export const COLORS = { olive: "জলপাই", forest: "বন", jade: "পান্না", clay: "মাটি", sun: "রোদ", wine: "ডালিম" };

export const typeOfPath = (path) => Object.keys(TYPES).find((t) => TYPES[t].path === path);
