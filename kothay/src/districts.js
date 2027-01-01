// The 64 districts: slug | English | Bangla | latitude | longitude | other spellings
const RAW = `
bagerhat|Bagerhat|বাগেরহাট|22.65|89.79|
bandarban|Bandarban|বান্দরবান|22.20|92.22|
barguna|Barguna|বরগুনা|22.15|90.12|
barishal|Barishal|বরিশাল|22.70|90.37|barisal
bhola|Bhola|ভোলা|22.69|90.65|
bogura|Bogura|বগুড়া|24.85|89.37|bogra
brahmanbaria|Brahmanbaria|ব্রাহ্মণবাড়িয়া|23.96|91.11|
chandpur|Chandpur|চাঁদপুর|23.23|90.66|
chapainawabganj|Chapainawabganj|চাঁপাইনবাবগঞ্জ|24.60|88.27|nawabganj
chattogram|Chattogram|চট্টগ্রাম|22.36|91.80|chittagong,ctg
chuadanga|Chuadanga|চুয়াডাঙ্গা|23.64|88.84|
coxs-bazar|Cox's Bazar|কক্সবাজার|21.45|92.00|coxbazar,coxsbazaar
cumilla|Cumilla|কুমিল্লা|23.46|91.18|comilla
dhaka|Dhaka|ঢাকা|23.78|90.40|dacca
dinajpur|Dinajpur|দিনাজপুর|25.63|88.64|
faridpur|Faridpur|ফরিদপুর|23.60|89.84|
feni|Feni|ফেনী|23.01|91.40|
gaibandha|Gaibandha|গাইবান্ধা|25.33|89.54|
gazipur|Gazipur|গাজীপুর|24.00|90.42|
gopalganj|Gopalganj|গোপালগঞ্জ|23.01|89.83|
habiganj|Habiganj|হবিগঞ্জ|24.38|91.42|
jamalpur|Jamalpur|জামালপুর|24.92|89.95|
jashore|Jashore|যশোর|23.17|89.21|jessore
jhalokathi|Jhalokathi|ঝালকাঠি|22.64|90.20|jhalakathi
jhenaidah|Jhenaidah|ঝিনাইদহ|23.54|89.17|
joypurhat|Joypurhat|জয়পুরহাট|25.10|89.02|
khagrachhari|Khagrachhari|খাগড়াছড়ি|23.11|91.98|khagrachari
khulna|Khulna|খুলনা|22.82|89.55|
kishoreganj|Kishoreganj|কিশোরগঞ্জ|24.43|90.78|
kurigram|Kurigram|কুড়িগ্রাম|25.81|89.64|
kushtia|Kushtia|কুষ্টিয়া|23.90|89.12|
lakshmipur|Lakshmipur|লক্ষ্মীপুর|22.94|90.83|laxmipur
lalmonirhat|Lalmonirhat|লালমনিরহাট|25.92|89.45|
madaripur|Madaripur|মাদারীপুর|23.17|90.19|
magura|Magura|মাগুরা|23.49|89.42|
manikganj|Manikganj|মানিকগঞ্জ|23.86|90.00|
meherpur|Meherpur|মেহেরপুর|23.77|88.63|
moulvibazar|Moulvibazar|মৌলভীবাজার|24.48|91.77|sreemangal,srimangal,শ্রীমঙ্গল
munshiganj|Munshiganj|মুন্সীগঞ্জ|23.54|90.53|
mymensingh|Mymensingh|ময়মনসিংহ|24.75|90.41|
naogaon|Naogaon|নওগাঁ|24.80|88.94|
narail|Narail|নড়াইল|23.17|89.51|
narayanganj|Narayanganj|নারায়ণগঞ্জ|23.63|90.50|
narsingdi|Narsingdi|নরসিংদী|23.92|90.72|
natore|Natore|নাটোর|24.41|88.98|
netrokona|Netrokona|নেত্রকোণা|24.88|90.73|নেত্রকোনা
nilphamari|Nilphamari|নীলফামারী|25.93|88.86|
noakhali|Noakhali|নোয়াখালী|22.87|91.10|
pabna|Pabna|পাবনা|24.01|89.24|
panchagarh|Panchagarh|পঞ্চগড়|26.33|88.56|
patuakhali|Patuakhali|পটুয়াখালী|22.36|90.33|kuakata,কুয়াকাটা
pirojpur|Pirojpur|পিরোজপুর|22.58|89.97|
rajbari|Rajbari|রাজবাড়ী|23.76|89.64|
rajshahi|Rajshahi|রাজশাহী|24.37|88.60|
rangamati|Rangamati|রাঙ্গামাটি|22.65|92.18|রাঙামাটি,sajek,সাজেক
rangpur|Rangpur|রংপুর|25.75|89.25|
satkhira|Satkhira|সাতক্ষীরা|22.72|89.07|
shariatpur|Shariatpur|শরীয়তপুর|23.21|90.35|
sherpur|Sherpur|শেরপুর|25.02|90.02|
sirajganj|Sirajganj|সিরাজগঞ্জ|24.45|89.70|
sunamganj|Sunamganj|সুনামগঞ্জ|25.07|91.40|
sylhet|Sylhet|সিলেট|24.90|91.87|
tangail|Tangail|টাঙ্গাইল|24.25|89.92|
thakurgaon|Thakurgaon|ঠাকুরগাঁও|26.03|88.46|`;

// Same letter can be typed two ways in Bangla (য় / য + nukta): NFC settles that.
export const plain = (s) =>
  String(s).normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "");

// What five of them were called in English until 2018. Many people still search by these names
const WAS = { barishal: "Barisal", bogura: "Bogra", chattogram: "Chittagong", cumilla: "Comilla", jashore: "Jessore" };

export const DISTRICTS = RAW.trim().split("\n").map((line) => {
  const [slug, en, bn, lat, lng, more] = line.split("|");
  const keys = [en, bn, ...more.split(",").filter(Boolean)].map(plain);
  return { slug, en, bn, was: WAS[slug], lat: +lat, lng: +lng, keys };
});

export const BY_SLUG = Object.fromEntries(DISTRICTS.map((d) => [d.slug, d]));

export const POPULAR = ["dhaka", "coxs-bazar", "sylhet", "chattogram", "moulvibazar", "bandarban", "rajshahi", "khulna"];

// The whole text must be a district name (optionally ending in জেলা / district)
export function findDistrict(text) {
  const t = plain(text).replace(/(জেলা|district|zila)$/u, "");
  return t ? DISTRICTS.find((d) => d.keys.includes(t)) : undefined;
}

export function km(aLat, aLng, bLat, bLng) {
  const r = Math.PI / 180;
  const h =
    Math.sin(((bLat - aLat) * r) / 2) ** 2 +
    Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin(((bLng - aLng) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export const nearest = (lat, lng) =>
  DISTRICTS.reduce((a, b) => (km(lat, lng, b.lat, b.lng) < km(lat, lng, a.lat, a.lng) ? b : a));

// Position on the site's map drawing (viewBox 0 0 450 620), same scale as outline.js
export const project = (lat, lng) => [
  Math.round((lng - 87.9) * 91.3),
  Math.round((26.75 - lat) * 100),
];
