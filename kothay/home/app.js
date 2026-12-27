"use strict";

/* ---------- things you will want to change ---------- */

// The name of the site. Every place that shows it takes it from here
const BRAND = { bn: "কোথায়", en: "Kothay" };

// Not real yet: put your own address here
const CONTACT = { email: "hello@example.com" };

// "Low price" means up to this much: one person's meal, or one night
const LOW = { restaurant: 250, hotel: 3000 };

// Made-up places, shown as samples. h: opening hours in 24-hour time; 26 means 2 at night. No h: always open
const PLACES = [
  { id: 1, type: "restaurant", bn: "নবান্ন হাঁড়ি", en: "Nabanno Hari", d: "dhaka", area: ["ধানমন্ডি", "Dhanmondi"], price: 320, rate: 4.6, h: [11, 23], likes: ["biryani", "bangla"], img: "nabanno" },
  { id: 2, type: "hotel", bn: "নীল মোহনা রিসোর্ট", en: "Neel Mohona Resort", d: "coxs-bazar", area: ["কলাতলী", "Kolatoli"], price: 4500, rate: 4.7, likes: ["sea", "pool", "family"], img: "mohona" },
  { id: 3, type: "restaurant", bn: "ঝাউতলা সি-ফুড", en: "Jhautola Seafood", d: "coxs-bazar", area: ["কলাতলী", "Kolatoli"], price: 450, rate: 4.4, h: [12, 24], likes: ["seafood"], img: "jhautola" },
  { id: 4, type: "hotel", bn: "মেঘছায়া কটেজ", en: "Meghchhaya Cottage", d: "rangamati", area: ["সাজেক", "Sajek"], price: 3500, rate: 4.5, likes: ["hill", "family"], img: "megh" },
  { id: 5, type: "restaurant", bn: "কফি ও কাগজ", en: "Coffee O Kagoj", d: "dhaka", area: ["বনানী", "Banani"], price: 250, rate: 4.3, h: [8, 22], likes: ["cafe", "sweet"], img: "kagoj" },
  { id: 6, type: "hotel", bn: "সবুজ টিলা লজ", en: "Sobuj Tila Lodge", d: "sylhet", area: ["আম্বরখানা", "Amberkhana"], price: 2800, rate: 4.4, likes: ["hill"], img: "tila" },
  { id: 7, type: "restaurant", bn: "লাল চুলা কাবাব ঘর", en: "Lal Chula Kabab Ghor", d: "dhaka", area: ["লালবাগ", "Lalbagh"], price: 280, rate: 4.5, h: [16, 26], likes: ["kabab", "biryani"], img: "chula" },
  { id: 8, type: "hotel", bn: "গ্র্যান্ড বকুল", en: "Grand Bokul", d: "dhaka", area: ["বনানী", "Banani"], price: 6500, rate: 4.6, likes: ["pool", "family"], img: "bokul" },
  { id: 9, type: "restaurant", bn: "উইক অ্যান্ড নুডলস", en: "Wok and Noodles", d: "chattogram", area: ["জিইসি মোড়", "GEC Circle"], price: 380, rate: 4.2, h: [12, 23], likes: ["chinese"], img: "wok" },
  { id: 10, type: "hotel", bn: "বন্দর ভিউ হোটেল", en: "Bondor View Hotel", d: "chattogram", area: ["আগ্রাবাদ", "Agrabad"], price: 5200, rate: 4.3, likes: ["family"], img: "bondor" },
  { id: 11, type: "restaurant", bn: "মাটির থালা", en: "Matir Thala", d: "khulna", area: ["সোনাডাঙ্গা", "Sonadanga"], price: 180, rate: 4.5, h: [7, 22], likes: ["bangla", "sweet"], img: "thala" },
  { id: 12, type: "hotel", bn: "ঢেউঘর হোটেল", en: "Dheughor Hotel", d: "coxs-bazar", area: ["লাবণী", "Laboni"], price: 2200, rate: 4.1, likes: ["sea", "family", "pool"], img: "dheu" },
  { id: 13, type: "restaurant", bn: "বার্গার উঠান", en: "Burger Uthan", d: "rajshahi", area: ["সাহেব বাজার", "Shaheb Bazar"], price: 220, rate: 4.2, h: [11, 23], likes: ["fast"], img: "uthan" },
];

