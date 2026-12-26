// Name, prices and plan limits: change them here and the whole site follows.
export const SITE = {
  name: "কোথায়",
  latin: "Kothay",
  tagline: "কাছের রেস্টুরেন্ট ও হোটেল খুঁজুন",
};

export const PLAN_DAYS = 30;

// rank: higher is shown first in lists
export const PLANS = {
  normal: {
    name: "Normal", price: 300, photos: 3, rank: 1,
    points: ["সার্চে ও জেলার পেজে দেখাবে", "৩টি ছবি", "কল, WhatsApp ও ম্যাপ বাটন", "কতজন দেখল, কতজন যোগাযোগ করল"],
  },
  pro: {
    name: "Pro", price: 500, photos: 8, rank: 2,
    points: ["Normal-এর সবকিছু", "৮টি ছবি", "তালিকায় Normal-এর উপরে"],
  },
  max: {
    name: "Max", price: 900, photos: 15, rank: 3,
    points: ["Pro-এর সবকিছু", "১৫টি ছবি", "তালিকায় সবার উপরে, “স্পনসর্ড” লেখাসহ", "হোম পেজে দেখানোর সুযোগ"],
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

// Profile colours; the values are the .tone-… lines in style.css
export const COLORS = { olive: "জলপাই", forest: "বন", jade: "পান্না", clay: "মাটি", sun: "রোদ", wine: "ডালিম" };

export const typeOfPath = (path) => Object.keys(TYPES).find((t) => TYPES[t].path === path);
