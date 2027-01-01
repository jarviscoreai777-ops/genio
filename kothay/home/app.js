"use strict";

/* ---------- things you will want to change ---------- */

// The name of the site. Every place that shows it takes it from here
const BRAND = { bn: "কোথায়", en: "Kothay" };

// Put your own address here; the footer shows "Contact" as soon as there is one
const CONTACT = { email: "" };

// The real site or the demo? ../src/worker.js writes the account of the visitor into the page and brings the places in /places.js. Where that is
// missing this is the demo: made-up places, and everything stays in this browser. Both look the same; what differs asks for LIVE
const LIVE = JSON.parse(document.querySelector("[data-live]")?.textContent ?? "null");
if (LIVE) CONTACT.email = LIVE.contact;

// "Low price" means up to this much: one person's meal, or one night
const LOW = { restaurant: 250, hotel: 3000 };

// Made-up places for the demo; the real site never shows them. h: opening hours in 24-hour time; 26 means 2 at night. off: the days of the week it is shut, 0 is Sunday. plan: what the owner has bought; no plan: only the free posts
const PLACES = LIVE ? (self.KOTHAY_PLACES || []).map(({ name, img, offer, ...p }) => ({ ...p, bn: name, en: name, img: img || `none-${p.type}`, offer: offer && [offer, offer], foods: p.foods || [] })) : [
  { id: 1, type: "restaurant", bn: "নবান্ন হাঁড়ি", en: "Nabanno Hari", d: "dhaka", at: [23.746, 90.376], area: ["ধানমন্ডি", "Dhanmondi"], price: 320, rate: 4.6, h: [11, 23], likes: ["biryani", "bangla"], img: "nabanno", plan: "pro" },
  { id: 2, type: "hotel", bn: "নীল মোহনা রিসোর্ট", en: "Neel Mohona Resort", d: "coxs-bazar", at: [21.415, 91.983], area: ["কলাতলী", "Kolatoli"], price: 4500, rate: 4.7, likes: ["sea", "pool", "family"], img: "mohona", plan: "pro", offer: ["সকালের নাশতা ফ্রি", "Free breakfast"] },
  { id: 3, type: "restaurant", bn: "ঝাউতলা সি-ফুড", en: "Jhautola Seafood", d: "coxs-bazar", at: [21.415, 91.983], area: ["কলাতলী", "Kolatoli"], price: 450, rate: 4.4, h: [12, 24], likes: ["seafood"], img: "jhautola", plan: "pro" },
  { id: 4, type: "hotel", bn: "মেঘছায়া কটেজ", en: "Meghchhaya Cottage", d: "rangamati", at: [23.382, 92.294], area: ["সাজেক", "Sajek"], price: 3500, rate: 4.5, likes: ["hill", "family"], img: "megh", plan: "pro" },
  { id: 5, type: "restaurant", bn: "কফি ও কাগজ", en: "Coffee O Kagoj", d: "dhaka", at: [23.794, 90.404], area: ["বনানী", "Banani"], price: 250, rate: 4.3, h: [8, 22], likes: ["cafe", "sweet"], img: "kagoj", plan: "max", offer: ["কফির সাথে কেক ২০% কম", "Cake 20% off with coffee"] },
  { id: 6, type: "hotel", bn: "সবুজ টিলা লজ", en: "Sobuj Tila Lodge", d: "sylhet", at: [24.905, 91.87], area: ["আম্বরখানা", "Amberkhana"], price: 2800, rate: 4.4, likes: ["hill"], img: "tila" },
  { id: 7, type: "restaurant", bn: "লাল চুলা কাবাব ঘর", en: "Lal Chula Kabab Ghor", d: "dhaka", at: [23.719, 90.388], area: ["লালবাগ", "Lalbagh"], price: 280, rate: 4.5, h: [16, 26], likes: ["kabab"], img: "chula", plan: "max" },
  { id: 8, type: "hotel", bn: "গ্র্যান্ড বকুল", en: "Grand Bokul", d: "dhaka", at: [23.794, 90.404], area: ["বনানী", "Banani"], price: 6500, rate: 4.6, likes: ["pool", "family"], img: "bokul", plan: "pro" },
  { id: 9, type: "restaurant", bn: "উইক অ্যান্ড নুডলস", en: "Wok and Noodles", d: "chattogram", at: [22.359, 91.821], area: ["জিইসি মোড়", "GEC Circle"], price: 380, rate: 4.2, h: [12, 23], likes: ["chinese"], img: "wok", plan: "normal" },
  { id: 10, type: "hotel", bn: "বন্দর ভিউ হোটেল", en: "Bondor View Hotel", d: "chattogram", at: [22.325, 91.812], area: ["আগ্রাবাদ", "Agrabad"], price: 5200, rate: 4.3, likes: ["family"], img: "bondor", plan: "max", offer: ["২ রাতে ১৫% ছাড়", "15% off for 2 nights"], shots: ["stay-3", "hero-3"] },
  { id: 11, type: "restaurant", bn: "মাটির থালা", en: "Matir Thala", d: "khulna", at: [22.82, 89.545], area: ["সোনাডাঙ্গা", "Sonadanga"], price: 180, rate: 4.5, h: [7, 22], likes: ["bangla", "sweet"], img: "thala", plan: "pro" },
  { id: 12, type: "hotel", bn: "ঢেউঘর হোটেল", en: "Dheughor Hotel", d: "coxs-bazar", at: [21.428, 91.975], area: ["লাবণী", "Laboni"], price: 2200, rate: 4.1, likes: ["sea", "family", "pool"], img: "dheu", plan: "max" },
  { id: 13, type: "restaurant", bn: "বার্গার উঠান", en: "Burger Uthan", d: "rajshahi", at: [24.364, 88.6], area: ["সাহেব বাজার", "Shaheb Bazar"], price: 220, rate: 4.2, h: [11, 23], likes: ["fast"], img: "uthan", plan: "normal" },
];

// Sample posts, as owners write them. days: how long ago
const NEWS = {
  1: [{ days: 0, img: "food-2", bn: ["আজকের কাচ্চি ৳৩০০", "দুপুর ১২টা থেকে, শেষ না হওয়া পর্যন্ত।"], en: ["Kacchi today Tk 300", "From noon, as long as it lasts."] }, { days: 2, bn: ["শুক্রবার সকাল ৯টা থেকে খোলা"], en: ["Open from 9 am on Friday"] }],
  2: [{ days: 1, img: "hero-1", bn: ["পুল এখন রাত ১০টা পর্যন্ত খোলা"], en: ["The pool is now open until 10 pm"] }],
  3: [{ days: 0, bn: ["আজ তাজা রূপচাঁদা ফ্রাই ৳২৫০", "সকালে আনা মাছ, রাত ১০টা পর্যন্ত।"], en: ["Fresh fried pomfret today Tk 250", "Landed this morning, until 10 pm."] }],
  4: [{ days: 2, img: "stay-2", bn: ["পাহাড়ের দিকের রুম খালি আছে", "শুক্র ও শনিবারের জন্য আগে ফোন করুন।"], en: ["Rooms on the hill side are free", "Call first for Friday and Saturday."] }],
  5: [{ days: 1, img: "food-3", bn: ["কফির সাথে কেক, দুইটা মিলে ৳২২০"], en: ["Coffee and cake together Tk 220"] }],
  7: [{ days: 0, img: "food-1", bn: ["আজ শিক কাবাব ৳১৮০"], en: ["Shik kabab today Tk 180"] }],
  8: [{ days: 3, img: "stay-3", bn: ["ডিলাক্স রুম ৳৫,৫০০", "এই মাসের শেষ পর্যন্ত, সকালের নাস্তাসহ।"], en: ["Deluxe room Tk 5,500", "Until the end of this month, with breakfast."] }],
  9: [{ days: 1, bn: ["চাওমিন আর স্যুপ একসাথে ৳৩৫০"], en: ["Chow mein and soup together Tk 350"] }],
  11: [{ days: 0, bn: ["আজ দুপুরে কালা ভুনা ৳১৮০", "ভাত আর দুই পদের ভর্তাসহ।"], en: ["Kala bhuna at noon today Tk 180", "With rice and two kinds of bhorta."] }],
  12: [{ days: 2, img: "hero-3", bn: ["ছাদের পুল আবার খোলা"], en: ["The pool on the roof is open again"] }],
  13: [{ days: 3, bn: ["দুইটা বার্গার নিলে ফ্রাই ফ্রি"], en: ["Fries for free with two burgers"] }],
};

// What each place is good for. The foods are also the plates on the table; all of them work in search
const TASTES = [
  { id: "biryani", type: "restaurant", bn: "বিরিয়ানি", en: "Biryani" },
  { id: "bangla", type: "restaurant", bn: "বাংলা খাবার", en: "Bangla food" },
  { id: "kabab", type: "restaurant", bn: "কাবাব", en: "Kabab" },
  { id: "seafood", type: "restaurant", bn: "সি-ফুড", en: "Seafood" },
  { id: "chinese", type: "restaurant", bn: "চাইনিজ", en: "Chinese" },
  { id: "fast", type: "restaurant", bn: "ফাস্ট ফুড", en: "Fast food" },
  { id: "cafe", type: "restaurant", bn: "ক্যাফে", en: "Cafe" },
  { id: "sweet", type: "restaurant", bn: "মিষ্টি", en: "Sweets" },
  { id: "family", type: "hotel", bn: "ফ্যামিলি হোটেল", en: "Family hotel", shot: "stay-3", part: 0.72 },
  { id: "sea", type: "hotel", bn: "সমুদ্রের কাছে", en: "Near the sea", shot: "hero-1", part: 0.3 },
  { id: "hill", type: "hotel", bn: "পাহাড় ও সবুজ", en: "Hills and green", shot: "stay-2", part: 0.6 },
  { id: "pool", type: "hotel", bn: "সুইমিং পুল", en: "Swimming pool", shot: "bokul", part: 0.95 },
];

// Foods as people ask for them: what kind they are, the name, and other names for the same thing. Other spellings need no line here, see `sound`
const DISHES = [
  ["kacchi", "কাচ্চি বিরিয়ানি", "Kacchi biryani"], ["tehari", "তেহারি", "Tehari"], ["morog", "মোরগ পোলাও", "Morog polao", "chicken pulao"], ["chickenbiryani", "চিকেন বিরিয়ানি", "Chicken biryani", "মুরগির"], ["borhani", "বোরহানি", "Borhani"],
  ["khichuri", "ভুনা খিচুড়ি", "Bhuna khichuri"], ["bhorta", "ভর্তা ভাত", "Bhorta and rice", "bhat vat rice"], ["ilish", "ইলিশ ভাজা", "Fried hilsa", "ilish hilsha"], ["fishrice", "মাছ ভাত", "Fish and rice", "mach bhat vat"], ["kalabhuna", "কালা ভুনা", "Kala bhuna", "beef গরুর মাংস gorur mangsho"],
  ["shik", "শিক কাবাব", "Shik kabab", "seekh"], ["grill", "গ্রিল চিকেন", "Grilled chicken", "মুরগি murgi"], ["tandoori", "তন্দুরি চিকেন", "Tandoori chicken"], ["naan", "নান রুটি", "Naan", "nun ruti roti"], ["chaap", "চাপ", "Chaap", "beef গরু"], ["haleem", "হালিম", "Haleem"],
  ["prawn", "চিংড়ি", "Prawn", "chingri shrimp"], ["rupchanda", "রূপচাঁদা ফ্রাই", "Fried pomfret", "rupchada"], ["crab", "কাঁকড়া", "Crab", "kakra"], ["loitta", "লইট্টা ফ্রাই", "Loitta fry"], ["koral", "কোরাল মাছ", "Coral fish", "barramundi mach"],
  ["noodles", "চাওমিন", "Chow mein", "noodles নুডলস"], ["friedrice", "ফ্রাইড রাইস", "Fried rice"], ["soup", "থাই স্যুপ", "Thai soup"], ["chillichicken", "চিলি চিকেন", "Chilli chicken"], ["wonton", "ওনথন", "Wonton", "অনথন"],
  ["burger", "বার্গার", "Burger"], ["fries", "ফ্রেঞ্চ ফ্রাই", "French fries"], ["friedchicken", "ফ্রাইড চিকেন", "Fried chicken", "broast"], ["sandwich", "স্যান্ডউইচ", "Sandwich"], ["shawarma", "শর্মা", "Shawarma", "sorma"], ["pasta", "পাস্তা", "Pasta"], ["pizza", "পিৎজা", "Pizza", "পিজা"],
  ["coffee", "কফি", "Coffee", "cappuccino latte espresso ক্যাপুচিনো লাতে"], ["coldcoffee", "কোল্ড কফি", "Cold coffee"], ["tea", "চা", "Tea", "cha"], ["cake", "কেক", "Cake"], ["waffle", "ওয়াফল", "Waffle"],
  ["roshogolla", "রসগোল্লা", "Roshogolla", "rasgulla mishti"], ["doi", "মিষ্টি দই", "Sweet yoghurt", "mishti doi"], ["pitha", "পিঠা", "Pitha"], ["icecream", "আইসক্রিম", "Ice cream"], ["fuchka", "ফুচকা", "Fuchka", "phuchka panipuri"], ["chotpoti", "চটপটি", "Chotpoti"], ["jilapi", "জিলাপি", "Jilapi"],
].map(([id, bn, en, also = ""]) => ({ id, bn, en, also }));
// What a restaurant serves, as its owner writes it down
const EATS = {
  1: "kacchi tehari morog chickenbiryani borhani khichuri ilish", 3: "prawn rupchanda crab loitta koral", 5: "coffee coldcoffee tea cake waffle sandwich icecream", 7: "shik grill tandoori naan chaap haleem",
  9: "noodles friedrice soup chillichicken wonton prawn", 11: "bhorta fishrice kalabhuna khichuri ilish roshogolla doi pitha", 13: "burger fries friedchicken sandwich shawarma pasta pizza",
};
if (!LIVE) PLACES.forEach((p) => (p.h ??= [0, 24]));
if (!LIVE) PLACES.forEach((p) => (p.eats = (EATS[p.id] || "").split(" ").filter(Boolean)));

// Everything that changes when someone chooses restaurant or hotel. "" is the page before any choice.
// Every heading has two lines, so that the buttons below it stand in the same place on all three pages
const WAYS = {
  "": {
    bn: { heading: "কোথায় খাবেন,\nকোথায় থাকবেন?", hint: "খাবার, হোটেল বা নাম", places: "জনপ্রিয় জায়গা" },
    en: { heading: "Where to eat,\nwhere to stay?", hint: "Food, hotel or name", places: "Popular places" },
    quick: [{ bn: "ঢাকায় বিরিয়ানি", en: "Biryani in Dhaka", type: "restaurant", what: { bn: "বিরিয়ানি", en: "Biryani" }, district: "dhaka" }, { bn: "কক্সবাজারে হোটেল", en: "Hotels in Cox's Bazar", type: "hotel", district: "coxs-bazar" }, { bn: "এখন খোলা রেস্টুরেন্ট", en: "Restaurants open now", type: "restaurant", open: true }],
  },
  restaurant: {
    shots: ["food-3", "food-1", "food-2"],
    bn: { heading: "আজ কোথায়\nখাবেন?", hint: "যেমন: বিরিয়ানি", places: "জনপ্রিয় রেস্টুরেন্ট" },
    en: { heading: "Where will you\neat today?", hint: "For example: biryani", places: "Popular restaurants" },
    quick: [{ bn: "বিরিয়ানি", en: "Biryani", what: { bn: "বিরিয়ানি", en: "Biryani" } }, { bn: "ঢাকার ক্যাফে", en: "Cafes in Dhaka", what: { bn: "ক্যাফে", en: "Cafe" }, district: "dhaka" }, { bn: "এখন খোলা", en: "Open now", open: true }, { bn: "কম দামে", en: "Low price", low: true }],
  },
  hotel: {
    shots: ["stay-1", "stay-2", "stay-3"],
    bn: { heading: "আজ রাতে\nকোথায় থাকবেন?", hint: "যেমন: ফ্যামিলি হোটেল", places: "জনপ্রিয় হোটেল" },
    en: { heading: "Where will you\nstay tonight?", hint: "For example: family hotel", places: "Popular hotels" },
    quick: [{ bn: "কক্সবাজার", en: "Cox's Bazar", district: "coxs-bazar" }, { bn: "ফ্যামিলি হোটেল", en: "Family hotels", what: { bn: "ফ্যামিলি", en: "Family" } }, { bn: "পাহাড়ে থাকা", en: "Stay in the hills", what: { bn: "পাহাড়", en: "Hills" } }, { bn: "কম দামে", en: "Low price", low: true }],
  },
};

/* ---------- words ---------- */

// Bangla for the fixed parts is in index.html; here is their English, by data-t name
const EN = {
  firstGo: "Add my business", haveOne: "I have an account", email: "Email", password: "Password", passwordHint: "15 characters, such as 4 words", confirmSent: "We have sent a code of 6 digits to:", confirmCode: "Code", confirmGo: "Confirm", confirmAgain: "Send it again", confirmOther: "Wrong email? Change it", forgot: "Forgotten your password?", login: "Sign in", phone: "Mobile number", phoneHint: "For example: 01712345678", goodFor: "What fits?", priceIs: "Price from (Tk)", opens: "Opens", closes: "Closes", alwaysOpen: "Open 24 hours", offDays: "Which days are you closed?", offShown: "People will see", hoursKeep: "Save the hours", agree: "I am 18 or older and agree to the rules and privacy", install: "Get the app", rules: "Read them", codeWhy: "With this code you can set a new password if you forget yours. Write it down; it is not shown again.", codeMailed: "We are sending it to your email too:", copy: "Copy the code", security: "Email and password", answer: "Reviews and answers", tell: "Tell us what is wrong here", fillIn: "Edit",
  skip: "Go to the list of places", menu: "Menu", explore: "Explore", food: "Food", saved: "Saved", offer: "Offer", offerWhat: "Everyone sees it beside the name", offerHint: "Such as: 10% off at lunch", offerKeep: "Save the offer", offerWhen: "When does it show?", postWhen: "When does it go up?", report: "This week's report", reportAuto: "Made by itself every week.", addPost: "Add a post", addFilm: "Add a link of a longer video", dropClip: "Remove the video", filmGoes: "Sending the video", filmLink: "Link of the video", filmHint: "YouTube or Facebook", fared: "How your posts are doing",
  pick: "What are you looking for", restaurant: "Restaurants", hotel: "Hotels", both: "Restaurants and hotels", what: "What are you looking for?", district: "District", area: "Upazila or area", areaHint: "Dhanmondi", search: "Search", near: "Search near me", scanNote: "Distances are rough, by area.", quick: "Quick search",
  shopFoods: "Which foods do you serve?", shopFoodsHint: "For example: kacchi, tehari, borhani", shopFoodsMore: "People find you by these names.",
  filters: "Filters", all: "All", restaurants: "Restaurants", hotels: "Hotels", openNow: "Open now", low: "Low price", showAll: "Show all places", more: "Show more", account: "Account", close: "Close", asCustomer: "To find places", asCustomerText: "I will look for restaurants and hotels and save the ones I like. Free.", asBusiness: "To show my business", asBusinessText: "I will add my restaurant or hotel. Opening is free, and so is one post a day.", later: "A customer account can be turned into a business account later.", yourName: "Your name", shopName: "Business name", shopKind: "What kind of business?", reviews: "Reviews", writeReview: "Your review", starsLabel: "How many stars?", reviewText: "Write something (if you like)", send: "Add review", whereTitle: "Where it is", openMap: "Show the way", howFar: "How far from me?", giveSpot: "Share my location", spotOpen: "Everyone sees this location on the map, so do not give it from home.", spotCheck: "Compare on Google Maps", spotMust: "The location is required. Without it your business is not shown on the site.", spotNone: "No location yet", doProfile: "Profile", doPost: "Post", doPlan: "Plan", doSpot: "Location", viewOpen: "What people see", onlyLook: "This is what people see. They can look and like; they cannot change anything.", uploading: "Uploading the photo", mySpot: "My location", nowSpot: "Look from where I am now", keepSpot: "Save your location", news: "New posts", samplePlace: "Demo: the place and its rating are not real; the map shows only the area.", back: "Go back", demo: "This is a demo. Nothing is sent anywhere; it stays in this browser.", upgrade: "Make it a business account", leave: "Log out",
  staysTitle: "What kind of hotel?", byDistrict: "Search by district",
  tableTitle: "What will you eat today?", findHint: "District, food, name",
 
  booking: "Online booking", bookingCut: "Commission on each booking", soon: "Coming soon", bill: "Plan and bills", edit: "Edit", stats: "Your numbers", statsNote: "Demo: these numbers are made up. The real ones come when the site is live.", dropFace: "Remove the photo", posts: "Posts", postTitle: "What is the post about?", postHint: "For example: kacchi today Tk 250", postGo: "Post it", nextBill: "Next bill", paidSoFar: "Paid so far", planChange: "Change plan", oldBills: "Earlier bills", forHow: "How many months?", payDemo: "This is a demo. No money will be taken.",
  footText: "A place to find restaurants and hotels in Bangladesh.", contact: "Contact", credits: "Photo and map credits", villages: "Villages and areas", spotOnce: "Once saved, you can change it again after 30 days.", spotWhy: "Save the location at the door or very near, so guests find you.", ends: "Ends", total: "Total", payHow: "How will you pay?", ok: "OK", paidDemo: "This is a demo. No money was really taken.",
};
// Words that app.js puts on the page itself
const SAY = {
  bn: {
    brandNew: "নতুন", firstOnes: { noneTitle: "জায়গা যোগ হচ্ছে", noneText: "আপনার রেস্টুরেন্ট বা হোটেল থাকলে সবার আগে যোগ করুন। পেজ খোলা ফ্রি।" }, codeTitle: "রিকভারি কোড", confirmTitle: "ইমেইল যাচাই", sentAgain: "আবার পাঠিয়েছি। স্প্যাম ফোল্ডারও দেখুন।", wished: "লিখে রাখা হয়েছে", wishSay: (p, t) => `অনলাইন পেমেন্ট এখনো চালু হয়নি। আপনার পছন্দ লিখে রাখলাম: ${p}, ${t}। চালু করার আগে আমরা ফোনে জানাব।`, startEnds: (d) => `শুরুর বাড়তি সুবিধা চলবে ${d} পর্যন্ত`, peakDemo: "রাত ৮টা থেকে ১০টায়", peakAt: (t) => `${t}র দিকে`, offline: "ইন্টারনেট পাওয়া যাচ্ছে না। আবার চেষ্টা করুন।", reviewCount: (n) => `${n}টি রিভিউ`, noneYet: "এখনো কোনো রিভিউ নেই।", heldSay: "নতুন অ্যাকাউন্ট, তাই এক দিন পরে সবাই দেখবে।", hiddenSay: (w) => `সরানো হয়েছে। কারণ: ${w}`, answered: "মালিকের উত্তর", callIt: "কল করুন", hoursTitle: "খোলার সময়", noHours: "সময় দেননি", addHours: "যোগ করুন", change: "বদলান", shutOn: (days) => `${days.join(" ও ").replace(/ ও (?=.* ও )/g, ", ")} বন্ধ`, offAll: "অন্তত একটা দিন খোলা রাখুন।", sameHours: "খোলা আর বন্ধের সময় একই। আলাদা দিন, অথবা “২৪ ঘণ্টা খোলা” টিক দিন।", copied: "কপি হয়েছে", copyBy: "হাতে লিখে রাখুন", agreeFirst: "আগে টিক দিন।",
    states: { pending: ["অনুমোদনের অপেক্ষায়", "আমরা দেখে চালু করব। তারপর সবাই আপনার পেজ দেখবে।"], rejected: ["ফেরত এসেছে", "ঠিক করে আবার সেভ করুন।"], asks: ["নতুন তথ্য দেখা হচ্ছে", "অনুমোদনের পর বদলাবে। তত দিন আগেরটাই দেখাবে।"], fill: ["দাম দেননি", "দাম দেখে মানুষ জায়গা বাছে।"], warned: ["সতর্কতা"] },
    away: (d, unit) => `${d} ${unit === "m" ? "মিটার" : "কিমি"} দূরে`, arrived: "আপনি পৌঁছে গেছেন", straight: "সোজা পথে মাপা, রাস্তায় আরও বেশি হবে।", rough: "আপনার লোকেশন এখন মোটামুটি, তাই দূরত্বও আনুমানিক।", youAre: "আপনি", ring: (n) => (n < 1 ? `${num(n * 1000)} মিটার` : `${num(n)} কিমি`),
    title: `${BRAND.bn}: বাংলাদেশের রেস্টুরেন্ট ও হোটেল খুঁজুন`, any: "সব জেলা", sponsored: "স্পনসর্ড", open: "এখন খোলা", shut: "এখন বন্ধ", person: "জনপ্রতি", night: "প্রতি রাত", rating: "রেটিং",
    save: (n) => `${n} সেভ করুন`, unsave: (n) => `${n} সেভ থেকে সরান`, count: (n) => `${n}টি জায়গা`, savedTitle: "সেভ করা জায়গা", inPlace: (d) => `${d}: জায়গাগুলো`, seeHotels: "হোটেল দেখুন", haveStay: (n) => `${n}টি হোটেল আছে`, ofFive: (n) => `৫-এর মধ্যে ${n} তারা`, priceWord: "দাম", hours: "সময়", always: "সারাদিন খোলা", goodFor: "সুবিধা", foods: "খাবার", saveWord: "সেভ করুন", savedWord: "সেভ করা আছে", you: "আপনি", oneReview: "১টি রিভিউ", noReview: "এখনো কোনো রিভিউ নেই। প্রথম রিভিউটা আপনি দিন।", dropReview: "রিভিউ মুছুন", needStars: "আগে তারা বাছুন।",
    monthly: (n) => `মাসে ৳${n}`, date: (d) => bnDay.format(d), taka: (n) => `৳${num(n)}`, daysLeft: (n) => `আর ${num(n)} দিন বাকি`, ends: "শেষ হবে", ranTo: "শেষ হয়েছে", planEnds: (n, t) => `${n} শেষ হবে ${t}`, planEnded: (n, t) => `${n} শেষ হয়েছে ${t}`, planOver: "মেয়াদ শেষ। পেজটা এখন ফ্রি নিয়মে চলছে।", planMine: "এখন চালু", planBest: "রিকমেন্ডেড",
    pictures: "ছবি", aPhoto: "ছবি", installByHand: "ব্রাউজারের শেয়ার চিহ্ন চাপুন, তারপর “Add to Home Screen”।", weekPhotos: (n, max) => `এই সপ্তাহের ছবি: ${n}/${max}।`, filmsOf: (v, max) => (max ? `ভিডিও: ${v}/${max}।` : "ভিডিও যত খুশি।"), usualPost: (n) => `গড়ে একটা পোস্টে ${n} ভিউ।`, seenBy: (n) => `${n} ভিউ`, overUsual: (n) => `গড়ের চেয়ে ${n}% বেশি`, underUsual: (n) => `গড়ের চেয়ে ${n}% কম`, faredNone: "পোস্ট দিলে এখানে দেখবেন কোনটা কেমন চলছে।",
    photoGate: (n) => `এই সপ্তাহের ${n}টি ছবি শেষ, শনিবার আবার ${n}টি। এখনই দিতে আপগ্রেড করুন।`, filmGate: (n, plan) => (n ? `${plan ? `${plan} প্ল্যানে` : "এখন"} ${num(n)}টি ভিডিও দেওয়া যায়। আরও দিতে আপগ্রেড করুন।` : "ভিডিও দিতে Pro বা Max লাগে।"), weekFull: "এই সপ্তাহের ছবি শেষ। শনিবার আবার দিতে পারবেন।", badFilm: "YouTube বা Facebook-এর ভিডিওর লিংক দিন।", watch: (x) => `${x}-এ ভিডিও দেখুন`, shotName: (n) => `ছবি ${n}`, filmName: (x) => `${x} ভিডিও`,
    weekBest: (d, peak) => `সবচেয়ে বেশি মানুষ দেখেছে ${d}${peak ? `, ${peak}` : ""}। ওই দিন সকালে একটা পোস্ট দিয়ে দেখুন।`, allDay: "সারাদিন", between: (a, b) => `${a} থেকে ${b}`, atTime: (t) => `${t}য়`, offerNow: "এখন দেখাচ্ছে।", offerLater: (t) => `${t} নিজে থেকে দেখাবে।`, rightNow: "এখনই", dayWords: ["আজ", "কাল"], rises: (t) => `নিজে থেকে উঠবে: ${t}`, postLater: (t) => `সেভ হয়েছে। পোস্টটা ${t} নিজে থেকে উঠবে।`, offerSaved: "সেভ হয়েছে। এখন নামের পাশে দেখাবে।", offerGone: "অফার সরানো হয়েছে।", offerWord: "অফার", billNow: "এখন", planMore: "মেয়াদ বাড়ান", termOf: (n) => (n === 12 ? "১ বছর" : `${num(n)} মাস`), termBill: (t, c) => `${t}ের ${c}`, planAgain: "আবার চালু করুন", payFor: (n) => `${n} প্ল্যান`, checkout: "পেমেন্ট", perMonth: "/মাস", takePlan: (n) => `${n} নিন`, payNow: (c) => `${c} পরিশোধ করুন`, ways: { bkash: "bKash", nagad: "Nagad", card: "কার্ড" }, paid: "পেমেন্ট হয়েছে", badges: { silver: "সিলভার ব্যাজ", gold: "গোল্ড ব্যাজ", diamond: "ডায়মন্ড ব্যাজ" }, badgeWord: "ব্যাজ", badgeSays: (p) => `${{ silver: "সিলভার", gold: "গোল্ড", diamond: "ডায়মন্ড" }[p.badge]} (${p.name} প্ল্যান চলছে)`, paidSay: (p, d) => `নামের পাশে ${say().badges[p.badge]} বসেছে। ${p.name} প্ল্যান চলবে ${d} পর্যন্ত।`, more: "আরও দেখুন",  planPick: "প্ল্যান বাছুন", login: "লগইন", askKind: "কেন অ্যাকাউন্ট খুলছেন?", newCustomer: "কাস্টমার অ্যাকাউন্ট", newBusiness: "ব্যবসা অ্যাকাউন্ট", toBusiness: "ব্যবসা অ্যাকাউন্ট বানান", make: "অ্যাকাউন্ট খুলুন", makeBusiness: "ব্যবসা অ্যাকাউন্ট করুন", ownerOf: (t, n) => `${t === "hotel" ? "হোটেল" : "রেস্টুরেন্ট"}, মালিক ${n}`, justCustomer: "কাস্টমার অ্যাকাউন্ট", accountTitle: "অ্যাকাউন্ট", newPost: "নতুন পোস্ট", editTitle: "প্রোফাইল বদলান", keepEdit: "সেভ করুন", rated: "রিভিউ", rose: (n) => `${n}% বেড়েছে`, fell: (n) => `${n}% কমেছে`, wasMonth: (n, now) => (now ? `আগের মাসে এই সময়ে ${n}` : `আগের মাসে ${n}`), wasWeek: (n) => `আগের ৭ দিনে ${n}`, inWeek: (w) => `${w}, গত ৭ দিন`, moreBy: (n) => `${n} বেশি`, lessBy: (n) => `${n} কম`, addFace: "ছবি দিন", newFace: "ছবি বদলান", badFace: "ছবিটা খোলা গেল না। ছবিটার একটা স্ক্রিনশট নিয়ে সেটা দিন।", noRead: "ফোন ছবিটা দিতে পারল না। ছবিটা আগে ফোনে সেভ করুন, তারপর আবার বাছুন।", details: "বিস্তারিত", ratedIn: (m) => `${m}-এর রিভিউ`, average: "গড় রেটিং", rankIn: (d) => `র‍্যাংক, ${d}`, rank: (n) => `${n} নম্বর`, written: "পোস্ট", total: "মোট", drop: "মুছুন", viewed: "ভিউ", chatted: "WhatsApp", called: "কল", backFrom: "প্রথম পাতার পেছনের ছবি: food-1, stay-1, hero-2, hero-1, thala, stay-3, food-3 থেকে কাটা ও গাঢ় করা", like: "লাইক", likedBy: (n) => `${n}টি লাইক`, myWhy: "একবার সেভ করলে প্রতিবার লোকেশন দিতে হবে না। শুধু আপনি দেখবেন।", myWhyOwner: "আপনার নিজের জায়গা, ব্যবসার লোকেশন থেকে আলাদা। শুধু আপনি দেখবেন।", myKeep: "লোকেশন সেভ করুন", myMove: "নতুন লোকেশন সেভ করুন", fromKept: "আপনার সেভ করা লোকেশন থেকে।", keptIs: "সেভ করা লোকেশন", nowFrom: "এখনকার লোকেশন থেকে মাপুন", howFar: "আমার থেকে কত দূরে?", plusOpen: "যা যা করতে পারেন", plusShut: "বন্ধ করুন", posted: "পোস্ট হয়েছে", viewTitle: "মানুষ যা দেখে", noPosts: "এখনো কোনো পোস্ট নেই।", addShot: "ছবি বা ভিডিও দিন", onlyShot: "ছবি দিন", onlyClip: "ভিডিও দিন", shotGoes: "ছবি আপলোড হচ্ছে", clipMade: "ভিডিও ছোট হচ্ছে", cutTo: (n) => `ভিডিওর প্রথম ${n} সেকেন্ড থাকবে।`, badClip: "ভিডিওটা খোলা গেল না। অন্য একটা দিন, বা লিংক দিন।", longClip: (n) => `ভিডিওটা বড়। ${n} সেকেন্ডের কম একটা দিন, বা লিংক দিন।`, playClip: "ভিডিও চালান", aClip: "ভিডিও", sureDrop: "সত্যি মুছবেন?", badName: "একটা নাম লিখুন।", nameTaken: "এই নামটা আরেকজন নিয়েছেন। অন্য একটা দিন।", shopTaken: (n) => `এই নামে আরেকটা ব্যবসা আছে। নামের সাথে এলাকা লিখুন, যেমন: ${n} গুলশান।`, freePosts: (left) => (left ? "প্রতিদিন ১টা পোস্ট ফ্রি।" : "আজকের ফ্রি পোস্ট দেওয়া হয়েছে, কাল আবার দিতে পারবেন।"), postGate: "দিনে ১টা পোস্ট ফ্রি, আজকেরটা দেওয়া হয়েছে। আজই আরও দিতে আপগ্রেড করুন।", anyPosts: "যত খুশি পোস্ট দিন।", isCustomer: (n) => `সেভ করা জায়গা: ${n}টি। আপনার রেস্টুরেন্ট বা হোটেল থাকলে এটাকেই ব্যবসা অ্যাকাউন্ট বানাতে পারবেন, সেভ করা জায়গা থেকে যাবে।`, seek: (t) => (t ? `${t === "hotel" ? "হোটেল" : "রেস্টুরেন্ট"} খুঁজুন` : "খুঁজুন"), around: (t) => (!t ? "আপনার আশেপাশে" : t === "hotel" ? "আশেপাশের হোটেল" : "আশেপাশের রেস্টুরেন্ট"), looking: "আপনি কোথায় আছেন দেখছি। ফোন জিজ্ঞেস করলে অনুমতি দিন। লোকেশন কোথাও পাঠানো হয় না।", allow: "ফোন লোকেশনের অনুমতি চাইছে। সেখানে অনুমতি দিন।", noPlace: "ফোনের লোকেশন পাওয়া যায়নি। ফোনে লোকেশন (GPS) চালু করে আবার চাপুন।", denied: "লোকেশন বন্ধ আছে। উপরে ওয়েবসাইটের ঠিকানার পাশের চিহ্নে চাপ দিয়ে লোকেশন চালু করুন, তারপর আবার চাপুন।", pretend: "ডেমো: Claude-এর ভেতরে লোকেশন চলে না, তাই ধরে নেওয়া হলো আপনি সাভারে।", outside: "মনে হচ্ছে আপনি এখন বাংলাদেশের বাইরে। দূরত্ব শুধু বাংলাদেশের ভেতরে দেখানো যায়।", inReach: (n, t, from, r) => `${from ? `${from} থেকে` : "আপনার কাছ থেকে"} ${num(r)} কিমির ভেতরে ${n}টি ${!t ? "জায়গা" : t === "hotel" ? "হোটেল" : "রেস্টুরেন্ট"}।`, noneNear: (t, from, nor) => `${from ? `${from} থেকে` : "আপনার কাছ থেকে"} ২০ কিমির ভেতরে কোনো ${!t ? "জায়গা" : t === "hotel" ? "হোটেল" : "রেস্টুরেন্ট"} নেই${nor ? `, ${nor} জেলাতেও নেই` : ""}।`, reach: (r) => `${num(r)} কিমি`, wider: (r) => `${num(r)} কিমি পর্যন্ত খুঁজুন`, inDistrict: (d) => `${d} জেলায় খুঁজুন`, roughSpot: (r) => `ফোনের লোকেশন এখন মোটামুটি, ${num(r)} কিমি পর্যন্ত এদিক-ওদিক হতে পারে।`,
    spotTitle: "ব্যবসার লোকেশন", spotGo: (t) => `আপনার ${t === "hotel" ? "হোটেলের" : "রেস্টুরেন্টের"} পাশে দাঁড়ান`, spotHere: (t) => `আমি এখন ${t === "hotel" ? "হোটেলের" : "রেস্টুরেন্টের"} পাশে আছি`, spotLocked: (t) => `৩০ দিন পরে আবার বদলাতে পারবেন: ${t} থেকে।`, spotMove: "লোকেশন বদলান", spotFirst: (t) => `আগে এখানে টিক দিন। ${t === "hotel" ? "হোটেলের" : "রেস্টুরেন্টের"} কাছে না থাকলে গিয়ে তারপর দিন।`,
    spotOut: "মনে হচ্ছে আপনি বাংলাদেশের বাইরে। এখানে শুধু দেশের ভেতরের জায়গা যোগ করা যায়।", spotTake: "এখানকার লোকেশন নিন", spotAgain: "আবার নিন", spotYes: (t) => `হ্যাঁ, এটাই আমার ${t === "hotel" ? "হোটেল" : "রেস্টুরেন্ট"}`, spotSeek: "লোকেশন নিচ্ছি। ফোন জিজ্ঞেস করলে অনুমতি দিন।", spotFiner: (n) => `আরও ঠিক জায়গাটা খুঁজছি। এখন ${n} মিটার এদিক-ওদিক।`, spotAcc: (n) => `${n} মিটারের মধ্যে ঠিক`,
    spotRough: (n) => `ঠিক জায়গাটা পাওয়া যায়নি, ${n} এদিক-ওদিক হতে পারে। দরজার বাইরে বা খোলা জায়গায় গিয়ে আবার নিন।`, meters: (n) => (n < 1000 ? `${num(Math.round(n))} মিটার` : `${num(Math.round(n / 1000))} কিমি`),
    around2: (n, t, d) => `${d} জেলায় ${n}টি ${!t ? "জায়গা" : t === "hotel" ? "হোটেল" : "রেস্টুরেন্ট"}, কাছেরটা আগে।`, km: (n) => `প্রায় ${n} কিমি`, close1: "১ কিমির মধ্যে", typeCount: (t, n) => `${t === "hotel" ? "হোটেল" : "রেস্টুরেন্ট"} ${n}`, nothingHere: (t, town) => `${town ? "এই জেলায়" : "এখানে"} কোনো ${t === "hotel" ? "হোটেল" : t ? "রেস্টুরেন্ট" : "জায়গা"} নেই। সবচেয়ে কাছেরগুলো দেখুন।`, seeFood: (f) => `${f}: রেস্টুরেন্ট দেখুন`, have: (n) => (n === "০" ? "এখনো কোনো রেস্টুরেন্ট নেই" : `${n}টি রেস্টুরেন্টে আছে`),
    districtWord: "জেলা", kindWord: { restaurant: "রেস্টুরেন্ট", hotel: "হোটেল" }, aKind: { restaurant: "রেস্টুরেন্ট", hotel: "হোটেল" }, noneTitle: "কিছু মেলেনি", noneText: "এই বাছাইয়ে কোনো জায়গা নেই। অন্য জেলা বা খাবার দিয়ে দেখুন।", noSaved: "এখনো কিছু সেভ করেননি", noSavedText: "কোনো জায়গা ভালো লাগলে ছবির পাশের সেভ চিহ্নে চাপুন। এখানে জমা থাকবে।"
  },
  en: {
    brandNew: "New", firstOnes: { noneTitle: "Places are being added", noneText: "Do you have a restaurant or hotel? Be the first here. Opening a page is free." }, codeTitle: "Recovery code", confirmTitle: "Confirm your email", sentAgain: "Sent again. Look in the spam folder too.", wished: "Written down", wishSay: (p, t) => `Paying online is not open yet. We have written down your choice: ${p}, ${t}. We will call before it starts.`, startEnds: (d) => `Extra help for the start until ${d}`, peakDemo: "between 8 and 10 in the evening", peakAt: (t) => `around ${t}`, offline: "No connection. Please try again.", reviewCount: (n) => `${n} ${n === "1" ? "review" : "reviews"}`, noneYet: "No reviews yet.", heldSay: "The account is new, so everyone sees this after a day.", hiddenSay: (w) => `Taken away. Reason: ${w}`, answered: "Answer of the owner", callIt: "Call", hoursTitle: "Opening hours", noHours: "No hours yet", addHours: "Add", change: "Edit", shutOn: (days) => `closed on ${days.join(" and ").replace(/ and (?=.* and )/g, ", ")}`, offAll: "Leave at least one day open.", sameHours: "Opening and closing are the same. Change one, or tick “Open 24 hours”.", copied: "Copied", copyBy: "Write it down", agreeFirst: "Tick this first.",
    states: { pending: ["Waiting for approval", "We look at it and then everyone sees your page."], rejected: ["Sent back", "Correct it and save again."], asks: ["We are looking at the changes", "They show after approval. Until then the old ones stay."], fill: ["No price yet", "People choose by the price."], warned: ["Warning"] },
    away: (d, unit) => `${d} ${unit} away`, arrived: "You are there", straight: "In a straight line; the road is longer.", rough: "Your location is only roughly known now, so the distance is too.", youAre: "You", ring: (n) => (n < 1 ? `${num(n * 1000)} m` : `${num(n)} km`),
    title: `${BRAND.en}: find restaurants and hotels in Bangladesh`, any: "All districts", sponsored: "Sponsored", open: "Open now", shut: "Closed now", person: "per person", night: "per night", rating: "Rating",
    save: (n) => `Save ${n}`, unsave: (n) => `Remove ${n} from saved`, count: (n) => `${n} ${n === "1" ? "place" : "places"}`, savedTitle: "Saved places", inPlace: (d) => `Places in ${d}`, seeHotels: "See hotels", haveStay: (n) => `${n} ${n === "1" ? "hotel" : "hotels"}`, ofFive: (n) => `${n} out of 5 stars`, priceWord: "Price", hours: "Hours", always: "Open all day", goodFor: "Good for", foods: "Food", saveWord: "Save", savedWord: "Saved", you: "You", oneReview: "1 review", noReview: "No reviews yet. Write the first one.", dropReview: "Delete review", needStars: "Choose the stars first.",
    monthly: (n) => `Tk ${n} a month`, date: (d) => enDay.format(d), taka: (n) => `Tk\u00a0${num(n)}`, daysLeft: (n) => `${num(n)} ${n === 1 ? "day" : "days"} left`, ends: "Ends", planOver: "The plan has ended. Your page goes on as a free one.", ranTo: "Ended", planEnds: (n, t) => `${n} ends ${t}`, planEnded: (n, t) => `${n} ended ${t}`, planMine: "running now", planBest: "Recommended",
    pictures: "Photos", aPhoto: "Photo", installByHand: "Press the share sign of the browser, then “Add to Home Screen”.", weekPhotos: (n, max) => `Photos this week: ${n}/${max}.`, filmsOf: (v, max) => (max ? `Videos: ${v}/${max}.` : "Any number of videos."), usualPost: (n) => `An average post has ${n} views.`, seenBy: (n) => `${n} ${n === "1" ? "view" : "views"}`, overUsual: (n) => `${n}% above your average`, underUsual: (n) => `${n}% below your average`, faredNone: "Write a post and see here how it does.",
    photoGate: (n) => `This week's ${n} photos are used; ${n} new ones on Saturday. Upgrade to add more now.`, filmGate: (n, plan) => (n ? `${plan || "Your page"} holds ${n} ${n === 1 ? "video" : "videos"}. Upgrade to add more.` : "Videos need Pro or Max."), weekFull: "That was the last photo of this week. New ones on Saturday.", badFilm: "Give the link of a YouTube or Facebook video.", watch: (x) => `Watch the video on ${x}`, shotName: (n) => `Photo ${n}`, filmName: (x) => `${x} video`,
    weekBest: (d, peak) => `Most people looked on ${d}${peak ? `, ${peak}` : ""}. Try a post on the morning of that day.`, allDay: "All day", between: (a, b) => `${a} to ${b}`, atTime: (t) => (/^\d/.test(t) ? `at ${t}` : t[0].toLowerCase() === "t" ? t[0].toLowerCase() + t.slice(1) : `on ${t}`), offerNow: "Shown now.", offerLater: (t) => `It shows by itself ${t}.`, rightNow: "Now", dayWords: ["Today", "Tomorrow"], rises: (t) => `Goes up by itself: ${t}`, postLater: (t) => `Saved. The post goes up by itself ${t}.`, offerSaved: "Saved. It now stands beside the name.", offerGone: "The offer is gone.", offerWord: "Offer", billNow: "Now", planMore: "Add more time", termOf: (n) => (n === 12 ? "1 year" : `${n} ${n === 1 ? "month" : "months"}`), termBill: (t, c) => `${c} for ${t}`, planAgain: "Start again", payFor: (n) => `${n} plan`, checkout: "Payment", perMonth: "/month", takePlan: (n) => `Get ${n}`, payNow: (c) => `Pay ${c}`, ways: { bkash: "bKash", nagad: "Nagad", card: "Card" }, paid: "Payment done", badges: { silver: "Silver badge", gold: "Gold badge", diamond: "Diamond badge" }, badgeWord: "Badge", badgeSays: (p) => `${{ silver: "Silver", gold: "Gold", diamond: "Diamond" }[p.badge]} (on the ${p.name} plan)`, paidSay: (p, d) => `A ${say().badges[p.badge].toLowerCase()} now stands beside your name. The ${p.name} plan runs until ${d}.`, more: "Show more",  planPick: "Choose a plan", login: "Login", askKind: "Why are you opening an account?", newCustomer: "Customer account", newBusiness: "Business account", toBusiness: "Make it a business account", make: "Open account", makeBusiness: "Change to business", ownerOf: (t, n) => `${t === "hotel" ? "Hotel" : "Restaurant"}, owner ${n}`, justCustomer: "Customer account", accountTitle: "Account", newPost: "New post", total: "Total", editTitle: "Edit profile", keepEdit: "Save", rated: "Reviews", rose: (n) => `up ${n}%`, fell: (n) => `down ${n}%`, wasMonth: (n, now) => (now ? `${n} by this day last month` : `${n} the month before`), wasWeek: (n) => `${n} in the 7 days before`, inWeek: (w) => `${w}, last 7 days`, moreBy: (n) => `${n} more`, lessBy: (n) => `${n} less`, addFace: "Add a photo", newFace: "Change photo", badFace: "This photo could not be opened. Take a screenshot of it and add that instead.", noRead: "The phone did not hand over this photo. Save it on the phone first, then choose it again.", details: "Details", ratedIn: (m) => `Reviews, ${m}`, average: "Average rating", rankIn: (d) => `Rank in ${d}`, rank: (n) => `No. ${n}`, written: "Posts", drop: "Remove", viewed: "Views", chatted: "WhatsApp", called: "Calls", backFrom: "Behind the first screen: food-1, stay-1, hero-2, hero-1, thala, stay-3 and food-3, cut and darkened", like: "Like", likedBy: (n) => `${n} ${n === "1" ? "like" : "likes"}`, myWhy: "Save it once and you need not share your location every time. Only you see it.", myWhyOwner: "Your own place, apart from the location of the business. Only you see it.", myKeep: "Save where I am now", myMove: "Save a new location", fromKept: "From your saved location.", keptIs: "Saved location", nowFrom: "Measure from where I am now", howFar: "How far from me?", plusOpen: "What you can do", plusShut: "Close", posted: "Posted", viewTitle: "What people see", noPosts: "No posts yet.", addShot: "Add a photo or video", onlyShot: "Add a photo", onlyClip: "Add a video", shotGoes: "Uploading the photo", clipMade: "Making the video smaller", cutTo: (n) => `The first ${n} seconds of the video stay.`, badClip: "This video could not be opened. Try another one, or give a link.", longClip: (n) => `This video is too big. Try one under ${n} seconds, or give a link.`, playClip: "Play the video", aClip: "Video", sureDrop: "Really remove?", badName: "Write a name.", nameTaken: "Someone already has this name. Choose another one.", shopTaken: (n) => `Another business has this name. Add the area, for example: ${n} Gulshan.`, freePosts: (left) => (left ? "One post a day is free." : "Today's free post is used; the next one comes tomorrow."), postGate: "One post a day is free, and today's is used. Upgrade to write more today.", anyPosts: "Post as often as you like.", isCustomer: (n) => `Saved places: ${n}. If you have a restaurant or hotel, you can make this a business account and keep your saved places.`, seek: (t) => (t ? `Search ${t === "hotel" ? "hotels" : "restaurants"}` : "Search"), around: (t) => (!t ? "Around you" : t === "hotel" ? "Hotels around you" : "Restaurants around you"), looking: "Finding where you are. Allow it if your phone asks. Your location is not sent anywhere.", allow: "Your phone is asking about your location. Allow it there.", noPlace: "Your location could not be found. Turn on location (GPS) on your phone and press again.", denied: "Location is off. Press the sign beside the address of the website at the top, allow location, then press again.", pretend: "Demo: location does not work inside Claude, so it is taken that you are in Savar.", outside: "You seem to be outside Bangladesh. Distances work only inside the country.", inReach: (n, t, from, r) => `${n} ${!t ? (n === "1" ? "place" : "places") : t === "hotel" ? (n === "1" ? "hotel" : "hotels") : n === "1" ? "restaurant" : "restaurants"} within ${num(r)} km of ${from || "you"}.`, noneNear: (t, from, nor) => `No ${!t ? "restaurants or hotels" : t === "hotel" ? "hotels" : "restaurants"} within 20 km of ${from || "you"}${nor ? `, nor in ${nor} district` : ""}.`, reach: (r) => `${num(r)} km`, wider: (r) => `Search up to ${num(r)} km`, inDistrict: (d) => `Search ${d} district`, roughSpot: (r) => `Your phone only knows roughly where you are; it can be up to ${num(r)} km off.`,
    spotTitle: "Location of the business", spotGo: (t) => `Stand beside your ${t === "hotel" ? "hotel" : "restaurant"}`, spotHere: (t) => `I am beside my ${t === "hotel" ? "hotel" : "restaurant"} now`, spotLocked: (t) => `You can change it again after 30 days: from ${t}.`, spotMove: "Change the location", spotFirst: (t) => `Tick this first. If you are not near the ${t === "hotel" ? "hotel" : "restaurant"}, go there and do it then.`,
    spotOut: "You seem to be outside Bangladesh. Only places inside the country can be added.", spotTake: "Use the location here", spotAgain: "Take it again", spotYes: (t) => `Yes, this is my ${t === "hotel" ? "hotel" : "restaurant"}`, spotSeek: "Finding your location. Allow it if your phone asks.", spotFiner: (n) => `Finding the exact spot. Now within ${n} metres.`, spotAcc: (n) => `Right to within ${n} metres`,
    spotRough: (n) => `The exact spot was not found; it can be ${n} off. Go outside the door or into the open and take it again.`, meters: (n) => (n < 1000 ? `${num(Math.round(n))} metres` : `${num(Math.round(n / 1000))} km`),
    around2: (n, t, d) => `${n} ${!t ? (n === "1" ? "place" : "places") : t === "hotel" ? (n === "1" ? "hotel" : "hotels") : n === "1" ? "restaurant" : "restaurants"} in ${d} district, the nearest first.`, km: (n) => `About ${n} km`, close1: "Within 1 km", typeCount: (t, n) => `${t === "hotel" ? "Hotels" : "Restaurants"} ${n}`, nothingHere: (t, town) => `No ${t === "hotel" ? "hotel" : t ? "restaurant" : "place"} ${town ? "in this district" : "here"}. These are the nearest.`, seeFood: (f) => `${f}: see restaurants`, have: (n) => (n === "0" ? "No restaurant yet" : `In ${n} ${n === "1" ? "restaurant" : "restaurants"}`),
    districtWord: "District", kindWord: { restaurant: "Restaurants", hotel: "Hotels" }, aKind: { restaurant: "Restaurant", hotel: "Hotel" }, noneTitle: "Nothing matched", noneText: "No place fits this choice. Try another district or food.", noSaved: "Nothing saved yet", noSavedText: "Press the ribbon beside a photo you like. It will be kept here."
  },
};