const TASTES = [
  { id: "biryani", type: "restaurant", bn: "বিরিয়ানি", en: "Biryani", line: { bn: "কাচ্চি, তেহারি বা মোরগ পোলাও।", en: "Kacchi, tehari or morog polao." } },
  { id: "bangla", type: "restaurant", bn: "বাংলা খাবার", en: "Bangla food", line: { bn: "গরম ভাত, ভর্তা, ডাল আর ঝোল।", en: "Hot rice, bhorta, dal and curry." } },
  { id: "kabab", type: "restaurant", bn: "কাবাব", en: "Kabab", line: { bn: "কয়লার আগুনে শিক আর বটি, সাথে নান।", en: "Shik and boti from the coals, with naan." } },
  { id: "seafood", type: "restaurant", bn: "সি-ফুড", en: "Seafood", line: { bn: "চিংড়ি, রূপচাঁদা, কোরাল। ভাজা বা ভুনা।", en: "Prawn, pomfret and coral fish, fried or bhuna." } },
  { id: "chinese", type: "restaurant", bn: "চাইনিজ", en: "Chinese", line: { bn: "ফ্রাইড রাইস, চাউমিন আর গরম স্যুপ।", en: "Fried rice, chow mein and hot soup." } },
  { id: "fast", type: "restaurant", bn: "ফাস্ট ফুড", en: "Fast food", line: { bn: "বার্গার, ফ্রাই, স্যান্ডউইচ।", en: "Burgers, fries and sandwiches." } },
  { id: "cafe", type: "restaurant", bn: "ক্যাফে", en: "Cafe", line: { bn: "কফি, কেক আর একটু বসার জায়গা।", en: "Coffee, cake and a place to sit." } },
  { id: "sweet", type: "restaurant", bn: "মিষ্টি", en: "Sweets", line: { bn: "রসগোল্লা, গোলাপজাম আর মিষ্টি দই।", en: "Rosogolla, golap jam and sweet curd." } },
  { id: "family", type: "hotel", bn: "ফ্যামিলি হোটেল", en: "Family hotel" },
  { id: "sea", type: "hotel", bn: "সমুদ্রের কাছে", en: "Near the sea" },
  { id: "hill", type: "hotel", bn: "পাহাড় ও সবুজ", en: "Hills and green" },
  { id: "pool", type: "hotel", bn: "সুইমিং পুল", en: "Swimming pool" },
];

const CITIES = ["coxs-bazar", "dhaka", "sylhet", "chattogram", "rangamati", "khulna", "rajshahi"];

// Everything that changes when someone chooses restaurant or hotel. "" is the page before any choice
const WAYS = {
  "": {
    shots: ["hero-1", "hero-2", "hero-3"],
    bn: { heading: "কোথায় খাবেন, কোথায় থাকবেন?", under: "আগে বলুন কী খুঁজছেন। পেজটা সেই অনুযায়ী সাজিয়ে দেব।", hint: "খাবার, হোটেল বা নাম", places: "জনপ্রিয় জায়গা", tasteTitle: "আপনার কী পছন্দ?", cityTitle: "কোন শহরে যাচ্ছেন?" },
    en: { heading: "Where to eat, where to stay?", under: "Tell us what you need first. The page will arrange itself around it.", hint: "Food, hotel or name", places: "Popular places", tasteTitle: "What do you like?", cityTitle: "Which city are you going to?" },
    quick: [{ bn: "ঢাকায় বিরিয়ানি", en: "Biryani in Dhaka", type: "restaurant", what: { bn: "বিরিয়ানি", en: "Biryani" }, district: "dhaka" }, { bn: "কক্সবাজারে হোটেল", en: "Hotels in Cox's Bazar", type: "hotel", district: "coxs-bazar" }, { bn: "এখন খোলা রেস্টুরেন্ট", en: "Restaurants open now", type: "restaurant", open: true }],
  },
  restaurant: {
    shots: ["food-1", "food-2", "food-3"],
    bn: { heading: "আজ কোথায় খাবেন?", under: "বিরিয়ানি, কাবাব, ভাত-মাছ বা এক কাপ কফি। এলাকা বেছে নিন।", hint: "যেমন: বিরিয়ানি", places: "জনপ্রিয় রেস্টুরেন্ট", tasteTitle: "কী খেতে ইচ্ছে করছে?", cityTitle: "কোন শহরে খাবেন?" },
    en: { heading: "Where will you eat today?", under: "Biryani, kabab, rice and fish, or a cup of coffee. Pick your area.", hint: "For example: biryani", places: "Popular restaurants", tasteTitle: "What do you feel like eating?", cityTitle: "Which city will you eat in?" },
    quick: [{ bn: "বিরিয়ানি", en: "Biryani", what: { bn: "বিরিয়ানি", en: "Biryani" } }, { bn: "ঢাকার ক্যাফে", en: "Cafes in Dhaka", what: { bn: "ক্যাফে", en: "Cafe" }, district: "dhaka" }, { bn: "এখন খোলা", en: "Open now", open: true }, { bn: "কম দামে", en: "Low price", low: true }],
  },
  hotel: {
    shots: ["stay-1", "stay-2", "stay-3"],
    bn: { heading: "আজ রাতে কোথায় থাকবেন?", under: "সমুদ্রের পাশে, পাহাড়ে বা শহরের মাঝে। দাম দেখে বেছে নিন।", hint: "যেমন: ফ্যামিলি হোটেল", places: "জনপ্রিয় হোটেল", tasteTitle: "কেমন জায়গায় থাকতে চান?", cityTitle: "কোন শহরে থাকবেন?" },
    en: { heading: "Where will you stay tonight?", under: "By the sea, in the hills or in the middle of town. Choose by price.", hint: "For example: family hotel", places: "Popular hotels", tasteTitle: "What kind of place do you want?", cityTitle: "Which city will you stay in?" },
    quick: [{ bn: "কক্সবাজার", en: "Cox's Bazar", district: "coxs-bazar" }, { bn: "ফ্যামিলি হোটেল", en: "Family hotels", what: { bn: "ফ্যামিলি", en: "Family" } }, { bn: "পাহাড়ে থাকা", en: "Stay in the hills", what: { bn: "পাহাড়", en: "Hills" } }, { bn: "কম দামে", en: "Low price", low: true }],
  },
};

