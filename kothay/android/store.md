# Play Store-এর লেখা

মানুষ যা খোঁজে সেটা Play Store এই লেখার সাথে মেলায়, Google-এর AI-ও (Ask Play, Gemini) এটাই পড়ে। কাকে আগে দেখাবে সেই নিয়ম Google খুলে বলে না। তাই এখানে শুধু সেটাই লেখা যা অ্যাপে সত্যি আছে। ফিচার বদলালে লেখাও বদলান।

**যা লেখা যাবে না** (Google-এর নিয়ম): “সেরা”, “১ নম্বর”, “জনপ্রিয়”, ছাড় বা সীমিত সময়ের অফার, ইমোজি, “!!”, একই শব্দ বারবার। প্ল্যানের দামও না।

বসাতে হয় Play Console-এ, Store presence, Store listings (নামটা একটু বদলাতে পারে)। ভাষা দুটো: বাংলা (bn-BD) আর ইংরেজি।

## বাংলা

নাম (৩০ অক্ষরের মধ্যে):

```
কোথায়: রেস্টুরেন্ট ও হোটেল
```

ছোট বিবরণ (৮০ অক্ষরের মধ্যে):

```
কাছের রেস্টুরেন্ট ও হোটেল খুঁজুন: দাম, রিভিউ, খোলার সময় আর ম্যাপ
```

পুরো বিবরণ (৪,০০০ অক্ষরের মধ্যে):

```
কোথায় খাবেন, কোথায় থাকবেন? বাংলাদেশের রেস্টুরেন্ট ও হোটেল খুঁজুন এক অ্যাপে।

যেভাবে খুঁজবেন
• জেলা, এলাকা, খাবার বা দোকানের নাম লিখে, বাংলায় বা ইংরেজিতে। বানান একটু ভুল হলেও চলে
• বাংলাদেশের ম্যাপে জেলায় চাপ দিয়ে, তারপর উপজেলা ধরে
• লোকেশন দিয়ে: আপনার ২০ কিলোমিটারের ভেতরে কী আছে

যাওয়ার আগে যা জানবেন
• খাবারে জনপ্রতি খরচ, হোটেলে এক রাতের ভাড়া
• এখন খোলা না বন্ধ, কোন দিন ছুটি
• ছবি, নতুন পোস্ট আর মানুষের রিভিউ
• আপনার কাছ থেকে কত দূর, আর ম্যাপে রাস্তা
• মালিক নম্বর দিলে এক চাপে কল বা WhatsApp

খুঁজতে অ্যাকাউন্ট লাগে না। অ্যাকাউন্ট থাকলে পছন্দের জায়গা সেভ রাখা যায়, আর রিভিউ দেওয়া যায়।

আপনার নিজের রেস্টুরেন্ট বা হোটেল আছে?
নিজের পেজ খুলুন, ছবি দিয়ে পোস্ট দিন, আর কতজন দেখল সেটা দেখুন। পেজ খুলতে টাকা লাগে না।

জেনে রাখুন
• কেউ টাকা দিয়ে তালিকার উপরে থাকলে সেখানে “স্পনসর্ড” লেখা থাকে
• দাম ও সময় মালিকের দেওয়া। যাওয়ার আগে ফোনে নিশ্চিত হোন
• অ্যাপ থেকে রুম বুকিং বা খাবার অর্ডার করা যায় না

অ্যাপ বাংলা ও ইংরেজি, দুই ভাষাতেই চলে।
```

## English

Name (30 characters at most):

```
Kothay: Restaurants & Hotels
```

Short description (80 at most):

```
Find restaurants and hotels in Bangladesh: prices, reviews, hours and a map
```

Full description (4,000 at most):

```
Kothay is Bangla for "where". Where to eat, where to stay: it finds restaurants and hotels all over Bangladesh.

Search your way
• By district, area, food or the name of a place, in Bangla or English. Small spelling mistakes are fine
• On the map of Bangladesh: tap a district, then an upazila
• By location: what there is within 20 km of you

Know before you go
• The cost of a meal per person, or of a room per night
• Open or closed right now, and the days off
• Photos, new posts and what people say in their reviews
• How far it is from you, and the way there on a map
• Call or WhatsApp with one tap, where the owner gives a number

You can search without an account. With one you can save the places you like and write reviews.

Do you own a restaurant or a hotel?
Open a page for it, post with photos and see how many people looked. Opening a page costs nothing.

Good to know
• Where somebody paid to be at the top of a list, it says "Sponsored"
• Prices and hours come from the owners. Call before you go
• The app does not book rooms or order food

The app speaks Bangla and English.
```

## বাকি যা লাগে

| কী | কোথা থেকে |
|---|---|
| ধরন | App, Travel & Local |
| আইকন, ৫১২×৫১২ | `public/icon-full.png`। কোনা গোল করতে হয় না, Google করে |
| ফোনের ছবি, ১০৮০×১৯২০। ২টা না হলে চলে না, Google বলে কমপক্ষে ৪টা | **আসল জায়গা যোগ হওয়ার পরে** অ্যাপের ভেতর থেকে: প্রথম পেজ, জেলার ম্যাপ, খোঁজার ফল, একটা জায়গার পেজ। বানানো জায়গার ছবি দেবেন না |
| উপরের বড় ছবি, ১০২৪×৫০০ | একই সময়ে বানাতে হবে। এটা ছাড়া অ্যাপ ছাড়া যায় না |
| ইমেইল | `CONTACT_EMAIL`-এরটাই। দোকানে সবাই দেখে |
| গোপনীয়তার পেজ | সাইটের `/privacy`, ইংরেজিতে `/en/privacy`। অ্যাকাউন্ট কীভাবে মোছা যায় সেটাও ওখানে |

অ্যাপ ওঠার পরে দুটো কাজ অ্যাপকে সামনে আনে: মানুষের রিভিউয়ের উত্তর দেওয়া, আর সাইটের লিংক যেন অ্যাপে খোলে (`APP_CERT`, README-র “অ্যাপ”)। রিভিউয়ের বদলে টাকা বা উপহার দেওয়া Google-এর নিয়মে নিষেধ।