// 64 districts in 8 divisions: slug|English|Bangla
const DIVISIONS = [
  ["Dhaka", "ঢাকা", "dhaka|Dhaka|ঢাকা,faridpur|Faridpur|ফরিদপুর,gazipur|Gazipur|গাজীপুর,gopalganj|Gopalganj|গোপালগঞ্জ,kishoreganj|Kishoreganj|কিশোরগঞ্জ,madaripur|Madaripur|মাদারীপুর,manikganj|Manikganj|মানিকগঞ্জ,munshiganj|Munshiganj|মুন্সীগঞ্জ,narayanganj|Narayanganj|নারায়ণগঞ্জ,narsingdi|Narsingdi|নরসিংদী,rajbari|Rajbari|রাজবাড়ী,shariatpur|Shariatpur|শরীয়তপুর,tangail|Tangail|টাঙ্গাইল"],
  ["Chattogram", "চট্টগ্রাম", "bandarban|Bandarban|বান্দরবান,brahmanbaria|Brahmanbaria|ব্রাহ্মণবাড়িয়া,chandpur|Chandpur|চাঁদপুর,chattogram|Chattogram|চট্টগ্রাম,cumilla|Cumilla|কুমিল্লা,coxs-bazar|Cox's Bazar|কক্সবাজার,feni|Feni|ফেনী,khagrachhari|Khagrachhari|খাগড়াছড়ি,lakshmipur|Lakshmipur|লক্ষ্মীপুর,noakhali|Noakhali|নোয়াখালী,rangamati|Rangamati|রাঙ্গামাটি"],
  ["Sylhet", "সিলেট", "habiganj|Habiganj|হবিগঞ্জ,moulvibazar|Moulvibazar|মৌলভীবাজার,sunamganj|Sunamganj|সুনামগঞ্জ,sylhet|Sylhet|সিলেট"],
  ["Rajshahi", "রাজশাহী", "bogura|Bogura|বগুড়া,chapainawabganj|Chapainawabganj|চাঁপাইনবাবগঞ্জ,joypurhat|Joypurhat|জয়পুরহাট,naogaon|Naogaon|নওগাঁ,natore|Natore|নাটোর,pabna|Pabna|পাবনা,rajshahi|Rajshahi|রাজশাহী,sirajganj|Sirajganj|সিরাজগঞ্জ"],
  ["Khulna", "খুলনা", "bagerhat|Bagerhat|বাগেরহাট,chuadanga|Chuadanga|চুয়াডাঙ্গা,jashore|Jashore|যশোর,jhenaidah|Jhenaidah|ঝিনাইদহ,khulna|Khulna|খুলনা,kushtia|Kushtia|কুষ্টিয়া,magura|Magura|মাগুরা,meherpur|Meherpur|মেহেরপুর,narail|Narail|নড়াইল,satkhira|Satkhira|সাতক্ষীরা"],
  ["Barishal", "বরিশাল", "barguna|Barguna|বরগুনা,barishal|Barishal|বরিশাল,bhola|Bhola|ভোলা,jhalokathi|Jhalokathi|ঝালকাঠি,patuakhali|Patuakhali|পটুয়াখালী,pirojpur|Pirojpur|পিরোজপুর"],
  ["Rangpur", "রংপুর", "dinajpur|Dinajpur|দিনাজপুর,gaibandha|Gaibandha|গাইবান্ধা,kurigram|Kurigram|কুড়িগ্রাম,lalmonirhat|Lalmonirhat|লালমনিরহাট,nilphamari|Nilphamari|নীলফামারী,panchagarh|Panchagarh|পঞ্চগড়,rangpur|Rangpur|রংপুর,thakurgaon|Thakurgaon|ঠাকুরগাঁও"],
  ["Mymensingh", "ময়মনসিংহ", "jamalpur|Jamalpur|জামালপুর,mymensingh|Mymensingh|ময়মনসিংহ,netrokona|Netrokona|নেত্রকোণা,sherpur|Sherpur|শেরপুর"],
].map(([en, bn, list]) => ({ en, bn, list: list.split(",").map((x) => { const [slug, e, b] = x.split("|"); return { slug, en: e, bn: b }; }) }));
// Where each district stands on the map of the page
const AT = {
  bagerhat: [173,410], bandarban: [394,455], barguna: [203,460], barishal: [226,405], bhola: [251,406], bogura: [134,190], brahmanbaria: [293,279], chandpur: [252,352],
  chapainawabganj: [34,215], chattogram: [356,439], chuadanga: [86,311], "coxs-bazar": [374,530], cumilla: [299,329], dhaka: [228,297], dinajpur: [68,112], faridpur: [177,315],
  feni: [320,374], gaibandha: [150,142], gazipur: [230,275], gopalganj: [176,374], habiganj: [321,237], jamalpur: [187,183], jashore: [120,358], jhalokathi: [210,411],
  jhenaidah: [116,321], joypurhat: [102,165], khagrachhari: [373,364], khulna: [151,393], kishoreganj: [263,232], kurigram: [159,94], kushtia: [111,285], lakshmipur: [268,381],
  lalmonirhat: [142,83], madaripur: [209,358], magura: [139,326], manikganj: [192,289], meherpur: [67,298], moulvibazar: [353,227], munshiganj: [240,321], mymensingh: [229,200],
  naogaon: [95,195], narail: [147,358], narayanganj: [237,312], narsingdi: [257,283], natore: [99,234], netrokona: [258,187], nilphamari: [88,82], noakhali: [292,388],
  pabna: [122,274], panchagarh: [60,42], patuakhali: [222,439], pirojpur: [189,417], rajbari: [159,299], rajshahi: [64,238], rangamati: [391,410], rangpur: [123,100],
  satkhira: [107,403], shariatpur: [224,354], sherpur: [194,173], sirajganj: [164,230], sunamganj: [320,168], sylhet: [362,185], tangail: [184,250], thakurgaon: [51,72],
};
// Older or other English spellings people type
const ALSO = {"barishal": "barisal", "bogura": "bogra", "chapainawabganj": "nawabganj", "chattogram": "chittagong ctg", "coxs-bazar": "coxbazar coxsbazaar", "cumilla": "comilla", "dhaka": "dacca", "jashore": "jessore", "jhalokathi": "jhalakathi", "khagrachhari": "khagrachari", "lakshmipur": "laxmipur", "moulvibazar": "sreemangal srimangal শ্রীমঙ্গল", "netrokona": "নেত্রকোনা", "patuakhali": "kuakata কুয়াকাটা", "rangamati": "রাঙামাটি sajek সাজেক"};
const DISTRICT = Object.fromEntries(DIVISIONS.flatMap((v) => v.list).map((d) => [d.slug, d]));

// Who took each photo: file, title, person, licence, page
const CREDITS = [
  ["hero-1", "Curaçao Marriott", "Thomas van de Weerd", "CC BY 2.0", "https://www.flickr.com/photos/thms/3565623761"],
  ["hero-2", "Basmati Kacchi Biryani (2)", "Nahian", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Basmati_Kacchi_Biryani_(2).jpg"],
  ["hero-3", "Vincci Selección Estrella del Mar Pool", "Nan Palmero", "CC BY 2.0", "https://flickr.com/97402086@N00/12162868025"],
  ["food-1", "Shish kebab", "Robert", "CC BY 2.0", "https://www.flickr.com/photos/mamonello/3399444978"],
  ["food-2", "Kyrgyzstan 9/2007", "Thomas Depenbusch", "CC BY 2.0", "https://www.flickr.com/photos/depenbusch/2462342855"],
  ["food-3", "udderly   delicious", "certified su", "CC BY 2.0", "https://www.flickr.com/photos/certified_su/3318057802"],
  ["stay-1", "Vincci Selección Estrella del Mar Pool", "Nan Palmero", "CC BY 2.0", "https://flickr.com/97402086@N00/12162868025"],
  ["stay-2", "Terrace cultivation, Pfutsero, Nagaland", "Tewu", "CC BY 2.0", "https://www.flickr.com/photos/tewumero/6328134243"],
  ["stay-3", "2008-1011 (7002) The Chedi, Chiangmai", "Jennifer", "CC BY 2.0", "https://www.flickr.com/photos/jenniferphoon/3043610388"],
  ["nabanno", "Basmati Kacchi Biryani (2)", "Nahian", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Basmati_Kacchi_Biryani_(2).jpg"],
  ["mohona", "Grand Turk Swim-Up Bar", "Mark McElroy", "CC BY 2.0", "https://www.flickr.com/photos/madebymark/5471969983"],
  ["jhautola", "IMG_8756", "Hungry Dudes", "CC BY 2.0", "https://www.flickr.com/photos/twohungrydudes/5304930702"],
  ["megh", "Siladen Island Resort, Pulau Siladen, Sulawesi", "Fabio Achilli", "CC BY 2.0", "https://www.flickr.com/photos/travelourplanet/15193019566"],
  ["kagoj", "Carrot Cake by Pastry Chef Aaron Lindgren", "Benny's Chop House", "CC BY 2.0", "https://www.flickr.com/photos/bennyschophouse/8436827452"],
  ["tila", "Siem Reap: Garden Village guesthouse", "@felixtriller", "CC BY 2.0", "https://www.flickr.com/photos/triller/5058423320"],
  ["chula", "Beef Shish Kabob Recipe | Juicy Steak Skewers Square Photo on Plate with Fork", "Caboose Spice & Company", "CC BY 2.0", "https://www.flickr.com/photos/caboosespiceco/10350234764"],
  ["bokul", "IMG_9436", "artdc", "CC BY 2.0", "https://www.flickr.com/photos/artdc/9017169796"],
  ["wok", "Alheira Soba at Nood.pt", "André Luís", "CC BY 2.0", "https://www.flickr.com/photos/andr3/8042027844/"],
  ["bondor", "SF Hilton Room #1", "arianravan", "CC BY 2.0", "https://www.flickr.com/photos/arianr/2800988096"],
  ["thala", "burmese chicken curry -  yummy!", "pengrin™", "CC BY 2.0", "https://www.flickr.com/photos/pengrin/166286799"],
  ["dheu", "DSC02465", "tamsomlao", "CC BY 2.0", "https://www.flickr.com/photos/79474454@N00/261332816"],
  ["uthan", "taro burger", "Janine", "CC BY 2.0", "https://www.flickr.com/photos/geishabot/1973833203"],
  ["plate-biryani", "Kyrgyzstan 9/2007", "Thomas Depenbusch", "CC BY 2.0", "https://www.flickr.com/photos/depenbusch/2462342855"],
  ["plate-bangla", "Panang curry soup with rice", "Vee Satayamas", "CC BY 2.0", "https://www.flickr.com/photos/vscript/19357668058"],
  ["plate-kabab", "Cravings Chicken Tandoori", "Yvette  Tan", "CC BY 2.0", "https://www.flickr.com/photos/glossmania/8527994760"],
  ["plate-seafood", "Udang", "Irwandy Mazwir", "CC BY 2.0", "https://www.flickr.com/photos/irwandy/2251454463"],
  ["plate-chinese", "onion oil la mian", "Yosomono", "CC BY 2.0", "https://www.flickr.com/photos/preetamrai/3685231"],
  ["plate-fast", "Thanksgiving lunch", "Hanna Iris Tolonen", "CC BY 2.0", "https://www.flickr.com/photos/hitolonen/3062809675"],
  ["plate-cafe", "Cappuccino! #lunch", "Walter Lim", "CC BY 2.0", "https://www.flickr.com/photos/coolinsights/15256923880"],
  ["plate-sweet", "•Gulab Jamun•  Indian dessert made of milk-based balls soaked in sweet syrup", "Debbie Tingzon", "CC BY 2.0", "https://www.flickr.com/photos/ilove9and23/16314771038"],
];

// Where the map comes from; both licences ask for this line
const MAP_FROM = [
  [{ bn: "গ্রামের নাম", en: "Village names" }, "https://www.openstreetmap.org/copyright", "OpenStreetMap contributors", "ODbL 1.0 (Overture Maps, bangladesh-geojson)"],
  [{ bn: "উপজেলার সীমানা", en: "Upazila borders" }, "https://www.geoboundaries.org/", "geoBoundaries, Bangladesh Bureau of Statistics", "CC BY 4.0"],
];

/* ---------- small helpers ---------- */

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const make = (tag, props = {}, ...inside) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...inside);
  return e;
};
const icon = (name) => {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), u = document.createElementNS("http://www.w3.org/2000/svg", "use");
  s.setAttribute("aria-hidden", "true");
  u.setAttribute("href", `#i-${name}`);
  s.append(u);
  return s;
};
// A name is one of our own photos, a number one that an owner has sent
const photo = (name) => (typeof name === "number" ? `/img/${name}` : `photos/${name}.webp`), thumb = (name) => (typeof name === "number" ? photo(name) : `photos/${name}-s.webp`);
// The browser takes the small file (-s) wherever that is sharp enough
const picture = (name, sizes) => (typeof name === "number" ? { src: photo(name) } : { sizes, srcset: `photos/${name}-s.webp 560w, photos/${name}.webp 1000w`, src: photo(name) });
const FIRST_CARD = "(min-width: 1000px) 610px, 100vw", CARD = "(min-width: 1000px) 300px, (min-width: 700px) 45vw, 8rem";
// What someone chose is remembered on their own device. Some browsers refuse; the page works without it
const recall = (key, or) => { try { return JSON.parse(localStorage.getItem(`kothay-${key}`)) ?? or; } catch { return or; } };
const keep = (key, value) => { if (LIVE && (["me", "reviews", "likes", "names"].includes(key) || (key === "saved" && me))) return; /* the server has it */ try { localStorage.setItem(`kothay-${key}`, JSON.stringify(value)); } catch { /* not kept */ } };
// The same Bangla letter can be typed in two ways; NFC makes them one
const plain = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]+/gu, "").trim();

/* ---------- what is chosen now ---------- */

let lang = LIVE?.lang === "en" || recall("lang", "bn") === "en" ? "en" : "bn";
// The real site has an address for each language: Bangla at /, English under /en. In the demo both stand at one address
const inLang = (path) => (lang === "en" ? `/en${path === "/" ? "" : path}` : path);
const sayAddress = () => { if (LIVE && location.pathname !== inLang("/")) history.replaceState(history.state, "", inLang("/") + location.search + location.hash); };
const now = { type: "", what: "", dish: "", district: "", area: "", open: false, low: false, saved: false };
const saved = new Set((LIVE?.me?.saved ?? recall("saved", [])).filter((id) => PLACES.some((p) => p.id === id)));

const say = () => SAY[lang];
const way = () => WAYS[now.type];
const digits = { bn: new Intl.NumberFormat("bn-BD"), en: new Intl.NumberFormat("en-IN") }; // made once: making them is slow on a phone
const num = (n) => digits[lang].format(n);
const price = (p) => `${say().taka(p.price)} ${say()[p.type === "hotel" ? "night" : "person"]}`;
const rateTag = (p) => {
  if (!p.rate) return make("span", { className: "rate", textContent: say().brandNew });
  const e = make("span", { className: "rate" }, icon("star"), num(p.rate));
  e.setAttribute("aria-label", `${say().rating} ${num(p.rate)}`);
  e.setAttribute("role", "img");
  return e;
};
const costTag = (p) => !p.price ? "" : make("span", { className: "cost" }, make("b", { textContent: say().taka(p.price) }), ` ${say()[p.type === "hotel" ? "night" : "person"]}`);

// Open, shut, or null where the owner has given no hours: then nothing is said about it
function isOpen({ h, off = [] }) {
  if (!h) return null;
  const at = new Date(Date.now() + 216e5), t = at.getUTCHours() + at.getUTCMinutes() / 60, day = at.getUTCDay(); // Bangladesh is 6 hours ahead of UTC, all year
  return (t >= h[0] && t < h[1] && !off.includes(day)) || (t + 24 < h[1] && !off.includes((day + 6) % 7)); // after midnight it is still the evening before
}
// "সকাল ১১টা – রাত ১১টা, শুক্রবার বন্ধ, এখন খোলা"
function hoursLine({ h, off = [] }) {
  const s = say(), open = isOpen({ h, off }), days = off.map((d) => weekday(d, "long"));
  return [`${h[0] === 0 && h[1] === 24 ? s.always : `${hourText(h[0])} – ${hourText(h[1])}`}, `, ...(off.length ? [`${s.shutOn(days)}, `] : []), make("b", { className: open ? "is" : "is closed", textContent: open ? s.open : s.shut })];
}

/* ---------- finding by name ---------- */

// A word as it sounds, so that কাচ্চি, কাচ্ছি, kacchi and kachi, or biryani and biriani, need no exact spelling
const SOUNDS = [[/ড\u09BC|ঢ\u09BC/g, "র"], [/য(?!\u09BC)/g, "জ"], [/[\u09BC\u09CD\u0981\u200C\u200D]/g, ""], [/ী/g, "ি"], [/ূ/g, "ু"], [/ণ/g, "ন"], [/[শষ]/g, "স"], [/ৎ/g, "ত"], [/ছ/g, "চ"],
  [/(c+h)+|cc+/g, "č"], [/c|q/g, "k"], [/ph/g, "f"], [/([bdgjkst])h/g, "$1"], [/ee/g, "i"], [/oo/g, "u"], [/y/g, "i"], [/v/g, "b"], [/z/g, "j"], [/(.)\1+/gu, "$1"]];
// What was worked out once is kept: many places share their words and their foods, and a slow phone should not do the same again for each
const once = (f) => { const done = new Map(); return (x) => { if (!done.has(x)) done.set(x, f(x)); return done.get(x); }; };
const sound = once((w) => SOUNDS.reduce((t, [a, b]) => t.replace(a, b), w));
const SMALL = new Set(["in", "at", "the", "and", "of", "near", "for", "এ", "ও", "এর", "এবং", "জেলা", "district", "ভালো", "best", "কোথায়", "kothay"].map((w) => plain(w)));
const wordsIn = (...texts) => plain(texts.join(" ")).split(/\s+/).filter((w) => w && !SMALL.has(w)).map(sound);
// How many letters are wrong in what was typed, held against the beginning of the word
function wrongIn(typed, word) {
  let last = [], row = Array.from({ length: word.length + 1 }, (_, i) => i);
  for (let i = 1; i <= typed.length; i++) {
    const next = [i];
    for (let j = 1; j <= word.length; j++) {
      const same = typed[i - 1] === word[j - 1];
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + !same);
      if (i > 1 && j > 1 && typed[i - 1] === word[j - 2] && typed[i - 2] === word[j - 1]) next[j] = Math.min(next[j], last[j - 2] + 1); // two letters changed places
    }
    [last, row] = [row, next];
  }
  return Math.min(...row);
}
// 0 the word itself, 1 its beginning, 2 the word with an ending (ঢাকায়, বার্গারের), 3 misspelled, 9 another word
const NO = 9;
const alike = (w, t) => (w === t ? 0 : t.startsWith(w) ? 1 : t.length > 2 && w.startsWith(t) && w.length - t.length < 3 ? 2 : w.length > 3 && t.length > 3 && w[0] === t[0] && wrongIn(w, t) <= (w.length > 6 ? 2 : 1) ? 3 : NO);
const closest = (w, names) => names.reduce((m, t) => Math.min(m, alike(w, t)), NO);
const KIND_WORDS = { restaurant: "restaurant restaurants রেস্টুরেন্ট রেস্তোরাঁ খাবার food", hotel: "hotel hotels হোটেল রিসোর্ট resort" };
const KINDS_AS_WORDS = Object.fromEntries(Object.entries(KIND_WORDS).map(([k, t]) => [k, wordsIn(t)]));
const servedAt = (p, id) => p.eats.includes(id) || p.likes.includes(id);
const FOODS_AND_KINDS = [...DISHES, ...TASTES].map((t) => ({ ...t, name: [wordsIn(t.bn), wordsIn(t.en)], words: wordsIn(t.bn, t.en, t.also || ""), type: t.type || "restaurant" }));
// The real site has the foods in the words of the owner: each is held against the list above, so that kacchi, কাচ্চি and কাচ্ছি are one
const dishOf = once((words) => { const w = wordsIn(words); return FOODS_AND_KINDS.slice(0, DISHES.length).map((d) => [d.id, Math.max(...w.map((x) => closest(x, d.words))), d.name[0].length]).filter(([, wrong]) => w.length && wrong < 3).sort((a, b) => a[1] - b[1] || a[2] - b[2])[0]?.[0]; });
if (LIVE) PLACES.forEach((p) => { p.serves = p.foods.map((f) => [f, dishOf(f)]); p.eats = [...new Set(p.serves.map(([, id]) => id).filter(Boolean))]; });
const ABOUT = new Map(PLACES.map((p) => [p, { name: [wordsIn(p.bn), wordsIn(p.en)], words: wordsIn(p.bn, p.en), all: wordsIn(p.bn, p.en, ...p.area, DISTRICT[p.d].bn, DISTRICT[p.d].en, ALSO[p.d] || "", KIND_WORDS[p.type], ...FOODS_AND_KINDS.filter((t) => servedAt(p, t.id)).flatMap((t) => [t.bn, t.en, t.also || ""]), ...(p.foods || [])) }]));
const fits = (p) =>
  (!now.type || p.type === now.type) && (!now.district || p.d === now.district) && (!now.open || isOpen(p)) && (!now.low || (p.price && p.price <= LOW[p.type])) && (!now.saved || saved.has(p.id)) &&
  (now.dish ? servedAt(p, now.dish) : wordsIn(now.what).every((w) => closest(w, ABOUT.get(p).all) < NO)) && (!now.area.trim() || plain(p.area.join(" ")).includes(plain(now.area)));