/* ---------- words ---------- */

// Bangla for the fixed parts is in index.html; here is their English, by data-t name
const EN = {
  skip: "Go to the list of places", menu: "Menu", explore: "Explore", tastes: "Interests", saved: "Saved", list: "List your business", addShort: "Add business", login: "Login",
  pick: "What are you looking for", restaurant: "Restaurants", hotel: "Hotels", both: "Show both", what: "What are you looking for?", district: "District", area: "Upazila or area", areaHint: "Like: Dhanmondi", search: "Search", quick: "Quick search:",
  sampleNote: "Every place, price and rating here is a sample. They go away when real businesses join.", filters: "Filters", all: "All", restaurants: "Restaurants", hotels: "Hotels", openNow: "Open now", low: "Low price", showAll: "Show all places",
  tableTitle: "What will you eat today?", tableTip: "Drag the table to turn it. Press a food to see restaurants that have it.", tasteText: "Pick one or more. Places that match move to the top of the list.", seeThem: "See the list", allDistricts: "All 64 districts",
  ownTitle: "Show your restaurant or hotel here", ownText: "Add photos, prices, address and phone number for a monthly fee. People who search in your area will see your business.",
  footText: "A place to find restaurants and hotels in Bangladesh.", contact: "Contact", language: "Language", credits: "Photo credits",
};
// Words that app.js puts on the page itself
const SAY = {
  bn: {
    title: `${BRAND.bn}: বাংলাদেশের রেস্টুরেন্ট ও হোটেল খুঁজুন`, any: "সব জেলা", sample: "নমুনা", open: "এখন খোলা", shut: "এখন বন্ধ", person: "জনপ্রতি", night: "প্রতি রাত", rating: "রেটিং",
    save: (n) => `${n} সেভ করুন`, unsave: (n) => `${n} সেভ থেকে সরান`, count: (n) => `${n}টি জায়গা`, savedTitle: "সেভ করা জায়গা", inPlace: (d) => `${d}: জায়গাগুলো`, seeFood: (f) => `${f}: রেস্টুরেন্ট দেখুন`, have: (n) => `${n}টি নমুনা রেস্টুরেন্টে আছে`, told: (n) => `${n}টি জায়গা আপনার পছন্দের সাথে মিলেছে।`,
    noneTitle: "কিছু মেলেনি", noneText: "এই বাছাইয়ে কোনো নমুনা জায়গা নেই। অন্য জেলা বা খাবার দিয়ে দেখুন।", noSaved: "এখনো কিছু সেভ করেননি", noSavedText: "কোনো জায়গা ভালো লাগলে ছবির পাশের হার্টে চাপুন। এখানে জমা থাকবে।",
    soon: { login: "লগইন এখনো চালু হয়নি।", owner: "ব্যবসা যোগ করার পেজ এখনো চালু হয়নি।" },
  },
  en: {
    title: `${BRAND.en}: find restaurants and hotels in Bangladesh`, any: "All districts", sample: "Sample", open: "Open now", shut: "Closed now", person: "per person", night: "per night", rating: "Rating",
    save: (n) => `Save ${n}`, unsave: (n) => `Remove ${n} from saved`, count: (n) => `${n} ${n === "1" ? "place" : "places"}`, savedTitle: "Saved places", inPlace: (d) => `Places in ${d}`, seeFood: (f) => `${f}: see restaurants`, have: (n) => `In ${n} sample ${n === "1" ? "restaurant" : "restaurants"}`, told: (n) => (n === "1" ? "1 place matches what you like." : `${n} places match what you like.`),
    noneTitle: "Nothing matched", noneText: "No sample place fits this choice. Try another district or food.", noSaved: "Nothing saved yet", noSavedText: "Press the heart beside a photo you like. It will be kept here.",
    soon: { login: "Login is not ready yet.", owner: "The page for adding a business is not ready yet." },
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
  ["owner", "Life in the Fishbowl - Nazareth College, Rochester, NY", "Nazareth College", "CC BY 2.0", "https://www.flickr.com/photos/nazareth_college/6260837606"],
  ["nabanno", "Basmati Kacchi Biryani (2)", "Nahian", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Basmati_Kacchi_Biryani_(2).jpg"],
  ["mohona", "Grand Turk Swim-Up Bar", "Mark McElroy", "CC BY 2.0", "https://www.flickr.com/photos/madebymark/5471969983"],
  ["jhautola", "IMG_8756", "Hungry Dudes", "CC BY 2.0", "https://www.flickr.com/photos/twohungrydudes/5304930702"],
  ["megh", "Siladen Island Resort, Pulau Siladen, Sulawesi", "Fabio Achilli", "CC BY 2.0", "https://www.flickr.com/photos/travelourplanet/15193019566"],
  ["kagoj", "Carrot Cake by Pastry Chef Aaron Lindgren", "Benny&#x27;s Chop House", "CC BY 2.0", "https://www.flickr.com/photos/bennyschophouse/8436827452"],
  ["tila", "Siem Reap: Garden Village guesthouse", "@felixtriller", "CC BY 2.0", "https://www.flickr.com/photos/triller/5058423320"],
  ["chula", "Beef Shish Kabob Recipe | Juicy Steak Skewers Square Photo on Plate with Fork", "Caboose Spice &amp; Company", "CC BY 2.0", "https://www.flickr.com/photos/caboosespiceco/10350234764"],
  ["bokul", "IMG_9436", "artdc", "CC BY 2.0", "https://www.flickr.com/photos/artdc/9017169796"],
  ["wok", "Alheira Soba at Nood.pt", "André Luís", "CC BY 2.0", "https://www.flickr.com/photos/andr3/8042027844/"],
  ["bondor", "SF Hilton Room #1", "arianravan", "CC BY 2.0", "https://www.flickr.com/photos/arianr/2800988096"],
  ["thala", "burmese chicken curry -  yummy!", "pengrin™", "CC BY 2.0", "https://www.flickr.com/photos/pengrin/166286799"],
  ["dheu", "DSC02465", "tamsomlao", "CC BY 2.0", "https://www.flickr.com/photos/79474454@N00/261332816"],
  ["uthan", "taro burger", "Janine", "CC BY 2.0", "https://www.flickr.com/photos/geishabot/1973833203"],
  ["like-family", "Arlington Hotel Room", "susi.bsu", "CC BY 2.0", "https://www.flickr.com/photos/62517473@N06/6008824383"],
  ["like-sea", "Curaçao Marriott", "Thomas van de Weerd", "CC BY 2.0", "https://www.flickr.com/photos/thms/3565623761"],
  ["like-hill", "Terrace cultivation, Pfutsero, Nagaland", "Tewu", "CC BY 2.0", "https://www.flickr.com/photos/tewumero/6328134243"],
  ["like-pool", "hh_150814_07-940x626", "jjandchris", "CC BY 2.0", "https://www.flickr.com/photos/26834393@N04/16359214158"],
  ["plate-biryani", "Kyrgyzstan 9/2007", "Thomas Depenbusch", "CC BY 2.0", "https://www.flickr.com/photos/depenbusch/2462342855"],
  ["plate-bangla", "Panang curry soup with rice", "Vee Satayamas", "CC BY 2.0", "https://www.flickr.com/photos/vscript/19357668058"],
  ["plate-kabab", "Cravings Chicken Tandoori", "Yvette  Tan", "CC BY 2.0", "https://www.flickr.com/photos/glossmania/8527994760"],
  ["plate-seafood", "Udang", "Irwandy Mazwir", "CC BY 2.0", "https://www.flickr.com/photos/irwandy/2251454463"],
  ["plate-chinese", "onion oil la mian", "Yosomono", "CC BY 2.0", "https://www.flickr.com/photos/preetamrai/3685231"],
  ["plate-fast", "Thanksgiving lunch", "Hanna Iris Tolonen", "CC BY 2.0", "https://www.flickr.com/photos/hitolonen/3062809675"],
  ["plate-cafe", "Cappuccino! #lunch", "Walter Lim", "CC BY 2.0", "https://www.flickr.com/photos/coolinsights/15256923880"],
  ["plate-sweet", "•Gulab Jamun•  Indian dessert made of milk-based balls soaked in sweet syrup", "Debbie Tingzon", "CC BY 2.0", "https://www.flickr.com/photos/ilove9and23/16314771038"],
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
const photo = (name) => `photos/${name}.jpg`;
// What someone chose is remembered on their own device. Some browsers refuse; the page works without it
const recall = (key, or) => { try { return JSON.parse(localStorage.getItem(`kothay-${key}`)) ?? or; } catch { return or; } };
const keep = (key, value) => { try { localStorage.setItem(`kothay-${key}`, JSON.stringify(value)); } catch { /* not kept */ } };
// The same Bangla letter can be typed in two ways; NFC makes them one
const plain = (s) => String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]+/gu, "").trim();

/* ---------- what is chosen now ---------- */

let lang = recall("lang", "bn") === "en" ? "en" : "bn";
const now = { type: "", what: "", district: "", area: "", open: false, low: false, saved: false };
const tastes = new Set(recall("tastes", []).filter((t) => TASTES.some((x) => x.id === t)));
const saved = new Set(recall("saved", []).filter((id) => PLACES.some((p) => p.id === id)));

const say = () => SAY[lang];
const way = () => WAYS[now.type];
const num = (n) => Number(n).toLocaleString(lang === "bn" ? "bn-BD" : "en-IN");
const price = (p) => (lang === "bn" ? `৳${num(p.price)} ` : `Tk ${num(p.price)} `) + say()[p.type === "hotel" ? "night" : "person"];

function isOpen(p) {
  if (!p.h) return true;
  const [h, m] = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Asia/Dhaka" }).format(new Date()).split(":").map(Number);
  const t = h + m / 60;
  return (t >= p.h[0] && t < p.h[1]) || t + 24 < p.h[1];
}

const wordsOf = (p) => plain([p.bn, p.en, ...p.area, DISTRICT[p.d].bn, DISTRICT[p.d].en, p.type, p.type === "hotel" ? "hotels হোটেল রিসোর্ট" : "restaurants রেস্টুরেন্ট খাবার food", ...p.likes.flatMap((l) => { const t = TASTES.find((x) => x.id === l); return [t.bn, t.en]; })].join(" "));
const fits = (p) =>
  (!now.type || p.type === now.type) && (!now.district || p.d === now.district) && (!now.open || isOpen(p)) && (!now.low || p.price <= LOW[p.type]) && (!now.saved || saved.has(p.id)) &&
  plain(now.what).split(/\s+/).every((w) => wordsOf(p).includes(w)) && (!now.area.trim() || plain(p.area.join(" ")).includes(plain(now.area)));
const liking = (p) => p.likes.filter((l) => tastes.has(l)).length;

/* ---------- how much movement this device can carry ---------- */

const still = matchMedia("(prefers-reduced-motion: reduce)");
const setMotion = (level) => { document.documentElement.dataset.motion = level; };
const motion = () => document.documentElement.dataset.motion;

function chooseMotion() {
  if (still.matches) return setMotion("none");
  const cores = navigator.hardwareConcurrency || 4, memory = navigator.deviceMemory; // memory: only some browsers tell
  if (cores <= 2 || (memory && memory <= 1) || navigator.connection?.saveData) return setMotion("none");
  setMotion("soft");
  if (cores < 4 || (memory && memory < 4)) return;
  // Strong on paper. Count real frames for a second before starting the bigger movements
  let frames = 0, start = 0;
  const count = (t) => {
    start ||= t;
    frames += 1;
    if (t - start < 1000) return requestAnimationFrame(count);
    if (!still.matches && frames / ((t - start) / 1000) >= 48) setMotion("full");
  };
  setTimeout(() => requestAnimationFrame(count), 1200);
}
still.addEventListener("change", chooseMotion);
chooseMotion();

/* ---------- cards ---------- */

const cards = new Map(PLACES.map((p) => {
  const heart = make("button", { type: "button", className: "save" }, icon("heart"));
  heart.addEventListener("click", () => {
    if (!saved.delete(p.id)) saved.add(p.id);
    keep("saved", [...saved]);
    drawSaved();
    if (now.saved) drawPlaces(); else fillCard(p);
  });
  const el = make("article", { className: "card" },
    make("div", { className: "pic" }, make("img", { loading: "lazy", src: photo(p.img), alt: "", width: 800, height: 600 }), make("span", { className: "tag" })),
    make("div", {}, make("h3"), make("p", { className: "where" }), make("p", { className: "facts" }), make("p", { className: "is" })),
    heart);
  return [p.id, el];
}));

function fillCard(p) {
  const el = cards.get(p.id), s = say(), open = isOpen(p), on = saved.has(p.id), n = lang === "bn" ? 0 : 1;
  $("h3", el).textContent = p[lang];
  $(".tag", el).textContent = s.sample;
  $(".where", el).textContent = `${p.area[n]}, ${DISTRICT[p.d][lang]}`;
  const rate = make("span", { className: "rate" }, icon("star"), num(p.rate));
  rate.setAttribute("aria-label", `${s.rating} ${num(p.rate)}, ${s.sample}`);
  rate.setAttribute("role", "img");
  $(".facts", el).replaceChildren(rate, make("span", { textContent: price(p) }));
  const is = $(".is", el);
  is.textContent = open ? s.open : s.shut;
  is.classList.toggle("shut", !open);
  const heart = $(".save", el);
  heart.setAttribute("aria-pressed", on);
  heart.setAttribute("aria-label", on ? s.unsave(p[lang]) : s.save(p[lang]));
}

// Cards slide from where they were to where they belong. Only transform and opacity move
function drawPlaces() {
  const box = $("[data-cards]"), s = say(), moves = motion() === "full" || motion() === "soft";
  const before = new Map([...cards].filter(([, el]) => el.isConnected).map(([id, el]) => [id, el.getBoundingClientRect()]));
  const list = PLACES.filter(fits).sort((a, b) => liking(b) - liking(a));
  PLACES.forEach((p) => { fillCard(p); cards.get(p.id).classList.toggle("fit", liking(p) > 0); });
  const focused = document.activeElement;
  box.replaceChildren(...list.map((p, i) => { const el = cards.get(p.id); el.classList.toggle("first", i === 0); return el; }));
  if (focused?.isConnected && focused !== document.activeElement) focused.focus({ preventScroll: true });
  if (moves && before.size) list.forEach((p) => {
    const el = cards.get(p.id), old = before.get(p.id), r = el.getBoundingClientRect();
    if (!old || motion() === "soft") { if (!old) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); return; }
    const x = old.left - r.left, y = old.top - r.top;
    if (x || y) el.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }], { duration: 650, easing: "cubic-bezier(.2,.7,.2,1)" });
  });
  $("[data-places-title]").textContent = now.saved ? s.savedTitle : now.district ? s.inPlace(DISTRICT[now.district][lang]) : way()[lang].places;
  $("[data-count]").textContent = list.length ? s.count(num(list.length)) : "";
  $("[data-none]").hidden = list.length > 0;
  const empty = now.saved && !saved.size;
  $("[data-none-title]").textContent = empty ? s.noSaved : s.noneTitle;
  $("[data-none-text]").textContent = empty ? s.noSavedText : s.noneText;
  $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", { restaurant: now.type === "restaurant", hotel: now.type === "hotel", open: now.open, low: now.low, all: false }[b.dataset.filter]));
  return list.length;
}

