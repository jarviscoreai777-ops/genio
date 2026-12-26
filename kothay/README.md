# কোথায় (Kothay)

বাংলাদেশের রেস্টুরেন্ট ও হোটেল খোঁজার ওয়েবসাইট। Cloudflare Workers (সার্ভার) ও D1 (ডেটাবেস) দিয়ে চলে।

| ফাইল | কাজ |
|---|---|
| `src/config.js` | নাম, প্ল্যানের দাম ও সুবিধা |
| `src/districts.js` | ৬৪ জেলা |
| `src/views.js` | সব পেজের লেখা ও গঠন |
| `src/worker.js` | সার্চ, লগইন, পেমেন্ট, অ্যাডমিন |
| `public/style.css`, `public/app.js` | রং, ডিজাইন, অ্যানিমেশন |
| `schema.sql` | ডেটাবেসের গঠন |

## নিজের কম্পিউটারে চালানো

`.dev.vars` নামে ফাইল বানান (এটা Git-এ যায় না):

```
ADMIN_PASSWORD="local-admin-password"
BKASH_NUMBER="01700000000"
```

```
npm install
npm run db:local
npm run demo:local
npm run dev
```

ব্রাউজারে http://localhost:8787 খুলুন। অ্যাডমিন: http://localhost:8787/admin। সাইট চালু রেখে অন্য জানালায় `npm test` দিলে পুরো নিয়মটা পরীক্ষা হয়।

## লাইভ করা

1. `npx wrangler login`
2. `npx wrangler d1 create kothay`, তারপর পাওয়া id-টা `wrangler.jsonc`-এর `database_id`-তে বসান
3. `wrangler.jsonc`-এ `BKASH_NUMBER` বা `NAGAD_NUMBER`, এবং ডোমেইন থাকলে `SITE_URL` দিন
4. `npm run db:live`
5. `npm run deploy`
6. `npx wrangler secret put ADMIN_PASSWORD` (কমপক্ষে ১২ অক্ষর)
7. Google Search Console-এ সাইট যোগ করে `/sitemap.xml` জমা দিন

`demo.sql` কখনো লাইভ ডেটাবেসে চালাবেন না।

## অ্যাকাউন্ট

- **সাধারণ** (`/signup/customer`): নাম, ইমেইল, পাসওয়ার্ড। জায়গা সেভ করে রাখা যায়।
- **বিজনেস** (`/signup/business`): ব্যবসার নাম ও মোবাইল নম্বরও লাগে। ব্যবসা যোগ করা, প্ল্যান নেওয়া, হিসাব দেখা।
- সাধারণ অ্যাকাউন্ট পরে বিজনেস করা যায়। এক ইমেইলে একটাই অ্যাকাউন্ট।

## জানা সীমাবদ্ধতা

- পেমেন্ট হাতে মেলাতে হয়: অ্যাডমিন পেজে TrxID দেখে “টাকা পেয়েছি” চাপতে হয়।
- ইমেইল পাঠানো হয় না: ইমেইল যাচাই নেই, পাসওয়ার্ড ভুললে অ্যাডমিন রিসেট করেন।
- অনলাইন বুকিং ও রিভিউ নেই।
- পাসওয়ার্ড যাচাইয়ে CPU লাগে। Cloudflare-এর ফ্রি প্ল্যানের CPU সীমায় লগইন আটকালে পেইড প্ল্যান লাগবে। লাইভে পরীক্ষা করা হয়নি।
- ছবি ডেটাবেসেই থাকে। ছবি অনেক বাড়লে R2-তে সরানো ভালো।

ফন্ট: Anek Bangla (SIL Open Font License)। ম্যাপ: Natural Earth (public domain)।