// What someone may mean by the words typed so far, the best first: a district, a food, a food in a district, a place
const DISTRICT_WORDS = Object.values(DISTRICT).map((d) => ({ d, name: [wordsIn(d.bn), wordsIn(d.en)], words: wordsIn(d.bn, d.en, ALSO[d.slug] || "") }));
function guess(text, type = "") {
  const typed = wordsIn(text), all = [];
  if (!typed.length) return all;
  // every word has to be found; a name with nothing left over comes before a longer one
  const score = (ws, names, name) => {
    let n = 0;
    for (const w of ws) { const m = closest(w, names); if (m === NO) return NO; n = Math.max(n, m === 3 ? 3 + Math.min(...names.map((t) => Math.abs(t.length - w.length) + wrongIn(w, t))) / 20 : m); }
    return n + (closest(ws[0], name.map((l) => l[0])) > 1 ? 0.2 : 0) + Math.min(0.1, Math.abs(name[0].length - ws.length) / 50);
  };
  const said = !type && Object.keys(KIND_WORDS).find((k) => typed.some((w) => w.length > 2 && closest(w, KINDS_AS_WORDS[k]) < 2)), left = said && typed.filter((w) => closest(w, KINDS_AS_WORDS[said]) > 1);
  const foods = FOODS_AND_KINDS.filter((t) => (!type || t.type === type) && PLACES.some((p) => servedAt(p, t.id)));
  const add = (hit) => { if (hit.score < NO) all.push(hit); };
  if (said && !left.length) add({ kind: "type", type: said, score: 0 });
  for (const { d, words, name } of DISTRICT_WORDS) {
    if (said && left.length) add({ kind: "type", type: said, d, score: score(left, words, name) });
    add({ kind: "district", d, score: score(typed, words, name) });
    const rest = typed.filter((w) => closest(w, words) > 2);
    if (rest.length && rest.length < typed.length) for (const t of foods) if (PLACES.some((p) => p.d === d.slug && servedAt(p, t.id))) add({ kind: "food", food: t, d, score: score(rest, t.words, t.name) });
  }
  for (const t of foods) add({ kind: "food", food: t, score: score(typed, t.words, t.name) + 0.05 });
  for (const p of PLACES) if (!type || p.type === type) add({ kind: "place", p, score: score(typed, ABOUT.get(p).words, ABOUT.get(p).name) + 0.15 });
  all.sort((a, b) => a.score - b.score);
  const sure = all.filter((h) => h.score < 2.9), many = { type: 1, district: 4, food: 4, place: 3 };
  return (sure.length ? sure : all).filter((h) => many[h.kind]-- > 0).slice(0, 6);
}
const isHotel = (h) => (h.type || h.food?.type || h.p?.type) === "hotel";
const guessName = (h) => (h.p ? h.p[lang] : [h.food ? h.food[lang] : h.type && say().kindWord[h.type], h.d?.[lang]].filter(Boolean).join(", "));
const guessMore = (h) => (h.p ? `${h.p.area[lang === "bn" ? 0 : 1]}, ${DISTRICT[h.p.d][lang]}` : h.kind === "district" ? say().districtWord : say().count(num(PLACES.filter((p) => (!h.d || p.d === h.d.slug) && (h.food ? servedAt(p, h.food.id) : p.type === h.type)).length)));
// One line for each guess: a sign, the name, and what is behind it
const drawGuesses = (into, hits, pick) => into.replaceChildren(...hits.map((h) => {
  const b = make("button", { type: "button" }, icon(h.kind === "district" ? "pin" : isHotel(h) ? "bed" : "food"), make("span", { textContent: guessName(h) }), make("small", { textContent: guessMore(h) }));
  b.addEventListener("click", () => pick(h));
  return b;
}));

/* ---------- points along a line ---------- */

// Asking the browser for them (getPointAtLength) lays out the page at every call; this is only counting
const curve = (a, m, b, n) => Array.from({ length: n }, (_, i) => { const k = (i + 1) / n, u = 1 - k; return [0, 1].map((d) => u * u * a[d] + 2 * u * k * m[d] + k * k * b[d]); }); // from a to b, pulled towards m
function evenly(way, n) { // n + 1 points, each as far from the next one
  const far = [0];
  for (let i = 1; i < way.length; i++) far.push(far[i - 1] + Math.hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1]));
  const long = far.at(-1), spots = Array.from({ length: n + 1 }, (_, k) => { const d = (long * k) / n, i = Math.max(1, far.findIndex((x) => x >= d - 1e-6)), part = (d - far[i - 1]) / (far[i] - far[i - 1] || 1); return [0, 1].map((c) => way[i - 1][c] + (way[i][c] - way[i - 1][c]) * part); });
  return { spots, long };
}

/* ---------- how much movement this device can carry ---------- */

const still = matchMedia("(prefers-reduced-motion: reduce)");
// The swipe back of some phones has shown the page before already: then nothing is moved a second time
let uncut = 0;
addEventListener("popstate", (e) => {
  if (!e.hasUAVisualTransition) return;
  document.documentElement.dataset.cut = "";
  clearTimeout(uncut);
  uncut = setTimeout(() => delete document.documentElement.dataset.cut, 400);
}, true);
const setMotion = (level) => { document.documentElement.dataset.motion = level; };
const motion = () => document.documentElement.dataset.motion;

function chooseMotion() {
  const cores = navigator.hardwareConcurrency || 4, memory = navigator.deviceMemory, weak = cores <= 2 || memory <= 1 || !!navigator.connection?.saveData; // memory: only some browsers tell
  document.documentElement.toggleAttribute("data-weak", weak);
  setMotion(still.matches || weak ? "none" : "soft");
  if (!weak && cores >= 4 && !(memory < 4)) setTimeout(tryMore, 1200);
}
// Strong on paper. Real frames are counted before the bigger movements and the bending glass start, and twice more with them, while photos change
// under it. A page that is still loading is slow for a moment, so there are three tries
async function tryMore(_, tries = 3) {
  if ((await framesNow()) < 48) { if (tries > 1) setTimeout(tryMore, 2500, 0, tries - 1); return; }
  while ("lgStill" in document.documentElement.dataset || document.hidden) await new Promise((ok) => setTimeout(ok, 400)); // not in the middle of a scroll
  if (!still.matches) setMotion("full");
  LiquidGlass.set({ quality: "auto", ...(matchMedia("(pointer: coarse)").matches && { dispersion: 0 }) }); // on a phone the split of the colours is hardly seen and is two thirds of the work
  for (let i = 0; i < 2; i++) {
    await new Promise((ok) => setTimeout(ok, 1500));
    if ((await framesNow()) >= 45) return;
    LiquidGlass.slower();
  }
}
const framesNow = (ms = 1000) => new Promise((done) => {
  let n = 0, start = 0;
  const count = (t) => { start ||= t; if (t - start < ms) { n++; requestAnimationFrame(count); } else done((n * 1000) / (t - start)); };
  requestAnimationFrame(count);
});
still.addEventListener("change", chooseMotion);
chooseMotion();

/* ---------- distances ---------- */

// Where the visitor is: { at: [lat, lng], acc: metres } from the phone. It never leaves this page
let visitor = null;
// The page inside Claude may not ask for the location: there the demo takes a point in Savar and says so. On a site of its own the phone answers
const PRETEND = !LIVE && (self !== top || /(^|\.)claude\w*\.(ai|com)$/.test(location.hostname) || document.featurePolicy?.allowsFeature("geolocation") === false);
const savar = { coords: { latitude: 23.9, longitude: 90.32, accuracy: 20 } };
const geo = PRETEND ? { getCurrentPosition: (ok) => setTimeout(ok, 600, savar), watchPosition: (ok) => setTimeout(ok, 300, savar), clearWatch: clearTimeout.bind(self) } : navigator.geolocation;
const stands = () => (visitor && !PRETEND ? visitor.at : null); // for the lists: a made-up place must not change them
// The place someone has saved: { at, acc, town, near }. It stands in where the phone is not asked or does not tell; whoever has allowed the phone gets the real one
let kept = recall("spot", null);
if (!(DISTRICT[kept?.town] && kept.at?.length === 2 && kept.at.every(Number.isFinite))) kept = null;
const fromKept = () => kept && { at: kept.at, acc: kept.acc || 0, kept: true };
visitor = fromKept();
const allowed = async () => !PRETEND && (await navigator.permissions?.query({ name: "geolocation" }).catch(() => null))?.state === "granted";
const kmFrom = ([a, b], [c, d]) => {
  const r = Math.PI / 180, h = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const onMap = ([a, b]) => [(b - 87.9) * 91.3, (26.75 - a) * 100], PER_KM = 0.898; // the map drawing: its units, and how many make a kilometre
const toEarth = ([x, y]) => [26.75 - y / 100, 87.9 + x / 91.3], townAt = (slug) => toEarth(AT[slug]); // back from the map drawing to the earth
const inCountry = ([a, b]) => a > 20.4 && a < 26.8 && b > 87.9 && b < 92.8;
const distance = (km) => (km < 0.95 ? say().away(num(Math.max(50, Math.round(km * 20) * 50)), "m") : say().away(num(km < 10 ? Math.round(km * 10) / 10 : Math.round(km)), "km"));

/* ---------- who comes first ---------- */

// As in ../src/order.js: up to two places on the Max plan, marked as sponsored and taking turns every ten minutes; the rest by their
// rating and, once the visitor's place is known, by distance: 10 km weigh as much as one star, and only a place within 10 km may be
// sponsored. ads holds the ids of the marked ones
const SHIFT = Math.floor(Date.now() / 600000);
function arrange(list, paid = list.filter((p) => p.plan === "max" && !(stands() && kmFrom(stands(), p.at) > 10))) {
  const n = Math.min(2, paid.length), first = Array.from({ length: n }, (_, i) => paid[(SHIFT * n + i) % paid.length]);
  const worth = (p) => (p.score ?? p.rate) - (stands() ? kmFrom(stands(), p.at) / 10 : 0);
  const rank = (p) => PLANS.findIndex((x) => x.id === p.plan); // between equals the bigger plan is first
  return { ads: new Set(first.map((p) => p.id)), list: [...first, ...list.filter((p) => !first.includes(p)).sort((a, b) => worth(b) - worth(a) || rank(b) - rank(a))] };
}
// The food table and the hotel photos show a place with each kind: only with good reviews and on the Pro or Max plan, so it is marked
// as sponsored. Every Saturday (in Bangladesh) the next one has its turn and another kind comes first; a kind without such a place
// comes last, without a name. A Max place has two turns for one of Pro
const GOOD = 4.2, weekOf = (t = Date.now()) => Math.floor((t / 864e5 - 1.75) / 7), WEEK = weekOf(), turns = (l) => l.map((_, i) => l[(WEEK + i) % l.length]);
function weekly(type) {
  const kinds = TASTES.filter((t) => t.type === type), able = new Map(kinds.map((t) => [t, PLACES.filter((p) => p.likes.includes(t.id) && p.rate >= GOOD && !(p.n < 3) && ["pro", "max"].includes(p.plan)).sort((a, b) => b.rate - a.rate)])), used = new Set();
  // the kind with the smallest choice goes first, so that one place does not stand at every kind
  for (const t of [...kinds].sort((a, b) => able.get(a).length - able.get(b).length)) { const l = turns(able.get(t).flatMap((p) => (p.plan === "max" ? [p, p] : [p]))); t.pick = l.find((p) => !used.has(p)) || l[0]; used.add(t.pick); }
  return [...turns(kinds.filter((t) => t.pick).sort((a, b) => b.pick.rate - a.pick.rate)), ...kinds.filter((t) => !t.pick)];
}
const pickLines = (p) => (p ? [make("b", {}, ...named(p[lang], planOf(p.plan))), make("small", {}, rateTag(p), `${p.area[lang === "bn" ? 0 : 1]}, ${DISTRICT[p.d][lang]}`, make("em", { textContent: say().sponsored }))] : []);
// The badge of the plan stands behind the name. It says who pays for a page, not who is good: that is what the stars are for
const named = (name, plan) => {
  if (!plan) return [name];
  const s = icon(plan.badge);
  s.classList.add("badge");
  s.removeAttribute("aria-hidden");
  s.setAttribute("role", "img");
  s.setAttribute("aria-label", say().badges[plan.badge]);
  const [, start, last] = /^(.*?)(\S{0,16})$/s.exec(name); // the last word keeps it on its line
  return [start, make("span", { className: "with" }, last, s)];
};
const shotOf = (t) => t.pick?.img || t.shot; // a photo with a name under it has to be of that hotel
const tagText = (ad) => (ad ? say().sponsored : "");

/* ---------- saving and liking ---------- */

const pause = (ms) => new Promise((ok) => setTimeout(ok, still.matches ? 0 : ms));
// A button at work: its words turn into a wheel, then into a tick, and come back; it keeps its size
async function work(b, job) {
  if (b.dataset.work) return;
  const sign = make("span", { className: "work" }, make("i"), icon("check"));
  b.append(sign);
  b.dataset.work = "on";
  b.setAttribute("aria-busy", "true");
  try {
    const [did] = await Promise.all([job, pause(550)]);
    if (did !== false) { b.dataset.work = "done"; await pause(900); }
  } finally {
    delete b.dataset.work;
    b.removeAttribute("aria-busy");
    sign.remove();
  }
}
// One like for one thing: p2 is a place, n2-0 a post on its page, m… a post of the demo owner. On the server it is one for each account
const likes = new Set(LIVE ? LIVE.me?.likes : [recall("likes", [])].flat().filter((k) => typeof k === "string"));
function likeButton(key, look = "like") {
  const heart = make("span", { className: "beat" }, icon("heart")), b = make("button", { type: "button", className: look }, heart, make("span", { textContent: say().like }));
  b.dataset.like = key;
  b.setAttribute("aria-pressed", likes.has(key));
  b.addEventListener("click", () => {
    if (LIVE && !me) return openAccount("ask");
    const on = !likes.delete(key);
    if (LIVE) send("like", { thing: key, on }).catch(() => {});
    if (on) likes.add(key);
    keep("likes", [...likes]);
    $$(`[data-like="${key}"]`).forEach((x) => x.setAttribute("aria-pressed", on)); // the same post may also stand on the page under this one
    $(".burst", b)?.remove();
    if (on && motion() !== "none") heart.append(make("span", { className: "burst" }, ...Array.from({ length: 10 }, () => make("i"))));
  });
  return b;
}

/* ---------- cards ---------- */

let leading = new Set(); // the sponsored cards of the list that is shown

const cards = new Map(PLACES.map((p) => {
  const ribbon = make("button", { type: "button", className: "save" }, icon("keep"));
  ribbon.addEventListener("click", () => {
    if (!saved.delete(p.id)) { saved.add(p.id); work(ribbon); }
    if (LIVE && me) send("save", { id: p.id, on: saved.has(p.id) }).catch(() => {});
    keep("saved", [...saved]);
    drawSaved();
    if (now.saved) drawPlaces(); else fillCard(p);
  });
  // The press area covers the whole card. On the real site it is a link to the page of the place, for a new tab and for search engines; a plain press opens the place here
  const name = LIVE ? make("a") : make("button", { type: "button" });
  name.addEventListener("click", (e) => { if (LIVE && (e.ctrlKey || e.metaKey || e.shiftKey)) return; e.preventDefault(); openPlace(p.id, $("img", el)); });
  const el = make("article", { className: "card" },
    make("div", { className: "pic" }, make("img", { loading: "lazy", decoding: "async", alt: "", width: 800, height: 600, ...picture(p.img, CARD) })),
    make("div", {}, make("p", { className: "tag" }), make("h3", {}, name), make("p", { className: "where" }), make("p", { className: "facts" }), make("p", { className: "is closed" })),
    ribbon);
  return [p.id, el];
}));

const written = new Map(); // what a card says now
function fillCard(p) {
  const el = cards.get(p.id), s = say(), open = isOpen(p), on = saved.has(p.id), n = lang === "bn" ? 0 : 1, all = [lang, open, on, leading.has(p.id), stands() && distance(kmFrom(visitor.at, p.at))].join();
  if (written.get(p.id) === all) return;
  written.set(p.id, all);
  const name = $("h3", el).firstChild;
  name.replaceChildren(...named(p[lang], planOf(p.plan)));
  if (LIVE) name.href = inLang(`/place/${p.slug}`);
  $(".tag", el).textContent = tagText(leading.has(p.id));
  $(".where", el).textContent = `${p.area[n]}, ${DISTRICT[p.d][lang]}`;
  if (stands()) $(".where", el).append(make("b", { textContent: `, ${distance(kmFrom(visitor.at, p.at))}` }));
  $(".facts", el).replaceChildren(rateTag(p), costTag(p), ...(p.offer ? [make("span", { className: "deal", textContent: p.offer[n] })] : []));
  $(".is", el).textContent = open === false ? s.shut : ""; // most are open: only a closed one says so
  const heart = $(".save", el);
  heart.setAttribute("aria-pressed", on);
  heart.setAttribute("aria-label", on ? s.unsave(p[lang]) : s.save(p[lang]));
}

// Every list shows ten; one press shows the next ones
const FIRST = 10;
// box gets the first ten of the nodes and a button for ten more. In a list (ol) the button needs an li of its own
function tens(box, nodes, step = FIRST) {
  const rest = [...nodes], button = make("button", { type: "button", className: "btn line", textContent: say().more }), more = /^[OU]L$/.test(box.tagName) ? make("li", { className: "rest" }, button) : button;
  button.classList.add("rest");
  const next = () => { const now = rest.splice(0, step); more.before(...now); if (!rest.length) more.remove(); return now; };
  button.addEventListener("click", () => { const [first] = next(); (first?.matches("button") ? first : $("button", first))?.focus({ preventScroll: true }); });
  box.replaceChildren(more);
  next();
}
let shownFor = "", showAll = false;
$("[data-more] button").addEventListener("click", () => { showAll = true; drawPlaces(); $(`.card:nth-child(${FIRST + 1}) .save`).focus({ preventScroll: true }); });

// Cards slide from where they were to where they belong. Only transform and opacity move
// When the whole page changes, nothing has to slide: then the cards are not measured, which is the slow part on a phone
// Under the list of a food or a kind of stay: what those places have just written. A press opens the place
let feedFor = "";
function drawFeed(list) {
  const from = now.what.trim() && !now.saved ? list : [], key = [lang, ...from.map((p) => p.id)].join();
  if (key !== feedFor) { feedFor = key; fillFeed($("[data-feed]"), from); }
}
function fillFeed(part, list) {
  const posts = list.flatMap((p) => newsOf(p).map((n) => [p, ...n])).sort((a, b) => b[1].at - a[1].at);
  part.hidden = !posts.length;
  tens($(".feed", part), posts.map(([p, post, like]) => {
    const li = postCard(post, like), face = make("img", { alt: "", loading: "lazy", decoding: "async", src: thumb(p.img) }), name = make("button", { type: "button" }, ...named(p[lang], planOf(p.plan)));
    name.addEventListener("click", () => openPlace(p.id, face));
    li.prepend(make("div", { className: "by" }, face, make("p", {}, name, make("span", { textContent: `${p.area[lang === "bn" ? 0 : 1]}, ${DISTRICT[p.d][lang]}` }))));
    return li;
  }));
}
function drawPlaces(slide = true) {
  const box = $("[data-cards]"), s = say(), moves = slide && motion() !== "none";
  const before = new Map((moves ? [...cards] : []).filter(([, el]) => el.isConnected).map(([id, el]) => [id, el.getBoundingClientRect()]));
  const { ads, list: all } = arrange(PLACES.filter(fits), now.saved ? [] : undefined), key = JSON.stringify({ ...now, lang });
  if (key !== shownFor) { shownFor = key; showAll = false; }
  const list = showAll ? all : all.slice(0, FIRST);
  leading = ads;
  list.forEach((p) => fillCard(p));
  const focused = document.activeElement, els = list.map((p, i) => { const el = cards.get(p.id), sizes = i ? CARD : FIRST_CARD, img = $("img", el); el.classList.toggle("first", i === 0); if (img.sizes !== sizes) img.sizes = sizes; return el; });
  if (els.length !== box.children.length || els.some((el, i) => box.children[i] !== el)) box.replaceChildren(...els);
  if (focused?.isConnected && focused !== document.activeElement) focused.focus({ preventScroll: true });
  if (moves && before.size) list.forEach((p) => {
    const el = cards.get(p.id), old = before.get(p.id), r = el.getBoundingClientRect();
    if (!old || motion() === "soft") { if (!old) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); return; }
    const x = old.left - r.left, y = old.top - r.top;
    if (x || y) el.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }], { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)" });
  });
  $("[data-places-title]").textContent = now.saved ? s.savedTitle : now.what.trim() ? [now.what.trim(), DISTRICT[now.district]?.[lang]].filter(Boolean).join(", ") : now.district ? s.inPlace(DISTRICT[now.district][lang]) : way()[lang].places;
  $("[data-count]").textContent = all.length ? s.count(num(all.length)) : "";
  $("[data-more]").hidden = list.length === all.length;
  drawFeed(all);
  $("[data-none]").hidden = list.length > 0;
  const empty = now.saved && !saved.size;
  $("[data-none-title]").textContent = empty ? s.noSaved : s.noneTitle;
  $("[data-none-text]").textContent = empty ? s.noSavedText : s.noneText;
  $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", { restaurant: now.type === "restaurant", hotel: now.type === "hotel", open: now.open, low: now.low, all: false }[b.dataset.filter]));
  markMenu();
  $("[data-home-back]").hidden = !(now.type || now.what || now.district || now.area || now.saved);
  return list.length;
}

function drawSaved() {
  $$("[data-saved-n]").forEach((b) => { b.textContent = num(saved.size); b.hidden = !saved.size; });
}

/* ---------- cities and districts ---------- */

let districtsIn = "";
function drawDistricts() {
  if (districtsIn === lang) return;
  districtsIn = lang;
  $("[data-districts]").replaceChildren(make("option", { value: "", textContent: say().any }), ...Object.values(DISTRICT).sort((a, b) => a[lang].localeCompare(b[lang], lang)).map((d) => make("option", { value: d.slug, textContent: d[lang] })));
}
const goTo = (slug) => melt(() => {
  ask.close();
  clear();
  now.district = slug;
  fillForm();
  drawPlaces(false);
  arriveAt("places");
}, { to: "places" });
// The one box of the first screen: districts, foods and places are offered while typing
const find = $("#find"), findHits = $("[data-hits]");
function goGuess(h) {
  if (h.p) { stepAside(ask); return openPlace(h.p.id); }
  if (h.kind === "district") return goTo(h.d.slug);
  melt(() => {
    ask.close();
    clear();
    if (h.kind === "type") choose(h.type);
    Object.assign(now, { dish: h.food?.id || "", what: h.food?.[lang] || "", district: h.d?.slug || "" });
    fillForm();
    drawPlaces(false);
    arriveAt("places");
  }, { to: "places", kind: h.kind === "type" ? h.type : now.type });
}
// Enter, or the lens: the best guess, unless the words fit more than one place; what cannot be guessed is searched as it is
function meant(text, type) {
  const hits = guess(text, type), [top] = hits;
  return top && (!top.p || hits.filter((h) => h.p).length === 1) ? top : null;
}
find.addEventListener("input", () => {
  const hits = guess(find.value, now.type), towns = hits.filter((h) => h.kind === "district");
  drawGuesses(findHits, hits, goGuess);
  if (towns.length === 1 && towns[0] === hits[0]) { touring = false; travel(towns[0].d.slug); } // one left: the point goes there
});
$("[data-find]").addEventListener("submit", (e) => {
  e.preventDefault();
  const what = find.value.trim(), h = meant(what, now.type);
  if (!what) return comeOver(ask); // nothing written: the whole search
  if (h) return goGuess(h);
  melt(() => {
    clear();
    now.what = what;
    fillForm();
    drawPlaces(false);
    arriveAt("places");
  }, { to: "places" });
});

function drawAreas(slug = now.district) {
  const n = lang === "bn" ? 0 : 1;
  $("[data-areas]").replaceChildren(...[...new Set(PLACES.filter((p) => !slug || p.d === slug).map((p) => p.area[n]))].map((a) => make("option", { value: a })));
}

/* ---------- hero ---------- */

let shot = 0, clock = 0, heroSeen = true, shotKind = ""; // shotKind: whose photos stand there
const shotEls = {};
function shotsOf(type) {
  return (shotEls[type] ||= WAYS[type].shots.map((name) => make("img", { alt: "", decoding: "async", width: 1600, height: 1000 })));
}
const fetchShot = (type, i) => { const el = shotsOf(type)[i]; if (!el.getAttribute("src")) Object.assign(el, picture(WAYS[type].shots[i], "(min-width: 1000px) 60vw, 100vw")); if (!el.isConnected) $("[data-shots]").append(el); return el; };
// The first screen has photos of its own. The first ones of both kinds are fetched while it is looked at, so the right one is there at the press
function drawHero() {
  clearTimeout(clock);
  if (!now.type) shotKind = "";
  if (!now.type) return void (navigator.connection?.saveData || (window.requestIdleCallback || setTimeout)(() => {
    fetchShot("restaurant", 0); fetchShot("hotel", 0);
    if (document.readyState === "complete") fetchWays(); else addEventListener("load", fetchWays);
  }));
  shot = -1;
  nextShot();
}
// The table with its plates and the kinds of hotel, before anybody asks for them: then they are there in the moment of the press
const fetchWays = () => setTimeout(() => { make("img").src = "photos/table.webp"; for (const q of ["[data-feast] img", "[data-stays] img"]) $$(q).forEach((i) => (i.loading = "eager")); }, 800);
// The next photo is shown only when it is ready. It comes over the old one, which stays whole under it, so it never gets dark in between
function nextShot() {
  clearTimeout(clock);
  const type = now.type, to = (shot + 1) % shotsOf(type).length, el = fetchShot(type, to), box = $("[data-shots]"), other = shot < 0, none = !shotKind;
  const show = () => {
    if (type !== now.type) return;
    const bare = () => $$(".was", box).forEach((i) => i.classList.remove("was"));
    bare();
    $$(".on", box).forEach((i) => i !== el && i.classList.replace("on", "was"));
    el.classList.add("on");
    if (none || motion() === "none") bare(); // the whole box fades in then
    else el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: other ? 400 : 900, easing: "ease" }).finished.then(() => el.classList.contains("on") && bare(), () => {});
    shot = to;
    shotKind = type;
    clock = setTimeout(wait, 7000);
  };
  const wait = () => (document.hidden || !heroSeen || motion() === "none" ? (clock = setTimeout(wait, 1500)) : nextShot());
  if (el.complete && el.naturalWidth) el.decode().then(show, show);
  else {
    if (other) $$(".on, .was", box).forEach((i) => { i.classList.remove("on", "was"); if (!none && motion() !== "none") i.animate([{ opacity: 1 }, { opacity: 0 }], 300); }); // a photo of the other kind does not wait for it
    el.addEventListener("load", show, { once: true });
    el.addEventListener("error", () => { if (type === now.type) { shot = to; clock = setTimeout(wait, 3000); } }, { once: true });
  }
}

/* ---------- the photos of the first screen, before a choice ---------- */

// Seven, food and places in turn, each for two seconds. The first one is in index.html, so it is there with the page; the others come one by
// one, after everything else. A slow phone, saving data or wanting no movement keeps the first; and nothing changes while someone types, looks
// at another page or has scrolled away
const FRONTS = ["food-1", "hero-3", "hero-2", "hero-1", "thala", "stay-3", "food-3"], BACKS = FRONTS.length, backdrop = $("[data-backdrop]"), backs = [$("picture", backdrop)];
let backAt = 0, backClock = 0;
const wantsBack = () => !now.type && heroSeen && !document.hidden && !$("dialog[open]") && document.activeElement !== find;
function backPhoto(i) {
  if (!backs[i]) {
    const img = make("img", { alt: "", decoding: "async", width: 1000, height: 625 });
    img.fetchPriority = "low";
    backs[i] = make("picture", {}, img);
    backdrop.append(backs[i]);
    Object.assign(img, picture(FRONTS[i], "100vw"));
  }
  return backs[i];
}
function turnBack() {
  clearTimeout(backClock);
  const again = (ms) => (backClock = setTimeout(turnBack, ms));
  if (!wantsBack() || motion() === "none") return again(1000);
  const to = (backAt + 1) % BACKS, next = backPhoto(to), img = $("img", next), began = performance.now();
  img.decode().then(() => {
    // The new one comes over the old one, so it never gets dark in between
    $$(".was", backdrop).forEach((p) => p.classList.remove("was"));
    if (backs[backAt] !== next) backs[backAt]?.classList.replace("on", "was");
    next.classList.add("on");
    backAt = to;
    if (motion() !== "none") backPhoto((to + 1) % BACKS); // on its way while this one is looked at
    again(Math.max(300, 2000 - Math.min(1500, performance.now() - began)));
  }, () => { backAt = to; again(4000); });
}

/* ---------- the whole page, for the choice and the language ---------- */

const first = JSON.parse($("[data-words]")?.textContent ?? "{}"); // the Bangla that index.html came with. Its English copy (../build.mjs) brings it along
const put = (el, text) => { if (el.textContent !== text) el.textContent = text; }; // the same words written again would cost a new layout
let creditsIn = "";
function drawCredits() {
  if (creditsIn === lang) return;
  creditsIn = lang;
  $("[data-credits]").replaceChildren(...CREDITS.map(([file, title, by, licence, at]) => make("li", {}, `${file}: `, make("a", { href: at, rel: "nofollow noopener", textContent: title }), `, ${by}, ${licence}`)), make("li", { textContent: say().backFrom }), ...MAP_FROM.map(([what, at, name, licence]) => make("li", {}, `${what[lang]}: `, make("a", { href: at, rel: "nofollow noopener", textContent: name }), `, ${licence}`)));
}
function drawWords() {
  const word = (key, el, get) => (lang === "en" ? EN[key] : (first[key] ??= get(el)));
  // Read every Bangla word before the first change
  $$("[data-t]").forEach((el) => (first[el.dataset.t] ??= el.textContent));
  $$("[data-t-label]").forEach((el) => (first[el.dataset.tLabel] ??= el.getAttribute("aria-label")));
  $$("[data-t-hint]").forEach((el) => (first[el.dataset.tHint] ??= el.placeholder));
  $$("[data-t]").forEach((el) => put(el, word(el.dataset.t, el)));
  $$("[data-t-label]").forEach((el) => el.setAttribute("aria-label", word(el.dataset.tLabel, el)));
  $$("[data-t-hint]").forEach((el) => (el.placeholder = word(el.dataset.tHint, el)));
  $$("[data-brand]").forEach((el) => put(el, BRAND[lang]));
  $("[data-t=rules]").href = inLang("/privacy");
  $("[data-contact-part]").hidden = !CONTACT.email;
  $("[data-contact]").replaceChildren(make("a", { href: `mailto:${CONTACT.email}`, textContent: CONTACT.email }));
  document.documentElement.lang = lang;
  document.title = say().title;
  $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  drawKind();
}
// What is different for restaurants, hotels and neither. Everything else stays as it is when the kind changes
function drawKind() {
  const w = way()[lang];
  $$("[data-w]").forEach((el) => put(el, w[el.dataset.w]));
  $("[data-w-hint]").placeholder = w.hint;
  put($("[data-ask-title]"), say().seek(now.type));
  $$("[data-type]").forEach((b) => (b.dataset.type ? b.setAttribute("aria-pressed", b.dataset.type === now.type) : (b.hidden = !now.type)));
  feast.hidden = now.type !== "restaurant";
  stays.hidden = now.type !== "hotel";
  find.value = "";
  findHits.replaceChildren();
  $("[data-quick]").replaceChildren(...way().quick.map((q) => {
    const b = make("button", { type: "button", textContent: q[lang] });
    b.addEventListener("click", () => melt(() => {
      ask.close();
      Object.assign(now, { what: q.what?.[lang] || "", dish: "", district: q.district || "", area: "", open: !!q.open, low: !!q.low, saved: false });
      if (q.type && q.type !== now.type) choose(q.type); else { fillForm(); drawPlaces(false); }
      arriveAt("places");
    }, { to: "places", kind: q.type || now.type }));
    return b;
  }));
}
const ask = $("[data-ask]");
/* Search, account and the look around are sheets over the page: style.css slides them up when they open and down when they close, so nothing
   shines through. Where one leads to the next, the first stays where it is until the second lies over it */
const comeOver = (el) => { el.classList.remove("under"); el.showModal(); };
const stepAside = (el) => { if (!el.open) return; el.classList.add("under"); el.close(); };
$$("[data-ask-open]").forEach((b) => b.addEventListener("click", () => {
  comeOver(ask);
  ask.scrollTop = 0;
  $("[data-ask-title]").focus({ preventScroll: true }); // not the field: the keyboard would cover the rest
}));
$("[data-ask-shut]").addEventListener("click", () => ask.close());
ask.addEventListener("click", (e) => { if (e.target === ask) ask.close(); }); // a press beside the box
function fillForm() {
  const f = $("[data-search]");
  f.what.value = now.what; f.district.value = now.district; f.area.value = now.area;
  drawAreas();
}
function drawAll() {
  drawWords(); drawCredits(); drawDistricts(); drawSaved(); fillForm(); drawPlaces(false);
  drawTable();
  drawStays();
  drawNames();
  drawMap();
  drawAccount();
  drawPlace();
}
function changeKind(type) {
  now.type = type;
  drawKind();
  fillForm();
  drawPlaces(false);
  drawMap();
  drawHero();
}

// Restaurant, hotel or neither. The address gets #restaurants or #hotels, so Back works and the link can be sent
const HASH = { "": "#home", restaurant: "#restaurants", hotel: "#hotels" };
const addressOf = (type) => { if (location.hash !== HASH[type]) { history.replaceState({ ...history.state, y: Math.round(scrollY) }, ""); history.pushState(null, "", HASH[type]); } };
let want = ""; // the last choice; the map shows only this kind
function choose(type) {
  if (type) want = type;
  addressOf(type);
  changeKind(type);
}
const tasteInAddress = () => TASTES.find((t) => location.hash === `#see-${t.id}`);
const scanInAddress = () => /^#near-(restaurants|hotels|all)$/.test(location.hash); // "all": from the first screen, before a choice
const fromAddress = () => tasteInAddress()?.type || /^#near-(restaurant|hotel)s$/.exec(location.hash)?.[1] || Object.keys(HASH).find((t) => t && HASH[t] === location.hash) || "";
// The browser would move the page before it has changed; so it is told where it stood by us. After loading again the browser does it
history.scrollRestoration = "manual";
addEventListener("pagehide", () => (history.scrollRestoration = "auto"));
addEventListener("pageshow", () => (history.scrollRestoration = "manual"));
addEventListener("popstate", () => {
  if (placeInAddress()) return;
  const held = turnover;
  if (held) held.changes = []; // gone back before the page had changed: then it does not change
  if (fromAddress() === now.type && !held) return;
  const y = history.state?.y || 0;
  melt(() => { changeKind(fromAddress()); atEnd(() => scrollTo({ top: y, behavior: "instant" })); }, { y, kind: fromAddress() });
});

const clear = () => Object.assign(now, { what: "", dish: "", district: "", area: "", open: false, low: false, saved: false });