function drawSaved() {
  $$("[data-saved-n]").forEach((b) => { b.textContent = num(saved.size); b.hidden = !saved.size; });
}

/* ---------- interests ---------- */

function drawTastes() {
  const box = $("[data-plates]"), shown = TASTES.filter((t) => !now.type || t.type === now.type);
  box.classList.toggle("few", shown.length < 9);
  box.replaceChildren(...shown.map((t) => {
    const b = make("button", { type: "button", className: "plate" },
      make("span", { className: "dish" }, make("img", { loading: "lazy", src: `photos/${t.type === "hotel" ? `like-${t.id}.jpg` : `plate-${t.id}.webp`}`, alt: "", width: 520, height: 520 })),
      make("span", { className: "name", textContent: t[lang] }));
    b.setAttribute("aria-pressed", tastes.has(t.id));
    b.addEventListener("click", () => {
      if (!tastes.delete(t.id)) tastes.add(t.id);
      b.setAttribute("aria-pressed", tastes.has(t.id));
      keep("tastes", [...tastes]);
      drawPlaces();
      drawTold();
    });
    return b;
  }));
  drawTold();
}
function drawTold() {
  const n = PLACES.filter((p) => (!now.type || p.type === now.type) && liking(p)).length;
  $("[data-told]").textContent = n ? say().told(num(n)) : "";
  $("[data-told-go]").hidden = !n;
}

