// The page of the rules, at /privacy and /en/privacy. Bangla and English stand side by side: whoever changes one changes both
import { html, bnNum } from "./lib.js";
import { SPOT, HOLD, ORDER, CONFIRM } from "./config.js";
import { siteKey, mailReady } from "./guard.js";

const link = (env) => env.CONTACT_EMAIL && html`<a href="mailto:${env.CONTACT_EMAIL}">${env.CONTACT_EMAIL}</a>`;
export const rules = (env, mail = link(env)) => [
  {
    bn: ["যারা খোঁজেন", "খুঁজতে অ্যাকাউন্ট লাগে না। অ্যাকাউন্ট খুললে আপনার নাম, ইমেইল, ছবি (দিলে), সেভ করা জায়গা, লাইক ও রিভিউ রাখা হয়। রিভিউয়ের সাথে আপনার নাম সবাই দেখে, বাকিগুলো শুধু আপনি। আপনি কোথায় আছেন সেটা আমাদের কাছে আসে না: দূরত্ব ও কাছের জায়গার হিসাব আপনার ফোনেই হয়।"],
    en: ["If you are looking for a place", "You can search without an account. If you open one, we keep your name, email, photo (if you add one), saved places, likes and reviews. Everyone sees your name with your reviews; only you see the rest. Where you are is never sent to us: your phone works out the distances and the places nearby."],
  },
  {
    bn: ["যারা ব্যবসা যোগ করেন", "নাম, ইমেইল, মোবাইল নম্বর, আর দরজায় দাঁড়িয়ে নেওয়া ব্যবসার লোকেশন রাখা হয়। ব্যবসার নাম, জায়গা, ছবি, পোস্ট, দাম ও খোলার সময় সবাই দেখে। প্ল্যানে কল ও WhatsApp বোতাম থাকলে মোবাইল নম্বরও দেখে। ইমেইল কাউকে দেখানো হয় না।"],
    en: ["If you add a business", "We keep your name, email, mobile number and the location of the business, taken at its door. Everyone sees the name, place, photos, posts, price and opening hours of the business. They see the mobile number too if its plan has the call and WhatsApp buttons. Your email is shown to nobody."],
  },
  {
    bn: ["বয়স", "অ্যাকাউন্ট খুলতে বয়স ১৮ বা বেশি হতে হবে।"],
    en: ["Age", "You must be 18 or older to open an account."],
  },
  {
    bn: ["অনুমোদন", html`নতুন ব্যবসা আমরা দেখে চালু করি। চালু হওয়ার পর নাম, নম্বর বা দূরের নতুন লোকেশন দিলে সেটাও আগে দেখি। লোকেশন ${bnNum(SPOT.days)} দিনে একবার বদলানো যায়। ভুয়া তথ্য, অন্যের ছবি বা অন্যের ব্যবসা দিলে সরিয়ে দিই।`],
    en: ["Approval", html`We look at every new business before it goes live. After that we also check a new name, a new number, or a new location that is further away. The location can be changed once in ${SPOT.days} days. We take away false information, photos that belong to others, and businesses that belong to others.`],
  },
  {
    bn: ["ছবি ও ভিডিও", "ব্যবসার প্রতিটা ছবি, আর প্রতিটা ভিডিওর ৬টা মুহূর্ত, রাখার আগে Cloudflare-এর একটা প্রোগ্রাম দেখে। অশালীন কিছু, রক্ত বা মারামারি, গালি আর মাদক রাখা হয় না, আর মালিককে সতর্ক করা হয়। প্রোগ্রাম ভুল করতে পারে, তাই আমরাও দেখি।"],
    en: ["Photos and videos", "Before we keep it, a program at Cloudflare looks at every photo of a business and at 6 moments of every video. Nudity, blood or violence, abuse and drugs are not kept, and the owner gets a warning. The program can be wrong, so we look as well."],
  },
  {
    bn: ["রিভিউ", html`এক জায়গায় একজনের একটাই রিভিউ, আর ব্যবসার অ্যাকাউন্ট থেকে দেওয়া যায় না। নতুন অ্যাকাউন্টের রিভিউ ${bnNum(HOLD.hours)} ঘণ্টা পর সবাই দেখে। মালিক উত্তর দিতে পারেন, মুছতে পারেন না। গালি, মিথ্যা বা কারও ব্যক্তিগত তথ্য থাকলে আমরা সরাই। কেউ সেখানে সত্যিই গেছেন কি না আমরা যাচাই করতে পারি না।`],
    en: ["Reviews", html`One person can write one review of a place, and business accounts cannot write any. Everyone sees the review of a new account after ${HOLD.hours} hours. Owners can answer a review but not delete it. We take away abuse, lies and private information about people. We cannot check whether somebody has really been there.`],
  },
  {
    bn: ["কে আগে দেখায়", html`যারা Max প্ল্যান নেন তাদের থেকে সর্বোচ্চ ${bnNum(ORDER.sponsored)}টি জায়গা পালা করে তালিকার উপরে থাকে, সেখানে “স্পনসর্ড” লেখা থাকে। বাকি সব রিভিউ দিয়ে সাজানো; রিভিউ সমান হলে বড় প্ল্যান আগে। নামের পাশের ব্যাজ বলে কে কোন প্ল্যান নিয়েছেন, কে ভালো সেটা নয়।`],
    en: ["Who comes first", html`Up to ${ORDER.sponsored} places on the Max plan take turns at the top of a list, and “Sponsored” stands there. All others are in the order of their reviews; when those are equal, the larger plan comes first. The badge beside a name says which plan a place has, not how good it is.`],
  },
  {
    bn: ["গোনা ও নিরাপত্তা", html`কোন পেজ আর পোস্ট কত বার দেখা হলো আর কল বোতাম কত বার চাপা হলো, সেটা গোনা হয়, কে করলেন তা নয়। বারবার ভুল পাসওয়ার্ড ঠেকাতে ইন্টারনেট ঠিকানার একটা সংকেত এক দিন পর্যন্ত থাকে। পাসওয়ার্ড ও রিকভারি কোড এমন রূপে রাখি যা থেকে আসলটা পড়া যায় না। নতুন পাসওয়ার্ড আগে কোথাও ফাঁস হয়েছে কি না haveibeenpwned.com-এর তালিকায় দেখি; পাসওয়ার্ডটা পাঠাই না, শুধু তার সংকেতের প্রথম ৫টা অক্ষর।${siteKey(env) ? " অ্যাকাউন্ট খোলা, লগইন আর পাসওয়ার্ড বদলের সময় রোবট কি না দেখে Cloudflare Turnstile।" : ""}${mailReady(env) ? ` ইমেইল যাচাই আর রিকভারি কোড যায় Google-এর মাধ্যমে; ${bnNum(CONFIRM.days)} দিনে যাচাই না হলে অ্যাকাউন্টটা মুছে যায়।` : ""} লগইন মনে রাখতে একটা কুকি লাগে; বিজ্ঞাপনের কুকি নেই। তথ্য থাকে Cloudflare-এর সার্ভারে, দেশের বাইরে।${env.BACKUP_KEY ? " হারিয়ে গেলে ফেরানোর জন্য একটা কপি থাকে আমাদের Google Drive-এ।" : ""}`],
    en: ["Counting and security", html`We count how often a page or a post is seen and the call button is pressed, not who did it. To stop people from guessing passwords, a code made from the internet address is kept for up to one day. Passwords and recovery codes are kept in a form that nobody can read back. We look up a new password in the list of leaked ones at haveibeenpwned.com; the password is not sent, only the first 5 letters of a code made from it.${siteKey(env) ? " When you open an account, log in or change your password, Cloudflare Turnstile checks that you are not a robot." : ""}${mailReady(env) ? ` Codes to confirm your email or to get back in are sent through Google; an account that is not confirmed within ${CONFIRM.days} days is deleted.` : ""} One cookie remembers your login; there are no advertising cookies. The information is on the servers of Cloudflare, outside Bangladesh.${env.BACKUP_KEY ? " A copy, to restore it if it is ever lost, is in our Google Drive." : ""}`],
  },
  {
    bn: ["অ্যাকাউন্ট মুছে ফেলা", html`অ্যাকাউন্টের “ইমেইল ও পাসওয়ার্ড” পেজ থেকে নিজেই মুছতে পারেন। প্রোফাইল, ব্যবসা, ছবি, ভিডিও, পোস্ট, রিভিউ, লাইক সব সাথে সাথে মুছে যায়; ছবি আর ভিডিও পুরোপুরি যেতে এক দিন লাগতে পারে।${env.BACKUP_KEY ? " ব্যাকআপের কপি থেকে যেতে দুই মাস পর্যন্ত লাগে।" : ""} শুধু পেমেন্টের হিসাব থাকে, নাম ছাড়া। একই নম্বরে শুরুর সুবিধা যেন দুইবার না নেওয়া হয়, সেজন্য ব্যবসার নাম ও নম্বরও থাকে।`],
    en: ["Deleting your account", html`You can do it yourself on the “Email and password” page of your account. The profile, business, photos, videos, posts, reviews and likes are deleted at once; it can take a day until photos and videos are gone everywhere.${env.BACKUP_KEY ? " It can take up to two months until they are gone from the backup." : ""} Only the record of payments stays, without your name. The name and number of a business stay as well, so that nobody gets the help for the first days twice.`],
  },
  {
    bn: ["আপনার তথ্য, আপনার অধিকার", "নিজের তথ্য অ্যাকাউন্টে দেখতে, বদলাতে ও মুছতে পারেন। আপনার তথ্য আমরা কাউকে বিক্রি করি না।"],
    en: ["Your information, your rights", "You can see, change and delete your information in your account. We do not sell it to anyone."],
  },
  {
    bn: ["আপনার ছবি কেউ দিয়ে থাকলে", html`আপনার তোলা ছবি বা ভিডিও, বা আপনার ছবি অনুমতি ছাড়া এখানে থাকলে লিখে জানান, সাথে সেই পেজের লিংক দিন।${mail ? html` ঠিকানা: ${mail}।` : ""} আমরা দেখে দ্রুত সরাব আর আপনাকে লিখে উত্তর দেব।`],
    en: ["If somebody used your photo", html`If a photo or video that you took, or a photo of you, is here without your permission, write to us and send the link of the page.${mail ? html` Our address: ${mail}.` : ""} We will look at it, take it away quickly and write back to you.`],
  },
  {
    bn: ["ভুল তথ্য জানান", html`লগইন করে যেকোনো জায়গার পেজের নিচ থেকে জানাতে পারেন।${mail ? html` অন্য কথা থাকলে ${mail}।` : ""}`],
    en: ["Tell us about mistakes", html`Log in and use the link at the bottom of the page of any place.${mail ? html` For anything else: ${mail}.` : ""}`],
  },
];