/* ---------- presses ---------- */

// Every change is one calm move: what goes fades away, the page is changed while nothing of it is seen, and what comes fades in. So two texts
// never lie on each other, and the moment a phone needs to build something new is not a hitch in the middle of a movement. When the page stays
// where it is only the parts that change do this; on the way to another place of the page a cover in the colour of that place comes over all of
// it, and it stands there at once. Written by hand: with the view transitions of the browser the whole page turned black on an Android phone
const onScreen = (el) => { const r = el?.isConnected && !el.closest("[hidden]") && el.getBoundingClientRect(); return !!r && r.width > 0 && r.bottom > 0 && r.top < innerHeight; };
const cover = $("[data-cover]"), fades = new Map(), roomy = matchMedia("(min-width: 700px)");
let turnover = null, goes = null, leap = false; // goes: where the page goes after a change, only when everything else is done, or it would be laid out twice
// What changes between two kinds, and what changes with every new list
const changing = (from, to) => [
  ...(from === to ? [] : [$("[data-w=heading]"), $("[data-feast]"), $("[data-stays]"), ...(!now.type ? [$("[data-country]"), backdrop] : from && to ? [] : [$("[data-shots]")])]),
  $("[data-places-head]"), $("[data-count]"), $("[data-cards]"), $("[data-none]"),
].filter(onScreen);
function fadeTo(els, to, o) {
  const from = els.map((el) => (fades.has(el) || !to || el === cover ? getComputedStyle(el).opacity : 0)); // pressed again in between: it goes on from where it is
  return els.map((el, i) => {
    const run = el.animate([{ opacity: from[i] }, { opacity: to }], { fill: "forwards", ...o });
    fades.get(el)?.cancel();
    fades.set(el, run);
    return run.finished;
  });
}
// to: the id of the place the page goes to, "" for its top; y: a height instead; kind: what is looked for after it; same: nothing but the place changes
function melt(change, { to, y, kind = now.type, same = false } = {}) {
  const over = $("dialog[open]"), hid = over && !(over === ask && roomy.matches), job = turnover;
  if (motion() === "none" || document.hidden || hid || "cut" in document.documentElement.dataset) { // nobody sees the page now, or nothing may move
    turnover = null;
    return turnPage([...(job?.changes ?? []), change], true);
  }
  if (fromAddress() !== kind) addressOf(kind); // at once, so Back is right even while the old is still fading
  const place = to && document.getElementById(to), far = place ? Math.abs(place.getBoundingClientRect().top - 64) : to === undefined && y === undefined ? 0 : Math.abs(scrollY - (y || 0));
  const next = turnover = { changes: [...(job?.changes ?? []), change], covers: job?.covers || (kind !== now.type && (!!to || far > 40)) || far > innerHeight / 2 }, went = [];
  if (next.covers) {
    cover.style.background = getComputedStyle(place || (y > innerHeight / 2 ? $("#places") : document.body)).backgroundColor;
    cover.hidden = false;
    $("main").classList.add("unseen-now");
    went.push(...fadeTo([cover], 1, { duration: 130, easing: "ease-out" }));
  } else if (!same) went.push(...fadeTo(changing(now.type, kind), 0, { duration: 110, easing: "ease-out" }));
  const go = () => { if (turnover !== next) return; turnover = null; turnPage(next.changes, next.covers); };
  Promise.allSettled(went).then(go);
  setTimeout(go, 500); // a phone that is asleep ends no movement
}
function turnPage(changes, unseen) {
  const from = now.type;
  goes = [];
  try { changes.forEach((f) => f()); } finally {
    const go = goes;
    goes = null;
    leap = unseen;
    go.forEach((f) => f());
    leap = false;
    const covers = !cover.hidden, comes = covers ? [] : fades.size || from !== now.type ? changing(from, now.type) : [];
    for (const [el, run] of fades) if (el !== cover && !comes.includes(el)) { run.cancel(); fades.delete(el); }
    if (!unseen || covers) for (const [el, seen] of covers ? [[cover, 0]] : comes.map((c) => [c, 1])) {
      fadeTo([el], seen, { duration: covers ? 300 : 260, easing: "cubic-bezier(.3, 0, .3, 1)" })[0].then(() => {
        fades.get(el)?.cancel();
        fades.delete(el);
        if (el === cover) { cover.hidden = true; $("main").classList.remove("unseen-now"); }
      }, () => {});
    }
  }
}
// The page glides to a place of its own when that is near
const atEnd = (f) => (goes ? goes.push(f) : f());
// A second press or a change of the height can cut the glide short: then it goes on to its end. A finger on the page ends it for good
let aimed = 0;
for (const n of ["pointerdown", "touchstart", "wheel", "keydown"]) addEventListener(n, () => aimed++, { passive: true, capture: true });
const standAt = (id) => atEnd(() => {
  const mine = ++aimed, began = performance.now(), behavior = leap || motion() === "none" ? "instant" : "smooth", go = () => (id ? document.getElementById(id).scrollIntoView({ behavior, block: "start" }) : scrollTo({ top: 0, behavior }));
  if (!id && !scrollY) return; // there already
  go();
  if (leap) return;
  // It stands still: go on. When that moves nothing it has arrived
  const look = (before, tried) => setTimeout(() => {
    const y = scrollY;
    if (mine !== aimed || y === tried || performance.now() - began > 2500) return;
    if (y === before) go();
    look(y, y === before ? y : undefined);
  }, 150);
  look();
});
const arriveAt = (id) => { atEnd(() => document.getElementById(id).focus({ preventScroll: true })); standAt(id); };
$$("[data-type]").forEach((b) => b.addEventListener("click", () => melt(() => {
  const typed = find.value;
  if (ask.contains(b)) ask.close();
  clear();
  choose(b.dataset.type === now.type ? "" : b.dataset.type);
  find.value = typed;
  standAt();
}, { to: "", kind: b.dataset.type === now.type ? "" : b.dataset.type })));
// The other language. Nothing fades here, that only made it slow: what is in view changes in one go, the rest of the page right after it
function speak(to) {
  if (to === lang) return;
  const parts = [[country, drawNames], [$(".places"), () => drawPlaces(false)], [feast, drawTable], [stays, drawStays]].map(([el, draw]) => [onScreen(el), draw]);
  lang = to;
  sayAddress();
  if (now.dish) now.what = FOODS_AND_KINDS.find((t) => t.id === now.dish)[lang];
  drawWords();
  parts.forEach(([seen, draw]) => seen && draw());
  requestAnimationFrame(() => setTimeout(() => {
    parts.forEach(([seen, draw]) => seen || draw());
    drawDistricts(); fillForm(); drawSaved(); drawCredits(); drawAccount(); drawPlace();
    findHits.replaceChildren();
    keep("lang", lang);
  }));
}
$$("[data-lang]").forEach((b) => b.addEventListener("click", () => speak(b.dataset.lang)));
// Its letters are fetched before anybody asks, so the words do not change their shape afterwards
const LETTERS = { bn: [['400 1em "Albert Sans"', "a"], ['700 1em "Bebas Neue"', "a"]], en: [['400 1em "Noto Bangla"', "ক"], ['400 1em "Noto Bangla"', "a"]] };
addEventListener("load", () => setTimeout(() => { if (!navigator.connection?.saveData) LETTERS[lang].forEach(([font, text]) => document.fonts.load(font, text).catch(() => {})); }, 1500));
$$("[data-go]").forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault();
  const to = a.dataset.go, kind = { home: "", saved: "", table: "restaurant", restaurants: "restaurant", hotels: "hotel" }[to] ?? now.type, plain = !(now.what || now.dish || now.district || now.area || now.open || now.low || now.saved);
  melt(() => {
    if (["home", "restaurants", "hotels"].includes(to)) { clear(); choose(kind); find.value = ""; return standAt(); }
    if (to === "saved") { clear(); now.saved = true; if (now.type) choose(""); }
    if (to === "explore") clear();
    if (to === "table" && now.type !== "restaurant") { clear(); choose("restaurant"); } // the table is there only for restaurants
    if (to === "saved" || to === "explore") { fillForm(); drawPlaces(false); }
    arriveAt({ explore: "places", saved: "places" }[to] || to);
  }, { to: { home: "", restaurants: "", hotels: "", explore: "places", saved: "places" }[to] ?? to, kind, same: kind === now.type && (to === "saved" ? now.saved : to === "table" || plain) });
}));
$("[data-home-back]").addEventListener("click", () => melt(() => { clear(); choose(""); standAt(); }, { to: "", kind: "" }));
$$("[data-filter]").forEach((b) => b.addEventListener("click", () => melt(() => {
  const f = b.dataset.filter, type = f === "all" ? "" : f, was = b.getBoundingClientRect().top;
  now.saved = false;
  if (f === "open" || f === "low") now[f] = !now[f];
  else {
    if (f === "all") clear();
    if (f !== "all" || now.type) choose(now.type === type ? "" : type);
  }
  fillForm();
  drawPlaces(false);
  // The table above may come or go; the pressed button stays under the finger
  scrollBy({ top: b.getBoundingClientRect().top - was, behavior: "instant" });
}, { kind: ["open", "low"].includes(b.dataset.filter) ? now.type : b.dataset.filter === "all" || b.dataset.filter === now.type ? "" : b.dataset.filter })));
$("[data-clear]").addEventListener("click", () => melt(() => { clear(); fillForm(); drawPlaces(false); $("#places").focus({ preventScroll: true }); }));
const askHits = $("[data-ask-hits]"), whatBox = $("[data-search]").elements.what;
whatBox.addEventListener("input", () => drawGuesses(askHits, guess(whatBox.value, now.type).slice(0, 4), (h) => {
  if (h.p) return goGuess(h);
  if (h.d) { $("[data-search]").elements.district.value = h.d.slug; drawAreas(h.d.slug); }
  whatBox.value = h.food ? h.food[lang] : "";
  askHits.replaceChildren();
  whatBox.focus();
}));
$("[data-search]").addEventListener("focusin", (e) => { if (e.target !== whatBox && e.target.matches("input, select")) askHits.replaceChildren(); }); // not for a button: it would move away from under the finger
$("[data-search]").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target.elements, h = meant(f.what.value, now.type);
  askHits.replaceChildren();
  if (h?.p) return goGuess(h);
  melt(() => {
    ask.close();
    Object.assign(now, { what: h ? h.food?.[lang] || "" : f.what.value.trim(), dish: h?.food?.id || "", district: f.district.value || h?.d?.slug || "", area: f.area.value, saved: false, open: false, low: false });
    fillForm();
    drawPlaces(false);
    arriveAt("places");
  }, { to: "places" });
});
$("[data-districts]").addEventListener("change", (e) => drawAreas(e.target.value));

/* ---------- account ---------- */

// Pro has everything that matters; Max has more of it, and one thing of its own: the top of the search.
// Prices as in ../src/config.js. Opening an account costs nothing and one post a day is free; a plan has no limit on posts
// week: how many posts may bring a photo in one week, counted anew every Saturday; videos: how many posts may hold one
const PLANS = [
  { id: "normal", name: "Normal", badge: "silver", price: 150, week: 15, videos: 0, bn: ["সিলভার ব্যাজ", "যত খুশি পোস্ট", "সপ্তাহে ১৫টি ছবি", "কল ও WhatsApp বোতাম"], en: ["Silver badge", "As many posts as you like", "15 photos a week", "Call and WhatsApp buttons"] },
  { id: "pro", name: "Pro", badge: "gold", price: 350, week: 30, videos: 3, bn: ["গোল্ড ব্যাজ", "Normal-এর সবকিছু", "সপ্তাহে ৩০টি ছবি, ৩টি ভিডিও", "নামের পাশে নিজের অফার", "অফার ও পোস্ট নিজে থেকে চালু", "ভালো রিভিউ হলে প্রথম পেজে", "সমান রিভিউতে আগে দেখাবে", "সাপ্তাহিক রিপোর্ট"], en: ["Gold badge", "Everything in Normal", "30 photos a week, 3 videos", "Your own offer beside the name", "Offers and posts that start by themselves", "On the front page with good reviews", "Ahead when reviews are equal", "Weekly report"] },
  { id: "max", name: "Max", badge: "diamond", price: 550, week: 50, videos: Infinity, bn: ["ডায়মন্ড ব্যাজ", "Pro-এর সবকিছু", "সপ্তাহে ৫০টি ছবি, যত খুশি ভিডিও", "প্রথম পেজে দ্বিগুণ সময়", "কোন সময়ে বেশি মানুষ দেখে", "সার্চে সবার উপরে"], en: ["Diamond badge", "Everything in Pro", "50 photos a week, unlimited videos", "Twice the time on the front page", "The hours when most people look", "At the top of search"] },
];
const BEST = "pro"; // the plan we recommend: it is marked, and chosen for whoever has none yet
const PAY_WAYS = ["bkash", "nagad", "card"];
const [bnDay, enDay] = ["bn-BD", "en-GB"].map((l) => new Intl.DateTimeFormat(l, { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" }));

// The time and the bills of the demo owner: me.until in ms, me.bills what was "paid", me.posts what was posted.
// A plan is bought for 1 to 12 months of 30 days; twelve are a whole year. Days left on another plan count for what was paid for them
const DAY = 864e5, daysOf = (months) => (months === 12 ? 365 : months * 30), planOf = (id) => PLANS.find((p) => p.id === id);
const afterPaying = (plan, months, t = Date.now()) => t + daysOf(months) * DAY + (Math.max(0, (me.until || 0) - t) * (planOf(me.plan)?.price ?? 0)) / plan.price;
const running = () => me?.until > Date.now(), postedToday = () => [me.postedAt, ...me.posts.map((p) => p.at)].some((t) => t && isoDay(t) === isoDay(Date.now())), mayPost = () => !!roomOf().week || !postedToday();

/* What the owner sees about the business: the rating, the rank, the reviews by month and the taps of a week. The numbers of the demo are made
   up and say so on the screen; the server has to count them. Only the posts are the real ones. Money comes later: commit 825cbec still has
   the sales that an owner wrote down, with their months, days and form */
const MONTHS = 6;
let RANK = LIVE ? [null, null] : [6, 4], // last month and now, among the same kind in the district: by reviews, never by the plan
  TAPS = LIVE ? Object.fromEntries(["viewed", "chatted", "called"].map((k) => [k, Array(14).fill(0)])) : { viewed: [15, 13, 17, 18, 20, 19, 22, 14, 18, 16, 23, 21, 29, 34], chatted: [2, 3, 2, 3, 3, 3, 4, 2, 3, 2, 4, 3, 4, 6], called: [2, 2, 1, 3, 2, 3, 2, 3, 2, 2, 1, 2, 1, 1] }, SAID = null; // SAID: what the server knows about the reviews
const dhaka = (t) => new Date(t + 216e5), monthOf = (t) => dhaka(t).getUTCFullYear() * 12 + dhaka(t).getUTCMonth(), dayOf = (t) => dhaka(t).getUTCDate(), total = (l) => l.reduce((n, x) => n + x, 0);
const dayText = (t, o) => new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", { timeZone: "Asia/Dhaka", ...o }).format(t).replace("বৃহস্পতি", o.weekday === "short" ? "বৃহঃ" : "বৃহস্পতি");
const monthText = (m, o) => dayText(Date.UTC(Math.floor(m / 12), m % 12, 15), o);
const STARS = [5, 4, 5, 5, 3, 5, 4, 5, 5, 2, 5, 4, 5, 5, 4, 5];
function reviewList() {
  if (LIVE) return SAID?.list ?? [];
  const end = Date.now(), usual = [1.35, 1.05, 1.2, 0.95, 0.8, 0.9, 0.7], week = [0.8, 0.75, 0.85, 0.9, 1.1, 1.5, 1.2], list = []; // in a day, by month back and by day of the week
  for (let t = end, back = 0, sum = 0; back < usual.length; t -= DAY, back = monthOf(end) - monthOf(t)) for (sum += usual[back] * week[dhaka(t).getUTCDay()]; sum >= 1; sum--) list.push({ at: t, stars: STARS[list.length % STARS.length] });
  return list;
}
const averageOf = (list) => (list.length ? num(Math.round((total(list.map((r) => r.stars)) / list.length) * 10) / 10) : num(0));
// A month that still runs is compared with the same days of the month before, or it would always look like a fall
function ratedMonths() {
  const all = reviewList(), last = monthOf(Date.now()), sum = (m, until = 31) => all.filter((r) => monthOf(r.at) === m && dayOf(r.at) <= until).length;
  return Array.from({ length: MONTHS }, (_, i) => { const m = last - MONTHS + 1 + i, now = m === last; return { month: m, now, value: sum(m), before: sum(m - 1, now ? dayOf(Date.now()) : 31) }; });
}
const changeOf = (now, before) => (before ? Math.round(((now - before) / before) * 100) : 0);
const changeText = (n) => (n ? say()[n > 0 ? "rose" : "fell"](num(Math.abs(n))) : "");
const change = (n, text = `${num(Math.abs(n))}%`, title = changeText(n)) => (n ? [make("span", { className: `change ${n > 0 ? "rose" : "fell"}`, title }, make("i"), text)] : []);

// A demo without a server: only a name and a kind, kept in this browser. No password is asked for
const box = $("[data-account]"), form = $("form", box), fan = $("[data-fan]"), plus = $("[data-plus]"), veil = $("[data-veil]");
let spread = false, flowing = 0;
let me = LIVE ? LIVE.me : recall("me", null), kind = "customer", panel = "", wanted = BEST, term = 1, payWay = "bkash", stat = "rated", column = -1, monthOn = 0; // wanted: the marked plan; term: how many months
const FILMS = { "youtube.com": "YouTube", "youtu.be": "YouTube", "facebook.com": "Facebook", "fb.watch": "Facebook" };
function filmOf(text = "") {
  try {
    const u = new URL(/^https?:/i.test(text) ? text : `https://${text}`), site = FILMS[u.hostname.replace(/^(www|m|web)\./, "")];
    u.protocol = "https:";
    return site && u.pathname.length > 1 ? { site, href: u.href } : null;
  } catch { return null; }
}
if (LIVE) { if (me) { me.posts ??= []; me.bills ??= []; } } else mendDemo();
function isShot(t) { return /^data:image\/jpeg;base64,[\w+/=]+$/.test(t || ""); }
function mendDemo() {
if (!me || typeof me.name !== "string" || !["customer", "business"].includes(me.role)) me = null;
if (me && !isShot(me.photo)) delete me.photo;
if (me && !(planOf(me.plan) && me.until > 0 && me.bills?.length)) for (const k of ["plan", "until", "bills"]) delete me[k]; // an earlier demo gave free months: those are gone
if (me && !(DISTRICT[me.spot?.town] && me.spot.at?.length === 2 && me.spot.at.every(Number.isFinite))) delete me.spot;
if (me && !(Array.isArray(me.h) && me.h.length === 2 && me.h.every(Number.isFinite))) delete me.h;
if (me && !Array.isArray(me.off)) delete me.off;
if (me && !Array.isArray(me.posts)) me.posts = [];
for (const p of me?.posts ?? []) { if (!isShot(p.photo)) delete p.photo; if (!filmOf(p.film)) delete p.film; if (!Number.isInteger(p.clip)) delete p.clip; }
}

/* One name, one account. Capitals, spaces and signs make no difference and ২ is the same as 2. The demo knows the places of this site and the
   names that were used in this browser; on the server a unique column has to decide, at the moment of saving */
const nameKey = (t = "") => plain(t).replace(/\s/g, "").replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)), ownKeys = () => (me ? [me.name, me.shop].filter(Boolean).map(nameKey) : []);
const usedNames = new Set([recall("names", [])].flat().filter((k) => typeof k === "string").concat(ownKeys()));
const isTaken = (t) => { const k = nameKey(t); return !ownKeys().includes(k) && (usedNames.has(k) || PLACES.some((p) => nameKey(p.bn) === k || nameKey(p.en) === k)); };

const choice = (name, value, on, ...inside) => make("label", {}, make("input", { type: "radio", name, value, checked: on }), ...inside);
const costOf = (plan) => say().taka(plan.price * term);
const drawMonths = () => $$("[data-months]", box).forEach((l) => l.replaceChildren(...Array.from({ length: 12 }, (_, i) => make("option", { value: i + 1, textContent: say().termOf(i + 1), selected: i + 1 === term }))));

// Numbers roll into place like the wheels of a counter: up where it is more than before, down where it is less. The real digit stays in the
// text, only painted over, so nothing moves around it and a screen reader reads the number alone
function roll(el, down = false, wait = 0) {
  if (motion() === "none") return;
  const text = el.textContent, digits = lang === "bn" ? "০১২৩৪৫৬৭৮৯" : "0123456789";
  let n = 0, last;
  el.replaceChildren(...[...text].map((ch) => {
    const d = digits.indexOf(ch);
    if (d < 0) return ch;
    const wheel = make("span", { className: "wheel" }, make("span", { textContent: ch })), long = 8 + n * 3, strip = Array.from({ length: long }, (_, i) => digits[(((down ? d + i : d - i) % 10) + 10) % 10]);
    const tape = make("i"), far = -100 * (1 - 1 / long);
    tape.dataset.tape = (down ? strip : strip.reverse()).join("\n");
    wheel.append(tape);
    last = tape.animate([{ transform: `translateY(${down ? far : 0}%)` }, { transform: `translateY(${down ? 0 : far}%)` }], { duration: 900 + n * 130, delay: wait, easing: "cubic-bezier(.15, .75, .2, 1)", fill: "both" });
    n++;
    return wheel;
  }));
  last?.finished.then(() => { if ($(".wheel", el)) el.textContent = text; }, () => {});
}

// The rating, the rank and the posts; then four numbers, of which the marked one has its chart below: reviews by month and the taps by day
function drawStats() {
  const s = say(), months = ratedMonths(), end = months.at(-1), climbed = RANK[0] && RANK[0] - RANK[1], stars = SAID ? num(SAID.count ? Math.round((SAID.stars / SAID.count) * 10) / 10 : 0) : averageOf(reviewList());
  $("[data-standing]").replaceChildren(...[SAID?.count === 0 ? [s.rating, "–"] : [s.rating, stars, icon("star")], [s.rankIn(DISTRICT[me.spot.town][lang]), RANK[1] ? s.rank(num(RANK[1])) : "–", ...change(climbed, num(Math.abs(climbed)))], [s.written, num(me.posts.filter((p) => p.at <= Date.now()).length)]].map(([k, v, ...more]) => make("div", {}, make("dt", { textContent: k }), make("dd", {}, make("strong", { textContent: v }), ...more))));
  const tile = (k, value, n) => { const t = choice("stat", k, k === stat, make("span", { textContent: s[k] }), ...change(n), make("strong", { className: value.length > 8 ? "long" : "", textContent: value })); $("input", t).setAttribute("aria-label", [s[k], value, changeText(n)].filter(Boolean).join(", ")); return t; };
  $("[data-stats]").replaceChildren(tile("rated", num(end.value), changeOf(end.value, end.before)), ...Object.entries(TAPS).map(([k, l]) => { const [was, is] = [l.slice(0, 7), l.slice(7)].map(total); return tile(k, num(is), changeOf(is, was)); }));
  drawChart(months);
}
// The numbers of the first page of a business and its arrow start when someone comes to that page
function runStats() {
  $$("[data-standing] strong").forEach((n, i) => roll(n, false, i * 70));
  $$("[data-stats] label").forEach((t, i) => {
    const n = $(".change", t);
    roll($("strong", t), n?.classList.contains("fell"), i * 70);
    if (n && motion() !== "none") n.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1.08)", offset: 0.7 }, { opacity: 1, transform: "none" }], { duration: 420, delay: 500 + i * 70, easing: "ease-out", fill: "backwards" });
  });
  runChart();
}
// The arrow is sent off when enough of the chart is on the screen to follow it
let run = null, runSoon = false, beat = 0; // beat: the next picture of a run
function runChart() {
  const down = $("[data-read] .fell");
  roll($("[data-read] strong"), !!down);
  runSoon = motion() !== "none";
  chartSeen.unobserve($("[data-plot]"));
  if (runSoon) { $("[data-plot]").classList.add("waits"); chartSeen.observe($("[data-plot]")); }
}
const chartSeen = new IntersectionObserver(([e]) => { if (e.isIntersecting && runSoon) { runSoon = false; chartSeen.disconnect(); $("[data-plot]").classList.remove("waits"); run?.(); } }, { threshold: 0.45 });
// A line that is green where it rises and red where it falls, with the amount over the marked point.
// It is drawn in real pixels, so the corners and the arrow keep their shape at every width
const PLOT = { head: 46, foot: 32, turn: 14 };
function drawChart(months = ratedMonths()) {
  cancelAnimationFrame(beat); // a run over the old drawing ends with it
  beat = 0;
  const s = say(), rated = stat === "rated", days = rated ? [] : TAPS[stat], was = total(days.slice(0, 7)), week = total(days.slice(7));
  const points = rated
    ? months.map((m) => ({ ...m, short: monthText(m.month, { month: "short" }), name: monthText(m.month, { month: "long", year: "numeric" }), n: changeOf(m.value, m.before) }))
    : days.slice(7).map((value, i) => { const t = Date.now() - (6 - i) * DAY; return { value, before: days[6 + i], short: dayText(t, { weekday: "short" }), name: dayText(t, { weekday: "long" }), n: 0 }; });
  if (!points[column]) column = points.length - 1;
  // The scale: a round number above the highest and, when all are far from nothing, one below the lowest. Both stand beside the lines
  const values = points.map((p) => p.value), most = Math.max(...values, 1), step = 10 ** Math.floor(Math.log10(most)), top = [1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10].find((x) => x * step >= most) * step, low = Math.min(...values) / most > 0.5 ? (Math.floor((Math.min(...values) * 0.75) / (step / 2)) * step) / 2 : 0;
  const plot = $("[data-plot]"), wide = plot.clientWidth, high = plot.clientHeight - PLOT.foot, wing = wide / points.length, x = (i) => (i + 0.5) * wing, y = (v) => PLOT.head + (1 - (v - low) / (top - low)) * (high - PLOT.head);
  // A month that still runs may be lower than the last one and yet be ahead of it: then the line is neither green nor red, as where nothing changes
  const tone = (p, prev) => (p.value > prev ? "rose" : p.value === prev || (p.now && p.n >= 0) ? "calm" : "fell");
  const edge = (points[0].before + points[0].value) / 2, line = [[0, y(edge)], ...points.map((p, i) => [x(i), y(p.value)])], tones = points.map((p, i) => tone(p, i ? points[i - 1].value : p.before));
  const ends = line.at(-1), before = line.at(-2), long = Math.hypot(ends[0] - before[0], ends[1] - before[1]), way = [(ends[0] - before[0]) / long, (ends[1] - before[1]) / long];
  const near = (a, b, d) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.min(d, l / 2) / l; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k].map((n) => n.toFixed(1)); };
  const path = `M${line[0]}` + line.slice(1, -1).map((p, i) => `L${near(p, line[i], PLOT.turn)}Q${p} ${near(p, line[i + 2], PLOT.turn)}`).join("") + `L${ends}`;
  const art = svg("svg", { viewBox: `0 0 ${wide} ${high}`, "aria-hidden": "true" }), defs = svg("defs", {}), hue = svg("linearGradient", { id: "hue", gradientUnits: "userSpaceOnUse", x1: 0, x2: wide }), fade = svg("linearGradient", { id: "fade", x2: 0, y2: 1 }), veil = svg("mask", { id: "veil", maskUnits: "userSpaceOnUse", x: 0, y: 0, width: wide, height: high });
  tones.forEach((t, i) => hue.append(...[line[i][0] + 4, line[i + 1][0] - 4].map((at) => svg("stop", { offset: at / wide, class: t }))));
  fade.append(svg("stop", { offset: 0, "stop-color": "#fff", "stop-opacity": 0.75 }), svg("stop", { offset: 1, "stop-color": "#fff", "stop-opacity": 0 }));
  veil.append(svg("rect", { width: wide, y: PLOT.head - 8, height: high - PLOT.head + 8, fill: "url(#fade)" }));
  defs.append(hue, fade, veil);
  const under = svg("g", { mask: "url(#veil)" });
  under.append(svg("path", { d: `${path}V${high}H0Z`, fill: "url(#hue)" }), ...line.slice(1).map((p) => svg("path", { class: "crease", d: `M${p}V${high}` })));
  art.append(defs, under, svg("path", { class: "line", d: path, style: "stroke: url(#hue)" }));
  const levels = svg("svg", { viewBox: `0 0 ${wide} ${high}`, "aria-hidden": "true" }), show = make("div", { className: "show" }, art), arrow = svg("svg", { class: `arrow ${tones.at(-1)}`, viewBox: "-30 -15 40 30", "aria-hidden": "true" });
  levels.append(svg("path", { class: "level", d: `M0 ${y(top)}H${wide}M0 ${high - 0.5}H${wide}` }));
  arrow.append(svg("path", { d: "M-20 0H0M-7.2 -5.5L0 0L-7.2 5.5" }));
  const aim = ([px, py], [dx, dy]) => (arrow.style.transform = `translate(${px + dx * 20}px, ${py + dy * 20}px) rotate(${Math.atan2(dy, dx)}rad)`);
  aim(ends, way);

  const mark = make(rated ? "button" : "span", { className: "mark" });
  const read = () => {
    const p = points[column], amount = num(p.value), diff = rated ? p.value - p.before : week - was, n = rated ? p.n : changeOf(week, was), more = diff ? s[diff > 0 ? "moreBy" : "lessBy"](num(Math.abs(diff))) : "";
    const head = make(rated ? "button" : "p", { className: "read" }, make("span", { textContent: rated ? `${s.rated}, ${p.name}` : s.inWeek(s[stat]) }), make("strong", { textContent: rated ? amount : num(week) }), ...change(diff, more, changeText(n)), ...(rated ? [make("u", { textContent: s.details })] : []), make("small", { textContent: rated ? s.wasMonth(num(p.before), p.now) : s.wasWeek(num(was)) }));
    if (rated) for (const b of [head, mark]) { b.type = "button"; b.onclick = () => { monthOn = p.month; openAccount("month"); }; }
    $("[data-read]").replaceChildren(head);
    mark.textContent = amount;
    mark.className = `mark ${rated ? (p.n < 0 ? "fell" : "rose") : tones[column]}`;
    if (rated) mark.setAttribute("aria-label", `${amount}, ${p.name}, ${s.details}`);
    const half = mark.offsetWidth / 2, at = Math.min(Math.max(x(column), half), wide - half);
    mark.style.left = `${at}px`;
    mark.style.top = `${y(p.value)}px`;
    mark.style.setProperty("--to", `${x(column) - at}px`);
  };
  const columns = points.map((p, i) => {
    const b = make("button", { type: "button", className: tones[i] }, make("i"), make("small", { textContent: p.short }));
    b.style.setProperty("--y", `${y(p.value)}px`);
    b.setAttribute("aria-label", [p.short, num(p.value), changeText(p.n)].filter(Boolean).join(", "));
    b.setAttribute("aria-pressed", i === column);
    b.addEventListener("click", () => { column = i; land(); columns.forEach((c, k) => c.setAttribute("aria-pressed", k === i)); read(); });
    return b;
  });
  const level = (v) => { const l = make("small", { className: "level", textContent: num(v) }); l.style.top = `${y(v)}px`; return l; };
  plot.classList.remove("runs");
  plot.replaceChildren(levels, show, arrow, level(top), level(low), ...columns, mark);
  read();

  /* Never remove this animation: the owner of the site asked for it to stay.
     The run: the arrow comes from the left edge along the line, up and down as the numbers did. The line and its colours appear behind it, the
     amount travels over it and counts along. Only whole layers are moved: the drawing itself is painted once, so it stays even on a slow phone */
  const { spots } = evenly([line[0], ...line.slice(1, -1).flatMap((p, i) => { const [a, b] = [line[i], line[i + 2]].map((q) => near(p, q, PLOT.turn).map(Number)); return [a, ...curve(a, p, b, 8)]; }), ends], 120);
  const land = () => {
    if (!beat) return;
    cancelAnimationFrame(beat);
    beat = 0;
    plot.classList.remove("runs");
    for (const el of [show, art, mark]) el.style.transform = mark.style.minWidth = "";
    columns.forEach((b) => b.classList.remove("by"));
    arrow.setAttribute("class", `arrow ${tones.at(-1)}`);
    aim(ends, way);
    read();
  };
  run = () => {
    const at = columns.findIndex((b) => b.getAttribute("aria-pressed") === "true"), full = mark.offsetWidth, half = full / 2, homeX = parseFloat(mark.style.left), homeY = parseFloat(mark.style.top), time = 2400;
    let start = 0, said = 0, turned = way, month = -2;
    plot.classList.add("runs");
    mark.removeAttribute("aria-label"); // read() gives it back
    mark.style.minWidth = `${full}px`;
    const step = (now) => {
      start ||= now;
      const t = Math.min(1, (now - start) / time), k = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, f = k * 120, i = Math.min(119, Math.floor(f)), a = spots[i], b = spots[i + 1], px = a[0] + (b[0] - a[0]) * (f - i), py = a[1] + (b[1] - a[1]) * (f - i);
      // The head turns with the line, a little later than it: like something that has weight
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
      turned = t === 0 ? d : [turned[0] + (d[0] - turned[0]) * 0.3, turned[1] + (d[1] - turned[1]) * 0.3];
      aim([px, py], turned);
      show.style.transform = `translateX(${px - wide}px)`;
      art.style.transform = `translateX(${wide - px}px)`;
      const cx = Math.min(Math.max(px, half), wide - half);
      mark.style.transform = `translate(-50%, -100%) translate(${cx - homeX}px, ${py - homeY}px)`;
      mark.style.setProperty("--to", `${px - cx}px`);
      const next = Math.min(points.length - 1, Math.max(0, Math.ceil(px / wing - 0.5))), was = next ? points[next - 1].value : 2 * edge - points[0].value, part = next ? (px - x(next - 1)) / wing : 0.5 + px / wing;
      if (next !== month) {
        month = next;
        arrow.setAttribute("class", `arrow ${tones[next]}`);
        mark.className = `mark ${tones[next]}`;
      }
      columns.forEach((c, n) => c.classList.toggle("by", Math.abs(px - x(n)) < wing / 2));
      if (now - said > 45) { said = now; const v = was + (points[next].value - was) * part; mark.textContent = num(Math.round(v)); }
      if (t < 1) return (beat = requestAnimationFrame(step));
      land();
      mark.animate([{ transform: "translate(-50%, -100%) scale(1)" }, { transform: "translate(-50%, -100%) scale(1.14)" }, { transform: "translate(-50%, -100%) scale(1)" }], { duration: 380, easing: "ease-out" });
      if (at >= 0) $("i", columns[at]).animate([{ transform: "scale(0)" }, { transform: "scale(1.35)", offset: 0.6 }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
    };
    beat = requestAnimationFrame(step);
  };
}
let plotWide = 0;
new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w && w !== plotWide && me?.role === "business" && panel === "mine") { if (plotWide) drawChart(); plotWide = w; } }).observe($("[data-plot]"));
// The reviews of one month: how many, the average, and how many gave five stars, four, …
function drawMonth() {
  const s = say(), list = reviewList().filter((r) => monthOf(r.at) === monthOn);
  $("[data-month-sum]").replaceChildren(...[[s.total, num(list.length)], [s.average, averageOf(list)]].map(([k, v], i) => make("div", { className: i ? "" : "sum" }, make("dt", { textContent: k }), make("dd", { textContent: v }))));
  $("[data-month-stars]").replaceChildren(...[5, 4, 3, 2, 1].map((n) => {
    const many = list.filter((r) => r.stars === n).length, bar = make("i");
    bar.style.setProperty("--part", list.length ? many / list.length : 0);
    return make("li", {}, make("span", {}, num(n), icon("star")), bar, make("b", { textContent: num(many) }));
  }));
}