/* ---------- cities and districts ---------- */

function drawDistricts() {
  $("[data-districts]").replaceChildren(make("option", { value: "", textContent: say().any }), ...Object.values(DISTRICT).sort((a, b) => a[lang].localeCompare(b[lang], lang)).map((d) => make("option", { value: d.slug, textContent: d[lang] })));
  $("[data-districts]").value = now.district;
  const go = (slug) => () => { Object.assign(now, { district: slug, area: "", what: "", saved: false, open: false, low: false }); fillForm(); drawPlaces(); jump("places"); };
  const button = (d, ...inside) => { const b = make("button", { type: "button" }, ...inside); b.addEventListener("click", go(d.slug)); return b; };
  $("[data-cities]").replaceChildren(...CITIES.map((c) => {
    const b = button(DISTRICT[c], make("img", { loading: "lazy", src: photo(`city-${c}`), alt: "", width: 1000, height: 667 }), make("span", { textContent: DISTRICT[c][lang] }));
    b.className = "tile";
    return b;
  }));
  $("[data-divisions]").replaceChildren(...DIVISIONS.map((v) => make("section", {}, make("h3", { textContent: v[lang] }), ...v.list.map((d) => button(d, d[lang])))));
}
function drawAreas() {
  const n = lang === "bn" ? 0 : 1;
  $("[data-areas]").replaceChildren(...[...new Set(PLACES.filter((p) => !now.district || p.d === now.district).map((p) => p.area[n]))].map((a) => make("option", { value: a })));
}

/* ---------- hero ---------- */

let shot = 0, clock = 0, heroSeen = true;
const shotEls = {};
function drawHero() {
  const box = $("[data-shots]");
  shotEls[now.type] ||= way().shots.map((name) => $$("img", box).find((i) => i.getAttribute("src") === photo(name)) || make("img", { alt: "", width: 1600, height: 1000 }));
  shot = -1;
  nextShot();
}
// The next photo is fetched ahead and shown only when it is ready, so the picture never goes blank
function nextShot() {
  clearTimeout(clock);
  const mine = shotEls[now.type], names = way().shots, to = (shot + 1) % names.length, el = mine[to], type = now.type;
  const show = () => {
    if (type !== now.type) return;
    $$("[data-shots] img.on").forEach((i) => i !== el && i.classList.remove("on"));
    el.classList.add("on");
    shot = to;
    clock = setTimeout(wait, 7000);
  };
  const wait = () => (document.hidden || !heroSeen || motion() === "none" ? (clock = setTimeout(wait, 1500)) : nextShot());
  if (!el.getAttribute("src")) el.src = photo(names[to]);
  if (!el.isConnected) $("[data-shots]").append(el);
  if (el.complete && el.naturalWidth) requestAnimationFrame(show);
  else { el.addEventListener("load", show, { once: true }); el.addEventListener("error", () => { if (type === now.type) { shot = to; clock = setTimeout(wait, 3000); } }, { once: true }); }
}