// A post as everyone sees it
const shown = (n) => ({ at: n.at, title: n.title, text: n.text, film: n.film, clip: n.clip && `/film/${n.clip}`, photo: n.photo && photo(n.photo) });
const newsOf = (p) => LIVE ? (p.more?.posts || p.news || []).map((n) => [shown(n), `n${n.id}`]) : (NEWS[p.id] || []).map((n, i) => [{ at: Date.now() - n.days * DAY, title: n[lang][0], text: n[lang][1], photo: n.img && `photos/${n.img}-s.webp` }, `n${p.id}-${i}`]);
const postCard = (p, like) => make("li", {}, ...(p.clip ? [clipCard(p)] : filmOf(p.film) ? [filmCard(p.film, p.photo)] : p.photo ? [make("img", { src: p.photo, alt: "", loading: "lazy", decoding: "async" })] : []), ...(p.title ? [make("b", { textContent: p.title })] : []), ...(p.text ? [make("p", { textContent: p.text })] : []), make("div", { className: "when" }, make("span", { textContent: say().date(p.at) }), ...(like ? [likeButton(like)] : [])));
let fresh = false; // a post was sent a moment ago
const isMe = (was) => (LIVE ? !!me : me === was); // nobody has signed out meanwhile
function drawView() {
  const s = say();
  $("[data-done]").hidden = !fresh;
  $("[data-view-where]").textContent = spotName(me.spot);
  $$("[data-view-way]").forEach((x) => (x.href = wayTo(me.spot.at)));
  spotMap(me.spot, $("[data-view-map]"), "view");
  $("[data-view-offer]").hidden = !(proOn() && me.offer && inHours());
  $("[data-view-offer]").textContent = me.offer || "";
  $("[data-view-hours]").hidden = !me.h;
  if (me.h) $("[data-view-hours] span").replaceChildren(...hoursLine(me));
  const up = me.posts.filter((p) => p.at <= Date.now()).sort((a, b) => b.at - a.at);
  tens($("[data-view-posts]"), up.length ? up.map((p) => (LIVE ? postCard(shown(p), `n${p.id}`) : postCard(p, `m${p.at}`))) : [make("li", {}, make("p", { textContent: s.noPosts }))]);
}

/* The hours: two times, or the whole day, and the days of the week it stays shut. What people will see is written under it at once */
const hoursForm = $("[data-panel=hours]"), offDays = new Set();
const hoursNow = () => {
  const f = hoursForm.elements, a = +f.opens.value, z = +f.closes.value;
  return { h: f.always.checked ? [0, 24] : [a, z <= a ? z + 24 : z], off: [...offDays].sort() };
};
function drawHours() {
  const s = say(), f = hoursForm.elements, half = (from) => Array.from({ length: 48 }, (_, i) => from + i / 2);
  for (const [e, list] of [[f.opens, half(0)], [f.closes, half(0.5)]]) {
    const was = e.value;
    e.replaceChildren(...list.map((h) => make("option", { value: h, textContent: hourText(h) })));
    if (was) e.value = was;
  }
  // The week begins on Saturday here
  $("[data-off]").replaceChildren(...[6, 0, 1, 2, 3, 4, 5].map((d) => {
    const i = make("input", { type: "checkbox", value: d, checked: offDays.has(d) });
    i.addEventListener("change", () => { offDays[i.checked ? "add" : "delete"](d); showHours(); });
    return make("label", {}, i, make("span", { textContent: weekday(d, "short") }));
  }));
  showHours();
}
function showHours() {
  $("[data-hours-pair]").hidden = hoursForm.elements.always.checked;
  $("[data-hours-shows]").replaceChildren(...hoursLine(hoursNow()));
  $("[data-hours-say]").textContent = "";
}
hoursForm.addEventListener("change", showHours);
$("[data-hours-open]").addEventListener("click", () => {
  const f = hoursForm.elements, [a, z] = me.h || (me.kind === "hotel" ? [0, 24] : [10, 22]); // most hotels never shut
  offDays.clear();
  for (const d of me.off || []) offDays.add(d);
  f.always.checked = a === 0 && z === 24;
  openAccount("hours");
  [f.opens.value, f.closes.value] = f.always.checked ? [10, 22] : [a, z > 24 ? z - 24 : z];
  showHours();
});
hoursForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const { h, off } = hoursNow(), tell = $("[data-hours-say]"), go = $(".btn", hoursForm);
  if (off.length === 7) return (tell.textContent = say().offAll);
  if (h[1] - h[0] === 24 && h[0]) return (tell.textContent = say().sameHours);
  if (LIVE) {
    go.disabled = true;
    try { await send("hours", { h: [h[0], h[1] > 24 ? h[1] - 24 : h[1]], off }); } catch (x) { return (tell.textContent = x.said[lang]); } finally { go.disabled = false; }
  } else { Object.assign(me, { h, off }); keep("me", me); }
  landOn("mine", 1);
});
const proOn = () => running() && ["pro", "max"].includes(me.plan), offerForm = $("[data-offer]"); // Pro or Max
// The offer has hours of its own: it comes and goes without the owner
const HOURS = [[0, 24], [8, 12], [12, 16], [16, 19], [19, 24]], hourNow = () => dhaka(Date.now()).getUTCHours(), hoursOf = () => (proOn() && HOURS[me.offerAt]) || HOURS[0], inHours = ([a, b] = hoursOf()) => hourNow() >= a && hourNow() < b;
const offerState = () => (inHours() ? say().offerNow : say().offerLater(say().atTime(clockTime(hoursOf()[0]))));
offerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = offerForm.elements.offer.value.trim(), had = !!me.offer;
  if (!text && !had) return shake(offerForm.elements.offer);
  if (LIVE) try { await send("offer", { text, at: +offerForm.elements.hours.value }); } catch (x) { return ($("[data-offer-say]").textContent = x.said[lang]); }
  me.offer = text;
  me.offerAt = +offerForm.elements.hours.value;
  keep("me", me);
  $("[data-offer-say]").textContent = !text ? say().offerGone : inHours() ? say().offerSaved : say().offerLater(say().atTime(clockTime(hoursOf()[0])));
});
// The demo keeps its videos in the browser, each under the time its post was written; the real site keeps them on the server
const reels = new Map(), shelf = LIVE ? null : (() => {
  let base = null;
  const open = () => (base ??= new Promise((ok, no) => { const r = indexedDB.open("kothay-films", 1); r.onupgradeneeded = () => r.result.createObjectStore("films"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const run = (act) => open().then((d) => new Promise((ok, no) => { const t = d.transaction("films", "readwrite"), r = act(t.objectStore("films")); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); })).catch(() => null);
  return { keys: () => run((f) => f.getAllKeys()), get: (k) => run((f) => f.get(k)), put: (k, film) => run((f) => f.put(film, k)), drop: (k) => run((f) => f.delete(k)), empty: () => run((f) => f.clear()) };
})();
if (!LIVE) {
  try { indexedDB.deleteDatabase("kothay"); } catch { /* nothing was kept there */ } // the gallery of an older demo
  if (me?.posts?.some((p) => p.clip)) shelf.keys().then(async (keys) => { for (const k of keys || []) { const film = await shelf.get(k); if (film) reels.set(k, URL.createObjectURL(film)); } if (box.open) drawAccount(); });
}
/* What the plan of the business allows in its posts */
const roomOf = () => (running() && planOf(me.plan)) || (me?.start > Date.now() ? { week: 12, videos: 1 } : { videos: 0 }), // the first days of a business: START in ../src/config.js
  filmsNow = () => me.posts.filter((p) => p.film || p.clip).length;
// A post with a video counts as a video, not as a photo. The week turns where the front page turns: Saturday 00:00 in Bangladesh. A post that is taken away gives its place back
const photosLeft = () => { const { week } = roomOf(); return week ? week - me.posts.filter((p) => p.photo && !p.film && !p.clip && weekOf(p.made || p.at) === weekOf()).length : Infinity; };
const filmCard = (link, cover) => { const f = filmOf(link); return make("a", { className: "film", href: f.href, target: "_blank", rel: "noopener nofollow", title: say().watch(f.site) }, ...(cover ? [make("img", { src: cover, alt: "", loading: "lazy", decoding: "async" })] : []), icon("film"), make("span", { textContent: say().watch(f.site) })); };
// A video that lies with us plays where it stands, one at a time
function clipCard(p) {
  const src = typeof p.clip === "string" ? p.clip : reels.get(p.clip), still = p.photo ? [make("img", { src: p.photo, alt: "", loading: "lazy", decoding: "async" })] : [], b = make("button", { type: "button", className: "film own" }, ...still, icon("play"));
  b.setAttribute("aria-label", say().playClip);
  b.disabled = !src;
  b.addEventListener("click", () => {
    const v = make("video", { className: "film own", src, controls: true, playsInline: true, poster: p.photo || "" });
    hush();
    b.replaceWith(v);
    v.play().catch(() => {});
    v.focus({ preventScroll: true });
  });
  return b;
}
const hush = () => $$("video").forEach((v) => v.pause());
function drawStrip(ul, list) {
  ul.hidden = !list.length;
  ul.tabIndex = 0; // the arrow keys push it
  ul.setAttribute("aria-label", say().pictures);
  ul.replaceChildren(...list.map((src, i) => make("li", {}, make("img", { src, alt: say().shotName(num(i + 1)), loading: "lazy", decoding: "async" }))));
}
// How each post does: the one that most people saw comes first, and its bar is the full one. The numbers of the demo are made up, as those above are
const lookedAt = (p) => { if (LIVE) return [p.seen || 0, p.likes]; const n = Math.floor(p.at / 977) % 997; return [48 + ((n * 31) % 260), 2 + ((n * 7) % 19) + likes.has(`m${p.at}`)]; };
function drawFared() {
  const s = say(), up = me.posts.filter((p) => p.at <= Date.now()).map((p) => [p, ...lookedAt(p)]).sort((a, b) => b[1] - a[1] || b[2] - a[2] || b[0].at - a[0].at);
  // Measured on the owner's own average, and only after three days: a post of this morning has not had its chance yet
  const isNew = (p) => LIVE && Date.now() - p.at < 3 * DAY, ripe = up.filter(([p]) => !isNew(p)), usual = ripe.length > 1 ? total(ripe.map((x) => x[1])) / ripe.length : 0;
  $("[data-fared-say]").textContent = !up.length ? s.faredNone : usual >= 1 ? s.usualPost(num(Math.round(usual))) : "";
  tens($("[data-fared-list]"), up.map(([p, seen, liked]) => {
    const { film, photo: src } = LIVE ? shown(p) : p, site = film && filmOf(film)?.site, n = isNew(p) || usual < 1 ? 0 : changeOf(seen, usual), bar = make("i"), heart = make("span", {}, icon("heart"), num(liked));
    const [mark] = isNew(p) ? [make("em", { textContent: s.brandNew })] : change(n, undefined, n && s[n > 0 ? "overUsual" : "underUsual"](num(Math.abs(n))));
    bar.style.setProperty("--part", seen / (up[0][1] || 1));
    if (n) { mark.setAttribute("role", "img"); mark.setAttribute("aria-label", mark.title); }
    heart.setAttribute("role", "img");
    heart.setAttribute("aria-label", s.likedBy(num(liked)));
    return make("li", {}, make("span", { className: "mini" }, src ? make("img", { src, alt: "", loading: "lazy", decoding: "async" }) : icon(site || p.clip ? "film" : "pen")),
      make("div", {}, make("b", { textContent: p.title || p.text || (site ? s.filmName(site) : p.clip ? s.aClip : s.aPhoto) }), ...(mark ? [mark] : [])), bar,
      make("p", {}, make("span", { textContent: s.seenBy(num(seen)) }), heart, make("span", { textContent: dayText(p.at, { day: "numeric", month: "short" }) })));
  }), 5);
}
// What is said above the posts, and in the form of a post. A plan is offered only to somebody who wants more than theirs holds, and at that moment
let gated = "", hurried = false; // gated: what was wanted, "post", "photo" or "film"
const drawNote = () => {
  if (me?.role !== "business") return;
  const s = say(), next = gated && betterPlan(), inForm = gated && gated !== "post", { week, videos } = roomOf(), plan = running() ? planOf(me.plan).name : "";
  $("[data-posts-say]").textContent = gated === "post" ? s.postGate : !week ? s.freePosts(mayPost()) : [s.anyPosts, s.weekPhotos(num(week - photosLeft()), num(week)), videos && s.filmsOf(num(filmsNow()), videos < Infinity && num(videos))].filter(Boolean).join(" ");
  $("[data-shot-gate]").textContent = !inForm ? "" : gated === "film" ? s.filmGate(videos, plan) : next ? s.photoGate(num(week)) : s.weekFull;
  for (const [up, here] of [[$("[data-post-up]"), !inForm], [$("[data-shot-up]"), inForm]]) {
    up.hidden = !next || !here;
    if (next) up.textContent = s.takePlan(next.name);
  }
  $("[data-post-go]").classList.toggle("line", !!next && inForm); // one main button at a time
  fan.classList.toggle("quiet", !!next || hurried || $("[data-prize]").matches(".calls:not([hidden])"));
};
function gate(kind, el) {
  gated = kind;
  drawNote();
  shake(el);
  const up = $(kind === "post" ? "[data-post-up]" : "[data-shot-up]");
  (up.hidden ? $("[data-shot-gate]") : up).scrollIntoView({ block: "nearest", behavior: motion() === "none" ? "auto" : "smooth" });
}
$$("[data-shot-up], [data-post-up]").forEach((b) => b.addEventListener("click", () => $("[data-prize]").click()));
// The week in words, made from the numbers. PEAK: the hour of the day in which most people look
let PEAK = null;
function drawReport() {
  $("[data-report]").hidden = !proOn() || (LIVE && !total(TAPS.viewed));
  if ($("[data-report]").hidden) return;
  const s = say(), week = TAPS.viewed.slice(7), best = week.indexOf(Math.max(...week));
  $("[data-report-say]").textContent = [`${Object.entries(TAPS).map(([k, l]) => [s[k], changeText(changeOf(total(l.slice(7)), total(l.slice(0, 7))))]).filter(([, t]) => t).map((x) => x.join(" ")).join(", ")}${lang === "bn" ? "।" : "."}`, s.weekBest(dayText(Date.now() - (6 - best) * DAY, { weekday: "long" }), me.plan === "max" && (!LIVE ? s.peakDemo : PEAK !== null && s.peakAt(clockTime(PEAK))))].join(" ");
}
// A planned post: the page draws itself again when the time of the next one has come
let nextUp = 0;
function waitForPost() {
  clearTimeout(nextUp);
  const next = Math.min(...me.posts.map((p) => p.at).filter((t) => t > Date.now()));
  if (next - Date.now() < 864e5) nextUp = setTimeout(() => { if (me && box.open && ["mine", "view"].includes(panel)) drawAccount(); }, next - Date.now() + 200);
}
const slotName = (t) => { const days = Math.round((Date.parse(isoDay(t)) - Date.parse(isoDay(Date.now()))) / DAY); return `${say().dayWords[days] || dayText(t, { weekday: "long" })} ${clockTime(dhaka(t).getUTCHours())}`; };
function drawSlots() {
  const list = post.elements.when, start = Date.parse(`${isoDay(Date.now())}T00:00:00+06:00`);
  list.parentNode.hidden = !proOn();
  list.replaceChildren(make("option", { value: 0, textContent: say().rightNow }), ...[0, 1, 2, 3, 4, 5, 6].flatMap((d) => [10, 13, 20].map((h) => start + d * DAY + h * 36e5)).filter((t) => t > Date.now() + 6e5).map((t) => make("option", { value: t, textContent: slotName(t) })));
}
function drawOwner(plan) {
  drawReport();
  drawFared();
  waitForPost();
  const s = say(), days = plan ? Math.max(0, Math.ceil((me.until - Date.now()) / DAY)) : 0, last = plan ? me.bills[0]?.months || 1 : 1, hurry = !!plan && days <= 15;
  drawStats();
  tens($("[data-posts]"), [...me.posts].sort((a, b) => b.at - a.at).map((p) => {
    const [, many] = lookedAt(p), loved = make("small", { className: "loved" }, icon("heart"), num(many)), li = postCard(LIVE ? shown(p) : p), drop = make("button", { type: "button", className: "plain", textContent: s.drop });
    if (p.at > Date.now()) { $("span", li).textContent = s.rises(slotName(p.at)); li.classList.add("waiting"); }
    drop.setAttribute("aria-label", `${s.drop}: ${p.title || s.date(p.at)}`);
    drop.addEventListener("click", () => {
      if (drop.textContent === s.drop) { drop.textContent = s.sureDrop; return drop.removeAttribute("aria-label"); }
      if (LIVE) send("post/drop", { id: p.id }).catch(() => {}); else if (p.clip) dropReel(p.clip);
      me.posts.splice(me.posts.indexOf(p), 1);
      keep("me", me);
      drawOwner(plan);
      $("[data-view-open]").focus({ preventScroll: true });
    });
    drop.addEventListener("blur", () => (drop.textContent = s.drop));
    loved.setAttribute("role", "img");
    loved.setAttribute("aria-label", s.likedBy(num(many)));
    li.append(loved, drop);
    return li;
  }));
  offerForm.hidden = !proOn();
  offerForm.elements.hours.replaceChildren(...HOURS.map(([a, b], i) => make("option", { value: i, textContent: i ? s.between(clockTime(a), clockTime(b)) : s.allDay, selected: i === (me.offerAt || 0) })));
  $("[data-offer-say]").textContent = me.offer && proOn() ? offerState() : "";
  if (document.activeElement !== offerForm.elements.offer) offerForm.elements.offer.value = me.offer || "";
  // One thing of the page is the main one: the plus, until the plan needs attention
  hurried = hurry;
  drawNote();
  $("[data-bill-more]").classList.toggle("line", !hurry);
  $("[data-bill]").hidden = !plan;
  if (!plan) return;
  const cost = s.taka(plan.price * last);
  $("[data-bill-plan]").textContent = plan.name;
  $("[data-bill-price]").textContent = s.monthly(num(plan.price));
  $("[data-bill-lasts]").classList.toggle("soon", days <= 15);
  $("[data-bill-lasts] i").style.transform = `scaleX(${Math.min(1, days / daysOf(last))})`;
  $("[data-bill-say]").textContent = days ? s.daysLeft(days) : s.planOver;
  $("[data-bill-ends]").textContent = momentOf(me.until);
  $("[data-bill-ends-word]").textContent = days ? s.ends : s.ranTo;
  $("[data-bill-next]").textContent = `${days ? "" : `${s.billNow}, `}${last > 1 ? s.termBill(s.termOf(last), cost) : cost}`;
  $("[data-bill-paid]").textContent = s.taka(me.bills.reduce((n, b) => n + b.amount, 0));
  $("[data-bill-more]").textContent = days ? s.planMore : s.planAgain;
  $("[data-bills]").replaceChildren(...me.bills.map((b) => make("li", {}, make("b", { textContent: `${planOf(b.plan)?.name}, ${s.termOf(b.months || 1)}` }), make("b", { textContent: s.taka(b.amount) }), make("span", { textContent: s.date(b.at) + (s.ways[b.way] ? `, ${s.ways[b.way]}` : "") }))));
}
function drawPlans(plan, next) {
  const s = say(), gets = (p) => p[lang].map((x) => [icon("check"), x]);
  $("[data-plans]").replaceChildren(...PLANS.map((p) => choice("plan", p.id, p === next, icon(p.badge), make("b", { textContent: p.name }), make("strong", { textContent: s.taka(p.price) }), make("small", { textContent: s.perMonth }), ...(p === plan || p.id === BEST ? [make("i", { textContent: p === plan ? s.planMine : s.planBest })] : []),
    make("span", { className: "gets" }, ...gets(p).map((x) => make("span", {}, ...x))))));
  $(`[data-plans] [value=${BEST}]`).parentNode.classList.add("pro");
  $("[data-booking]").hidden = me.kind !== "hotel";
  $("[data-gets]").dataset.of = next.id;
  $("[data-gets]").replaceChildren(...gets(next).map((x) => make("li", {}, ...x)));
  $("[data-plan-sum]").textContent = costOf(next);
  $("[data-plan-ends]").textContent = momentOf(afterPaying(next, term));
  $("[data-plan-go]").replaceChildren(icon(next.badge), next === plan ? s.planMore : s.takePlan(next.name));
}
function drawPay(next) {
  const s = say(), cost = costOf(next);
  $("[data-pay-months]").hidden = payFrom === "plan"; // chosen a moment ago
  $("[data-pay-what]").textContent = `${s.payFor(next.name)}, ${s.termOf(term)}`;
  $("[data-pay-price]").textContent = $("[data-pay-sum]").textContent = cost;
  $("[data-pay-until]").textContent = momentOf(afterPaying(next, term));
  $("[data-ways]").replaceChildren(...PAY_WAYS.map((w) => choice("way", w, w === payWay, make("b", { textContent: s.ways[w] }))));
  $("[data-pay-go]").textContent = s.payNow(cost);
}
// Where the way back at the top leads from every step; "" closes the account
let payFrom = "plan", codeMailed = false, codeNow = ""; // codeNow: the recovery code of a new account, until its owner has seen it
/* Every step of the account is a step in the history of the browser, on the same address: the arrow at the top, the Back button of a
   phone and a swipe all go one step back, and from the first step to the page that was open before. steps: how many steps are open */
let steps = 0, landing = null;
const stepNow = () => ({ account: panel, steps });
const stepBack = () => (history.state?.account ? history.back() : box.close());
// After something is done, the forms before it are not a way back any more: the steps down to `to` are taken away
function landOn(to, at) {
  const over = steps - at;
  steps = at;
  showStep(to);
  if (over > 0) { landing = to; history.go(-over); } else history.replaceState(stepNow(), "");
}
addEventListener("popstate", () => {
  const at = history.state;
  if (landing) {
    const to = landing;
    landing = null;
    history.replaceState({ ...at, account: to }, "");
    if (steps > at.steps) history.pushState(stepNow(), ""); // pressed on already
    return;
  }
  if (!at?.account) { steps = 0; return box.close(); }
  if (panel === "mine" && at.account === "mine" && box.open && !fan.hidden && spread !== !!at.fan) { steps = at.steps; return spreadFan(!!at.fan); }
  const back = at.steps < steps;
  steps = at.steps;
  showStep(at.account, back);
});
box.addEventListener("close", () => { stopSeek(); hush(); spreadFan(false); const open = history.state?.account ? steps : 0; steps = 0; if (open) history.go(-open); });
if (history.state?.account) history.replaceState(null, ""); // the page was loaded again

function drawAccount() {
  const s = say();
  $("[data-account-name]").textContent = me ? me.name : s.login;
  drawFace();
  if (!box.open) return;
  $$("[data-panel]", box).forEach((p) => (p.hidden = p.dataset.panel !== panel));
  box.dataset.now = panel;
  fan.hidden = !(me?.spot && panel === "mine");
  plus.setAttribute("aria-label", s[spread ? "plusShut" : "plusOpen"]);
  box.dataset.role = me?.role ?? "";
  $("[data-business-part]", box).hidden = $("[data-business-part]", box).disabled = kind !== "business";
  $("[data-foods-part]").hidden = form.elements.kind.value === "hotel";
  const owner = me?.role === "business", plan = owner && planOf(me.plan), next = planOf(wanted);
  const editing = kind === me?.role;
  $("[data-account-title]").textContent = { ask: s.askKind, form: editing ? s.editTitle : me ? s.toBusiness : kind === "business" ? s.newBusiness : s.newCustomer, plan: s.planPick, pay: s.checkout, paid: LIVE ? s.wished : s.paid, post: s.newPost, spot: s.spotTitle, login: s.login, code: s.codeTitle, confirm: s.confirmTitle, hours: s.hoursTitle, view: fresh ? s.posted : s.viewTitle, month: monthOn && s.ratedIn(monthText(monthOn, { month: "long", year: "numeric" })), mine: s.accountTitle }[panel];
  if (LIVE) drawLive(owner, editing);
  $("[data-form-go]").textContent = editing ? s.keepEdit : me ? s.makeBusiness : s.make;
  $("[data-shut]").hidden = steps < 2; // on a first step the way back already leaves
  drawMonths();
  if (panel === "plan") drawPlans(plan, next);
  if (panel === "pay") drawPay(next);
  if (!me) return;
  for (const u of $$("[data-who-icon]")) u.setAttribute("href", owner ? (me.kind === "hotel" ? "#i-bed" : "#i-food") : "#i-me");
  for (const b of $$("[data-who]")) b.replaceChildren(...named(owner ? me.shop : me.name, owner && running() && plan));
  $("[data-who-is]").textContent = owner ? s.ownerOf(me.kind, me.name) : s.justCustomer;
  $("[data-who-ends]").textContent = plan ? (running() ? s.planEnds : s.planEnded)(plan.name, momentOf(me.until)) : me.start > Date.now() ? s.startEnds(s.date(me.start)) : "";
  $("[data-mine]").hidden = owner;
  $("[data-mine]").textContent = owner ? "" : s.isCustomer(num(saved.size));
  $$("[data-owner]", box).forEach((p) => (p.hidden = !owner || !me.spot));
  $("[data-spot-need]").hidden = !owner || !!me.spot;
  $("[data-spot-now]").hidden = !owner || !me.spot;
  $("[data-hours-now]").hidden = !owner || !me.spot;
  if (owner && me.spot) {
    $("[data-hours-now] span").replaceChildren(...(me.h ? hoursLine(me) : [s.noHours]));
    $("[data-hours-open]").textContent = me.h ? s.change : s.addHours;
  }
  if (owner && panel === "spot") drawSpot();
  if (owner && panel === "hours") drawHours();
  $("[data-upgrade]").hidden = owner;
  $(".who [data-edit]").hidden = owner && !!me.spot; // behind the plus
  const up = owner && me.spot && betterPlan();
  // It stays at the top while the page scrolls. Pro is the offer that calls; whoever has Pro already sees Max said calmly
  const prize = $("[data-prize]");
  prize.hidden = !up;
  prize.classList.toggle("calls", !!up && up.id === BEST);
  if (up) { $("span", prize).textContent = s.takePlan(up.name); $("use", prize).setAttribute("href", `#i-${up.badge}`); }
  drawMySpot();
  if (owner && me.spot && panel === "view") drawView();
  if (owner && me.spot) $("[data-spot-now] span").textContent = spotName(me.spot);
  if (owner && me.spot && panel === "mine") drawOwner(plan);
  if (owner && panel === "post") drawShot();
  if (owner && panel === "month") drawMonth();
}
const enter = (el, x, y) => still.matches || el.animate([{ opacity: 0, transform: `translate(${x}px, ${y}px)` }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" });
// The numbers, posts, plans and bills are for a business account only: a customer or a visitor never gets to them, and a business
// itself only after it has given its location.
// Forward can also lead to a step that is not there any more
const mySteps = () => (!me ? ["ask", "form", ...(LIVE ? ["login"] : [])] : me.role !== "business" ? ["form", "mine"] : !me.spot ? ["form", "mine", "spot"] : ["form", "mine", "spot", "hours", "plan", "pay", "paid", "post", "view", ...(monthOn ? ["month"] : [])]);
function showStep(to, back) {
  const first = !box.open;
  if (codeNow) to = "code"; else if (me?.confirm) to = "confirm"; else if (!mySteps().includes(to)) to = me ? "mine" : "ask";
  stopSeek();
  hush();
  spreadFan(false);
  if (to === "spot" && panel !== "spot") found = null;
  if (to !== panel || first) gated = "";
  panel = to;
  if (first) { $$("[data-panel]", box).forEach((p) => (p.hidden = true)); comeOver(box); } // it opens empty: what was in it before need not be laid out
  drawAccount();
  if (to === "mine" && me?.role === "business" && me.spot) { if (LIVE) getNumbers(); else runStats(); }
  if (to === "month") $$("[data-month-sum] dd").forEach((d, i) => roll(d, false, i * 80));
  box.scrollTop = 0;
  $("[data-account-title]").focus({ preventScroll: true });
  // A step comes from the right, the way back from the left
  if (!first) for (const el of [$("[data-account-title]"), $(`[data-panel=${to}]`, box)]) enter(el, back ? -16 : 16, 0);
}
function openAccount(to) {
  const over = spread; // the open plus is a step too: what is chosen there takes its place
  if (!over) steps++;
  showStep(to);
  if (!landing) history[over ? "replaceState" : "pushState"](stepNow(), "");
}

/* ---------- the plus ---------- */

function spreadFan(on) {
  if (spread === on) return;
  spread = on;
  // The drops run together only while they move; standing still they are plain circles
  fan.classList.toggle("flow", motion() === "full");
  clearTimeout(flowing);
  flowing = setTimeout(() => fan.classList.remove("flow"), 800);
  fan.offsetWidth; // the drops start from where they stand
  fan.classList.toggle("open", on);
  veil.hidden = !on;
  veil.style.top = `${box.scrollTop}px`;
  veil.style.height = `${box.clientHeight}px`;
  for (const e of [$("[data-panel=mine]"), $(".bar", box)]) e.inert = on;
  plus.setAttribute("aria-expanded", on);
  plus.setAttribute("aria-label", say()[on ? "plusShut" : "plusOpen"]);
}
plus.addEventListener("click", () => {
  if (spread) return stepBack();
  steps++;
  spreadFan(true);
  if (!landing) history.pushState({ ...stepNow(), fan: true }, "");
});
veil.addEventListener("click", stepBack);
for (const e of [veil, fan]) e.addEventListener("wheel", (e) => { if (spread) e.preventDefault(); }, { passive: false });
$$("[data-account-open]").forEach((b) => b.addEventListener("click", () => openAccount(me ? "mine" : "ask")));
$$("[data-kind]").forEach((b) => b.addEventListener("click", () => { kind = b.dataset.kind; form.reset(); if (LIVE) ticked.clear(); clearWrong(); openAccount("form"); }));
$$("[data-edit]").forEach((b) => b.addEventListener("click", () => { kind = me.role; clearWrong(); for (const k of ["name", "shop", "kind"]) if (me[k]) form.elements[k].value = me[k]; if (LIVE) fillLive(); form.elements.foods.value = (me.foods || []).join(", "); openAccount("form"); }));
// The bytes of a photo. Some apps on a phone hand over a file that cannot be read, or an empty one: "unread"
async function readPhoto(file) {
  const got = await file.arrayBuffer().catch(() => new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => ok(null); r.readAsArrayBuffer(file); }));
  if (!got?.byteLength) throw new Error("unread");
  return got;
}
// Three ways, since no single one opens every photo on every phone: the quick one, then an <img>, which takes less memory for a very big
// photo and works in old browsers, and for HEIC a decoder of our own (heic/)
async function openPhoto(read, type) {
  const blob = new Blob([read], { type }), heic = /^ftyp(hei|hev|mif1|msf1)/.test(String.fromCharCode(...new Uint8Array(read, 0, Math.min(12, read.byteLength))).slice(4));
  try { return await createImageBitmap(blob); } catch {}
  const at = URL.createObjectURL(blob), img = new Image();
  try { img.src = at; await img.decode(); return img; } catch {} finally { URL.revokeObjectURL(at); }
  if (!heic) throw new Error("bad");
  const helper = new Worker("heic/open.js");
  try {
    const got = await new Promise((ok, no) => { helper.onmessage = (e) => ok(e.data); helper.onerror = no; helper.postMessage(read, [read]); });
    if (!got) throw new Error("bad");
    return await createImageBitmap(new ImageData(got.dots, got.width, got.height));
  } finally { helper.terminate(); }
}
const photoWrong = (e) => e.said?.[lang] ?? say()[e.message === "unread" ? "noRead" : "badFace"];
function toBar(bar, n) { bar.setAttribute("aria-valuenow", n); $("em", bar).textContent = `${num(n)}%`; bar.style.setProperty("--done", n / 100); }
// Photos are drawn anew, smaller, on the device itself; that also takes away where they were made. The one of the account is cut to a square
// The bar shows how far it is: read, opened, drawn. On the real site the sending is counted by the same bar
async function redraw(file, most, square, bar) {
  const reading = readPhoto(file); // at once: some phones lend the file for a moment only
  reading.catch(() => {});
  const step = typeof bar === "function" ? bar : (n) => { toBar(bar, n); return pause(260); };
  step(0);
  if (typeof bar !== "function") { bar.hidden = false; await pause(60); }
  await step(18);
  const read = await reading;
  await step(46);
  const big = await openPhoto(read, file.type), side = Math.min(big.width, big.height), [from, tall] = square ? [side, side] : [big.width, big.height], by = square ? most / side : Math.min(1, most / Math.max(from, tall));
  const paper = make("canvas", { width: Math.round(from * by), height: Math.round(tall * by) }), pen = paper.getContext("2d");
  pen.imageSmoothingQuality = "high";
  pen.drawImage(big, (big.width - from) / 2, (big.height - tall) / 2, from, tall, 0, 0, paper.width, paper.height);
  big.close?.();
  if (!pen.getImageData(0, 0, paper.width, paper.height).data.some((v, i) => i % 4 === 3 && v)) throw new Error("bad"); // nothing came out of it
  pen.globalCompositeOperation = "destination-over"; // behind what is see-through
  pen.fillStyle = "#E0D0AE";
  pen.fillRect(0, 0, paper.width, paper.height);
  await step(72);
  const done = paper.toDataURL("image/jpeg", square ? 0.86 : 0.8);
  await step(100);
  if (typeof bar !== "function") await pause(240);
  return done;
}
const face = $("[data-face-file]"), faceSay = $("[data-face-say]");
face.addEventListener("change", async () => {
  const [file] = face.files;
  if (!file) return;
  faceSay.textContent = "";
  const mine = me, bar = $("[data-face-load]");
  face.disabled = true;
  try {
    const got = await redraw(file, 256, true, bar);
    if (LIVE) await send("face", asFile(got));
    else if (me === mine) { me.photo = got; keep("me", me); }
    drawFace();
  } catch (e) { faceSay.textContent = photoWrong(e); }
  bar.hidden = true;
  face.value = ""; // only now: it may be what keeps the file open
  face.disabled = false;
});
$("[data-face-drop]").addEventListener("click", () => { if (LIVE) send("face/drop", {}).catch(() => {}); delete me.photo; keep("me", me); drawFace(); $("[name=name]", form).focus({ preventScroll: true }); });
function drawFace() {
  const has = !!me?.photo;
  for (const img of $$("[data-face]")) { img.hidden = !has; if (has) img.src = me.photo; else img.removeAttribute("src"); img.nextElementSibling.toggleAttribute("hidden", has); }
  face.setAttribute("aria-label", say()[has ? "newFace" : "addFace"]);
  $("[data-face-word]").textContent = say()[has ? "newFace" : "addFace"];
  $("[data-face-drop]").hidden = !has || kind !== me.role;
}
const toBusiness = () => { kind = "business"; form.reset(); if (LIVE) ticked.clear(); clearWrong(); if (me) form.elements.name.value = me.name; openAccount("form"); };
$("[data-upgrade]").addEventListener("click", toBusiness);
// The small button beside the name: Pro, and Max for whoever has Pro
const betterPlan = () => (!running() || me.plan === "normal" ? planOf("pro") : me.plan === "pro" ? planOf("max") : null);
$("[data-prize]").addEventListener("click", () => { wanted = betterPlan().id; term = 1; openAccount("plan"); });
$$("[data-plan-open]").forEach((b) => b.addEventListener("click", () => { wanted = me.plan || BEST; term = 1; openAccount("plan"); }));
// A choice draws its step again and keeps the focus
const pick = (part, set) => $(`[data-${part}]`).addEventListener("change", (e) => { const { name, value } = e.target; set(value); drawAccount(); $(`[data-${part}] [name=${name}][value="${value}"]`).focus({ preventScroll: true }); });
pick("ways", (v) => (payWay = v));
pick("plans", (v) => (wanted = v));
$$("[data-months]", box).forEach((l) => l.addEventListener("change", () => { term = +l.value; drawAccount(); }));
$("[data-panel=plan]").addEventListener("submit", (e) => { e.preventDefault(); if (LIVE) return wish(); payFrom = "plan"; openAccount("pay"); });
$("[data-stats]").addEventListener("change", (e) => { stat = e.target.value; column = -1; drawChart(); runChart(); });
const isoDay = (t) => dhaka(t).toISOString().slice(0, 10);
const post = $("[data-panel=post]"), shotFile = $("[data-shot-file]"), shotSay = $("[data-shot-say]");
// snap: the photo that is chosen; reel: the video, made small, with a picture of it and what it is sent with
let snap = "", reel = null;
const CLIP = { seconds: 30, mb: 15 }, isFilm = (f) => /^video\//.test(f.type) || (!f.type && /\.(mp4|m4v|mov|3gp|webm|mkv)$/i.test(f.name)); // CLIP as in ../src/config.js
function dropReel(k) { URL.revokeObjectURL(reels.get(k)); reels.delete(k); shelf.drop(k); }
function drawShot() {
  const s = say(), pick = shotFile.parentNode, wants = snap ? (reel ? "" : "onlyClip") : reel ? "onlyShot" : "addShot";
  $("[data-shot-tile]").hidden = !snap;
  if (snap) $("[data-shot]").src = snap;
  $("[data-clip-tile]").hidden = !reel;
  if (reel && !$("[data-clip-tile] .film")) $("[data-clip-play]").replaceChildren(clipCard({ clip: reel.url, photo: reel.still }));
  if (!reel) $("[data-clip-play]").replaceChildren();
  pick.hidden = !wants && !pick.classList.contains("loading");
  shotFile.accept = { onlyClip: "video/*", onlyShot: "image/*" }[wants] || "image/*,video/*";
  shotFile.multiple = wants === "addShot";
  $("[data-shot-icon]").setAttribute("href", wants === "onlyClip" ? "#i-film" : "#i-photo");
  $("[data-shot-word]").textContent = s[wants] || "";
  filmOpen.hidden = !!reel || !filmPart.hidden;
  post.elements.title.required = !snap && !reel && !filmField.value.trim(); // a photo or a video says enough by itself
  drawNote();
}
const filmField = post.elements.film, filmOpen = $("[data-film-open]"), filmPart = $("[data-film]"), noFilms = () => filmsNow() >= roomOf().videos;
const showFilm = (on) => { filmPart.hidden = !on; if (!on) filmField.value = ""; };
filmOpen.addEventListener("click", () => {
  if (noFilms()) return gate("film", filmOpen);
  showFilm(true);
  drawShot();
  filmField.focus();
});
filmField.addEventListener("input", drawShot);
function dropClip() { if (reel) URL.revokeObjectURL(reel.url); reel = null; }
function clearPost() { post.reset(); snap = ""; dropClip(); showFilm(false); }
// No choosing in vain: what the plan has no room for is said before the photos of the phone open
shotFile.addEventListener("click", (e) => {
  const full = photosLeft() <= 0 && !reel, why = shotFile.accept === "video/*" ? noFilms() && "film" : shotFile.accept === "image/*" ? full && "photo" : full && noFilms() && "photo";
  if (why) { e.preventDefault(); gate(why, shotFile.parentNode); }
});
shotFile.addEventListener("change", async () => {
  const all = [...shotFile.files], film = !reel && all.find(isFilm), pic = !snap && all.find((f) => !isFilm(f));
  if (!film && !pic) return;
  shotSay.textContent = "";
  shotSay.classList.remove("calm"); // what is wrong stands in red, what is only good to know does not
  gated = "";
  const mine = me, spotFor = shotFile.parentNode, bar = $("[data-shot-load]"), go = $("[data-post-go]"), wrong = (words) => { shotSay.textContent = words; shake(spotFor); };
  let why = "";
  shotFile.disabled = go.disabled = true;
  spotFor.classList.add("loading");
  if (film && noFilms()) why = "film";
  else if (film) {
    $("[data-shot-does]").textContent = say().clipMade;
    toBar(bar, 0);
    bar.hidden = false;
    try {
      const { prepare } = await import("./video/film.js"), got = await prepare(film, CLIP, (n) => toBar(bar, Math.round(n)));
      if (isMe(mine)) { showFilm(false); reel = { ...got, url: URL.createObjectURL(got.blob) }; if (got.cut) { shotSay.textContent = say().cutTo(num(CLIP.seconds)); shotSay.classList.add("calm"); } }
    } catch (e) { wrong(e.message === "long" ? say().longClip(num(CLIP.seconds)) : say().badClip); }
  }
  if (pic && photosLeft() <= 0 && !reel) why ||= "photo";
  else if (pic) {
    $("[data-shot-does]").textContent = say().shotGoes;
    try {
      const got = await redraw(pic, 900, false, bar);
      if (isMe(mine)) snap = got;
    } catch (e) { wrong(photoWrong(e)); }
  }
  bar.hidden = true;
  shotFile.value = "";
  shotFile.disabled = go.disabled = false;
  spotFor.classList.remove("loading");
  drawShot();
  if (why) gate(why, spotFor);
});
$("[data-shot-drop]").addEventListener("click", () => { snap = ""; drawShot(); shotFile.focus({ preventScroll: true }); });
$("[data-clip-drop]").addEventListener("click", () => { dropClip(); shotSay.textContent = ""; drawShot(); shotFile.focus({ preventScroll: true }); });
$$("[data-post-new]").forEach((b) => b.addEventListener("click", () => {
  if (mayPost()) { drawSlots(); return openAccount("post"); }
  if (spread) stepBack(); // the plus closes, and the page says why and what to do
  gate("post", $("[data-posts-say]"));
}));
post.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = post.elements.title.value.trim(), text = post.elements.text.value.trim(), link = filmPart.hidden ? "" : filmField.value.trim(), film = (link && filmOf(link)?.href) || "";
  shotSay.textContent = "";
  shotSay.classList.remove("calm");
  if (link && !film) { shotSay.textContent = say().badFilm; shake(filmField); return filmField.focus(); }
  if (snap && !reel && !film && photosLeft() <= 0) return gate("photo", $("[data-shot-tile]")); // the video that carried it is gone
  if (!title && !snap && !reel && !film) { shake(post.elements.title); return post.elements.title.focus(); }
  if (!mayPost()) return landOn("mine", 1); // written in another tab meanwhile
  if (LIVE) {
    const go = $("[data-post-go]"), when = (proOn() && +post.elements.when.value) || 0;
    if (go.disabled) return;
    go.disabled = true;
    try { await send("post", { title, text, film, when, ...(await sendMedia(!!film)) }); } catch (x) {
      if (x.field === "warned") { if (x.about === "clip") dropClip(); else snap = ""; drawShot(); }
      shotSay.textContent = x.said[lang];
      return shotSay.scrollIntoView({ block: "center" });
    } finally { go.disabled = false; $("[data-send-load]").hidden = true; }
    return sent(when);
  }
  me.postedAt = Date.now();
  let at = (proOn() && +post.elements.when.value) || me.postedAt;
  const planned = at > Date.now() + 6e4;
  while (me.posts.some((p) => p.at === at)) at++; // two for the same hour
  if (reel) { reels.set(me.postedAt, URL.createObjectURL(reel.blob)); shelf.put(me.postedAt, reel.blob); }
  me.posts.unshift({ at, made: me.postedAt, title, text, ...(film && { film }), ...(reel && { clip: me.postedAt }), ...((snap || reel) && { photo: snap || reel.still }) });
  for (const p of me.posts.slice(10)) delete p.photo; // a browser keeps only a few megabytes
  keep("me", me);
  sent(planned && at);
});
// First the video: a picture of six moments, which is looked at, and with the number that it gets the file. What has arrived is not sent twice
async function sendMedia(linked) {
  const got = {};
  if (reel) {
    const bar = $("[data-send-load]");
    try {
      if (!reel.id) {
        const { id } = await send("clip", asFile(reel.sheet));
        toBar(bar, 0);
        bar.hidden = false;
        await send(`clip?part=${id}`, reel.blob, (n) => toBar(bar, Math.round(n)));
        reel.id = id;
      }
    } catch (x) { throw Object.assign(x, { about: "clip" }); }
    got.clip = reel.id;
  }
  if (snap || reel) got.photo = (await send(`photo${reel || linked ? "?film" : ""}`, asFile(snap || reel.still)).catch((x) => { throw Object.assign(x, { about: snap ? "photo" : "clip" }); })).id;
  return got;
}
function sent(at) {
  clearPost();
  fresh = !at;
  if (!at) return landOn("view", 2);
  landOn("mine", 1);
  const word = $("[data-posts-say]");
  word.textContent = say().postLater(say().atTime(slotName(at)));
  word.scrollIntoView({ block: "center" });
}
$("[data-view-open]").addEventListener("click", () => { fresh = false; openAccount("view"); });
$("[data-view-ok]").addEventListener("click", stepBack);
$("[data-bill-more]").addEventListener("click", () => { wanted = me.plan; term = me.bills[0]?.months || 1; payFrom = "mine"; openAccount(LIVE ? "plan" : "pay"); });
$("[data-panel=pay]").addEventListener("submit", (e) => {
  e.preventDefault();
  const plan = planOf(wanted), until = afterPaying(plan, term);
  Object.assign(me, { plan: plan.id, until, bills: [{ at: Date.now(), plan: plan.id, months: term, way: payWay, amount: plan.price * term }, ...(me.bills || [])].slice(0, 24) });
  keep("me", me);
  $("[data-paid-badge]").setAttribute("href", `#i-${plan.badge}`);
  $("[data-paid-say]").textContent = say().paidSay(plan, momentOf(until));
  landOn("paid", 2);
});
$("[data-paid-ok]").addEventListener("click", stepBack);
$("[data-back]").addEventListener("click", stepBack);
box.addEventListener("cancel", (e) => { if (e.target === box && steps > 1) { e.preventDefault(); stepBack(); } }); // the Escape key too; choosing a photo sends its own "cancel"
$("[data-shut]").addEventListener("click", () => box.close());
box.addEventListener("click", (e) => { if (e.target === box) box.close(); }); // a press beside the box
$("[data-leave]").addEventListener("click", () => {
  if (LIVE) return void send("leave", {}).then(() => { dropSpot(); clearPost(); box.close(); }, () => {});
  keep("names", [...usedNames]); me = null; keep("me", null); dropSpot(); clearPost(); gated = ""; for (const k of [...reels.keys()]) dropReel(k); box.close(); drawAccount(); faceSay.textContent = ""; });
/* What is wrong is said under its field, and the field shakes its head */
const shake = (el) => still.matches || el.animate([0, -7, 6, -4, 3, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 420, easing: "ease-in-out" });
function clearWrong(field) {
  for (const p of $$(field ? `[data-wrong=${field.name}]` : "[data-wrong]", form)) p.replaceChildren();
  for (const f of field ? [field] : $$("[aria-invalid]", form)) f.removeAttribute("aria-invalid");
}
// Is the name free? If not, a person gets three that are; a business adds its area, since many have the same name
// The real site asks the server while someone types (busy: its answer, with free names); at the end it decides there
function checkName(field, busy) {
  const s = say(), t = field.value.trim();
  clearWrong(field);
  if (!t || field.matches(":disabled")) return !!t;
  if (nameKey(t) && (LIVE ? !busy : !isTaken(t))) return true;
  const free = busy ? [...busy] : [];
  if (!LIVE && nameKey(t) && field.name === "name") for (let n = 2; free.length < 3; n++) { const x = `${t} ${/[\u0980-\u09FF]/.test(t) ? digits.bn.format(n) : n}`; if (!isTaken(x)) free.push(x); }
  $(`[data-wrong=${field.name}]`).append(make("p", { textContent: !nameKey(t) ? s.badName : field.name === "shop" ? s.shopTaken(t) : s.nameTaken }), ...free.map((x) => {
    const b = make("button", { type: "button", textContent: x });
    b.addEventListener("click", () => { field.value = x; clearWrong(field); field.focus({ preventScroll: true }); });
    return b;
  }));
  field.setAttribute("aria-invalid", "true");
  shake(field);
  return false;
}
// "কাচ্চি, তেহারি": people find the business by these names
const foodsIn = (t) => [...new Set(t.split(/[,;।\n]+/).map((x) => x.trim().slice(0, 40)).filter(Boolean))].slice(0, 40);
form.elements.kind.addEventListener("change", () => drawAccount());
let typing = 0;
for (const field of [form.elements.name, form.elements.shop]) {
  field.addEventListener("input", () => { clearWrong(field); clearTimeout(typing); typing = setTimeout(() => (LIVE ? askName : checkName)(field), 900); });
}
box.addEventListener("invalid", (e) => shake(e.target), true);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearTimeout(typing);
  const f = form.elements, name = f.name.value.trim(), shop = f.shop.value.trim(), bad = [f.name, ...(kind === "business" ? [f.shop] : [])].filter((x) => !checkName(x));
  if (bad.length) return bad[0].focus();
  if (LIVE) return sendForm(f, name, shop);
  ownKeys().forEach((k) => usedNames.delete(k)); // a name that is given up is free again
  me = { posts: [], ...me, role: kind, name, ...(kind === "business" && { shop, kind: f.kind.value, foods: f.kind.value === "restaurant" ? foodsIn(f.foods.value) : [] }) };
  ownKeys().forEach((k) => usedNames.add(k));
  keep("names", [...usedNames]);
  keep("me", me);
  landOn("mine", 1);
  if (kind === "business" && !me.spot) openAccount("spot"); // the next thing to do, on top of the account: the way back leads there
});