/* ---------- the whole page, for the choice and the language ---------- */

const first = {}; // the Bangla that index.html came with
function drawWords() {
  const w = way()[lang], word = (key, el, get) => (lang === "en" ? EN[key] : (first[key] ??= get(el)));
  // Read every Bangla word before the first change
  $$("[data-t]").forEach((el) => (first[el.dataset.t] ??= el.textContent));
  $$("[data-t-label]").forEach((el) => (first[el.dataset.tLabel] ??= el.getAttribute("aria-label")));
  $$("[data-t-hint]").forEach((el) => (first[el.dataset.tHint] ??= el.placeholder));
  $$("[data-t]").forEach((el) => (el.textContent = word(el.dataset.t, el)));
  $$("[data-t-label]").forEach((el) => el.setAttribute("aria-label", word(el.dataset.tLabel, el)));
  $$("[data-t-hint]").forEach((el) => (el.placeholder = word(el.dataset.tHint, el)));
  $$("[data-w]").forEach((el) => (el.textContent = w[el.dataset.w]));
  $("[data-w-hint]").placeholder = w.hint;
  $$("[data-brand]").forEach((el) => (el.textContent = BRAND[lang]));
  $("[data-contact]").replaceChildren(make("a", { href: `mailto:${CONTACT.email}`, textContent: CONTACT.email }));
  document.documentElement.lang = lang;
  document.title = say().title;
  $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("[data-quick]").replaceChildren(...way().quick.map((q) => {
    const b = make("button", { type: "button", textContent: q[lang] });
    b.addEventListener("click", () => {
      Object.assign(now, { what: q.what?.[lang] || "", district: q.district || "", area: "", open: !!q.open, low: !!q.low, saved: false });
      if (q.type && q.type !== now.type) choose(q.type); else { fillForm(); drawPlaces(); }
      jump("places");
    });
    return b;
  }));
}
function fillForm() {
  const f = $("[data-search]");
  f.what.value = now.what; f.district.value = now.district; f.area.value = now.area;
  drawAreas();
}
function drawAll() {
  drawWords(); drawDistricts(); drawTastes(); drawSaved(); fillForm(); drawPlaces();
  $$("[data-type]").forEach((b) => (b.dataset.type ? b.setAttribute("aria-pressed", b.dataset.type === now.type) : (b.hidden = !now.type)));
  drawTable();
}

// Restaurant, hotel or neither. The address gets #restaurants or #hotels, so Back works and the link can be sent
const HASH = { "": "#home", restaurant: "#restaurants", hotel: "#hotels" };
function choose(type) {
  now.type = type;
  if (location.hash !== HASH[type]) history.pushState(null, "", HASH[type]);
  drawAll();
  drawHero();
}
const fromAddress = () => Object.keys(HASH).find((t) => t && HASH[t] === location.hash) || "";
addEventListener("popstate", () => { if (fromAddress() !== now.type) { now.type = fromAddress(); drawAll(); drawHero(); } });

function jump(id) {
  const el = document.getElementById(id);
  el.scrollIntoView({ behavior: motion() === "none" ? "auto" : "smooth", block: "start" });
  el.focus({ preventScroll: true });
}
const clear = () => Object.assign(now, { what: "", district: "", area: "", open: false, low: false, saved: false });

/* ---------- presses ---------- */