/* ---------- where the business stands ---------- */

// Only the phone can say it, at the door of the business: guests are sent to this point. It listens for a while and keeps the most exact
// answer; one that may be further off than ROUGH is not taken
const SHARP = 20, ROUGH = 50, spotForm = $("[data-panel=spot]"), spotPart = (n) => $(`[data-spot-${n}]`);
let found = null, seeking = null;
// A saved location stays for 30 days, so that guests are not sent from place to place; a wrong one is for the site to correct
const SPOT_DAYS = 30, spotFree = () => (me.spot && me.spotAt ? me.spotAt + SPOT_DAYS * DAY : 0);
function stopSeek() {
  if (!seeking) return;
  geo.clearWatch(seeking.watch);
  clearTimeout(seeking.limit);
  seeking = null;
  spotForm.classList.remove("seeking");
}
function seekSpot() {
  if (!found && spotFree() > Date.now()) return drawSpot();
  const s = say(), here = spotForm.elements.here, tell = (t) => (spotPart("say").textContent = t);
  if (!spotPart("ask").hidden && !here.checked) { spotPart("error").textContent = s.spotFirst(me.kind); here.setAttribute("aria-invalid", "true"); shake(here.closest("label")); return here.focus(); }
  stopSeek();
  if (!geo) return tell(s.noPlace);
  tell(s.spotSeek);
  spotForm.classList.add("seeking");
  const mine = (seeking = { best: null });
  const done = async (why) => {
    if (mine !== seeking) return;
    stopSeek();
    const { best } = mine;
    if (!best) return tell(why);
    const at = [best.latitude, best.longitude].map((n) => +n.toFixed(5));
    if (!inCountry(at)) return tell(s.spotOut);
    if (best.accuracy > ROUGH) return tell(s.spotRough(s.meters(best.accuracy)));
    const area = await areaAt(at).catch(() => null);
    if (panel !== "spot" || seeking) return;
    if (!area) return tell(s.spotOut);
    found = { at, acc: Math.max(1, Math.round(best.accuracy)), ...area };
    drawSpot();
    spotPart("yes").focus({ preventScroll: true });
    enter(spotPart("have"), 0, 16);
  };
  mine.watch = geo.watchPosition(({ coords }) => {
    if (mine !== seeking) return;
    mine.limit ??= setTimeout(done, 12000); // counted from the first answer: the question of the phone may stand for a while
    if (mine.best && coords.accuracy >= mine.best.accuracy) return;
    mine.best = coords;
    if (coords.accuracy <= SHARP) done(); else tell(s.spotFiner(num(Math.round(coords.accuracy))));
  }, (e) => { if (e.code === 1 || !mine.best) done(e.code === 1 ? say().denied : say().noPlace); }, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
}
function drawSpot() {
  const s = say(), spot = found || me.spot, fresh = !!found, free = spotFree(), locked = !fresh && free > Date.now();
  spotPart("go").textContent = s.spotGo(me.kind);
  $("[data-door]").dataset.door = me.kind;
  spotPart("here").textContent = s.spotHere(me.kind);
  spotPart("ask").hidden = fresh || locked; // to move the business, the owner has to stand at the new door too
  spotPart("have").hidden = !fresh && !locked; // the old place would only push the button off the screen
  spotPart("must").hidden = !!spot;
  spotPart("yes").hidden = !fresh;
  spotPart("yes").textContent = s.spotYes(me.kind);
  spotPart("once").hidden = locked;
  spotPart("take").hidden = locked;
  spotPart("take").textContent = fresh ? s.spotAgain : spot ? s.spotMove : s.spotTake;
  spotPart("take").classList.toggle("line", fresh);
  spotPart("error").textContent = "";
  spotPart("say").textContent = locked ? s.spotLocked(momentOf(free)) : fresh && PRETEND ? s.pretend : "";
  spotForm.elements.here.checked = false;
  spotForm.elements.here.removeAttribute("aria-invalid");
  if (!spot) return;
  spotPart("name").textContent = spotName(spot);
  spotPart("acc").textContent = s.spotAcc(num(spot.acc));
  spotPart("check").href = `https://www.google.com/maps?q=${spot.at}`;
  spotMap(spot);
}
// The surroundings, about 20 km across: the upazilas with their names and the pin in the middle
async function spotMap(spot, art = spotPart("map"), where = "spot") {
  const j = await mapFile(spot.town);
  if (panel !== where || spot !== ((where === "spot" && found) || me?.spot)) return;
  const w = art.parentNode.clientWidth, h = 190, zoom = w / 18, [x, y] = onMap(spot.at), cx = w / 2, cy = h / 2 + 14, taken = [[cx - 24, cy - 50, cx + 24, cy + 8]];
  const land = svg("g", { class: "land", "stroke-width": 1 / zoom, transform: `translate(${cx - x * zoom} ${cy - y * zoom}) scale(${zoom})` }), own = j?.upazilas.find((u) => inShape(u[4], x, y));
  land.append(...(j?.upazilas || []).map((u) => svg("path", { d: u[4], ...(u === own && { class: "is" }) })));
  const names = (j?.upazilas || []).map((u) => [u, cx + (u[2] - x) * zoom, cy + (u[3] - y) * zoom]).sort((a, b) => Math.hypot(a[1] - cx, a[2] - cy) - Math.hypot(b[1] - cx, b[2] - cy)).flatMap(([u, nx, ny]) => {
    const half = nameIn(u).length * 3.6 + 4, b = [nx - half, ny - 14, nx + half, ny + 5];
    if (b[0] < 0 || b[2] > w || b[1] < 0 || b[3] > h || taken.some((t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1])) return [];
    taken.push(b);
    const name = svg("text", { x: nx, y: ny });
    name.textContent = nameIn(u);
    return [name];
  });
  const pin = svg("g", { class: "pin", transform: `translate(${cx} ${cy})` });
  pin.append(svg("path", { d: "M0 0C-5-9-15-17-15-28a15 15 0 0 1 30 0C15-17 5-9 0 0Z" }), svg("circle", { cy: -28, r: 5.5 }));
  art.setAttribute("viewBox", `0 0 ${w} ${h}`);
  art.replaceChildren(land, ...names, pin);
}
spotForm.addEventListener("submit", (e) => { e.preventDefault(); seekSpot(); });
spotForm.elements.here.addEventListener("change", (e) => { if (e.target.checked) { spotPart("error").textContent = ""; e.target.removeAttribute("aria-invalid"); } });
spotPart("yes").addEventListener("click", async (e) => {
  if (LIVE) {
    const b = e.currentTarget;
    if (b.disabled) return;
    b.disabled = true;
    try { await send("spot", found); } catch (x) { return (spotPart("say").textContent = x.said[lang]); } finally { b.disabled = false; }
    return landOn("mine", 1);
  }
  me.spot = found;
  me.spotAt = Date.now();
  keep("me", me);
  landOn("mine", 1);
});
$$("[data-spot-open]").forEach((b) => b.addEventListener("click", () => openAccount("spot")));

/* ---------- one place: details and reviews ---------- */

// Reviews are written by the visitor and kept in this browser; none are made up. { place id: { stars, text, name } }
const sheet = $("[data-place]"), rating = $("[data-review]", sheet);
let reviews = LIVE ? LIVE.me?.reviews ?? {} : recall("reviews", {}), shownPlace = null, pushed = false;
if (!reviews || typeof reviews !== "object") reviews = {};

const starRow = (n) => {
  const five = () => [1, 2, 3, 4, 5].map(() => icon("star")), lit = make("span", { className: "lit" }, ...five()), row = make("span", { className: "stars" }, ...five(), lit);
  lit.style.width = `${n * 20}%`;
  row.setAttribute("role", "img");
  row.setAttribute("aria-label", say().ofFive(num(n)));
  return row;
};
// "রাত ৯টা"; with minutes "রাত ৯:০৫"
const clockTime = (h, min) => {
  const x = h % 24, n = `${num(x % 12 || 12)}${min == null ? (lang === "en" ? "" : "টা") : `:${num(Math.floor(min / 10))}${num(min % 10)}`}`;
  return lang === "en" ? `${n} ${x < 12 ? "am" : "pm"}` : `${x < 4 ? "রাত" : x < 12 ? "সকাল" : x < 16 ? "দুপুর" : x < 18 ? "বিকাল" : "রাত"} ${n}`;
};
const hourText = (h) => clockTime(Math.floor(h), h % 1 ? 30 : null);
const weekday = (d, length) => dayText(Date.UTC(2023, 0, 1 + d, 6), { weekday: length }); // 1 January 2023 was a Sunday
// The day and the time in Bangladesh
const momentOf = (t) => `${say().date(t)}, ${clockTime(dhaka(t).getUTCHours(), dhaka(t).getUTCMinutes())}`;

// The way there in Google Maps: to the exact spot the owner saved, or else to the area
const wayTo = (at, words) => `https://www.google.com/maps/dir/?api=1&destination=${at || encodeURIComponent(words)}`;

const foodList = (p) => p.serves ? [...p.serves].sort((a, b) => (b[1] === now.dish) - (a[1] === now.dish)).flatMap(([t, id], i) => [i ? ", " : "", id && id === now.dish ? make("b", { textContent: t }) : t]) : [...p.eats].sort((a, b) => (b === now.dish) - (a === now.dish)).flatMap((id, i) => { const t = DISHES.find((x) => x.id === id)[lang]; return [i ? ", " : "", id === now.dish ? make("b", { textContent: t }) : t]; });
function drawPlace(early) {
  if ((!sheet.open && !early) || !shownPlace) return;
  const p = shownPlace, s = say(), mine = reviews[p.id], on = saved.has(p.id);
  const img = $("[data-place-photo]");
  if (img.getAttribute("src") !== photo(p.img)) img.src = photo(p.img);
  $("[data-place-name]").replaceChildren(...named(p[lang], planOf(p.plan)));
  $("[data-place-where]").textContent = `${p.area[lang === "bn" ? 0 : 1]}, ${DISTRICT[p.d][lang]}`;
  const rows = [
    ...(p.offer ? [[s.offerWord, [make("span", { className: "deal", textContent: p.offer[lang === "bn" ? 0 : 1] })]]] : []),
    [s.rating, p.rate ? [starRow(p.rate), ` ${num(p.rate)}`] : [s.brandNew]],
    ...(p.price ? [[s.priceWord, [price(p)]]] : []),
    ...(p.h ? [[s.hours, hoursLine(p)]] : []),
    [p.type === "hotel" ? s.goodFor : s.foods, p.eats.length || p.serves?.length ? foodList(p) : [p.likes.map((l) => TASTES.find((t) => t.id === l)[lang]).join(", ")]],
    ...(p.plan ? [[s.badgeWord, [s.badgeSays(planOf(p.plan))]]] : []),
  ].filter(([, v]) => v.some((x) => x !== ""));
  $("[data-place-facts]").replaceChildren(...rows.flatMap(([k, v]) => [make("dt", { textContent: k }), make("dd", {}, ...v)]));
  drawStrip($("[data-place-strip]"), (p.shots || []).map((x) => `photos/${x}-s.webp`));
  const news = newsOf(p);
  $("[data-news]").hidden = !news.length;
  const said = news.map((n) => postCard(...n));
  if (LIVE) said.forEach((li, i) => { li.dataset.post = news[i][1].slice(1); meets.observe(li); });
  tens($("[data-news-list]"), said);
  drawTrail();
  // A real business gives its exact spot; a sample has only its area
  $$("[data-spot-link], [data-spot-way]").forEach((x) => (x.href = wayTo(LIVE ? p.at : p.spot?.at, `${p.area[1]}, ${DISTRICT[p.d].en}, Bangladesh`)));
  $("[data-place-like]").replaceChildren(likeButton(`p${p.id}`, "btn line like"));
  const ribbon = $("[data-place-save]");
  ribbon.setAttribute("aria-pressed", on);
  $("span", ribbon).textContent = on ? s.savedWord : s.saveWord;
  const box = $("[data-reviews]");
  if (LIVE) return drawSaid(p, mine, box);
  if (mine) {
    const drop = make("button", { type: "button", className: "plain", textContent: s.dropReview });
    drop.addEventListener("click", () => { delete reviews[p.id]; keep("reviews", reviews); drawPlace(); $("input", rating).focus(); });
    box.replaceChildren(make("p", { className: "sum" }, starRow(mine.stars), ` ${num(mine.stars)}`, make("span", { textContent: s.oneReview })), make("article", {}, make("h4", { textContent: mine.name || s.you }), starRow(mine.stars), ...(mine.text ? [make("p", { textContent: mine.text })] : []), drop));
  } else box.replaceChildren(make("p", { textContent: s.noReview }));
  rating.hidden = !!mine;
}
function showPlace(id) {
  tellMet();
  shownPlace = PLACES.find((p) => p.id === id);
  if (!shownPlace) return;
  rating.reset();
  $("[data-need]").textContent = "";
  drawPlace(true); // everything is written before it opens, so it is laid out only once
  if (!sheet.open) sheet.showModal();
  if (LIVE) { count("view"); getMore(shownPlace); }
  startTrail();
  drawTrail();
  sheet.scrollTop = 0;
  $("[data-place-name]").focus({ preventScroll: true });
}
// #place-3 in the address: the Back button of a phone closes the details, and the link can be sent
const placeInAddress = () => +(/^#place-(\d+)$/.exec(location.hash)?.[1] || 0);
// The pressed photo grows into the large one, and going back it shrinks to where it was
let small = null, carryRun = 0;
const page = () => [sheet, ...$$(".bar, .about", sheet)];
function carry(from, back) {
  const mine = ++carryRun, big = $("[data-place-photo]"), a = onScreen(from) && from.getBoundingClientRect(), z = big.getBoundingClientRect(), ms = back ? 280 : 360;
  const end = () => { $$(".carry").forEach((c) => c.remove()); sheet.classList.remove("flying"); big.style.visibility = ""; page().forEach((el) => el.getAnimations().forEach((x) => x.cancel())); };
  end();
  if (motion() === "none") return Promise.resolve(true);
  const run = (el, frames, o) => el.animate(back ? [...frames].reverse().map((f) => (f.offset ? { ...f, offset: 1 - f.offset } : f)) : frames, { duration: ms, easing: "cubic-bezier(.3, .1, .2, 1)", fill: "both", ...o }), all = [];
  if (a && onScreen(big)) {
    // Both show the same photo in another shape: the copy is as large as the big one and is cut to the shape of the small one
    const copy = make("img", { className: "carry", alt: "", src: from.currentSrc || from.src }), k = Math.max(a.width / z.width, a.height / z.height), [cutX, cutY] = [1 - a.width / (z.width * k), 1 - a.height / (z.height * k)].map((x) => `${x * 50}%`);
    Object.assign(copy.style, { left: `${z.x}px`, top: `${z.y}px`, width: `${z.width}px`, height: `${z.height}px` });
    sheet.append(copy);
    big.style.visibility = "hidden";
    all.push(run(copy, [{ transform: `translate(${a.x + a.width / 2 - z.x - z.width / 2}px, ${a.y + a.height / 2 - z.y - z.height / 2}px) scale(${k})`, clipPath: `inset(${cutY} ${cutX})` }, { transform: "none", clipPath: "inset(0% 0%)" }]));
    // First the ground of the page, then the words on it, so two texts never stand on each other. The ground is an element of its own:
    // when a background colour is moved instead, Chrome forgets to paint it afterwards
    const ground = make("div", { className: "carry ground" }), s = sheet.getBoundingClientRect();
    Object.assign(ground.style, { left: `${s.x}px`, top: `${s.y}px`, width: `${s.width}px`, height: `${s.height}px` });
    sheet.append(ground);
    sheet.classList.add("flying");
    all.push(run(ground, [{ opacity: 0 }, { opacity: 1, offset: 0.45 }, { opacity: 1 }]), ...$$(".bar, .about", sheet).map((el) => run(el, [{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }])));
  } else all.push(run(sheet, [{ transform: "translateY(100%)" }, { transform: "none" }], { easing: back ? "cubic-bezier(.7, .2, .9, .8)" : "cubic-bezier(.2, .8, .2, 1)" }));
  return Promise.all(all.map((x) => x.finished)).catch(() => {}).then(() => {
    if (mine !== carryRun) return false; // pressed again meanwhile
    if (back) sheet.close();
    end();
    return true;
  });
}
function openPlace(id, from) {
  history.pushState(null, "", `#place-${id}`);
  pushed = true;
  small = from;
  const big = $("[data-place-photo]");
  if (from) big.style.background = `url("${from.currentSrc}") center / cover`; // until the large file is there
  showPlace(id);
  carry(from);
}
function shutPlace(e) {
  if (!sheet.open) return;
  stopTrail(); // the phone need not look for the location while the page goes away
  if (motion() === "none" || e?.hasUAVisualTransition) { carryRun++; return sheet.close(); } // the swipe of the phone has moved it already
  carry(small, true);
}
function closePlace() {
  if (!placeInAddress()) return shutPlace();
  if (pushed) return history.back();
  history.replaceState(null, "", HASH[now.type]);
  shutPlace();
}
addEventListener("popstate", (e) => { const id = placeInAddress(); if (id) { if (sheet.open && shownPlace?.id === id) return; /* the account lay over it */ showPlace(id); if (!e.hasUAVisualTransition) carry(); } else { pushed = false; shutPlace(e); } });
sheet.addEventListener("cancel", (e) => { e.preventDefault(); closePlace(); });
sheet.addEventListener("click", (e) => { if (e.target === sheet) closePlace(); });
$("[data-place-shut]").addEventListener("click", closePlace);
$("[data-place-save]").addEventListener("click", (e) => { $(".save", cards.get(shownPlace.id)).click(); drawPlace(); if (saved.has(shownPlace.id)) work(e.currentTarget); });
// A choice makes the stars up to it jump one after the other; pressing the chosen one again, or Delete, takes it back
const pickStars = $(".pickstars", rating);
let hadStars = "";
const clearStars = () => { rating.elements.stars.forEach((x) => (x.checked = false)); hadStars = ""; };
pickStars.addEventListener("change", (e) => {
  hadStars = e.target.value;
  if (motion() !== "none") $$("svg", pickStars).slice(0, +e.target.value).forEach((x, i) => x.animate([{ transform: "scale(.6)" }, { transform: "scale(1.22)", offset: 0.55 }, { transform: "scale(1)" }], { duration: 420, delay: i * 40, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" }));
});
pickStars.addEventListener("click", (e) => {
  if (e.target.name === "stars" && e.detail && hadStars === e.target.value) clearStars(); // the arrow keys send a click too, without a press
});
rating.addEventListener("reset", () => (hadStars = ""));
pickStars.addEventListener("keydown", (e) => { if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); clearStars(); } });
rating.addEventListener("change", () => { $("[data-need]").textContent = ""; });
rating.addEventListener("submit", (e) => {
  e.preventDefault();
  const stars = +rating.elements.stars.value;
  if (!stars) { $("[data-need]").textContent = say().needStars; return $("input", rating).focus(); }
  if (LIVE) return sendReview(stars, rating.elements.text.value.trim());
  reviews[shownPlace.id] = { stars, text: rating.elements.text.value.trim(), name: me?.name || "" };
  keep("reviews", reviews);
  drawPlace();
  $("[data-reviews]").scrollIntoView({ block: "nearest" });
});

/* ---------- how far is it: the place and the visitor on one map, live while the details are open ---------- */

const trail = $("[data-trail]"), trailMap = $("[data-trail-map]"), part = (n) => $(`[data-trail-${n}]`);
let watching = null, waiting = 0, eyeNow = null, eyeRun = 0, cardsFrom = null;

const spotName = ({ town, near }) => `${near ? `${nameIn(near)}, ` : ""}${DISTRICT[town][lang]}`;
// The district and upazila in which a point of the earth lies
async function areaAt(at) {
  const xy = onMap(at);
  if (!shapes) await getShapes();
  const town = districtAt(...xy), j = town && (await mapFile(town));
  return town ? { town, near: j?.upazilas.find((u) => inShape(u[4], ...xy))?.slice(0, 2) } : null;
}

const trailSay = (t) => { if (part("say").textContent !== t) part("say").textContent = t; };
// A new place of the visitor. The cards are written again only when it makes a difference to them
function meet(who) {
  visitor = who;
  if (PRETEND || (cardsFrom && kmFrom(cardsFrom, who.at) <= 0.1)) return;
  const first = !cardsFrom;
  cardsFrom = who.at;
  if (first) drawPlaces(false); else PLACES.forEach(fillCard); // sorted anew only once, not under the hand of someone who walks
}
function stopTrail() {
  clearTimeout(waiting);
  if (watching !== null) geo.clearWatch(watching);
  watching = null;
  trail.classList.remove("live");
}
// The phone did not tell: why, and the button to try again
function askStart(why) {
  trailSay(why);
  part("ask").hidden = false;
}
function follow() {
  if (watching !== null) return;
  part("ask").hidden = true;
  if (!geo) return askStart(say().noPlace);
  if (!visitor) trailSay(say().looking);
  waiting = setTimeout(() => { if (!visitor || visitor.kept) askStart(say().allow); }, 7000); // the question may stand unanswered
  watching = geo.watchPosition(({ coords: { latitude: a, longitude: b, accuracy } }) => {
    clearTimeout(waiting);
    if (!inCountry([a, b])) { stopTrail(); if (!visitor || visitor.kept) askStart(say().outside); return; }
    const first = !visitor || visitor.kept;
    meet({ at: [a, b], acc: accuracy });
    trail.classList.add("live");
    part("ask").hidden = true;
    drawTrail(first);
  }, (e) => {
    if (visitor && !visitor.kept && e.code !== 1) return; // the signal is gone for a moment: the last place stays
    stopTrail();
    if (visitor) { visitor = fromKept(); drawTrail(); }
    askStart(e.code === 1 ? say().denied : say().noPlace);
  }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 });
}
// Opening a place: someone who has already said yes is not asked again
function startTrail() {
  stopTrail();
  eyeNow = null;
  trailSay("");
  const known = visitor && !visitor.kept;
  part("ask").hidden = !!known;
  $("span", part("ask")).textContent = say()[visitor?.kept ? "nowFrom" : "howFar"];
  if (known) follow(); else allowed().then((yes) => { if (yes && sheet.open) follow(); });
}

// moving: the map draws back from the place until the visitor is on it too
function drawTrail(moving = false) {
  if (!sheet.open || !shownPlace) return;
  const s = say(), w = trailMap.parentNode.clientWidth, h = Math.round(Math.min(w * 0.72, 330)), to = onMap(shownPlace.at), from = visitor && onMap(visitor.at), km = visitor && kmFrom(visitor.at, shownPlace.at);
  trailMap.setAttribute("viewBox", `0 0 ${w} ${h}`);
  // Room on every side for the pin, the names and the rings; never closer than about 1.5 km across
  const aim = from ? { x: (to[0] + from[0]) / 2, y: (to[1] + from[1]) / 2, s: Math.min((w - 110) / Math.abs(to[0] - from[0] || 0.001), (h - 116) / Math.abs(to[1] - from[1] || 0.001), w / 1.35) } : { x: to[0], y: to[1], s: w / 150 };
  part("km").hidden = !visitor;
  if (visitor) {
    const there = !visitor.kept && visitor.acc <= 100 && km <= 0.1;
    part("km").textContent = there ? s.arrived : distance(km);
    trailSay(PRETEND ? s.pretend : visitor.kept ? s.fromKept : there ? "" : visitor.acc > 1000 ? s.rough : s.straight);
  }
  part("you").textContent = visitor?.kept ? s.keptIs : s.youAre;
  ["me", "line", "blur", "ring", "ringname"].forEach((n) => part(n).toggleAttribute("hidden", !visitor));
  const mine = ++eyeRun, old = eyeNow;
  const put = (eye, done) => {
    eyeNow = eye;
    const at = ([x, y]) => [w / 2 + (x - eye.x) * eye.s, h / 2 + 12 + (y - eye.y) * eye.s], [px, py] = at(to), ground = part("ground");
    ground.setAttribute("transform", `translate(${w / 2 - eye.x * eye.s} ${h / 2 + 12 - eye.y * eye.s}) scale(${eye.s})`);
    ground.setAttribute("stroke-width", 1.6 / eye.s);
    $("[data-spot]").setAttribute("transform", `translate(${px} ${py})`);
    let mx, my;
    if (from) {
      [mx, my] = at(from);
      part("me").setAttribute("transform", `translate(${mx} ${my})`);
      Object.entries({ x1: mx, y1: my, x2: px, y2: py }).forEach(([k, v]) => part("line").setAttribute(k, v));
      const r = (visitor.acc / 1000) * PER_KM * eye.s;
      Object.entries({ cx: mx, cy: my, r: r > 12 ? r : 0 }).forEach(([k, v]) => part("blur").setAttribute(k, v));
      // One circle around the visitor with a round number of kilometres, to read the map by
      const ring = [200, 100, 50, 20, 10, 5, 2, 1, 0.5, 0.2].find((k) => k * PER_KM * eye.s < h * 0.4) || 0.1, size = ring * PER_KM * eye.s;
      Object.entries({ cx: mx, cy: my, r: size }).forEach(([k, v]) => part("ring").setAttribute(k, v));
      // the number stands on the side of the circle where the line does not pass, if it can be seen there
      const low = my + size + 4, high = my - size + 4, up = (py > my && high > 14) || low > h - 4;
      part("ringname").setAttribute("x", mx);
      part("ringname").setAttribute("y", up ? high : low);
      part("you").toggleAttribute("hidden", Math.hypot(px - mx, py - my) < 60);
      part("ringname").textContent = s.ring(ring);
    }
    part("towns").replaceChildren();
    if (!done) return;
    // District names where there is room for them
    const besideLine = (x, y) => { if (!from) return true; const dx = px - mx, dy = py - my, k = Math.min(1, Math.max(0, ((x - mx) * dx + (y - my) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - mx - dx * k, (y - my - dy * k) * 2) > 34; };
    const taken = [[px - 22, py - 50, px + 22, py + 6], ...(from ? [[mx - 34, my - 34, mx + 34, my + 14], [mx - 34, +part("ringname").getAttribute("y") - 14, mx + 34, +part("ringname").getAttribute("y") + 5]] : [])];
    part("towns").replaceChildren(...Object.entries(AT).map(([d, xy]) => [d, ...at(xy)]).filter(([, x, y]) => x > 0 && x < w && y > 0 && y < h).sort((a, b) => Math.hypot(a[1] - px, a[2] - py) - Math.hypot(b[1] - px, b[2] - py)).flatMap(([d, x, y]) => {
      const half = DISTRICT[d][lang].length * 3.6 + 4, b = [x - half, y - 17, x + half, y + 4];
      if (b[0] < 0 || b[2] > w || b[1] < 0 || b[3] > h || !besideLine(x, y - 7) || taken.some((t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1])) return [];
      taken.push(b);
      const name = svg("text", { x, y: y - 6, class: "town" });
      name.textContent = DISTRICT[d][lang];
      return [svg("circle", { class: "dot", cx: x, cy: y, r: 2.2 }), name];
    }));
  };
  if (!moving || !old || still.matches) return put(aim, true);
  const start = performance.now(), step = (t) => {
    if (mine !== eyeRun) return;
    const k = Math.min(1, Math.max(0, (t - start) / 1100)), e = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
    // zoom by steps of the same ratio, so that far and near feel the same
    put({ x: old.x + (aim.x - old.x) * e, y: old.y + (aim.y - old.y) * e, s: old.s * (aim.s / old.s) ** e }, k === 1);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
part("ask").addEventListener("click", follow);
sheet.addEventListener("close", stopTrail);
sheet.addEventListener("close", hush);
document.addEventListener("visibilitychange", () => { if (document.hidden) stopTrail(); else if (sheet.open && visitor && !visitor.kept) follow(); }); // no battery is spent on a page nobody sees
addEventListener("resize", () => drawTrail());

/* ---------- a food rises from the table, a hotel photo grows; then the places come ---------- */

const rise = $("[data-rise]"), lifted = $("[data-lifted]");
let lifting = [], source = null, risePushed = false;

// A place as a large photo that opens its details
function foundButton(p, ad, from) {
  const b = make("button", { type: "button" },
    make("span", { className: "shot" }, make("img", { decoding: "async", alt: "", width: 900, height: 675, ...picture(p.img, "(min-width: 1000px) 380px, 100vw") })),
    make("span", { className: "tag", textContent: tagText(ad) }),
    make("b", {}, ...named(p[lang], planOf(p.plan))),
    make("span", { textContent: `${p.area[lang === "bn" ? 0 : 1]}, ${DISTRICT[p.d][lang]}${from ? `, ${distance(kmFrom(from, p.at))}` : ""}` }),
    make("span", { className: "facts" }, rateTag(p), costTag(p)));
  b.addEventListener("click", () => openPlace(p.id, $("img", b)));
  return b;
}
function showTaste(t, from) {
  const plate = t.type === "restaurant", all = PLACES.filter((p) => p.likes.includes(t.id)), s = say();
  const { ads, list } = arrange(all, t.pick && [t.pick, ...all.filter((p) => p.plan === "max" && p !== t.pick)].slice(0, 2)); // the place of the week leads here too
  lifting.forEach((a) => a.cancel());
  lifting = [];
  source?.classList.remove("gone");
  source = from;
  rise.classList.toggle("night", !plate);
  lifted.src = plate ? `photos/plate-${t.id}.webp` : photo(shotOf(t));
  $("[data-rise-name]").textContent = t[lang];
  $("[data-rise-have]").textContent = plate ? s.have(num(list.length)) : s.haveStay(num(list.length));
  const found = list.map((p) => foundButton(p, ads.has(p.id)));
  tens($("[data-found]"), found);
  fillFeed($("[data-rise-news]"), list);
  if (!rise.open) rise.showModal();
  $("[data-rise-name]").focus({ preventScroll: true });
  rise.scrollTop = 0;
  if (!from || motion() === "none") return;

  // Where the food or the photo is now, and where it is going
  const box = $(plate ? "img" : ".way", from), a = box.getBoundingClientRect(), z = lifted.getBoundingClientRect();
  const size = plate ? (box.offsetWidth * (from.classList.contains("on") ? 1.12 : 1)) / z.width : Math.max(a.height / z.height, a.width / z.width);
  const cut = plate ? 0 : [1 - a.height / (z.height * size), 1 - a.width / (z.width * size)].map((x) => `${Math.max(0, x * 50)}%`).join(" "); // the two photos have different shapes
  const lean = plate ? ((((turn + bowls.indexOf(from) * step) % 360) + 540) % 360) - 180 : 0;
  const x = a.x + a.width / 2 - z.x - z.width / 2, y = a.y + a.height / 2 - z.y - z.height / 2;
  const at = (dx, dy, k, r, c) => ({ transform: `translate(${dx}px, ${dy}px) rotate(${r}deg) scale(${k})`, ...(plate ? {} : { clipPath: `inset(${c})` }) });
  from.classList.add("gone");
  const run = (el, frames, o) => el.animate(frames, { fill: "both", easing: "cubic-bezier(.3, .1, .2, 1)", ...o });
  lifting = [
    run(lifted, [at(x, y, size, lean, cut), { ...at(x, y - 26, size * 1.14, lean, cut), offset: 0.3 }, at(0, 0, 1, 0, "0% 0%")], { duration: 1000 }),
    run($("[data-cloth]"), [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 200, easing: "ease" }),
    ...$$(".bar, .up h2, .up p", rise).map((el) => run(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 350, delay: 750, easing: "ease" })),
    run($("[data-rise-news]"), [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 1100, easing: "ease" }),
    ...found.slice(0, FIRST).map((el, i) => run(el, [{ opacity: 0, transform: "translateY(90px)" }, { opacity: 1, transform: "none" }], { duration: 650, delay: 700 + Math.min(i, 4) * 130 })),
  ];
}
function lift(t, from) {
  history.pushState(null, "", `#see-${t.id}`);
  risePushed = true;
  showTaste(t, from);
}
// Going back, everything runs the other way: the plate lands on the table again
async function putBack() {
  if (!rise.open) return;
  const mine = lifting;
  if (mine.length && motion() !== "none") {
    rise.scrollTop = 0;
    mine.forEach((a) => { a.updatePlaybackRate(-2); a.play(); });
    await Promise.all(mine.map((a) => a.finished)).catch(() => {});
    if (mine !== lifting) return; // another one was lifted meanwhile
  }
  source?.classList.remove("gone");
  source = null;
  rise.close();
  mine.forEach((a) => a.cancel());
  lifting = [];
}
function closeRise() {
  if (risePushed) return history.back();
  history.replaceState(null, "", HASH[now.type]);
  putBack();
}
addEventListener("popstate", () => {
  const t = tasteInAddress();
  if (t) { if (!rise.open) showTaste(t); }
  else if (!placeInAddress()) { risePushed = false; putBack(); }
});
rise.addEventListener("cancel", (e) => { e.preventDefault(); closeRise(); });
$("[data-rise-shut]").addEventListener("click", closeRise);

/* ---------- the turning food table ---------- */

const feast = $("[data-feast]"), round = $("[data-round]"), FOODS = weekly("restaurant");
const step = 360 / FOODS.length;
const bowls = FOODS.map((t, i) => {
  const b = make("button", { type: "button", className: "bowl" }, make("img", { loading: "lazy", src: `photos/plate-${t.id}.webp`, alt: "", width: 520, height: 520, draggable: false }));
  b.style.setProperty("--a", `${i * step}deg`);
  b.addEventListener("click", () => {
    touched = true;
    lift(t, b);
  });
  return b;
});
const dishes = FOODS.map((t) => {
  const pick = make("button", { type: "button", className: "pickof", hidden: !t.pick });
  pick.addEventListener("click", () => openPlace(t.pick.id));
  return make("div", {}, make("h3"), pick);
});
round.append(...bowls);
$("[data-menu]").append(...dishes);
if (matchMedia("(hover: hover)").matches) feast.classList.add("hovers"); // on a phone "hover" stays after a touch
let front = 0, turn = 0, goal = 0, speed = 0, drag = null, touched = false, frame = 0, last = 0, tableSeen = false;
bowls[0].classList.add("on");
dishes[0].classList.add("on");

function drawTable() {
  FOODS.forEach((t, i) => {
    bowls[i].setAttribute("aria-label", say().seeFood(t[lang]));
    dishes[i].firstChild.textContent = t[lang];
    dishes[i].lastChild.replaceChildren(...pickLines(t.pick));
  });
}
function paintTable() {
  round.style.transform = `rotate(${turn}deg)`;
  const n = FOODS.length, to = ((Math.round(-turn / step) % n) + n) % n;
  if (to === front) return;
  [bowls, dishes].forEach((l) => { l[front].classList.remove("on"); l[to].classList.add("on"); });
  front = to;
}
// The goal is always a whole step, so a plate always stops in the same place.
// The pull is worked out from the time passed, so a slow phone gets there just as soon as a fast one
function turning(t) {
  frame = 0;
  if (!drag) {
    const dt = Math.min(0.1, last ? (t - last) / 1000 : 0.016), far = turn - goal, pull = (speed + 7 * far) * dt, less = Math.exp(-7 * dt);
    last = t;
    turn = goal + (far + pull) * less;
    speed = (speed - 7 * pull) * less;
    if (motion() === "none" || Math.abs(goal - turn) < 0.05) { turn = goal; speed = 0; }
  }
  paintTable();
  if (!drag && turn !== goal) runTable(); else last = 0;
}
function runTable() { frame ||= requestAnimationFrame(turning); }
const turnBy = (k) => { goal = (Math.round(goal / step) - k) * step; runTable(); };

// Tab brings each plate to the front; a mouse press must not, or the plate would run away from it
bowls.forEach((b, i) => b.addEventListener("focus", () => {
  if (!b.matches(":focus-visible")) return;
  const n = FOODS.length;
  touched = true;
  turnBy((((i - Math.round(-goal / step)) % n) + n + n / 2) % n - n / 2);
}));
const angle = (e) => {
  const r = round.parentElement.getBoundingClientRect();
  return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI;
};
round.addEventListener("dragstart", (e) => e.preventDefault());
round.addEventListener("pointerdown", (e) => {
  if (e.button) return;
  drag = { id: e.pointerId, last: angle(e), x: e.clientX, y: e.clientY, from: Math.round(turn / step), moved: false };
});
addEventListener("pointermove", (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.moved) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return;
    drag.moved = touched = true;
    drag.last = angle(e);
    round.classList.add("held"); // from here on it is a turn, not a press
    round.setPointerCapture(e.pointerId);
  }
  const a = angle(e);
  turn += ((a - drag.last + 540) % 360) - 180;
  drag.last = a;
  runTable();
});
const drop = (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  if (drag.moved) {
    // Even a short pull brings the next plate to the front; a long one goes as far as it was pulled
    const pulled = turn / step - drag.from;
    goal = (drag.from + (Math.abs(pulled) < 0.05 ? 0 : Math.sign(pulled) * Math.max(1, Math.round(Math.abs(pulled))))) * step;
    speed = 0;
  }
  drag = null;
  runTable();
  setTimeout(() => round.classList.remove("held"), 50);
};
addEventListener("pointerup", drop);
addEventListener("pointercancel", drop);
// Until somebody touches it, the table turns by itself while it is in view
new IntersectionObserver(([x]) => (tableSeen = x.isIntersecting), { threshold: 0.2 }).observe(round.parentElement);
setInterval(() => { if (!touched && tableSeen && !document.hidden && motion() !== "none" && !drag && !$(".hovers .bowl:hover, .bowl:focus-visible", document)) turnBy(1); }, 3800);

/* ---------- kinds of hotel: photos that lie over each other ---------- */

const stays = $("[data-stays]"), STAYS = weekly("hotel");
const sheets = STAYS.map((t, i) => {
  const b = make("button", { type: "button", className: "sheet" }, make("span", { className: "way" }, make("img", { loading: "lazy", src: photo(shotOf(t)), alt: "", width: 1000, height: 625, draggable: false })), make("b"), make("span", { className: "pickof" }), make("i"));
  b.style.setProperty("--i", i);
  b.style.setProperty("--part", t.pick ? 0.5 : t.part);
  b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { staysTouched = true; openSheet(i); } });
  b.addEventListener("click", (e) => {
    staysTouched = true;
    if (e.detail && i !== sheetOpen) return openSheet(i); // a covered photo opens first
    lift(t, b);
  });
  b.addEventListener("focus", () => { if (b.matches(":focus-visible")) { staysTouched = true; openSheet(i); } });
  return b;
});
$("[data-sheets]").append(...sheets);
let sheetOpen = 0, staysTouched = false, staysSeen = false, sheetWay = 1;
openSheet(0);

function drawStays() {
  STAYS.forEach((t, i) => {
    sheets[i].children[1].textContent = t[lang];
    $(".pickof", sheets[i]).replaceChildren(...pickLines(t.pick));
    $("i", sheets[i]).textContent = say().seeHotels;
  });
}
function openSheet(to) {
  sheetOpen = to;
  sheets.forEach((b, i) => { b.classList.toggle("on", i === to); b.classList.toggle("after", i > to); });
}
// Until somebody touches them, the next one opens by itself while they are in view
new IntersectionObserver(([x]) => (staysSeen = x.isIntersecting), { threshold: 0.4 }).observe($("[data-sheets]"));
setInterval(() => {
  if (staysTouched || !staysSeen || document.hidden || motion() === "none") return;
  if (!sheets[sheetOpen + sheetWay]) sheetWay = -sheetWay;
  openSheet(sheetOpen + sheetWay);
}, 3200);

/* ---------- the map: a point travels to the chosen district ---------- */

const hero = $("[data-hero]"), country = $("[data-country]"), mapBox = $("[data-map-box]"), map = $("[data-map]"), route = $(".route", map), going = $(".going", map), pin = $(".pin", map);
const svg = (tag, attrs) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
const dots = Object.fromEntries(Object.entries(AT).map(([slug, [x, y]]) => {
  const g = svg("g", { transform: `translate(${x} ${y})` }), c = svg("circle", { class: "dot", r: 2.4 });
  c.style.animationDelay = `${Math.round(Math.hypot(x - AT.dhaka[0], y - AT.dhaka[1]) * 2.4) + 500}ms`; // they appear outwards from Dhaka
  g.append(c);
  $("[data-dots]").append(g);
  return [slug, c];
}));
// Where each name stands beside its dot, in the order of AT: s = begins there, e = ends there, m = its middle is there.
// Worked out once so that no name covers another one or a dot. A new district name needs a new place here
const NAME_AT = {
  bn: "m0,-5.5 m0,11.6 m0,-5.5 m-15,-5.5 m7.4,11.6 s3.6,3.1 m-8.3,-5.5 s3.6,3.1 s3.6,3.1 e-3.6,8 s3.6,3.1 s3.6,-1.9 e-3.6,3.1 s3.6,3.1 m0,-5.5 e-3.6,3.1 m3.2,11.6 e-3.6,3.1 m0,-5.5 s3.6,3.1 s3.6,3.1 m0,11.6 m0,11.6 m6.1,11.6 m0,11.6 s3.6,3.1 m6.6,11.6 m0,-5.5 s3.6,3.1 m-5.3,11.6 s3.6,3.1 s3.6,0.6 m-16.7,11.6 e-3.6,3.1 s3.6,3.1 m0,-5.5 s3.6,3.1 m0,-5.5 e-3.6,5.6 s3.6,3.1 s3.6,3.1 m0,-5.5 s3.6,3.1 e-3.6,3.1 s3.6,3.1 s3.6,3.1 e-3.6,3.1 m0,11.6 s3.6,3.1 m0,11.6 m0,-5.5 e-3.6,5.6 s3.6,3.1 m0,-5.5 e-3.6,3.1 m0,11.6 s3.6,3.1 m-19.2,-5.5 s3.6,3.1 s3.6,3.1 s3.6,3.1 s3.6,3.1 s3.6,3.1 m0,-5.5",
  en: "m-6,-4.4 m0,10.8 m0,-4.4 e-3.6,1.2 m7.4,10.8 s3.6,3.2 m-9.1,-4.4 s3.6,3.2 s3.6,3.2 e-3.6,5.2 s3.6,3.2 e-3.6,3.2 e-3.6,3.2 s3.6,3.2 s3.6,3.2 m0,-4.4 e-3.6,1.2 e-3.6,3.2 m0,-4.4 e-3.6,3.2 s3.6,3.2 s3.6,3.2 m0,-4.4 m6.7,10.8 m-6.7,10.8 s3.6,3.2 s3.6,3.2 s3.6,3.2 e-3.6,3.2 m-6,10.8 s3.6,3.2 s3.6,3.2 m-15.5,10.8 m0,10.8 s3.6,3.2 m0,10.8 s3.6,3.2 e-3.6,3.2 e-3.6,3.2 s3.6,3.2 e-3.6,3.2 s3.6,3.2 s3.6,3.2 e-3.6,3.2 s3.6,3.2 s3.6,3.2 s3.6,3.2 m0,10.8 s3.6,3.2 e-3.6,5.2 m0,-4.4 e-3.6,3.2 e-3.6,3.2 m0,-4.4 e-3.6,3.2 e-3.6,3.2 s3.6,3.2 m-13.5,-4.4 s3.6,3.2 s3.6,3.2 s3.6,3.2 s3.6,3.2 s3.6,3.2 s3.6,3.2",
};
const names = Object.fromEntries(Object.keys(AT).map((slug) => { const e = svg("text", { "data-town": slug }); $("[data-names]").append(e); return [slug, e]; }));
function drawNames() {
  const spots = NAME_AT[lang].split(" ");
  Object.entries(AT).forEach(([slug, [x, y]], i) => {
    const [dx, dy] = spots[i].slice(1).split(",").map(Number), e = names[slug];
    e.setAttribute("x", x + dx);
    e.setAttribute("y", y + dy);
    e.setAttribute("text-anchor", { s: "start", e: "end", m: "middle" }[spots[i][0]]);
    e.textContent = DISTRICT[slug][lang];
  });
}
const lightTown = (slug, on) => [dots, names].forEach((l) => l[slug].classList.toggle("on", on));
let town = "dhaka", trip = 0, touring = true, tourOn = false, mapSeen = false;

function drawMap() {
  const start = !now.type;
  hero.classList.toggle("start", start);
  country.hidden = !start;
  if (start && mapSeen) tour();
}
function arrive() {
  going.classList.remove("go");
  lightTown(town, true);
  pin.setAttribute("transform", `translate(${AT[town]})`);
  pin.classList.remove("away", "go");
  pin.getBoundingClientRect(); // starts the drop again
  pin.classList.add("go");
}
// Done when the point is there, or never if another trip takes its place
const travel = (slug) => new Promise((done) => {
  if (slug === town) return done();
  const mine = ++trip, [x0, y0] = AT[town], [x, y] = AT[slug];
  lightTown(town, false);
  town = slug;
  const bend = x > x0 ? 0.22 : -0.22; // always upwards
  route.setAttribute("d", `M${x0} ${y0}Q${(x0 + x) / 2 + (y - y0) * bend} ${(y0 + y) / 2 - (x - x0) * bend} ${x} ${y}`);
  if (motion() === "none") { route.style.strokeDashoffset = 0; arrive(); return done(); }
  pin.classList.add("away");
  going.classList.add("go");
  const { spots, long: length } = evenly([[x0, y0], ...curve([x0, y0], [(x0 + x) / 2 + (y - y0) * bend, (y0 + y) / 2 - (x - x0) * bend], [x, y], 40)], 60);
  const time = Math.min(1700, 600 + length * 3.2);
  let began;
  const drive = (t) => {
    if (mine !== trip) return;
    began ??= t;
    const k = mapSeen && !now.type ? Math.min(1, (t - began) / time) : 1, e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2, f = e * 60, i = Math.min(59, Math.floor(f)), [a, b] = [spots[i], spots[i + 1]]; // nobody sees it: it is there at once
    route.style.strokeDashoffset = 1 - e;
    going.setAttribute("transform", `translate(${a[0] + (b[0] - a[0]) * (f - i)} ${a[1] + (b[1] - a[1]) * (f - i)})`);
    if (k < 1) return requestAnimationFrame(drive);
    arrive();
    done();
  };
  requestAnimationFrame(drive);
});
// Until somebody presses the map, the point goes round the country while the map is on screen
async function tour() {
  if (tourOn) return;
  tourOn = true;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), stops = ["coxs-bazar", "sylhet", "rajshahi", "khulna", "bandarban", "rangpur", "dhaka"];
  await wait(2300);
  while (touring && mapSeen && !now.type && motion() !== "none") {
    await travel(stops[(stops.indexOf(town) + 1) % stops.length]);
    await wait(1500);
  }
  tourOn = false;
}
pin.setAttribute("transform", `translate(${AT.dhaka})`);
new IntersectionObserver(([x]) => {
  mapSeen = x.isIntersecting;
  if (mapSeen) { country.classList.remove("wait"); tour(); }
}, { threshold: 0.2 }).observe(map);
/* ---------- the map comes closer: one district as a map of its own, then one upazila, then one village ---------- */