$$("[data-type]").forEach((b) => b.addEventListener("click", () => { clear(); choose(b.dataset.type === now.type ? "" : b.dataset.type); }));
$$("[data-lang]").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; keep("lang", lang); now.what = now.area = ""; $("[data-toast]").classList.remove("on"); $("[data-toast]").textContent = ""; drawAll(); }));
$$("[data-go]").forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault();
  const to = a.dataset.go;
  if (to === "home") { clear(); choose(""); return scrollTo({ top: 0, behavior: motion() === "none" ? "auto" : "smooth" }); }
  if (to === "saved") { clear(); now.saved = true; if (now.type) choose(""); }
  if (to === "explore") clear();
  if (to === "places") now.saved = false;
  if (to === "saved" || to === "explore" || to === "places") { fillForm(); drawPlaces(); }
  jump({ explore: "places", saved: "places" }[to] || to);
}));
$$("[data-filter]").forEach((b) => b.addEventListener("click", () => {
  const f = b.dataset.filter;
  now.saved = false;
  if (f === "all") { clear(); if (now.type) return choose(""); fillForm(); }
  else if (f === "open" || f === "low") now[f] = !now[f];
  else return choose(now.type === f ? "" : f);
  drawPlaces();
}));
$("[data-clear]").addEventListener("click", () => { clear(); fillForm(); drawPlaces(); $("#places").focus({ preventScroll: true }); });
$("[data-search]").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  Object.assign(now, { what: f.what.value, district: f.district.value, area: f.area.value, saved: false, open: false, low: false });
  drawPlaces();
  jump("places");
});
$("[data-districts]").addEventListener("change", (e) => { const was = now.district; now.district = e.target.value; drawAreas(); now.district = was; });

let toastOff = 0;
$$("[data-soon]").forEach((b) => b.addEventListener("click", () => {
  const t = $("[data-toast]");
  t.textContent = say().soon[b.dataset.soon];
  t.classList.add("on");
  clearTimeout(toastOff);
  toastOff = setTimeout(() => t.classList.remove("on"), 3000);
}));

/* ---------- the turning food table ---------- */

const feast = $("[data-feast]"), round = $("[data-round]"), FOODS = TASTES.filter((t) => t.type === "restaurant");
const step = 360 / FOODS.length;
const bowls = FOODS.map((t, i) => {
  const b = make("button", { type: "button", className: "bowl" }, make("img", { loading: "lazy", src: `photos/plate-${t.id}.webp`, alt: "", width: 520, height: 520, draggable: false }));
  b.style.setProperty("--a", `${i * step}deg`);
  b.addEventListener("click", () => {
    Object.assign(now, { what: t[lang], district: "", area: "", open: false, low: false, saved: false });
    choose("restaurant");
    jump("places");
  });
  return b;
});
const dishes = FOODS.map(() => make("div", {}, make("h3"), make("p"), make("p", { className: "have" })));
round.append(...bowls);
$("[data-menu]").append(...dishes);
let front = 0, turn = 0, goal = 0, speed = 0, drag = null, touched = false, frame = 0, last = 0, tableSeen = false;
bowls[0].classList.add("on");
dishes[0].classList.add("on");

function drawTable() {
  feast.hidden = now.type === "hotel";
  FOODS.forEach((t, i) => {
    const have = PLACES.filter((p) => p.likes.includes(t.id)).length;
    bowls[i].setAttribute("aria-label", say().seeFood(t[lang]));
    const [name, line, note] = dishes[i].children;
    name.textContent = t[lang];
    line.textContent = t.line[lang];
    note.textContent = say().have(num(have));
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
  touched = true;
  drag = { id: e.pointerId, last: angle(e), x: e.clientX, y: e.clientY, from: Math.round(turn / step), moved: false };
});
addEventListener("pointermove", (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.moved) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return;
    drag.moved = true;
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
setInterval(() => { if (!touched && tableSeen && !document.hidden && motion() !== "none" && !feast.matches(":hover, :focus-within")) turnBy(1); }, 3800);

/* ---------- movement that follows the scroll ---------- */

const shots = $("[data-shots]");
let asked = false;
const depth = () => {
  asked = false;
  const on = motion() === "full";
  if (heroSeen) shots.style.transform = on ? `translateY(${Math.round(scrollY * 0.16)}px)` : "";
};
addEventListener("scroll", () => { if (!asked && motion() === "full") { asked = true; requestAnimationFrame(depth); } }, { passive: true });
new IntersectionObserver(([x]) => (heroSeen = x.isIntersecting)).observe($(".hero"));
new IntersectionObserver(([x]) => $("[data-plates]").classList.toggle("seen", x.isIntersecting)).observe($("[data-plates]"));

/* ---------- start ---------- */

$("[data-credits]").replaceChildren(...CREDITS.map(([file, title, by, licence, at]) => make("li", {}, `${file}: `, make("a", { href: at, rel: "nofollow noopener", textContent: title }), `, ${by}, ${licence}`)));
now.type = fromAddress();
drawAll();
drawHero();
setInterval(() => PLACES.forEach(fillCard), 60000); // open or closed can change while the page is open