// map/<district>.json: line (its shape), upazilas [bn, en, x, y, shape], villages [bn, en, x, y, number of the upazila], in the units of
// the map drawing; bn or en is "" when only the other name is known. map/districts.json: a rough shape of all 64, to know where a press lands
const files = {};
const mapFile = (name) => (files[name] ||= fetch(`map/${name}.json`).then((a) => { if (!a.ok) throw Error(a.status); return a.json(); }).catch(() => { delete files[name]; return null; }));
let shapes = null;
const getShapes = () => mapFile("districts").then((j) => (shapes = j));
map.addEventListener("pointerdown", getShapes);
const pen = make("canvas").getContext("2d");
const inShape = (shape, x, y) => pen.isPointInPath(new Path2D(shape), x, y);
// The district under a finger; just beside the border the nearest one is taken
function districtAt(x, y) {
  const hit = shapes && Object.keys(shapes).find((d) => inShape(shapes[d], x, y));
  if (hit) return hit;
  const [near, far] = Object.entries(AT).map(([d, [a, b]]) => [d, Math.hypot(a - x, b - y)]).sort((a, b) => a[1] - b[1])[0];
  return far > (shapes ? 25 : 40) ? "" : near;
}

const land = $("[data-land]"), landMap = $("[data-land-map]"), landView = $("[data-land-view]"), landPin = $("[data-land-pin]"), landNear = $("[data-land-near]"), landHere = $("[data-land-here]"), landBody = $("[data-land-body]"), landUps = $("[data-land-ups]");
const eye = { s: 1, x: 0, y: 0 }; // how large the map is drawn, and where its corner stands on the screen
const spot = { town: "", up: -1, village: -1 }; // where the map stands now
let landData = null, landRun = 0, flight = 0, leaving = false, labels = [];
$("[data-land-coast]").setAttribute("d", $("#outline").getAttribute("d"));
$("[data-land-towns]").setAttribute("d", Object.values(AT).map(([x, y]) => `M${x} ${y}h0`).join(""));

// In the address: #at-bhola is a district, #at-bhola-3 its upazila with that number, #at-bhola-v12 its village with that number
const landAddress = ({ town, up = -1, village = -1 }) => `#at-${town}${village >= 0 ? `-v${village}` : up >= 0 ? `-${up}` : ""}`;
function landInAddress() {
  const [, town, v, n] = /^#at-([a-z-]+?)(?:-(v?)(\d+))?$/.exec(location.hash) || [];
  return AT[town] ? { town, up: n && !v ? +n : -1, village: v ? +n : -1 } : null;
}
const nameIn = (x) => x[lang === "bn" ? 0 : 1] || x[0] || x[1];

const look = (s, x, y) => { Object.assign(eye, { s, x, y }); landView.setAttribute("transform", `translate(${x} ${y}) scale(${s})`); };
// The part of the screen the map can be seen in: under the bar and above the list on a phone, beside the list on a computer
const room = () => { const w = landMap.clientWidth, h = landMap.clientHeight, top = $(".bar", land).offsetHeight, wide = w >= 1000; return { w: wide ? w / 2 : w, top, h: (wide ? h : landHere.offsetTop) - top }; };
const placeOf = () => (spot.village >= 0 ? landData.villages[spot.village].slice(2, 4) : spot.up >= 0 ? landData.upazilas[spot.up].slice(2, 4) : AT[spot.town]);
// What has to fit into it: the shape of the district or the upazila, or the land around a village
function aim() {
  const [x, y] = placeOf();
  // as far around a village as its sixth neighbour, 7 to 20 km
  const near = spot.village < 0 ? 0 : Math.min(18, Math.max(6, landData.villages.map((v) => Math.hypot(v[2] - x, v[3] - y)).sort((a, b) => a - b)[6] + 1 || 0));
  const shape = spot.village >= 0 ? null : spot.up >= 0 ? landUps.children[spot.up] : landBody.getAttribute("d") ? landBody : null;
  const b = shape ? shape.getBBox() : spot.village >= 0 ? { x: x - near, y: y - near, width: 2 * near, height: 2 * near } : { x: x - 30, y: y - 30, width: 60, height: 60 };
  const { w, h, top } = room();
  return { at: [b.x + b.width / 2, b.y + b.height / 2], s: Math.min((w - 40) / b.width, (h - 40) / b.height), x: w / 2, y: top + h / 2 };
}
const onPage = () => { const m = map.getScreenCTM(); return map.getBoundingClientRect().width ? { s: m.a, x: m.e, y: m.f } : null; };
// Moves until the point `at` of the map stands at x, y of the screen. True when it arrived, false when another movement took over
function fly({ at: [ax, ay], ...to }, time, dip = 0) {
  const mine = ++flight, from = { s: eye.s, x: eye.x + ax * eye.s, y: eye.y + ay * eye.s };
  const at = (e) => {
    const s = from.s * (to.s / from.s) ** e * (1 - dip * Math.sin(Math.PI * e));
    look(s, from.x + (to.x - from.x) * e - ax * s, from.y + (to.y - from.y) * e - ay * s);
  };
  if (!time) { at(1); return Promise.resolve(true); }
  return new Promise((done) => {
    let began;
    const go = (t) => {
      if (mine !== flight) return done(false);
      began ??= t;
      const k = Math.min(1, (t - began) / time);
      at(k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2);
      if (k < 1) requestAnimationFrame(go); else done(true);
    };
    requestAnimationFrame(go);
  });
}
// A district is written in the language of the page only. Closer by, a name that is known only in the other language comes after the rest
const villagesOf = (up) => {
  const n = lang === "bn" ? 0 : 1, all = (landData?.villages || []).map((v, i) => ({ v, i })).filter(({ v }) => up < 0 || v[4] === up), own = all.filter(({ v }) => v[n]);
  return up < 0 && spot.village < 0 ? own : [...own, ...all.filter(({ v }) => !v[n])];
};
const noNames = () => { labels = []; landNear.replaceChildren(); landPin.classList.add("away"); };
// The names come up when the map stands still, each only where it has room: the upazilas and some villages of a district,
// all that fit of an upazila, the neighbours of a village
function settle() {
  noNames();
  if (!landData) return;
  const { w, h, top } = room(), { up, village } = spot, close = up >= 0 || village >= 0, [mx, my] = placeOf(), out = [];
  const on = ([a, b]) => [eye.x + a * eye.s, eye.y + b * eye.s], family = getComputedStyle(land).fontFamily, taken = [];
  const free = (b, gap) => b[0] > 6 && b[2] < w - 6 && b[1] > top + 4 && b[3] < top + h - 4 && !taken.some((t) => b[0] - gap < t[2] && b[2] + gap > t[0] && b[1] - gap < t[3] && b[3] + gap > t[1]);
  const wide = (text, font) => { pen.font = `${font} ${family}`; return pen.measureText(text).width; };
  const write = (text, x, y, cls) => { const e = svg("text", { x, y, class: cls }); e.textContent = text; out.push(e); };
  if (village >= 0) {
    const [x, y] = on([mx, my]);
    landPin.setAttribute("transform", `translate(${x} ${y})`);
    landPin.classList.remove("away", "go");
    landPin.getBoundingClientRect();
    landPin.classList.add("go");
    taken.push([x - 20, y - 48, x + 20, y + 6]);
  }
  if (!close) landData.upazilas.forEach((u) => {
    const [x, y] = on([u[2], u[3]]), half = wide(nameIn(u), "600 16px") / 2, b = [x - half, y - 11, x + half, y + 9];
    if (free(b, 3)) { taken.push(b); write(nameIn(u), x, y + 6, "up"); }
  });
  let list = villagesOf(up).filter(({ i }) => i !== village);
  if (up >= 0 && !list.length) write(nameIn(landData.upazilas[up]), ...on([mx, my]), "up");
  if (village >= 0) list = list.sort((a, b) => Math.hypot(a.v[2] - mx, a.v[3] - my) - Math.hypot(b.v[2] - mx, b.v[3] - my));
  const most = close ? 60 : w < 700 ? 24 : 48, gap = close ? 4 : 5;
  for (const { v, i } of list) {
    if (labels.length === most) break;
    const [x, y] = on([v[2], v[3]]), long = wide(nameIn(v), "400 14px");
    const at = [[x + 7, y - 9, 0], [x - 7 - long, y - 9, 0], [x - long / 2, y + 5, 1], [x - long / 2, y - 24, 1]].map(([a, b, mid]) => ({ b: [mid ? a : Math.min(a, x - 3), b, mid ? a + long : Math.max(a + long, x + 3), b + 19], a, y: b + 14 })).find((q) => free(q.b, gap) && free([x - 3, y - 3, x + 3, y + 3], 2));
    if (!at) continue;
    taken.push(at.b, [x - 3, y - 3, x + 3, y + 3]);
    labels.push({ i, box: at.b });
    out.push(svg("circle", { cx: x, cy: y, r: 2.6 }));
    write(nameIn(v), at.a, at.y, "village");
  }
  landNear.replaceChildren(...out);
}
// The shape of the district and its upazilas
function drawOwn() {
  landBody.setAttribute("d", landData?.line || shapes?.[spot.town] || "");
  if (landUps.dataset.town !== spot.town || !landUps.children.length) landUps.replaceChildren(...(landData?.upazilas || []).map((u) => svg("path", { d: u[4] })));
  landUps.dataset.town = landData ? spot.town : "";
  [...landUps.children].forEach((e, i) => e.classList.toggle("on", i === spot.up));
}
function drawLand() {
  const { town, up, village } = spot, far = up >= 0 || village >= 0, from = toEarth(placeOf()), km = (p) => kmFrom(from, p.at), s = say();
  const inside = (p) => (village >= 0 ? km(p) <= 5 : p.d === town && (up < 0 || inShape(landData.upazilas[up][4], ...onMap(p.at))));
  const here = PLACES.filter(inside), kind = (list) => list.filter((p) => !want || p.type === want), mine = kind(here), name = DISTRICT[town][lang];
  $("[data-land-name]").textContent = village >= 0 ? nameIn(landData.villages[village]) : up >= 0 ? nameIn(landData.upazilas[up]) : name;
  $("[data-land-in]").textContent = village >= 0 ? `${nameIn(landData.upazilas[landData.villages[village][4]])}, ${name}` : up >= 0 ? name : "";
  land.classList.toggle("open", !want); // nothing chosen yet: both buttons ask
  $$("[data-want]", land).forEach((b) => {
    const n = here.filter((p) => p.type === b.dataset.want).length;
    b.textContent = s.typeCount(b.dataset.want, num(n));
    b.classList.toggle("zero", !n);
    b.setAttribute("aria-pressed", b.dataset.want === want);
  });
  $("[data-land-have]").textContent = mine.length ? "" : s.nothingHere(want, !far);
  const { ads, list } = mine.length ? arrange(mine) : { ads: new Set(), list: kind(PLACES).sort((a, b) => km(a) - km(b)).slice(0, 4) };
  tens($("[data-land-found]"), list.map((p) => foundButton(p, ads.has(p.id), (far || !mine.length) && from)));
}
function drawVillages() {
  const { up, village } = spot, mine = villagesOf(up);
  $("[data-land-villages]").hidden = village >= 0 || !mine.length;
  tens($("[data-land-list]"), mine.map(({ v, i }) => {
    const b = make("button", { type: "button", textContent: nameIn(v) });
    b.addEventListener("click", () => goLand({ town: spot.town, village: i }));
    return b;
  }));
}
const comeUp = (els, delay) => still.matches || els.slice(0, 5).forEach((el, i) => el.animate([{ opacity: 0, transform: "translateY(60px)" }, { opacity: 1, transform: "none" }], { duration: 550, delay: delay + i * 110, easing: "cubic-bezier(.2, .7, .2, 1)", fill: "backwards" }));
async function showLand({ town, up = -1, village = -1 }, fromPage) {
  const mine = ++landRun, calm = still.matches, first = !land.open, other = first || town !== spot.town;
  touring = leaving = false;
  if (first) land.showModal();
  land.scrollTop = 0;
  noNames();
  const load = Promise.all([mapFile(town), shapes || getShapes()]);
  if (up >= 0 || village >= 0) {
    const [j] = await load; // the names and numbers are in the file
    if (mine !== landRun) return;
    landData = j;
    if (!j?.upazilas[up] ) up = -1;
    if (!j?.villages[village]) village = -1;
  } else if (other) landData = null;
  Object.assign(spot, { town, up, village });
  drawOwn();
  drawLand();
  drawVillages();
  $("[data-land-name]").focus({ preventScroll: true });
  const start = first && fromPage && onPage();
  if (start) {
    look(start.s, start.x, start.y);
    mapBox.classList.add("gone");
    if (!calm) {
      $("[data-land-cloth]").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease" });
      landHere.animate([{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 750, delay: 550, easing: "cubic-bezier(.2, .7, .2, 1)", fill: "backwards" });
      $(".bar", land).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 500, fill: "backwards" });
    }
  }
  if (!calm && (start || !first)) comeUp([...$("[data-land-found]").children], start ? 950 : 250);
  land.classList.add("alone"); // the rest of the country steps back
  const time = calm || (first && !start) ? 0 : first ? 1300 : 900, ready = async () => {
    const [j] = await load;
    if (mine !== landRun) return false;
    landData = j;
    drawOwn();
    drawVillages();
    return true;
  };
  if (!time && !landData) { // no flight: the map waits for its file and stands right at once
    if (!start) fly(aim(), 0);
    if (!(await ready())) return;
  }
  const flown = fly(aim(), time, first || !other ? 0 : 0.28);
  if (!landData && !(await ready())) return;
  if (!(await flown) || mine !== landRun) return;
  if (!time) return settle();
  await fly(aim(), calm ? 0 : 250); // the exact shape may be a little larger than the rough one
  if (mine === landRun) settle();
}
// Going back, the names go first and the map shrinks into its place on the page
async function leaveLand() {
  if (!land.open || leaving) return;
  landRun++;
  const to = onPage(), slug = spot.town;
  leaving = true;
  noNames();
  if (to && !still.matches) {
    land.scrollTop = 0;
    land.classList.remove("alone");
    const o = { duration: 700, easing: "ease-in-out", fill: "forwards" }, [x, y] = AT[slug], fade = [{ opacity: 1 }, { opacity: 0 }];
    const out = [landHere.animate([{ transform: "none" }, { transform: "translateY(100%)" }], o), $("[data-land-cloth]").animate(fade, o), $(".bar", land).animate(fade, { ...o, duration: 250 })];
    const arrived = await fly({ at: [x, y], s: to.s, x: to.x + x * to.s, y: to.y + y * to.s }, 750);
    if (arrived) land.close();
    out.forEach((a) => a.cancel());
    if (!arrived) return; // opened again meanwhile
  } else { flight++; land.close(); }
  land.classList.remove("alone");
  mapBox.classList.remove("gone");
  // the pin on the page now stands on the district that was looked at
  trip++;
  lightTown(town, false);
  town = slug;
  route.setAttribute("d", "");
  arrive();
}
// Every step closer is a step in the history, so the way back goes village, upazila, district, country
function goLand(to, fromPage) {
  history.pushState({ in: true }, "", landAddress(to));
  showLand(to, fromPage);
}
function closeLand() {
  if (history.state?.in) return history.back();
  // opened by a link: there is no earlier step, so one is made
  const { town, up, village } = spot, to = village >= 0 ? { town, up: landData.villages[village][4] } : up >= 0 ? { town } : null;
  history.replaceState(null, "", to ? landAddress(to) : HASH[now.type]);
  if (to) showLand(to); else leaveLand();
}
map.addEventListener("click", (e) => {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(map.getScreenCTM().inverse()), slug = e.target.dataset.town || districtAt(p.x, p.y); // a name counts as its district
  if (slug) goLand({ town: slug }, true);
});
addEventListener("popstate", () => {
  const to = landInAddress();
  if (to) { if (!land.open || leaving || landAddress(to) !== landAddress(spot)) showLand(to); }
  else if (!placeInAddress()) leaveLand();
});
land.addEventListener("cancel", (e) => { e.preventDefault(); closeLand(); });
$("[data-land-shut]").addEventListener("click", closeLand);
// On the closer map a name opens its village, a field its upazila, and what lies outside another district
landMap.addEventListener("click", (e) => {
  if (leaving) return;
  const { clientX: a, clientY: b } = e, x = (a - eye.x) / eye.s, y = (b - eye.y) / eye.s, { town, up, village } = spot;
  const [name] = labels.map(({ i, box: q }) => [i, Math.hypot(Math.max(q[0] - a, 0, a - q[2]), Math.max(q[1] - b, 0, b - q[3]))]).filter((q) => q[1] < 10).sort((q, z) => q[1] - z[1]);
  if (name) return goLand({ town, village: name[0] });
  const field = landData ? landData.upazilas.findIndex((u) => inShape(u[4], x, y)) : -1;
  if (field >= 0) { if (field !== up || village >= 0) goLand({ town, up: field }); return; }
  const slug = districtAt(x, y);
  if (!slug || slug === town) return;
  history.replaceState(history.state, "", landAddress({ town: slug }));
  showLand({ town: slug });
});
$$("[data-want]", land).forEach((b) => b.addEventListener("click", () => {
  want = want === b.dataset.want ? "" : b.dataset.want;
  drawLand();
  comeUp([...$("[data-land-found]").children], 0);
}));
addEventListener("resize", () => { if (land.open && !leaving && spot.town) fly(aim(), 0).then(settle); }); // not while an upazila from the address still waits for its map

/* ---------- the radar: what is around the visitor ---------- */

const scan = $("[data-scan]"), sweep = $("[data-sweep]"), scanAsk = $("[data-scan-ask]"), TURN = 2600;
let scanPushed = false, scanRun = 0, whirl = null;

const bearing = ([a, b], [c, d]) => (Math.atan2((d - b) * Math.cos((a * Math.PI) / 180), c - a) * 180) / Math.PI; // 0 is north, clockwise
const tell = (t) => { $("[data-scan-say]").textContent = t; };
function spin(on) {
  whirl?.cancel();
  whirl = on && !still.matches ? sweep.animate([{ transform: "rotate(0deg)", opacity: 1 }, { transform: "rotate(360deg)", opacity: 1 }], { duration: TURN, iterations: Infinity }) : null;
}
function clearScan() {
  ["ask", "wider", "now", "keep", "reach", "note", "me"].forEach((n) => ($(`[data-scan-${n}]`).hidden = true));
  $("[data-blips]").replaceChildren();
  $("[data-scan-list]").replaceChildren();
}
// Without a location there is nothing to look around: the reason, and the button to try again
function askSpot(why, again = true) {
  spin(false);
  clearScan();
  tell(why);
  scanAsk.hidden = !again;
}
// Before a choice it shows all within 20 km. For one kind it looks close by first, and up to 20 km when there is too little: three places are enough for a start. After that only
// the district of the visitor, on request: nobody eats at the other end of the country
const FAR = 20, REACH = [5, 10, FAR];
// The names come up when the beam passes over them
function showAround(here, area, wide) {
  const from = area && spotName(area), town = area && DISTRICT[area.town][lang];
  const type = now.type, s = say(), all = PLACES.filter((p) => !type || p.type === type).map((p) => ({ p, km: kmFrom(here, p.at), turn: (bearing(here, p.at) + 360) % 360 })).sort((a, b) => a.km - b.km);
  const inTown = all.filter((x) => x.p.d === area?.town), count = (r) => all.filter((x) => x.km <= r).length, near = count(FAR);
  const reach = wide || (near && type ? REACH.find((r) => count(r) >= Math.min(3, near)) : FAR), list = reach === "town" ? inTown : all.slice(0, count(reach));
  const next = reach === "town" ? null : REACH.find((r) => count(r) > list.length) || (inTown.some((x) => !list.includes(x)) ? "town" : null), had = wide ? $$("[data-scan-list] li").length : 0;
  const far = reach !== "town" ? reach : Math.max(1, list[Math.min(FIRST, list.length) - 1].km), size = $("[data-radar]").clientWidth / 2, taken = [[size - 14, size - 14, size + 14, size + 14], [size - 32, size * 2 - 32, size + 32, size * 2]];
  const me = $("[data-scan-me]"); // the middle is the visitor
  me.textContent = visitor.kept ? s.keptIs : s.youAre;
  me.hidden = false;
  taken.push([size - me.offsetWidth / 2, size + 14, size + me.offsetWidth / 2, size + 38]);
  $("[data-scan-reach]").hidden = reach === "town";
  $("[data-scan-reach]").textContent = reach !== "town" ? s.reach(reach) : "";
  const beam = whirl ? ((whirl.currentTime % TURN) / TURN) * 360 : 0, wait = (x) => (((x.turn - beam + 360) % 360) / 360) * TURN;
  const free = (b) => b[0] >= 0 && b[1] >= 0 && b[2] <= size * 2 && b[3] <= size * 2 && !taken.some((t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]);
  const pen = make("canvas").getContext("2d");
  pen.font = `600 15.2px ${getComputedStyle(scan).fontFamily}`;
  const dots = list.slice(0, FIRST).map((x) => {
    // near ones get more room than far ones; two in one spot step apart
    let r = size * (0.2 + 0.72 * Math.sqrt(x.km / far)), a = (x.turn * Math.PI) / 180, px, py, step = 0;
    do { px = size + Math.sin(a) * r; py = size - Math.cos(a) * r; a += 0.28; } while (!free([px - 13, py - 13, px + 13, py + 13]) && ++step < 22);
    taken.push([px - 13, py - 13, px + 13, py + 13]);
    return { ...x, px, py };
  });
  $("[data-blips]").replaceChildren(...dots.map((x, i) => {
    const e = make("b", { textContent: num(i + 1) });
    e.style.cssText = `left:${x.px}px;top:${x.py}px`;
    const w = Math.ceil(pen.measureText(x.p[lang]).width) + 6, spot = [[17, -12, "0 -50%"], [-17 - w, -12, "0 -50%"], [-w / 2, 15, "0 0"], [-w / 2, -39, "0 0"]].find(([dx, dy]) => free([x.px + dx, x.py + dy, x.px + dx + w, x.py + dy + 24]));
    if (spot) {
      const [dx, dy] = spot, name = make("span", { textContent: x.p[lang] });
      taken.push([x.px + dx, x.py + dy, x.px + dx + w, x.py + dy + 24]);
      name.style.cssText = `left:${dx + 13}px;top:${dy + 13}px;width:${w}px`;
      e.append(name);
    }
    if (whirl) e.animate([{ opacity: 0, transform: "translate(-50%, -50%) scale(.2)" }, { opacity: 1, transform: "translate(-50%, -50%) scale(1.25)", offset: 0.6 }, { opacity: 1, transform: "translate(-50%, -50%) scale(1)" }], { duration: 420, delay: wait(x), easing: "ease-out", fill: "backwards" });
    return e;
  }));
  tens($("[data-scan-list]"), list.map((x, i) => {
    const b = make("button", { type: "button" }, make("img", { decoding: "async", alt: "", width: 72, height: 72, ...picture(x.p.img, "72px") }),
      make("span", {}, make("b", { textContent: `${num(i + 1)}. ${x.p[lang]}` }), make("span", { textContent: `${type ? "" : `${s.aKind[x.p.type]}, `}${x.p.area[lang === "bn" ? 0 : 1]}, ${DISTRICT[x.p.d][lang]}` }), make("span", { className: "far", textContent: x.km < 1 ? s.close1 : s.km(num(Math.round(x.km))) })));
    b.addEventListener("click", () => openPlace(x.p.id));
    const li = make("li", {}, b);
    if (whirl && i < FIRST && i >= had) li.animate([{ opacity: 0, transform: "translateX(24px)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: wait(x), easing: "ease-out", fill: "backwards" });
    return li;
  }));
  $("[data-scan-note]").hidden = false;
  const rough = visitor.kept && !PRETEND ? ` ${s.fromKept}` : PRETEND ? ` ${s.pretend}` : visitor?.acc > 5000 ? ` ${s.roughSpot(Math.round(visitor.acc / 1000))}` : "";
  tell((!list.length ? s.noneNear(type, from, next ? "" : town) : reach !== "town" ? s.inReach(num(list.length), type, from, reach) : s.around2(num(list.length), type, town)) + rough);
  $("[data-scan-now]").hidden = !visitor.kept;
  $("[data-scan-keep]").hidden = visitor.kept || (kept && kmFrom(kept.at, here) < 0.2);
  const more = $("[data-scan-wider]");
  more.hidden = !next;
  more.textContent = !next ? "" : next === "town" ? s.inDistrict(town) : s.wider(next);
  more.onclick = () => {
    scanRun++;
    spin(true);
    scan.scrollTo({ top: 0, behavior: motion() === "none" ? "instant" : "smooth" });
    $("[data-scan-name]").focus({ preventScroll: true });
    showAround(here, area, next);
  };
  // one full turn after the last look, the beam goes out
  const mine = scanRun, last = whirl;
  if (last) setTimeout(() => { if (mine === scanRun && whirl === last) { sweep.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500 }).finished.then(() => { if (whirl === last) spin(false); }).catch(() => {}); } }, TURN + 400);
}
async function lookAround(again) {
  const mine = ++scanRun, began = performance.now();
  clearScan();
  spin(true);
  scan.scrollTop = 0;
  // the beam is seen for a moment even when the place is known at once
  const ready = (spot, area) => setTimeout(() => { if (mine === scanRun && scan.open) showAround(spot, area); }, still.matches ? 0 : Math.max(0, 1100 - (performance.now() - began)));
  const saved = () => { visitor = fromKept(); ready(kept.at, kept); };
  const no = (why) => { if (mine === scanRun && scan.open) if (kept && !again) saved(); else askSpot(why); };
  if (kept && !again && !(await allowed())) return mine === scanRun && saved();
  if (!geo) return no(say().noPlace);
  tell(say().looking);
  const slow = setTimeout(() => { if (mine === scanRun) { askSpot(say().allow); spin(true); } }, 7000); // the question may stand unanswered
  geo.getCurrentPosition(async ({ coords: { latitude: a, longitude: b, accuracy } }) => {
    clearTimeout(slow);
    if (mine !== scanRun) return;
    if (!inCountry([a, b])) return no(say().outside);
    scanAsk.hidden = true;
    const at = [a, b];
    meet({ at, acc: accuracy });
    // The name of the area shows from where it looks; the search does not wait long for it
    const asked = areaAt(at).catch(() => null), area = await Promise.race([asked, new Promise((ok) => setTimeout(ok, 1500))]);
    if (mine !== scanRun) return;
    ready(at, area);
    if (!area) asked.then((a) => a && ready(at, a)); // on a slow line the district comes later, and with it its button
  }, (e) => { clearTimeout(slow); no(e.code === 1 ? say().denied : say().noPlace); }, { timeout: 12000, maximumAge: again ? 0 : 120000 }); // the second time a new one, not what the phone still remembers
}
function openScan() {
  $("[data-scan-name]").textContent = say().around(now.type);
  if (!scan.open) comeOver(scan);
  $("[data-scan-name]").focus({ preventScroll: true });
  lookAround();
}
function leaveScan() {
  if (!scan.open) return;
  scanRun++;
  spin(false);
  scan.close();
}
function closeScan() {
  if (scanPushed) return history.back();
  history.replaceState(null, "", HASH[now.type]);
  leaveScan();
}
for (const b of $$("[data-scan-open]")) b.addEventListener("click", () => { stepAside(ask); history.pushState(null, "", now.type ? `#near-${now.type}s` : "#near-all"); scanPushed = true; openScan(); });
addEventListener("popstate", () => {
  if (scanInAddress()) { if (!scan.open) openScan(); }
  else if (!placeInAddress()) { scanPushed = false; leaveScan(); }
});
scan.addEventListener("cancel", (e) => { e.preventDefault(); closeScan(); });
$("[data-scan-shut]").addEventListener("click", closeScan);
for (const b of [scanAsk, $("[data-scan-now]")]) b.addEventListener("click", () => { $("[data-scan-name]").focus({ preventScroll: true }); lookAround(true); });
$("[data-scan-keep]").addEventListener("click", async (e) => {
  const b = e.currentTarget;
  await work(b, keepSpot(visitor));
  b.hidden = !!kept;
});

/* ---------- my own saved location ---------- */

async function keepSpot({ at, acc }) {
  const area = await areaAt(at).catch(() => null);
  if (!area) return false;
  kept = { at: at.map((n) => +n.toFixed(5)), acc: Math.round(acc), ...area };
  keep("spot", kept);
}
function drawMySpot(why = "") {
  const s = say(), part = (n) => $(`[data-myspot-${n}]`);
  part("name").hidden = !kept;
  if (kept) $("span", part("name")).textContent = spotName(kept);
  part("why").textContent = me?.role === "business" ? s.myWhyOwner : s.myWhy;
  part("say").textContent = why;
  $("span", part("keep")).textContent = s[kept ? "myMove" : "myKeep"];
  part("drop").hidden = !kept;
  part("drop").textContent = s.drop;
}
$("[data-myspot-keep]").addEventListener("click", (e) => {
  if (!geo) return drawMySpot(say().noPlace);
  drawMySpot();
  let why = PRETEND ? say().pretend : "";
  const asked = new Promise((ok) => geo.getCurrentPosition(async ({ coords: { latitude: a, longitude: b, accuracy } }) => {
    if (!inCountry([a, b])) { why = say().outside; return ok(false); }
    const did = await keepSpot({ at: [a, b], acc: accuracy });
    if (did === false) why = say().noPlace; else meet({ at: [a, b], acc: accuracy });
    ok(did);
  }, (e) => { why = e.code === 1 ? say().denied : say().noPlace; ok(false); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }));
  work(e.currentTarget, asked);
  asked.then(() => drawMySpot(why));
});
function dropSpot() {
  kept = null;
  keep("spot", null);
  if (!visitor?.kept) return;
  visitor = cardsFrom = null;
  drawPlaces(false);
}
$("[data-myspot-drop]").addEventListener("click", () => { dropSpot(); drawMySpot(); $("[data-myspot-keep]").focus({ preventScroll: true }); });
// Allowed in the settings of the browser meanwhile: it starts by itself
navigator.permissions?.query({ name: "geolocation" }).then((p) => p.addEventListener("change", () => { if (p.state === "granted" && scan.open && !scanAsk.hidden) lookAround(true); })).catch(() => {});

/* ---------- glass ---------- */

// liquid-glass.js draws it: bending, ripples, the drop in the phone menu. Only what floats over the page is glass; here: what ripples
LiquidGlass.set({ ripple: ".dock, .lg.back, .plus" });
// The menu shows what is open: the food table while it is in view, or the saved places
let atTable = false;
const markMenu = () => { for (const [to, on] of [["saved", now.saved], ["table", atTable && !now.saved]]) $$(`[data-go=${to}]`).forEach((a) => (on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"))); };
new IntersectionObserver(([x]) => { atTable = x.isIntersecting; markMenu(); }, { rootMargin: "-45% 0px -45% 0px" }).observe($("[data-feast]"));

// The plus of an owner steps aside while the page is read downwards, so it never lies on the words; back up, or at the end, it is there again
let boxAt = 0;
box.addEventListener("scroll", () => {
  const y = box.scrollTop, down = y > boxAt + 4, up = y < boxAt - 4;
  if (down || up || y < 8) boxAt = y;
  if (y < 8 || up || y + box.clientHeight > box.scrollHeight - 40) fan.classList.remove("aside"); else if (down) fan.classList.add("aside");
}, { passive: true });
fan.addEventListener("focusin", () => fan.classList.remove("aside"));

/* ---------- header and menu get smaller while scrolling down ---------- */

let wasAt = scrollY, turnedAt = scrollY, lowest = Infinity;
new ResizeObserver(() => (lowest = document.documentElement.scrollHeight - innerHeight)).observe(document.body); // measuring in the middle of a scroll would hold it up
addEventListener("scroll", () => {
  const y = Math.max(0, Math.min(scrollY, lowest)), root = document.documentElement.classList; // without the bounce at the ends
  if ((y > wasAt) !== (wasAt > turnedAt)) turnedAt = wasAt; // the finger turned round here
  wasAt = y;
  if (y < 64 || y < turnedAt - 14) root.remove("small");
  else if (y > turnedAt + 28) root.add("small");
}, { passive: true });
// Whoever goes through them with a keyboard sees them whole
document.addEventListener("focusin", (e) => { if (e.target.closest(".top, .dock") && e.target.matches(":focus-visible")) document.documentElement.classList.remove("small"); });

new IntersectionObserver(([x]) => (heroSeen = x.isIntersecting)).observe(hero);
// There is always one orange button to see. While that of the page is out of sight, the search in the menu is it
const mains = new Set(), mainSeen = new IntersectionObserver((list) => {
  list.forEach((x) => mains[x.isIntersecting ? "add" : "delete"](x.target));
  document.documentElement.classList.toggle("lead", !mains.size);
}, { rootMargin: "-64px 0px -70px" });
["[data-find] .seek", "[data-clear]"].forEach((q) => mainSeen.observe($(q)));
// The second photo waits until the page itself is there and the first one has been looked at
if (!navigator.connection?.saveData) { const soon = () => setTimeout(turnBack, 2000); if (document.readyState === "complete") soon(); else addEventListener("load", soon); }

/* ---------- the real site: what goes to the server and comes back ---------- */

// Every answer that changes something brings the account as it is now. A no comes in both languages: said; field: which box it is about
// The way for a file that takes long: it says how much has gone
const haul = (to, file, step) => new Promise((ok, no) => { const r = new XMLHttpRequest(); r.open("POST", to); r.upload.onprogress = (e) => step((100 * e.loaded) / e.total); r.onload = () => ok(new Response(r.responseText, { status: r.status })); r.onerror = no; r.send(file); });
async function send(what, body, step) {
  const raw = body instanceof Blob, lost = Object.assign(new Error("offline"), { said: { bn: SAY.bn.offline, en: SAY.en.offline } });
  let r, v;
  try { r = await (step ? haul(`/api/${what}`, body, step) : fetch(`/api/${what}`, body === undefined ? {} : { method: "POST", ...(!raw && { headers: { "content-type": "application/json" } }), body: raw ? body : JSON.stringify(body) })); v = await r.json(); } catch { throw lost; }
  if (r.ok) { if ("me" in v) setMe(v.me); return v; }
  if (r.status === 401 && v.field === "login") { setMe(null); if (box.open) landOn("login", 1); else openAccount("login"); }
  if (v.field === "confirm" && !box.open) openAccount("mine"); // the code from the mail comes first
  throw Object.assign(new Error(what), { said: v.error ? { bn: v.error[0], en: v.error[1] } : lost.said, field: v.field });
}
const asFile = (url) => new Blob([Uint8Array.from(atob(url.split(",")[1]), (x) => x.charCodeAt(0))], { type: "image/jpeg" });
const fill = (set, list) => { set.clear(); for (const x of list || []) set.add(x); };
function setMe(to) {
  me = to;
  if (me) { me.posts ??= []; me.bills ??= []; } else SAID = null;
  reviews = me?.reviews ?? {};
  fill(likes, me?.likes);
  fill(saved, (me ? me.saved : recall("saved", [])).filter((id) => PLACES.some((p) => p.id === id)));
  $$("[data-like]").forEach((b) => b.setAttribute("aria-pressed", likes.has(b.dataset.like)));
  drawSaved();
  if (now.saved) drawPlaces(false); else PLACES.forEach(fillCard);
  drawAccount();
  drawPlace();
}
// What was saved before signing in comes along
async function welcome() {
  const ids = recall("saved", []);
  if (!ids.length) return;
  await send("save", { ids, on: true }).catch(() => {});
  localStorage.removeItem("kothay-saved");
  await send("me").catch(() => {});
}

/* The forms */
const loginForm = $("[data-panel=login]"), ticked = new Set(); // ticked: what the business is good for
$("[data-login-open]").addEventListener("click", () => openAccount("login"));
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = loginForm.elements, go = $(".btn", loginForm), tell = $("[data-login-say]");
  tell.textContent = "";
  go.disabled = true;
  try { await send("login", { email: f.email.value, password: f.password.value, proof: await proofOf("login") }); } catch (x) { proofAgain("login"); tell.textContent = x.said[lang]; shake(f.password); return f.password.focus(); } finally { go.disabled = false; }
  loginForm.reset();
  landOn("mine", 1);
  welcome();
});
function sayWrong(field, said, free = []) {
  const e = form.elements[field], where = $(`[data-wrong="${field}"]`, form) || $("[data-wrong=all]", form);
  where.replaceChildren(make("p", { textContent: said }));
  if (!e?.matches) return where.scrollIntoView({ block: "center" });
  e.setAttribute("aria-invalid", "true");
  shake(e);
  e.focus();
}
async function askName(field) {
  const t = field.value.trim();
  if (!t || field.matches(":disabled")) return;
  const got = await send(`free?t=${encodeURIComponent(t)}`).catch(() => null);
  if (got?.taken && field.value.trim() === t) checkName(field, field.name === "name" ? got.free : []);
}
// The kinds of food in the words that the owner typed: nobody has to choose them again
const KIND_OF = { biryani: "kacchi tehari morog chickenbiryani borhani", bangla: "khichuri bhorta ilish fishrice kalabhuna", kabab: "shik grill tandoori naan chaap haleem", seafood: "prawn rupchanda crab loitta koral", chinese: "noodles friedrice soup chillichicken wonton", fast: "burger fries friedchicken sandwich shawarma pasta pizza fuchka chotpoti", cafe: "coffee coldcoffee tea cake waffle", sweet: "roshogolla doi pitha icecream jilapi" };
const tastesIn = (foods) => Object.keys(KIND_OF).filter((k) => { const t = TASTES.find((x) => x.id === k), names = wordsIn(t.bn, t.en); return foods.some((f) => KIND_OF[k].split(" ").includes(dishOf(f)) || wordsIn(f).every((w) => closest(w, names) < 2)); });
function drawLive(owner, editing) {
  const s = say(), f = form.elements, type = f.kind.value, shop = $("[data-live-shop]"), join = $("[data-live-join]"), state = $("[data-state]");
  join.hidden = join.disabled = !!me;
  shop.hidden = false;
  shop.disabled = kind !== "business";
  const known = editing && owner; // the price and the kinds wait until the account is there: opening it stays short
  $("[data-more-part]").hidden = !known;
  $("[data-tastes-part]").hidden = !known && type !== "hotel";
  f.kind.disabled = known && me.status === "approved";
  $("[data-tastes]").replaceChildren(...TASTES.filter((t) => t.type === type).map((t) => { const i = make("input", { type: "checkbox", checked: ticked.has(t.id) }); i.addEventListener("change", () => ticked[i.checked ? "add" : "delete"](t.id)); return make("label", {}, i, make("span", { textContent: t[lang] })); }));
  $("[data-code]").textContent = codeNow;
  $("[data-code-mail]").hidden = !codeMailed;
  for (const e of $$("[data-confirm-to], [data-code-to]")) e.textContent = me?.email ?? "";
  if (!me && (panel === "login" || panel === "form")) askProof(panel === "form" ? "join" : "login");
  // What the business waits for
  const is = owner && me.spot && (me.status !== "approved" ? me.status : me.warned ? "warned" : me.asks ? "asks" : !me.price ? "fill" : "");
  state.hidden = !is;
  if (is) { $("[data-state-title]").textContent = s.states[is][0]; $("[data-state-say]").textContent = [is === "rejected" && me.note, is === "warned" ? me.warned[lang === "bn" ? 0 : 1] : s.states[is][1]].filter(Boolean).join(" "); $("[data-state-edit]").hidden = !["rejected", "fill"].includes(is); }
  $("[data-answer]").hidden = !owner || me.status !== "approved";
  if (owner) $("[data-answer]").href = inLang(`/place/${me.slug}#reviews`);
}
function fillLive() {
  const f = form.elements;
  fill(ticked, me.tastes);
  f.phone.value = me.phone || "";
  f.price.value = me.price || "";
  drawAccount();
}
async function sendForm(f, name, shop) {
  const go = $("[data-form-go]"), isNew = !me, foods = foodsIn(f.foods.value), type = me?.status === "approved" ? me.kind : f.kind.value, owner = me?.role === "business";
  const v = { role: kind, name, ...(kind === "business" && { shop, kind: type, foods, phone: f.phone.value, tastes: owner || type === "hotel" ? [...ticked] : tastesIn(foods), price: digitsIn(f.price.value) }), ...(isNew && { email: f.email.value, password: f.password.value, agree: f.agree.checked }) };
  clearWrong();
  go.disabled = true;
  try { const got = await send(isNew ? "join" : "profile", isNew ? { ...v, proof: await proofOf("join") } : v); codeNow = got.code || ""; codeMailed = false; } catch (x) { if (isNew) proofAgain("join"); return sayWrong(x.field, x.said[lang]); } finally { go.disabled = false; }
  if (isNew) { form.reset(); landOn("code", 1); return welcome(); }
  toMine();
}
const digitsIn = (t) => t.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d)).replace(/[\s,৳]/g, "");
function toMine() {
  landOn("mine", 1); // or the code from the mail, while that is still missing
  if (me.role === "business" && !me.spot && !me.confirm) openAccount("spot");
}
$("[data-code-ok]").addEventListener("click", () => { codeNow = ""; toMine(); });
$("[data-code-copy]").addEventListener("click", async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText(codeNow); b.textContent = say().copied; } catch { b.textContent = say().copyBy; } });
/* The code that was sent to the email */
const confirmForm = $("[data-panel=confirm]"), confirmSay = $("[data-confirm-say]");
confirmForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const go = $(".btn", confirmForm), code = confirmForm.elements.code;
  confirmSay.textContent = "";
  go.disabled = true;
  try { codeNow = (await send("confirm", { code: code.value })).code || ""; codeMailed = !!codeNow; } catch (x) { confirmSay.textContent = x.said[lang]; shake(code); return code.focus(); } finally { go.disabled = false; }
  confirmForm.reset();
  if (codeNow) return landOn("code", 1); // the recovery code, on the page and in the mailbox
  toMine();
});
$("[data-confirm-again]").addEventListener("click", async (e) => {
  const b = e.currentTarget;
  b.disabled = true;
  try { await send("confirm/again", {}); confirmSay.textContent = say().sentAgain; } catch (x) { confirmSay.textContent = x.said[lang]; } finally { b.disabled = false; }
});
/* Is it a person? Cloudflare Turnstile looks, and shows itself only when it is not sure. It is fetched when a form needs it. LIVE.guard: its key; without one nobody asks */
const proofs = {}; // for each form: its number at Cloudflare, and the token once it is there
let proofFile = null;
const proofScript = () => (proofFile ??= new Promise((ok, no) => {
  const s = make("script", { src: "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", async: true });
  s.onload = () => self.turnstile.ready(ok);
  s.onerror = () => { proofFile = null; s.remove(); no(); };
  document.head.append(s);
}));
async function askProof(which) {
  if (!LIVE.guard || proofs[which]) return;
  const p = (proofs[which] = { token: "", wait: [] }), where = $(`[data-proof=${which}]`);
  const got = (token) => { p.token = token; if (token) p.wait.splice(0).forEach((ok) => ok(token)); };
  try { await proofScript(); } catch { delete proofs[which]; return; }
  where.hidden = false;
  p.id = self.turnstile.render(where, { sitekey: LIVE.guard, action: which, theme: "light", appearance: "interaction-only", "response-field": false, callback: got, "expired-callback": () => { got(""); self.turnstile.reset(p.id); }, "error-callback": () => { got(""); return true; } });
}
// Pressed before Cloudflare is ready: a short wait, longer while a person has something to tick there
const proofOf = (which) => { if (!LIVE.guard) return; askProof(which); const p = proofs[which]; return p.token || new Promise((ok) => { p.wait.push(ok); setTimeout(ok, 12000, ""); }); };
const proofAgain = (which) => { const p = proofs[which]; if (p?.id) { p.token = ""; self.turnstile.reset(p.id); } }; // a token counts once
// Nothing is paid on the site yet: the choice is written down for the admin
async function wish() {
  const plan = planOf(wanted), go = $("[data-plan-go]");
  go.disabled = true;
  try { await send("plan", { plan: wanted, months: term }); } catch { return shake(go); } finally { go.disabled = false; }
  $("[data-paid-badge]").setAttribute("href", `#i-${plan.badge}`);
  $("[data-paid-say]").textContent = say().wishSay(plan.name, say().termOf(term));
  landOn("paid", 2);
}
async function getNumbers() {
  if (SAID) runStats();
  const n = await send("numbers").catch(() => null), key = JSON.stringify(n);
  if (!n || SAID?.key === key || !box.open || panel !== "mine" || !me?.spot) return;
  TAPS = n.taps;
  PEAK = n.hour;
  RANK = n.rank ? [n.rank[0] ?? n.rank[1], n.rank[1]] : [null, null];
  for (const x of n.posts) Object.assign(me.posts.find((p) => p.id === x.id) || {}, x);
  SAID = { key, stars: n.stars, count: n.count, list: n.reviews.map(([at, stars]) => ({ at, stars })) };
  drawStats();
  drawFared();
  drawReport();
  runStats();
}

/* One place: what the list does not hold */
const count = (kind, more) => { fetch("/api/hit", { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ id: shownPlace.id, kind, ...more }) }).catch(() => {}); };
// Which posts of the place were on the screen: told once, when it is left
const met = new Set(), meets = new IntersectionObserver((all) => { for (const e of all) if (e.isIntersecting) { met.add(+e.target.dataset.post); meets.unobserve(e.target); } }, { threshold: 0.5 });
function tellMet() { if (met.size) count("posts", { posts: [...met] }); met.clear(); }
if (LIVE) { sheet.addEventListener("close", tellMet); addEventListener("pagehide", tellMet); document.addEventListener("visibilitychange", () => { if (document.hidden) tellMet(); }); }
async function getMore(p) {
  const got = await send(`place?id=${p.id}`).catch(() => null);
  if (!got) return;
  p.more = got;
  p.rate = got.rate; p.n = got.n;
  written.delete(p.id);
  fillCard(p);
  if (shownPlace === p) drawPlace();
}
function drawSaid(p, mine, into) {
  const s = say(), others = (p.more?.reviews || []).filter((r) => !r.mine), one = (r, name, ...more) => make("article", {}, make("h4", { textContent: name }), starRow(r.stars), ...(r.text ? [make("p", { textContent: r.text })] : []), ...(r.reply ? [make("p", { className: "saidby", textContent: s.answered }), make("p", { textContent: r.reply })] : []), ...more), list = [];
  if (mine) {
    const drop = make("button", { type: "button", className: "plain", textContent: s.dropReview });
    drop.addEventListener("click", async () => { try { await send("review/drop", { id: p.id }); } catch { return shake(drop); } delete reviews[p.id]; await getMore(p); $("input", rating).focus(); });
    list.push(one(mine, me.name, ...(mine.hidden ? [make("p", { className: "saidby", textContent: s.hiddenSay(mine.hidden) })] : [...(mine.held ? [make("p", { className: "saidby", textContent: s.heldSay })] : []), drop])));
  }
  list.push(...others.map((r) => one(r, r.name)));
  into.replaceChildren(...(p.n ? [make("p", { className: "sum" }, starRow(p.rate), ` ${num(p.rate)}`, make("span", { textContent: s.reviewCount(num(p.n)) }))] : mine ? [] : [make("p", { textContent: me?.role === "business" ? s.noneYet : s.noReview })]));
  const rest = make("div");
  into.append(rest);
  if (list.length) tens(rest, list);
  rating.hidden = !!mine || me?.role === "business";
  const { call, chat } = p.more || {}, [a, b] = [$("[data-place-call]"), $("[data-place-chat]")];
  a.hidden = !call; b.hidden = !chat;
  $("span", a).textContent = s.callIt;
  if (call) a.href = `tel:+${call}`;
  if (chat) b.href = `https://wa.me/${chat}`;
  $("[data-place-tell]").hidden = false;
  $("[data-place-tell]").href = inLang(`/place/${p.slug}`);
}
$("[data-place-call]").addEventListener("click", () => count("call"));
$("[data-place-chat]").addEventListener("click", () => count("chat"));
async function sendReview(stars, text) {
  if (!me) return openAccount("ask");
  const p = shownPlace, go = $(".btn", rating);
  go.disabled = true;
  try { const { held } = await send("review", { id: p.id, stars, text }); reviews[p.id] = { stars, text, held, hidden: "" }; } catch (x) { return ($("[data-need]").textContent = x.said[lang]); } finally { go.disabled = false; }
  await getMore(p);
  drawPlace();
  $("[data-reviews]").scrollIntoView({ block: "nearest" });
}
function startLive() {
  for (const e of $$("[data-t=demo], [data-t=samplePlace], [data-t=statsNote], [data-t=payDemo], [data-t=paidDemo]")) e.remove();
  for (const e of $$("[data-live-only]")) e.hidden = false;
  if (!PLACES.length) { // the first days: whoever comes is asked to add a place, there is nothing to filter
    for (const l of ["bn", "en"]) Object.assign(SAY[l], SAY[l].firstOnes);
    $("[data-clear]").hidden = true;
    $("[data-first]").hidden = false;
    $("[data-first]").addEventListener("click", () => openAccount(me ? "mine" : "ask"));
    drawPlaces(false);
  }
  sayAddress();
  if (new URLSearchParams(location.search).has("account")) { history.replaceState(null, "", inLang("/") + location.hash); openAccount(me ? "mine" : "ask"); }
  // The site as an app on the phone. Browsers that can do it say so; on an iPhone people have to do it by hand
  navigator.serviceWorker?.register("/sw.js").catch(() => {});
  const get = $("[data-install]"), how = $("[data-install-say]"), iphone = /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone;
  let ask = null;
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); ask = e; get.hidden = false; });
  addEventListener("appinstalled", () => (get.hidden = true));
  get.hidden = !iphone;
  get.addEventListener("click", async () => {
    if (!ask) return (how.textContent = say().installByHand);
    ask.prompt();
    if ((await ask.userChoice).outcome === "accepted") get.hidden = true;
    ask = null;
  });
  // Brought back by the Back button from somewhere else: the account may be another one by now
  addEventListener("pageshow", (e) => { if (e.persisted) send("me").catch(() => {}); });
}

/* ---------- start ---------- */

now.type = fromAddress();
drawAll();
drawHero();
if (tasteInAddress()) showTaste(tasteInAddress());
if (landInAddress()) showLand(landInAddress());
if (scanInAddress()) openScan();
// The first photo behind each choice is fetched while nothing else happens, so the change is not empty
addEventListener("load", () => { if (!navigator.connection?.saveData) setTimeout(() => { getShapes(); ["restaurant", "hotel"].forEach((t) => { if (t !== now.type) Object.assign(new Image(), picture(WAYS[t].shots[0], "100vw")); }); }, 1500); });
if (placeInAddress()) showPlace(placeInAddress());
if (LIVE) startLive();
setInterval(() => PLACES.forEach(fillCard), 60000); // open or closed can change while the page is open
