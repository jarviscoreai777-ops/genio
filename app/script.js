/* =========================================================
   Genio — script.js
   Plain JavaScript, no libraries.
   Sections:
     1. Languages + interface text (i18n)
     2. Storage  (the ONLY place that reads/writes saved data)
     3. App state
     4. Rendering
     5. Interactions (like, save, tabs, filters, language)
     6. Start
   ========================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     1. LANGUAGES + INTERFACE TEXT
     To add a language: add it to LANGS, then add a block with
     the same keys to I18N (copy "en" and translate). Quotes
     fall back to English if a translation is missing.
     --------------------------------------------------------- */
  const LANGS = {
    en: { label: "English", short: "EN" },
    bn: { label: "বাংলা", short: "বাং" }
  };
  const DEFAULT_LANG = "en";

  const I18N = {
    en: {
      tagline: "WORDS OF GREAT MINDS",
      tabAll: "All Quotes",
      tabSaved: "Saved",
      language: "Language",
      cat_all: "All",
      cat_faith: "Faith & Wisdom",
      cat_science: "Scientists & Thinkers",
      cat_athletes: "Athletes",
      cat_business: "Business",
      cat_rulers: "Leaders & Rulers",
      cat_writers: "Writers & Poets",
      cat_philosophy: "Philosophy",
      cat_film: "Film & Creators",
      cat_fun: "Just for Fun",
      like: "Like",
      unlike: "Remove like",
      save: "Save",
      unsave: "Remove from saved",
      saved: "Saved",
      attributed: "Commonly attributed",
      original: "Original",
      translated: "Translated into {lang}",
      swipe: "Swipe up",
      toastSaved: "Saved to your list",
      toastUnsaved: "Removed from saved",
      toastStorage: "Your browser blocks storage, so likes and saves will reset when you reload.",
      emptySavedTitle: "No saved quotes yet",
      emptySavedText: "Tap the bookmark on any quote and it will wait for you here.",
      emptyCatTitle: "Nothing here yet",
      emptyCatText: "There are no quotes in this category for this view.",
      browse: "Browse quotes",
      footerAbout: "Wisdom and motivation from great minds of every faith, field and corner of the world.",
      footerNote: "Some quotes are popularly attributed; translations may not be perfect. Please verify sources.",
      footerLegend: "Cards marked “Commonly attributed” are popular sayings whose original source is unclear.",
      backTop: "Back to top",
      endTitle: "You reached the end",
      roundTitle: "You have seen all {total} quotes",
      roundText: "Keep scrolling — they come again in a new order.",
      counter: "{n} / {total}",
      or_arabic: "Arabia & Islamic world",
      or_persian: "Persia",
      or_roman: "Ancient Rome",
      or_greek: "Ancient Greece",
      or_chinese: "China",
      or_indian: "India",
      or_bengali: "Bengal",
      or_european: "Europe",
      or_americas: "The Americas",
      or_african: "Africa",
      or_levant: "Middle East",
      or_japanese: "Japan",
      findOpen: "Search and categories",
      categories: "Categories",
      filterClear: "Show all quotes",
      more: "More options",
      send: "Send to a friend",
      ms_menu: "Messages",
      ms_btn: "Message",
      ms_new: "New message",
      ms_none: "No friends yet. Add a friend first, then you can send messages and quotes.",
      ms_find: "Find friends",
      ms_empty: "No messages yet. Say hello!",
      ms_place: "Write a message…",
      ms_older: "Older messages",
      ms_back: "All messages",
      ms_send_title: "Send this quote to a friend",
      ms_sent: "Sent ✓",
      ms_open_quote: "Open this quote",
      ms_quote_gone: "A quote (update Genio to see it)",
      ms_err_long: "Too long. Max 500 letters.",
      ms_err_links: "Links are not allowed in messages.",
      ms_err_denied: "Not sent. Wait a moment and try again. You can only message people who are still your friends.",
      me_unread: "{n} chats with new messages",
      share: "Share",
      copy: "Copy",
      copied: "Quote copied",
      copyFail: "Could not copy. Please copy by hand.",
      shareMaking: "Making image…",
      shareDownloaded: "Image saved to your device",
      shareFail: "Sharing is not available here",
      search: "Search",
      searchPlaceholder: "Search a name or word…",
      searchClose: "Close search",
      results: "{n} results",
      noResultsTitle: "No quotes found",
      noResultsText: "Try another name or word, in English or Bangla.",
      qotd: "Quote of the day",
      offlineReady: "Genio now works offline",
      photo: "Photo",
      mood_motivation: "Motivation",
      mood_sad: "Feeling low",
      mood_study: "Study",
      mood_success: "Success",
      mood_peace: "Peace of mind",
      moods: "Moods",
      about: "About",
      years: "Lived",
      country: "From",
      field: "Known for",
      wiki: "Read more on Wikipedia",
      close: "Close",
      comments: "Comments",
      commentBtn: "Comments",
      cm_title: "Comments",
      cm_empty: "No comments yet. Be the first!",
      cm_loading: "Loading…",
      cm_place: "Write a comment…",
      cm_send: "Send",
      cm_delete: "Delete",
      cm_block: "Block",
      cm_deleted: "Comment deleted.",
      cm_blocked: "This person can no longer like or comment.",
      cm_sure: "Sure? Tap again to delete",
      cm_sureBlock: "Block {name}? Tap again",
      cm_you: "You",
      cm_owner: "Owner mode: you can delete any comment.",
      cm_demo: "Demo: only on this phone, nobody else sees it.",
      cm_err_empty: "Please write something first.",
      cm_err_long: "Too long. Max 300 letters.",
      cm_err_links: "Links are not allowed in comments.",
      cm_err_fast: "Please wait 30 seconds before the next comment.",
      cm_err_denied: "Not allowed. You may be blocked.",
      cm_err_net: "Could not connect. Check your internet and try again.",
      cm_err_load: "Could not load comments.",
      ago_now: "just now",
      ago_m: "{n} min ago",
      ago_h: "{n} h ago",
      ago_d: "{n} d ago",
      si_title: "Sign in to like and comment",
      si_text: "Use your Google account. Your saved quotes stay in your account and come back if you reinstall the app or change phones. Your name will be shown next to your comments. Your email stays private: nobody else can see it.",
      si_btn: "Continue with Google",
      si_menu: "Sign in",
      pf_menu: "My profile",
      fr_menu: "Friends",
      pf_title: "My profile",
      pf_name: "Name",
      pf_user: "Username",
      pf_user_hint: "3–20 small English letters, numbers or _",
      pf_bio: "About you (optional)",
      pf_pic: "Picture",
      pf_color: "Colour",
      pf_save: "Save",
      pf_saved: "Profile saved.",
      pf_edit: "Edit profile",
      pf_err_name: "Please write your name.",
      pf_err_handle: "Username: 3–20 small English letters, numbers or _ only.",
      pf_err_taken: "This username is taken. Try another.",
      fr_title: "Friends",
      fr_search: "Search by name or @username",
      fr_none_found: "Nobody found.",
      fr_incoming: "Friend requests",
      fr_outgoing: "Requests you sent",
      fr_list: "Your friends",
      fr_empty: "No friends yet. Search above to add someone.",
      fr_add: "Add friend",
      fr_sent: "Request sent",
      fr_cancel: "Cancel",
      fr_accept: "Accept",
      fr_decline: "Reject",
      fr_is: "Friends ✓",
      fr_unfriend: "Unfriend",
      fr_sure_unfriend: "Sure? Tap again",
      fr_now: "You are now friends!",
      fr_profile_none: "This person has no profile yet.",
      me_btn: "My account",
      me_requests: "{n} new friend request(s)",
      so_menu: "Sign out",
      si_hello: "Signed in as {name}",
      syncBack: "Saved quotes back from your account: {n}",
      si_bye: "Signed out.",
      si_err: "Sign-in failed. Please try again.",
      si_err_domain: "Sign-in is not allowed on this web address yet. (Site owner: add it in Firebase > Authentication > Settings > Authorized domains.)",
      si_err_app: "Sign-in does not work in this old app version. Please update the app, or open genio.genioquotes-app.workers.dev in Chrome.",
      si_browser: "Your browser opened. Sign in there, then tap \"Back to the app\".",
      tapName: "Tap to learn about {name}",
      install: "Install app",
      iosInstall: "iPhone: tap Share, then “Add to Home Screen”",
      installed: "Genio is installed",
      daily: "Morning quote",
      daily_on: "On",
      daily_off: "Off",
      dailyStopped: "Morning quote is off",
      support: "Support email",
      fb_menu: "Give feedback",
      fb_title: "Your feedback",
      fb_sub: "Tell us what is good and what needs fixing. It helps make Genio better.",
      fb_rate: "How do you like Genio?",
      fb_r_good: "Love it",
      fb_r_ok: "It's okay",
      fb_r_bad: "Not good",
      fb_good: "What did you like?",
      fb_bad: "What is bad or needs fixing?",
      fb_contact: "Your email (optional, if you want a reply)",
      fb_send: "Send feedback",
      fb_sending: "Sending…",
      fb_thanks: "Thank you! Your feedback was sent.",
      fb_empty: "Please write something first.",
      fb_error: "Could not send. Please check your internet and try again.",
      fb_off: "Feedback is not switched on yet. (Site owner: see README, step 13.)"
    },
    bn: {
      tagline: "মহান মানুষদের কথা",
      tabAll: "সব উক্তি",
      tabSaved: "সেভ করা",
      language: "ভাষা",
      cat_all: "সব",
      cat_faith: "ধর্ম ও প্রজ্ঞা",
      cat_science: "বিজ্ঞানী ও চিন্তাবিদ",
      cat_athletes: "খেলোয়াড়",
      cat_business: "ব্যবসা",
      cat_rulers: "নেতা ও শাসক",
      cat_writers: "লেখক ও কবি",
      cat_philosophy: "দর্শন",
      cat_film: "সিনেমা ও ক্রিয়েটর",
      cat_fun: "শুধু মজা",
      like: "লাইক",
      unlike: "লাইক সরান",
      save: "সেভ",
      unsave: "সেভ থেকে সরান",
      saved: "সেভ করা",
      attributed: "প্রচলিত উক্তি",
      original: "মূল",
      translated: "{lang} ভাষায় অনুবাদ",
      swipe: "উপরে সোয়াইপ করুন",
      toastSaved: "আপনার তালিকায় সেভ হয়েছে",
      toastUnsaved: "সেভ থেকে সরানো হয়েছে",
      toastStorage: "আপনার ব্রাউজার স্টোরেজ বন্ধ রেখেছে, তাই রিলোড করলে লাইক ও সেভ মুছে যাবে।",
      emptySavedTitle: "এখনও কিছু সেভ করা হয়নি",
      emptySavedText: "যেকোনো উক্তির বুকমার্ক বাটনে চাপ দিন, সেটি এখানে জমা থাকবে।",
      emptyCatTitle: "এখানে এখনও কিছু নেই",
      emptyCatText: "এই ভাগে এই মুহূর্তে কোনো উক্তি নেই।",
      browse: "উক্তি দেখুন",
      footerAbout: "সব ধর্ম, সব পেশা আর পৃথিবীর সব প্রান্তের মহান মানুষদের প্রজ্ঞা ও অনুপ্রেরণা।",
      footerNote: "কিছু উক্তি প্রচলিতভাবে কারও নামে বলা হয়; অনুবাদ নিখুঁত না-ও হতে পারে। দয়া করে উৎস যাচাই করুন।",
      footerLegend: "“প্রচলিত উক্তি” লেখা কার্ডগুলো জনপ্রিয় কথা, যার মূল উৎস নিশ্চিত নয়।",
      backTop: "শুরুতে ফিরুন",
      endTitle: "আপনি শেষে পৌঁছেছেন",
      roundTitle: "আপনি সব {total}টি উক্তি দেখেছেন",
      roundText: "স্ক্রল করতে থাকুন — উক্তিগুলো নতুন ক্রমে আবার আসবে।",
      counter: "{n} / {total}",
      or_arabic: "আরব ও ইসলামি বিশ্ব",
      or_persian: "পারস্য",
      or_roman: "প্রাচীন রোম",
      or_greek: "প্রাচীন গ্রিস",
      or_chinese: "চীন",
      or_indian: "ভারতবর্ষ",
      or_bengali: "বাংলা",
      or_european: "ইউরোপ",
      or_americas: "আমেরিকা",
      or_african: "আফ্রিকা",
      or_levant: "মধ্যপ্রাচ্য",
      or_japanese: "জাপান",
      findOpen: "সার্চ ও ক্যাটাগরি",
      categories: "ক্যাটাগরি",
      filterClear: "সব উক্তি দেখান",
      more: "আরও অপশন",
      send: "বন্ধুকে পাঠান",
      ms_menu: "মেসেজ",
      ms_btn: "মেসেজ",
      ms_new: "নতুন মেসেজ",
      ms_none: "এখনও কোনো বন্ধু নেই। আগে বন্ধু যোগ করুন, তারপর মেসেজ আর উক্তি পাঠাতে পারবেন।",
      ms_find: "বন্ধু খুঁজুন",
      ms_empty: "এখনও কোনো মেসেজ নেই। প্রথম মেসেজটা আপনি পাঠান!",
      ms_place: "মেসেজ লিখুন…",
      ms_older: "আগের মেসেজ",
      ms_back: "সব মেসেজ",
      ms_send_title: "এই উক্তিটা বন্ধুকে পাঠান",
      ms_sent: "পাঠানো হয়েছে ✓",
      ms_open_quote: "উক্তিটা খুলুন",
      ms_quote_gone: "একটা উক্তি (দেখতে Genio আপডেট করুন)",
      ms_err_long: "অনেক বড়। সর্বোচ্চ ৫০০ অক্ষর।",
      ms_err_links: "মেসেজে লিংক দেওয়া যাবে না।",
      ms_err_denied: "পাঠানো যায়নি। একটু পরে আবার চেষ্টা করুন। শুধু এখনও বন্ধু আছে এমন মানুষকেই মেসেজ পাঠানো যায়।",
      me_unread: "{n}টা চ্যাটে নতুন মেসেজ",
      share: "শেয়ার",
      copy: "কপি",
      copied: "উক্তি কপি হয়েছে",
      copyFail: "কপি করা গেল না। হাতে কপি করুন।",
      shareMaking: "ছবি তৈরি হচ্ছে…",
      shareDownloaded: "ছবি আপনার ডিভাইসে সেভ হয়েছে",
      shareFail: "এখানে শেয়ার করা যাচ্ছে না",
      search: "খুঁজুন",
      searchPlaceholder: "নাম বা শব্দ লিখে খুঁজুন…",
      searchClose: "সার্চ বন্ধ করুন",
      results: "{n}টি ফলাফল",
      noResultsTitle: "কোনো উক্তি পাওয়া যায়নি",
      noResultsText: "অন্য নাম বা শব্দ লিখে দেখুন, বাংলা বা ইংরেজিতে।",
      qotd: "আজকের উক্তি",
      offlineReady: "Genio এখন ইন্টারনেট ছাড়াও চলবে",
      photo: "ছবি",
      mood_motivation: "অনুপ্রেরণা",
      mood_sad: "মন খারাপ",
      mood_study: "পড়াশোনা",
      mood_success: "সাফল্য",
      mood_peace: "মনের শান্তি",
      moods: "মুড",
      about: "পরিচিতি",
      years: "সময়কাল",
      country: "দেশ",
      field: "পরিচিতি",
      wiki: "উইকিপিডিয়ায় আরও পড়ুন",
      close: "বন্ধ করুন",
      comments: "মন্তব্য",
      commentBtn: "মন্তব্য",
      cm_title: "মন্তব্য",
      cm_empty: "এখনও কোনো মন্তব্য নেই। প্রথম মন্তব্যটা আপনিই করুন!",
      cm_loading: "লোড হচ্ছে…",
      cm_place: "মন্তব্য লিখুন…",
      cm_send: "পাঠান",
      cm_delete: "মুছুন",
      cm_block: "ব্লক",
      cm_deleted: "মন্তব্য মুছে ফেলা হয়েছে।",
      cm_blocked: "এই ব্যক্তি আর লাইক বা মন্তব্য করতে পারবে না।",
      cm_sure: "নিশ্চিত? মুছতে আবার চাপুন",
      cm_sureBlock: "{name}-কে ব্লক? আবার চাপুন",
      cm_you: "আপনি",
      cm_owner: "মালিক মোড: আপনি যেকোনো মন্তব্য মুছতে পারবেন।",
      cm_demo: "ডেমো: শুধু এই ফোনে থাকে, আর কেউ দেখে না।",
      cm_err_empty: "আগে কিছু লিখুন।",
      cm_err_long: "অনেক বড়। সর্বোচ্চ ৩০০ অক্ষর।",
      cm_err_links: "মন্তব্যে লিংক দেওয়া যাবে না।",
      cm_err_fast: "পরের মন্তব্যের আগে ৩০ সেকেন্ড অপেক্ষা করুন।",
      cm_err_denied: "অনুমতি নেই। হয়তো আপনাকে ব্লক করা হয়েছে।",
      cm_err_net: "সংযোগ হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।",
      cm_err_load: "মন্তব্য লোড করা যায়নি।",
      ago_now: "এইমাত্র",
      ago_m: "{n} মিনিট আগে",
      ago_h: "{n} ঘণ্টা আগে",
      ago_d: "{n} দিন আগে",
      si_title: "লাইক আর মন্তব্য করতে লগইন করুন",
      si_text: "আপনার Google অ্যাকাউন্ট দিয়ে লগইন হবে। সেভ করা উক্তি অ্যাকাউন্টে জমা থাকবে, তাই অ্যাপ মুছে গেলে বা ফোন বদলালে লগইন করলেই ফিরে আসবে। মন্তব্যের পাশে আপনার নাম দেখা যাবে। আপনার ইমেইল গোপন থাকবে, আর কেউ দেখতে পাবে না।",
      si_btn: "Google দিয়ে চালিয়ে যান",
      si_menu: "লগইন",
      pf_menu: "আমার প্রোফাইল",
      fr_menu: "বন্ধুরা",
      pf_title: "আমার প্রোফাইল",
      pf_name: "নাম",
      pf_user: "ইউজারনেম",
      pf_user_hint: "৩–২০টা ছোট হাতের ইংরেজি অক্ষর, সংখ্যা বা _",
      pf_bio: "আপনার সম্পর্কে (ইচ্ছা হলে)",
      pf_pic: "ছবি",
      pf_color: "রং",
      pf_save: "সেভ করুন",
      pf_saved: "প্রোফাইল সেভ হয়েছে।",
      pf_edit: "প্রোফাইল বদলান",
      pf_err_name: "আপনার নাম লিখুন।",
      pf_err_handle: "ইউজারনেমে শুধু ৩–২০টা ছোট হাতের ইংরেজি অক্ষর, সংখ্যা বা _ চলবে।",
      pf_err_taken: "এই ইউজারনেম আরেকজন নিয়েছে। অন্যটা দিন।",
      fr_title: "বন্ধুরা",
      fr_search: "নাম বা @ইউজারনেম দিয়ে খুঁজুন",
      fr_none_found: "কাউকে পাওয়া যায়নি।",
      fr_incoming: "বন্ধুত্বের রিকোয়েস্ট",
      fr_outgoing: "আপনার পাঠানো রিকোয়েস্ট",
      fr_list: "আপনার বন্ধুরা",
      fr_empty: "এখনও কোনো বন্ধু নেই। উপরে খুঁজে কাউকে যোগ করুন।",
      fr_add: "বন্ধু যোগ করুন",
      fr_sent: "রিকোয়েস্ট পাঠানো হয়েছে",
      fr_cancel: "বাতিল",
      fr_accept: "Accept",
      fr_decline: "Reject",
      fr_is: "বন্ধু ✓",
      fr_unfriend: "বন্ধু থেকে সরান",
      fr_sure_unfriend: "নিশ্চিত? আবার চাপুন",
      fr_now: "এখন আপনারা বন্ধু!",
      fr_profile_none: "এই ব্যক্তির এখনও প্রোফাইল নেই।",
      me_btn: "আমার অ্যাকাউন্ট",
      me_requests: "{n}টা নতুন বন্ধুত্বের রিকোয়েস্ট",
      so_menu: "লগআউট",
      si_hello: "{name} হিসেবে লগইন হয়েছে",
      syncBack: "আপনার সেভ করা {n}টি উক্তি ফিরে এসেছে।",
      si_bye: "লগআউট হয়েছে।",
      si_err: "লগইন হয়নি। আবার চেষ্টা করুন।",
      si_err_domain: "এই ঠিকানায় এখনও লগইন চালু হয়নি। (মালিক: Firebase > Authentication > Settings > Authorized domains-এ ঠিকানাটা যোগ করুন।)",
      si_err_app: "অ্যাপের এই পুরোনো সংস্করণে লগইন হয় না। অ্যাপ আপডেট করুন, বা Chrome-এ genio.genioquotes-app.workers.dev খুলুন।",
      si_browser: "ব্রাউজার খুলেছে। সেখানে লগইন করে \"অ্যাপে ফিরে যান\" চাপুন।",
      tapName: "{name} সম্পর্কে জানতে চাপুন",
      install: "অ্যাপ হিসেবে ইনস্টল করুন",
      iosInstall: "আইফোনে: Share চাপুন, তারপর “Add to Home Screen”",
      installed: "Genio ইনস্টল হয়েছে",
      daily: "সকালের উক্তি",
      daily_on: "চালু",
      daily_off: "বন্ধ",
      dailyStopped: "সকালের উক্তি বন্ধ হয়েছে",
      support: "সাপোর্ট ইমেইল",
      fb_menu: "মতামত দিন",
      fb_title: "আপনার মতামত",
      fb_sub: "কী ভালো লাগল আর কী ঠিক করা দরকার, জানান। এতে Genio আরও ভালো হবে।",
      fb_rate: "Genio কেমন লাগছে?",
      fb_r_good: "খুব ভালো",
      fb_r_ok: "মোটামুটি",
      fb_r_bad: "ভালো না",
      fb_good: "কী ভালো লাগল?",
      fb_bad: "কী খারাপ বা ঠিক করা দরকার?",
      fb_contact: "আপনার ইমেইল (ইচ্ছা হলে, উত্তর চাইলে)",
      fb_send: "মতামত পাঠান",
      fb_sending: "পাঠানো হচ্ছে…",
      fb_thanks: "ধন্যবাদ! আপনার মতামত পাঠানো হয়েছে।",
      fb_empty: "আগে কিছু লিখুন।",
      fb_error: "পাঠানো যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।",
      fb_off: "মতামত নেওয়া এখনও চালু হয়নি। (সাইটের মালিক: README-র ১৩ নম্বর ধাপ দেখুন।)"
    }
  };
  // Cultural themes: each quote's "origin" picks one (see style.css "Cultural themes")
  const THEMES = ["arabic", "persian", "roman", "greek", "chinese", "indian", "bengali", "european", "americas", "african", "levant", "japanese"];

  const CATEGORIES = ["all", "faith", "philosophy", "science", "athletes", "film", "business", "rulers", "writers", "fun"];
  /* Emoji after each quote (add ?emoji=0 to the address to hide them) */
  const EMOJI_ON = !/[?&]emoji=0/.test(location.search);
  function catLabel(c) { return t("cat_" + c); }
  // one emoji that fits the meaning, right after the quote line (not on faith cards)
  const QUOTE_EMOJI = window.GENIO_EMOJI || {};
  function quoteEmoji(q) {
    const e = EMOJI_ON && q.category !== "faith" && (q.emoji || QUOTE_EMOJI[q.id]);
    return e ? ' <span class="q-emoji" aria-hidden="true">' + esc(e) + "</span>" : "";
  }
  const PALETTE_COUNT = 12;

  /* ---------------------------------------------------------
     2. STORAGE
     Everything that remembers the visitor is in this block.
     Later, replace the inside of these functions with calls
     to a real database (for example Supabase) and a login.
     --------------------------------------------------------- */
  const Store = (function () {
    const KEY = "genio.v1";
    let memory = { likes: [], saves: [], lang: null };
    let available = true;

    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const data = JSON.parse(raw);
        memory.likes = Array.isArray(data.likes) ? data.likes : [];
        memory.saves = Array.isArray(data.saves) ? data.saves : [];
        memory.lang = typeof data.lang === "string" ? data.lang : null;
      }
      // test write
      window.localStorage.setItem(KEY + ".test", "1");
      window.localStorage.removeItem(KEY + ".test");
    } catch (e) {
      available = false;
    }

    function persist() {
      if (!available) return;
      try { window.localStorage.setItem(KEY, JSON.stringify(memory)); }
      catch (e) { available = false; }
    }

    function toggleIn(list, id) {
      const i = list.indexOf(id);
      if (i === -1) { list.push(id); return true; }
      list.splice(i, 1); return false;
    }

    return {
      isAvailable: function () { return available; },
      /** Returns a copy of what this visitor has liked/saved + their language. */
      getState: function () {
        return { likes: memory.likes.slice(), saves: memory.saves.slice(), lang: memory.lang };
      },
      /** Like or unlike a quote. Returns true if it is now liked. */
      toggleLike: function (id) { const on = toggleIn(memory.likes, id); persist(); return on; },
      /** Online likes: keep a copy on this phone, used to pick the morning quotes. */
      setLike: function (id, on) { if (on !== (memory.likes.indexOf(id) !== -1)) { toggleIn(memory.likes, id); persist(); } },
      /** Save or unsave a quote. Returns true if it is now saved. */
      toggleSave: function (id) { const on = toggleIn(memory.saves, id); persist(); return on; },
      /** Remember the chosen language. */
      setLang: function (lang) { memory.lang = lang; persist(); },
      /** Put in the lists that came from the visitor's account. */
      replace: function (d) { memory.saves = d.saves.slice(); memory.likes = d.likes.slice(); memory.lang = d.lang || null; persist(); }
    };
  })();

  /* Online likes + comments (social.js). null = off, the site works as before. */
  const SOCIAL = window.GenioSocial && window.GenioSocial.enabled ? window.GenioSocial : null;

  /* ---------------------------------------------------------
     3. APP STATE
     --------------------------------------------------------- */
  const ALL_QUOTES = interleave(Array.isArray(window.GENIO_QUOTES) ? window.GENIO_QUOTES : []);
  const saved0 = Store.getState().lang;
  const state = {
    lang: LANGS[saved0] ? saved0 : DEFAULT_LANG,
    tab: "all",
    category: "all",
    mood: "",
    query: ""
  };
  const MOODS = ["motivation", "sad", "study", "success", "peace"];
  const MOOD_SETS = {};
  (function () {
    const m = window.GENIO_MOODS || {};
    MOODS.forEach(function (k) { MOOD_SETS[k] = {}; (m[k] || []).forEach(function (id) { MOOD_SETS[k][id] = true; }); });
  })();

  // Mix categories so the "All" feed feels varied (faith, science, athletes, ...)
  function interleave(list, rotate) {
    const groups = {};
    list.forEach(function (q) { (groups[q.category] = groups[q.category] || []).push(q); });
    const keys = CATEGORIES.filter(function (c) { return groups[c]; });
    Object.keys(groups).forEach(function (k) { if (keys.indexOf(k) === -1) keys.push(k); });
    if (rotate && keys.length > 1) { const r = Math.floor(Math.random() * keys.length); keys.push.apply(keys, keys.splice(0, r)); }
    const out = [];
    let added = true;
    while (added) {
      added = false;
      keys.forEach(function (k) { const q = groups[k].shift(); if (q) { out.push(q); added = true; } });
    }
    return out;
  }

  /* ---------------------------------------------------------
     helpers
     --------------------------------------------------------- */
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Graphics quality, chosen automatically for each phone:
       high = all effects (strong phones)
       mid  = no scroll parallax and no blur effect on words (most phones)
       low  = also no endless background animations ("lite", cheap phones)
     If scrolling is still slow, it steps down by itself and remembers it.
     Force one for testing with ?q=high, ?q=mid or ?q=low (?lite=1 = low). */
  const QUALITY_KEY = "genio.quality.v1";
  const QUALITY = (function () {
    const m = location.search.match(/[?&]q=(high|mid|low)/);
    if (m) return m[1];
    if (/[?&]lite=1/.test(location.search)) return "low";
    if (/[?&]lite=0/.test(location.search)) return "high";
    // v13: Sir's S24 Ultra still felt jank with the moving layers, so every
    // phone now gets the calm, smooth look: nothing moves while you scroll,
    // only a short entrance after a card stops. (?q=high still shows all effects.)
    return "low";
  })();
  let qualityNow = QUALITY;
  function applyQuality(q) {
    qualityNow = q;
    const c = document.documentElement.classList;
    c.remove("q-high", "q-mid", "q-low", "lite");
    c.add("q-" + q);
    if (q === "low") c.add("lite");
  }
  applyQuality(QUALITY);
  const forcedQuality = /[?&](q|lite)=/.test(location.search);
  // watch the first few seconds of scrolling; step down once if frames are slow
  const perfWatch = { frames: [], last: 0, active: false, done: forcedQuality || QUALITY === "low", until: 0 };
  function watchScrollSpeed() {
    if (perfWatch.done || perfWatch.active) return;
    perfWatch.active = true; perfWatch.last = 0; perfWatch.until = performance.now() + 1200;
    requestAnimationFrame(function tick(t) {
      if (perfWatch.last) perfWatch.frames.push(t - perfWatch.last);
      perfWatch.last = t;
      if (t < perfWatch.until) { requestAnimationFrame(tick); return; }
      perfWatch.active = false;
      if (perfWatch.frames.length < 90) return; // need about 3 short scrolls of data
      const f = perfWatch.frames.slice().sort(function (x, y) { return x - y; });
      const p75 = f[Math.floor(f.length * 0.75)];
      perfWatch.done = true;
      if (p75 > 28) {
        const next = qualityNow === "high" ? "mid" : "low";
        applyQuality(next);
        if (next !== "high") clearParallax();
        try { localStorage.setItem(QUALITY_KEY, next); } catch (e) {}
      }
    });
  }

  function t(key) {
    const pack = I18N[state.lang] || I18N[DEFAULT_LANG];
    return pack[key] != null ? pack[key] : (I18N[DEFAULT_LANG][key] || key);
  }
  function pick(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj[DEFAULT_LANG] || "";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toLocalDigits(n) {
    const s = String(n);
    if (state.lang !== "bn") return s;
    return s.replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; });
  }
  // small deterministic pseudo-random (same sparkles every time)
  function rand(seed) { const x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x); }

  /* ---------------------------------------------------------
     4. RENDERING
     --------------------------------------------------------- */
  const els = {
    app: $("#app"),
    header: $("#header"),
    feed: $("#feed"),
    chips: $("#searchPanel"),
    findBtn: $("#findBtn"),
    filterPill: $("#filterPill"),
    langBtn: $("#langBtn"),
    langMenu: $("#langMenu"),
    langCode: $("#langCode"),
    savedCount: $("#savedCount"),
    toast: $("#toast"),
    searchBar: $("#searchBar"),
    searchInput: $("#searchInput"),
    searchClose: $("#searchClose"),
    searchCount: $("#searchCount")
  };

  const ICONS = {
    person: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    comment: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M4.5 5.5h15a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.6 3.4c-.4.3-.9 0-.9-.5V17.5h0A1.5 1.5 0 0 1 3 16V7a1.5 1.5 0 0 1 1.5-1.5z"/></svg>',
    google: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.7-4.9H1.3v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.3 14.4a7.2 7.2 0 0 1 0-4.7V6.6H1.3a12 12 0 0 0 0 10.8l4-3z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"/></svg>',
    quote: '<svg class="quote-mark reveal" style="--i:0" viewBox="0 0 34 26" aria-hidden="true"><path fill="currentColor" d="M0 26V15.6C0 6.9 4.6 1.7 13.1 0l1.5 3.6C9.7 5 7.5 8 7.3 12h6.3v14H0zm19.4 0V15.6C19.4 6.9 24 1.7 32.5 0L34 3.6c-4.9 1.4-7.1 4.4-7.3 8.4H33v14H19.4z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="heart-fill" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M12 20.3s-7.6-4.6-9.3-9.4C1.6 7.6 3.7 4.3 7 4.1c2-.1 3.6 1 5 2.8 1.4-1.8 3-2.9 5-2.8 3.3.2 5.4 3.5 4.3 6.8-1.7 4.8-9.3 9.4-9.3 9.4z"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="bm-fill" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.3-6.5 4.3v-16a1 1 0 0 1 1-1z"/></svg>',
    source: '<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5zM4 5.5v16"/></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c0 6.6 5.4 12 12 12-6.6 0-12 5.4-12 12 0-6.6-5.4-12-12-12C6.6 12 12 6.6 12 0z"/></svg>',
    chevron: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M6 14l6-6 6 6"/></svg>',
    bookmarkBig: '<svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.3-6.5 4.3v-16a1 1 0 0 1 1-1z"/></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></g></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M21 3.5 10.5 14M21 3.5 14.5 21l-4-7-7-4L21 3.5z"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M12 15V3.5M7.5 8 12 3.5 16.5 8M5 12.5v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><g class="ic-copy" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6.5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/></g><path class="ic-check" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    sun: '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0c0 6.6 5.4 12 12 12-6.6 0-12 5.4-12 12 0-6.6-5.4-12-12-12C6.6 12 12 6.6 12 0z"/></svg>',
    up: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12 19V5M6 11l6-6 6 6"/></svg>'
  };

  function sparkles(seed) {
    let html = "";
    for (let i = 0; i < 4; i++) {
      const r1 = rand(seed * 7 + i), r2 = rand(seed * 13 + i * 3), r3 = rand(seed * 3 + i * 11);
      const size = 6 + Math.round(r3 * 9);
      html += '<span class="spark" style="--x:' + (6 + r1 * 86).toFixed(1) + '%;--y:' + (8 + r2 * 84).toFixed(1) +
        '%;--s:' + size + 'px;--d:' + (4 + r3 * 4).toFixed(1) + 's;--delay:' + (r1 * 4).toFixed(1) + 's">' + ICONS.spark + "</span>";
    }
    return html;
  }

  function background(paletteIndex, seed, themed) {
    return '<div class="card-bg" aria-hidden="true">' +
      (themed ? '<span class="theme-scene"></span>' : "") +
      '<span class="orb orb-1"></span><span class="orb orb-2"></span></div>';
  }

  /* ---------- Speaker picture ----------
     1. A real photo/painting with a free licence (photos.js), or
     2. a respectful symbol for scriptures, prophets and companions
        (no faces are shown for them), or
     3. the person's initials in gold.                              */
  const PHOTOS = window.GENIO_PHOTOS || {};
  // Always a symbol, never a face: scriptures, the Prophet ﷺ, companions
  const SYMBOL_OF = {
    "The Holy Qur'an": "islam",
    "Prophet Muhammad ﷺ": "islam",
    "Umar ibn al-Khattab": "islam",
    "Ali ibn Abi Talib": "islam",
    "Khalid ibn al-Walid": "islam",
    "The Bible": "cross",
    "Bhagavad Gita": "om",
    "Zoroastrian teaching": "flame",
    "Hillel the Elder": "scroll",
    "Japanese proverb": "enso"
  };
  // A free photo/painting is shown when we have one; otherwise this symbol
  const SYMBOL_IF_NO_PHOTO = { "Gautama Buddha": "wheel", "Guru Nanak": "khanda" };
  const G = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const SYMBOLS = {
    // crescent and star (outline draws on, then fills; the star pops and twinkles)
    islam: '<path ' + G + ' stroke-width="1.6" d="M30 12.51A14 14 0 1 0 30 35.49A11.54 11.54 0 1 1 30 12.51Z"/>' +
      '<path class="sym-fill" fill="currentColor" fill-opacity=".9" d="M30 12.51A14 14 0 1 0 30 35.49A11.54 11.54 0 1 1 30 12.51Z"/>' +
      '<path class="sym-star" fill="currentColor" d="M34.20 19.00L35.43 22.30L38.96 22.45L36.20 24.65L37.14 28.05L34.20 26.10L31.26 28.05L32.20 24.65L29.44 22.45L32.97 22.30Z"/>',
    cross: '<g ' + G + ' stroke-width="2.4"><path d="M24 7v34M14 17h20"/></g><circle cx="24" cy="17" r="13" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1"/>',
    om: '<g ' + G + ' stroke-width="2.2"><path d="M11 15.5c3.5-4 12-3.6 12 2.6 0 4-3.6 6.2-8 6.2 6 0 10 2.6 9.4 7.8-.7 6-9.6 7.4-14.2 2.6"/>' +
      '<path d="M23.5 25c5.5-3 12-2.4 14 3.4 1.8 5.6-1.6 10.4-6.6 9.6"/><path d="M27 10.5c3 3.2 9 3.2 12 0"/></g><circle cx="33" cy="6.2" r="1.8" fill="currentColor"/>',
    scroll: '<g ' + G + '><rect x="14" y="12" width="20" height="24" rx="2"/><path d="M11 9v30M37 9v30M18 18h12M18 23h12M18 28h8"/></g>',
    wheel: '<g ' + G + '><circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="4"/><path d="M24 9v30M9 24h30M13.4 13.4l21.2 21.2M34.6 13.4L13.4 34.6"/></g>',
    khanda: '<g ' + G + '><circle cx="24" cy="25" r="9"/><path d="M24 6v32M21 9h6"/><path d="M14 16c-6 6-4 16 4 20M34 16c6 6 4 16-4 20"/></g>',
    flame: '<path ' + G + ' d="M24 40c-7 0-11-5-10-11 1-5 5-7 6-13 4 3 5 7 4 10 2-1 3-3 3-6 5 4 8 9 7 13-1 4-4 7-10 7z"/><path ' + G + ' d="M24 40c-3 0-4-2-4-4 0-3 3-4 4-7 2 2 4 4 4 7 0 2-1 4-4 4z"/>',
    enso: '<path fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" d="M33 12A14 14 0 1 0 38 22"/>'
  };
  // the honorific ﷺ after the Prophet's name is shown a little larger
  function nameHtml(str) { return esc(str).replace(/\uFDFA/g, '<span class="saw" lang="ar">\uFDFA</span>'); }
  function symbolSvg(sym) {
    return '<svg viewBox="0 0 48 48" class="sym-svg">' + SYMBOLS[sym].replace(/<(path|rect|circle)(?=[^>]*stroke=)/g, '<$1 pathLength="1"') + "</svg>";
  }
  function symbolOf(name) {
    if (SYMBOL_OF[name]) return SYMBOL_OF[name];
    const ph = PHOTOS[name];
    if (SYMBOL_IF_NO_PHOTO[name] && !(ph && ph.src)) return SYMBOL_IF_NO_PHOTO[name];
    return "";
  }
  /* Big, soft, faded picture behind the text (photo, symbol or silhouette) */
  function portraitHtml(q) {
    const name = q.author && q.author.en;
    const sym = symbolOf(name);
    if (sym) return '<div class="portrait pt-symbol" aria-hidden="true">' + symbolSvg(sym) + "</div>";
    const ph = PHOTOS[name];
    if (ph && ph.src) return '<div class="portrait pt-photo" aria-hidden="true"><img src="' + esc(ph.src) + '" alt="" width="320" height="320" decoding="async"></div>';
    return '<div class="portrait pt-sil" aria-hidden="true">' + silhouetteHtml(q).replace('class="avatar av-sil"', 'class="pt-sil-inner"') + "</div>";
  }
  function initials(name) {
    const words = String(name).replace(/[^A-Za-z\u00C0-\u024F .'-]/g, "").split(/\s+/).filter(function (w) { return w.length > 1 || /[A-Z]/.test(w); });
    if (!words.length) return "G";
    const first = words[0][0], last = words.length > 1 ? words[words.length - 1][0] : "";
    return (first + last).toUpperCase();
  }
  function avatarHtml(q) {
    const name = q.author && q.author.en;
    const sym = symbolOf(name);
    if (sym) return '<span class="avatar av-symbol" aria-hidden="true">' + symbolSvg(sym) + "</span>";
    const ph = PHOTOS[name];
    if (ph && ph.src) {
      return '<span class="avatar av-photo" data-initials="' + esc(initials(name)) + '"><img src="' + esc(ph.src) + '" alt="' + esc(pick(q.author)) + '" width="128" height="128" decoding="async"' +
        (ph.pos ? ' style="object-position:' + esc(ph.pos) + '"' : "") + "></span>";
    }
    return silhouetteHtml(q);
  }
  /* No free photo: a self-drawn, faceless silhouette (copyright-free).
     The outline (hair, glasses, clothes) follows the person, the face stays empty. */
  const LOOKS = {
    "Steve Jobs": { hair: "receding", beard: "stubble", glasses: "round", wear: "turtleneck" },
    "Elon Musk": { hair: "short", wear: "suitOpen" },
    "Cristiano Ronaldo": { hair: "quiff", wear: "jersey", number: "7" },
    "Bill Gates": { hair: "side", glasses: "rect", wear: "suitTie" },
    "Jeff Bezos": { hair: "bald", wear: "suitOpen" },
    "Bruce Lee": { hair: "side", wear: "tshirt" },
    "Nelson Mandela": { hair: "grey", wear: "shirt" },
    "A. P. J. Abdul Kalam": { hair: "long", wear: "suitOpen" },
    "Richard Feynman": { hair: "wavy", wear: "suitTie" },
    "Pelé": { hair: "short", wear: "jersey", number: "10" },
    "Lao Tzu": { hair: "bald", beard: "full", wear: "robe" },
    "John S. Mbiti": { hair: "short", glasses: "rect", wear: "suitTie" }
  };
  function lookFor(q) {
    if (LOOKS[q.author.en]) return LOOKS[q.author.en];
    if (q.category === "athletes") return { hair: "short", wear: "jersey" };
    if (q.category === "business" || q.category === "rulers") return { hair: "short", wear: "suitTie" };
    if (q.origin === "greek" || q.origin === "roman") return { hair: "short", beard: "full", wear: "robe" };
    if (["arabic", "persian", "indian", "levant", "bengali", "chinese", "japanese"].indexOf(q.origin) !== -1) return { hair: "short", beard: "full", wear: "robe" };
    return { hair: "side", wear: "suitOpen" };
  }
  const HAIR = {
    short: '<path d="M21.6 22c-.6-7.4 4-11.6 10.4-11.6s11 4.2 10.4 11.6c-1.4-3.6-4-5.8-10.4-5.8S23 18.4 21.6 22z"/>',
    side: '<path d="M21.5 23c-1-8 4-12.8 11-12.6 6.6.2 10.6 4.6 9.9 12.4-1-3.4-2.6-5.6-5.4-6.6-4.6 1.8-10.6 1.6-15.5 6.8z"/>',
    quiff: '<path d="M21.6 22.5c-.8-6.8 2.4-11 7-12.4 3.4-3 9.4-3 12.6.6 1.8 2.4 1.6 6.8.6 11.4-1.2-3.4-3.6-5.4-9.6-5.4-6.2 0-9.2 2.2-10.6 5.8z"/>',
    receding: '<path d="M21.7 27.5c-.9-4.6-.3-8 1.8-10.4.6 2.4 1.6 3.8 3 4.6-2 1.2-3.6 3-4.8 5.8zM42.3 27.5c.9-4.6.3-8-1.8-10.4-.6 2.4-1.6 3.8-3 4.6 2 1.2 3.6 3 4.8 5.8z"/>',
    wavy: '<path d="M21 24c-2-9 3-14.6 11-14.6s13 5.6 11 14.6c-.6-2.6-1.6-4.4-3-5.4-1.4 1.6-3.4 1-4.6-.4-1.6 1.6-4.4 1.6-6 0-1.4 1.4-3.6 1.6-5 .2-1.6 1.2-2.6 3-3.4 5.6z"/>',
    long: '<path d="M20.6 30c-2.4-12 2.6-19.6 11.4-19.6S45.8 18 43.4 30c-.4-6.6-2.4-10.6-6-12.4-4.4 1.4-9.6 1.4-14 0-1.4 2.8-2.6 7-2.8 12.4z"/>',
    grey: '<path d="M21.6 22c-.6-7.4 4-11.6 10.4-11.6s11 4.2 10.4 11.6c-1.4-3.6-4-5.8-10.4-5.8S23 18.4 21.6 22z" fill="#FCF3EA" fill-opacity=".75"/>',
    bald: ""
  };
  const WEAR = {
    turtleneck: '<path d="M24.5 35.5h15v7.5q-7.5 3.4-15 0z" fill="#0F3D3A" fill-opacity=".55"/><path d="M24.9 38h14.2M24.9 40.4h14.2" stroke="#F5DABF" stroke-opacity=".35" stroke-width=".7"/>',
    suitTie: '<path d="M25 41l7 9 7-9" fill="none" stroke="#0F3D3A" stroke-width="2.2" stroke-linejoin="round"/><path d="M32 50l-2.4 4 2.4 10 2.4-10z" fill="#0F3D3A" opacity=".75"/><path d="M20 44l9 9M44 44l-9 9" stroke="#0F3D3A" stroke-width="1.6" opacity=".55"/>',
    suitOpen: '<path d="M25.5 41l6.5 8 6.5-8" fill="none" stroke="#0F3D3A" stroke-width="2" stroke-linejoin="round"/><path d="M20 44l9 10M44 44l-9 10" stroke="#0F3D3A" stroke-width="1.6" opacity=".55"/>',
    jersey: '<path d="M25 41q7 7 14 0" fill="none" stroke="#0F3D3A" stroke-width="2.6"/><path d="M14 52q4-4 8-5M50 52q-4-4-8-5" stroke="#0F3D3A" stroke-width="2" opacity=".55" fill="none"/>',
    tshirt: '<path d="M25.5 41q6.5 5 13 0" fill="none" stroke="#0F3D3A" stroke-width="2"/>',
    shirt: '<path d="M26 41l6 6 6-6M32 47v17" fill="none" stroke="#0F3D3A" stroke-width="1.8" stroke-linejoin="round"/>',
    robe: '<path d="M24 42q8 5 16 0M27 44q5 10 5 20M37 44q-5 10-5 20" fill="none" stroke="#0F3D3A" stroke-width="1.6" opacity=".6"/>'
  };
  function silhouetteHtml(q) {
    const L = lookFor(q);
    let beard = "";
    if (L.beard === "full") beard = '<path d="M22.4 28c.4 7 4.4 11.4 9.6 11.4s9.2-4.4 9.6-11.4c-2 3-5.4 4.4-9.6 4.4s-7.6-1.4-9.6-4.4z" fill="currentColor"/>';
    if (L.beard === "stubble") beard = '<path d="M23.4 30.5c1.4 5 4.6 7.8 8.6 7.8s7.2-2.8 8.6-7.8" fill="none" stroke="#0F3D3A" stroke-opacity=".35" stroke-width="1.6" stroke-dasharray=".6 1"/>';
    let glasses = "";
    if (L.glasses === "round") glasses = '<g fill="none" stroke="#0F3D3A" stroke-opacity=".7" stroke-width="1.1"><circle cx="27.6" cy="25" r="3.3"/><circle cx="36.4" cy="25" r="3.3"/><path d="M30.9 25h2.2M24.3 24.6l-2.4-.6M39.7 24.6l2.4-.6"/></g>';
    if (L.glasses === "rect") glasses = '<g fill="none" stroke="#0F3D3A" stroke-opacity=".7" stroke-width="1.1"><rect x="23.6" y="22.6" width="7" height="4.8" rx="1.4"/><rect x="33.4" y="22.6" width="7" height="4.8" rx="1.4"/><path d="M30.6 24.6h2.8"/></g>';
    const num = L.number ? '<text x="32" y="60" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="9" fill="#0F3D3A" fill-opacity=".55">' + esc(L.number) + "</text>" : "";
    const body = L.wear === "robe" ? '<path d="M6 66c0-16 11.5-26 26-26s26 10 26 26z" fill="currentColor" fill-opacity=".62"/>'
      : '<path d="M8 66c0-17 10.7-25 24-25s24 8 24 25z" fill="currentColor" fill-opacity=".62"/>';
    return '<span class="avatar av-sil" aria-hidden="true"><svg viewBox="0 0 64 64">' +
      '<circle class="sil-ring" cx="32" cy="32" r="31" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="2 3"/>' +
      '<g class="sil-body"><path d="M27.4 32h9.2v10h-9.2z" fill="currentColor" fill-opacity=".8"/>' + body + (WEAR[L.wear] || "") + num + "</g>" +
      '<g class="sil-head"><ellipse cx="32" cy="25" rx="10.5" ry="12.2" fill="currentColor" fill-opacity=".9"/>' + beard +
      '<g fill="currentColor">' + (HAIR[L.hair] || "") + "</g>" + glasses + "</g></svg></span>";
  }
  function photoCredit(q) {
    const ph = PHOTOS[q.author && q.author.en];
    if (!ph || !ph.src || symbolOf(q.author.en)) return "";
    return '<p class="photo-credit reveal" style="--i:6">' + esc(t("photo")) + ": " + esc(ph.credit || "Wikimedia Commons") + " · " + esc(ph.license || "") + "</p>";
  }

  // split the quote into words so they can float in one by one
  function wordsHtml(text) {
    const parts = text.split(/(\s+)/);
    let k = 0, out = "";
    parts.forEach(function (w) {
      if (!w) return;
      if (/^\s+$/.test(w)) { out += " "; return; }
      out += '<span class="w" style="--d:' + Math.min(k * 38, 900) + 'ms">' + esc(w) + "</span>";
      k++;
    });
    return out;
  }

  // The original line stays the same in every language. It is hidden only when the
  // text under it is already in that language (an English quote on the English site).
  function originalOf(q) {
    const o = q.original;
    return o && o.text && o.lang !== state.lang ? o : null;
  }

  // label for a top line that is our translation, not the person's own words
  const LINE_LANGS = {
    ar: ["Arabic", "আরবি"], bn: ["Bangla", "বাংলা"], de: ["German", "জার্মান"], es: ["Spanish", "স্প্যানিশ"], fa: ["Persian", "ফারসি"],
    fr: ["French", "ফরাসি"], grc: ["Ancient Greek", "প্রাচীন গ্রিক"], gu: ["Gujarati", "গুজরাটি"], it: ["Italian", "ইতালীয়"],
    ja: ["Japanese", "জাপানি"], la: ["Latin", "লাতিন"], mr: ["Marathi", "মারাঠি"], nb: ["Norwegian", "নরওয়েজীয়"], nl: ["Dutch", "ডাচ"],
    pl: ["Polish", "পোলিশ"], pt: ["Portuguese", "পর্তুগিজ"], ru: ["Russian", "রুশ"], ur: ["Urdu", "উর্দু"], zh: ["Chinese", "চীনা"],
    ak: ["Akan (Twi)", "আকান (টুই)"], ig: ["Igbo", "ইগবো"], ps: ["Pashto", "পশতু"], sr: ["Serbian", "সার্বীয়"], sw: ["Swahili", "সোয়াহিলি"],
    ta: ["Tamil", "তামিল"], te: ["Telugu", "তেলুগু"], xh: ["Xhosa", "খোসা"]
  };
  function translatedLabel(o) {
    return t("translated").replace("{lang}", LINE_LANGS[o.lang][state.lang === "bn" ? 1 : 0]);
  }

  // the person's country (people.js), or the broad region when a person has no entry there
  function placeOf(q) {
    const name = q.author.en, info = window.GENIO_PEOPLE && window.GENIO_PEOPLE[name];
    const place = (window.GENIO_PLACES && window.GENIO_PLACES[name]) || (info && info.country);
    if (place) return pick(place);
    return THEMES.indexOf(q.origin) !== -1 ? t("or_" + q.origin) : "";
  }

  function quoteCard(q, index, n, total, s, qotd) {
    const online = SOCIAL && SOCIAL.cached(q.id);
    const liked = SOCIAL ? !!(online && online.liked) : s.likes.indexOf(q.id) !== -1;
    const likeNum = SOCIAL ? (online ? toLocalDigits(online.likes) : "") : toLocalDigits(liked ? 1 : 0);
    const isSaved = s.saves.indexOf(q.id) !== -1;
    const text = pick(q.text);
    const long = text.length > (state.lang === "bn" ? 120 : 130);
    const pal = index % PALETTE_COUNT;
    const themed = THEMES.indexOf(q.origin) !== -1;
    const look = themed ? "th-" + q.origin + (index % 2 ? " alt" : "") : "pal-" + pal;
    const num = parseInt(String(q.id).replace(/\D/g, ""), 10) || index;

    const place = placeOf(q);
    const orig = originalOf(q);
    const original = orig
      ? '<p class="original reveal' + (orig.text.length > 80 ? " is-long" : "") + (orig.text.length > 200 ? " is-verylong" : "") + '" style="--i:1" lang="' + esc(orig.lang || "") + '" dir="' + esc(orig.dir || "ltr") + '">' + esc(orig.text) + "</p>" +
        (orig.translated ? '<p class="tr-note reveal" style="--i:1">' + esc(translatedLabel(orig)) + "</p>" : "")
      : "";
    const attributed = q.confidence === "attributed"
      ? '<span class="attr-badge">' + esc(t("attributed")) + "</span>" : "";

    return (
      '<article class="card ' + look + (orig ? " has-original" : "") + (qotd ? " is-qotd" : "") + '" data-id="' + esc(q.id) + '" aria-roledescription="quote" aria-label="' + esc(pick(q.author)) + '">' +
        background(pal, num, themed) + portraitHtml(q) +
        '<div class="card-scroll"><div class="card-inner">' +
          '<div class="card-meta reveal" style="--i:0">' +
            (qotd ? '<span class="qotd-badge">' + ICONS.sun + esc(t("qotd")) + " · " + esc(todayLabel()) + "</span>" : "") +
            '<span class="cat-chip">' + esc(catLabel(q.category)) + "</span>" + attributed +
            (place ? '<span class="origin-chip">' + esc(place) + "</span>" : "") + "</div>" +
          ICONS.quote +
          original +
          '<blockquote class="q-text' + (long ? " is-long" : "") + '">' + wordsHtml(text) + quoteEmoji(q) + "</blockquote>" +
          '<div class="gold-line reveal" style="--i:3"></div>' +
          '<div class="person reveal" style="--i:3" role="button" tabindex="0" data-person="' + esc(q.author.en) + '" aria-label="' + esc(t("tapName").replace("{name}", pick(q.author))) + '">' + avatarHtml(q) +
            '<div class="person-text"><p class="author">' + nameHtml(pick(q.author)) + "</p>" +
            '<p class="role">' + esc(pick(q.role)) + "</p></div></div>" +
          '<p class="source reveal" style="--i:5">' + ICONS.source + "<span>" + esc(pick(q.sourceNote)) + "</span></p>" +
          photoCredit(q) +
        "</div></div>" +
        '<button class="card-more" data-action="more" aria-haspopup="true" aria-expanded="false" aria-label="' + esc(t("more")) + '">' + ICONS.more + "</button>" +
        '<div class="card-bar">' +
          '<div class="actions">' +
            '<button class="act act-like" data-action="like" aria-pressed="' + liked + '" aria-label="' + esc(liked ? t("unlike") : t("like")) + '">' +
              ICONS.heart + '<span class="num">' + likeNum + "</span></button>" +
            (SOCIAL ? '<button class="act act-comment" data-action="comment" aria-label="' + esc(t("commentBtn")) + '">' + ICONS.comment +
              '<span class="num">' + (online ? toLocalDigits(online.comments) : "") + "</span></button>" : "") +
            '<button class="act act-save" data-action="save" aria-pressed="' + isSaved + '" aria-label="' + esc(isSaved ? t("unsave") : t("save")) + '">' +
              ICONS.bookmark + "</button>" +
          "</div>" +
        "</div>" +
        (index === 0 && total > 1 ? '<div class="swipe-hint" aria-hidden="true">' + ICONS.chevron + "<span>" + esc(t("swipe")) + "</span></div>" : "") +
      "</article>"
    );
  }

  function infoCard(kind, pal, total, infinite) {
    if (kind === "empty-search") {
      return (
        '<article class="card card-info pal-' + pal + '">' + background(pal, 98) +
          '<div class="card-scroll"><div class="card-inner">' +
            '<div class="info-icon reveal" style="--i:0">' + ICONS.search + "</div>" +
            '<h2 class="info-title reveal" style="--i:1">' + esc(t("noResultsTitle")) + "</h2>" +
            '<p class="info-text reveal" style="--i:2">' + esc(t("noResultsText")) + "</p>" +
          "</div></div>" +
        "</article>"
      );
    }
    if (kind === "empty-saved" || kind === "empty-cat") {
      const saved = kind === "empty-saved";
      return (
        '<article class="card card-info pal-' + pal + '">' + background(pal, 99) +
          '<div class="card-scroll"><div class="card-inner">' +
            '<div class="info-icon reveal" style="--i:0">' + ICONS.bookmarkBig + "</div>" +
            '<h2 class="info-title reveal" style="--i:1">' + esc(t(saved ? "emptySavedTitle" : "emptyCatTitle")) + "</h2>" +
            '<p class="info-text reveal" style="--i:2">' + esc(t(saved ? "emptySavedText" : "emptyCatText")) + "</p>" +
            '<button class="btn-gold reveal" style="--i:3" data-action="browse">' + esc(t("browse")) + "</button>" +
          "</div></div>" +
        "</article>"
      );
    }
    // footer card
    return (
      '<article class="card card-info card-footer pal-' + pal + '">' + background(pal, 77) +
        '<div class="card-scroll"><div class="card-inner">' +
          '<img class="footer-logo reveal" style="--i:0" src="logo.svg" alt="">' +
          (infinite
            ? '<h2 class="info-title reveal" style="--i:0">' + esc(t("roundTitle").replace("{total}", toLocalDigits(total))) + "</h2>" +
              '<p class="info-text round-text reveal" style="--i:1">' + esc(t("roundText")) + "</p>" +
              '<div class="round-arrow reveal" style="--i:1" aria-hidden="true">' + ICONS.chevron + "</div>"
            : '<p class="footer-word reveal" style="--i:0">Genio</p>') +
          '<p class="footer-tag reveal" style="--i:1">' + esc(t("tagline")) + "</p>" +
          '<p class="info-text reveal" style="--i:1">' + esc(t("footerAbout")) + "</p>" +
          '<p class="footer-note reveal" style="--i:2">' + esc(t("footerNote")) + "</p>" +
          '<p class="footer-legend reveal" style="--i:3">' + esc(t("footerLegend")) + "</p>" +
          '<button class="btn-gold reveal" style="--i:4" data-action="top">' + ICONS.up + esc(t("backTop")) + "</button>" +
          '<p class="footer-copy reveal" style="--i:5">© ' + toLocalDigits(new Date().getFullYear()) + " Genio</p>" +
        "</div></div>" +
      "</article>"
    );
  }

  /* search: looks in English AND Bangla text, name and role */
  function norm(str) {
    return String(str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  }
  const SEARCH_INDEX = {};
  function searchText(q) {
    if (!SEARCH_INDEX[q.id]) {
      const bits = [];
      ["text", "author", "role"].forEach(function (k) {
        const v = q[k]; if (!v) return;
        if (typeof v === "string") bits.push(v); else Object.keys(v).forEach(function (l) { bits.push(v[l]); });
      });
      SEARCH_INDEX[q.id] = norm(bits.join(" | "));
    }
    return SEARCH_INDEX[q.id];
  }

  function currentList(s) {
    const words = norm(state.query).split(" ").filter(Boolean);
    return ALL_QUOTES.filter(function (q) {
      if (state.tab === "saved" && s.saves.indexOf(q.id) === -1) return false;
      if (words.length) {
        const hay = searchText(q);
        return words.every(function (w) { return hay.indexOf(w) !== -1; });
      }
      if (state.category !== "all" && q.category !== state.category) return false;
      if (state.mood && !(MOOD_SETS[state.mood] && MOOD_SETS[state.mood][q.id])) return false;
      return true;
    });
  }

  /* ---------- "Seen" memory ----------
     Remembers which quotes this visitor has already seen (on this device),
     so every refresh starts with quotes they have NOT seen yet. When all
     quotes are seen, the list starts over. Quote of the day shows once a day. */
  const Seen = (function () {
    const KEY = "genio.seen.v1";
    let data = { ids: [], qotd: "" };
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) { const d = JSON.parse(raw); data.ids = Array.isArray(d.ids) ? d.ids : []; data.qotd = typeof d.qotd === "string" ? d.qotd : ""; }
    } catch (e) {}
    let set = {}; data.ids.forEach(function (id) { set[id] = true; });
    let timer = null;
    function save() {
      clearTimeout(timer);
      timer = setTimeout(function () { try { window.localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} }, 400);
    }
    return {
      has: function (id) { return !!set[id]; },
      add: function (id) { if (id && !set[id]) { set[id] = true; data.ids.push(id); save(); } },
      reset: function (keep) { set = {}; data.ids = []; (keep || []).forEach(function (id) { set[id] = true; data.ids.push(id); }); save(); },
      qotdShown: function () { return data.qotd === dateKey(); },
      markQotd: function () { if (data.qotd !== dateKey()) { data.qotd = dateKey(); save(); } }
    };
  })();
  // world regions, so every part of the world shows up regularly while scrolling
  const REGION_OF = { arabic: "mideast", persian: "mideast", levant: "mideast", turkish: "mideast",
    african: "africa", european: "europe", roman: "europe", greek: "europe", americas: "americas",
    chinese: "eastasia", japanese: "eastasia", korean: "eastasia", indian: "southasia", bengali: "southasia", southasia: "southasia" };
  // spread each region evenly over the whole list (random inside each region),
  // then avoid the same category or the same person twice in a row
  function spread(list) {
    const groups = {};
    shuffled(list).forEach(function (q) { const r = REGION_OF[q.origin] || "other"; (groups[r] = groups[r] || []).push(q); });
    const keyed = [];
    Object.keys(groups).forEach(function (r) {
      const g = groups[r], n = g.length;
      g.forEach(function (q, i) { keyed.push({ q: q, k: (i + Math.random()) / n }); });
    });
    keyed.sort(function (a, b) { return a.k - b.k; });
    const out = keyed.map(function (x) { return x.q; });
    for (let i = 1; i < out.length; i++) {
      const a = out[i - 1], b = out[i];
      if (a.category === b.category || a.author.en === b.author.en) {
        for (let j = i + 1; j < Math.min(out.length, i + 6); j++) {
          const c = out[j];
          if (c.category !== a.category && c.author.en !== a.author.en) { out[i] = c; out[j] = b; break; }
        }
      }
    }
    return out;
  }
  // a fresh order every time: unseen quotes first (shuffled, categories mixed), then the rest
  function freshOrder(list) {
    let unseen = list.filter(function (q) { return !Seen.has(q.id); });
    if (!unseen.length && list.length) {
      // everything in this list was seen: start over for these quotes
      const ids = {}; list.forEach(function (q) { ids[q.id] = true; });
      Seen.reset(ALL_QUOTES.filter(function (q) { return Seen.has(q.id) && !ids[q.id]; }).map(function (q) { return q.id; }));
      unseen = list.slice();
    }
    const seenOnes = list.filter(function (q) { return unseen.indexOf(q) === -1; });
    return spread(unseen).concat(spread(seenOnes));
  }

  /* quote of the day: same quote for everyone on the same date */
  function dateKey() {
    const d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function todayLabel() {
    try {
      return new Date().toLocaleDateString(state.lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "long" });
    } catch (e) { return dateKey(); }
  }
  function quoteOfTheDay() {
    if (!ALL_QUOTES.length) return null;
    const key = dateKey();
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
    return ALL_QUOTES[(h >>> 0) % ALL_QUOTES.length];
  }

  /* ---------- Infinite feed ----------
     "seq" is the endless list of items to show: first the quotes in
     order, then an "end of round" card, then the same quotes again in
     a new shuffled order, and so on. No quotes are invented.
     Only a small window of cards is kept in the page (MAX_DOM) so
     cheap phones stay fast: old cards are removed, new ones added. */
  // at most 12 cards live in the page at once (lighter for every phone);
  // 4 are added/removed at a time so the window never "ping-pongs"
  const BATCH = 4, AHEAD = 3, MAX_DOM = 12;
  const feed = { base: [], seq: [], infinite: false, start: 0, end: 0, empty: null };

  function shuffled(list, avoidFirstId) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    if (a.length > 1 && a[0].id === avoidFirstId) { const tmp = a[0]; a[0] = a[1]; a[1] = tmp; }
    return a;
  }

  function addRound(list) {
    list.forEach(function (q, i) { feed.seq.push({ type: "q", q: q, n: i }); });
    feed.seq.push({ type: "end" });
  }

  function ensureSeq(n) {
    if (!feed.infinite) return;
    while (feed.seq.length < n) {
      const prev = feed.seq[feed.seq.length - 2];
      addRound(shuffled(feed.base, prev && prev.q ? prev.q.id : null));
    }
  }

  function itemHtml(i, s) {
    const item = feed.seq[i];
    const total = feed.base.length;
    if (item.type === "end") return infoCard("footer", (i + 5) % PALETTE_COUNT, total, feed.infinite);
    return quoteCard(item.q, i, item.n, total, s, item.qotd);
  }

  function rangeHtml(a, b) {
    const s = Store.getState();
    let html = "";
    for (let i = a; i < b; i++) html += itemHtml(i, s);
    return html;
  }

  let openFirst = null;   // a quote to put on top of the next feed (tapped morning quote)
  function renderFeed() {
    const s = Store.getState();
    feed.base = currentList(s);
    feed.seq = [];
    feed.start = 0;
    feed.empty = null;
    // repeat endlessly only in "All Quotes" and only when there is enough variety
    feed.infinite = state.tab === "all" && !state.query && feed.base.length >= 3;
    if (feed.base.length === 0) {
      feed.empty = state.query ? "empty-search" : (state.tab === "saved" && s.saves.length === 0 ? "empty-saved" : "empty-cat");
      feed.seq.push({ type: "end" });
    } else {
      const qd = state.tab === "all" && state.category === "all" && !state.mood && !state.query && !Seen.qotdShown() ? quoteOfTheDay() : null;
      if (openFirst) feed.seq.push({ type: "q", q: openFirst, n: 0 });
      if (qd && qd !== openFirst) feed.seq.push({ type: "q", q: qd, n: 0, qotd: true });
      let first = feed.infinite ? freshOrder(feed.base) : feed.base;
      if (openFirst) { const top = openFirst; first = first.filter(function (q) { return q !== top; }); openFirst = null; }
      if (qd && first.length > 1 && first[0].id === qd.id) first = first.slice(1).concat(first[0]);
      addRound(first);
    }
    updateSearchCount();
    ensureSeq(BATCH);
    feed.end = Math.min(BATCH, feed.seq.length);
    renderWindow();
    els.feed.scrollTop = 0;
    els.feed.classList.remove("has-scrolled"); hasScrolled = false;
  }

  /* rebuild the cards currently in the window (used after a language switch) */
  function renderWindow() {
    let html = feed.empty ? infoCard(feed.empty, 7) : "";
    html += rangeHtml(feed.start, feed.end);
    els.feed.innerHTML = html;
    observeCards(els.feed);
    parallaxCards = [];
    requestAnimationFrame(parallax);
  }

  function cardHeight() { return els.feed.clientHeight || 1; }
  function currentCard() { return els.feed.children[Math.round(els.feed.scrollTop / cardHeight())] || null; }
  // after adding/removing cards, put the same card back on screen
  // (works the same in Chrome, Safari and Firefox)
  function keepOnScreen(card) { if (card && card.parentNode) els.feed.scrollTop = card.offsetTop; }

  function appendMore() {
    ensureSeq(feed.end + BATCH);
    const to = Math.min(feed.end + BATCH, feed.seq.length);
    if (to <= feed.end) return;
    const frag = document.createElement("div");
    frag.innerHTML = rangeHtml(feed.end, to);
    const added = Array.prototype.slice.call(frag.children);
    const cur = currentCard();
    added.forEach(function (c) { els.feed.appendChild(c); });
    observeList(added);
    feed.end = to;
    // keep the page light: drop cards far above
    const extra = (feed.end - feed.start) - MAX_DOM;
    if (extra > 0) removeTop(extra);
    keepOnScreen(cur);
  }

  function prependMore() {
    if (feed.start <= 0) return;
    const from = Math.max(0, feed.start - BATCH);
    const frag = document.createElement("div");
    frag.innerHTML = rangeHtml(from, feed.start);
    const added = Array.prototype.slice.call(frag.children);
    const first = els.feed.firstElementChild;
    const cur = currentCard();
    added.forEach(function (c) { els.feed.insertBefore(c, first); });
    observeList(added);
    feed.start = from;
    const extra = (feed.end - feed.start) - MAX_DOM;
    if (extra > 0) removeBottom(extra);
    keepOnScreen(cur);
  }

  function removeTop(n) {
    const cards = $$(".card", els.feed).slice(0, n);
    cards.forEach(function (c) { if (observer) observer.unobserve(c); c.remove(); });
    feed.start += cards.length;
  }
  function removeBottom(n) {
    const all = $$(".card", els.feed);
    const cards = all.slice(all.length - n);
    cards.forEach(function (c) { if (observer) observer.unobserve(c); c.remove(); });
    feed.end -= cards.length;
  }

  // While a finger or a fling is moving the feed we do NOT touch the page:
  // adding/removing cards mid-scroll makes Android stop the fling (a jerk).
  // Cards are added/removed only once the scroll has come to rest.
  let scrollTick = false, idleTimer = 0;
  function updateWindow() {
    clearTimeout(idleTimer);
    const count = els.feed.children.length;
    const idx = Math.round(els.feed.scrollTop / cardHeight());
    if (idx >= count - AHEAD) appendMore();
    else if (idx < AHEAD && feed.start > 0) prependMore();
  }
  function onFeedScroll() {
    if (!hasScrolled && els.feed.scrollTop > 40) { hasScrolled = true; els.feed.classList.add("has-scrolled"); }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(updateWindow, HAS_SCROLLEND ? 400 : 140);
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      // safety: at the very edge, load right away so the screen is never empty
      const count = els.feed.children.length;
      const idx = Math.round(els.feed.scrollTop / cardHeight());
      if (idx >= count - 1 || (idx <= 0 && feed.start > 0)) updateWindow();
      if (!SDA) parallax();
      watchScrollSpeed();
    });
  }
  let hasScrolled = false;
  const HAS_SCROLLEND = "onscrollend" in window;
  // browser runs the parallax itself (CSS scroll-driven animation)
  const SDA = !!(window.CSS && CSS.supports && CSS.supports("animation-timeline: view()"));

  /* parallax: each card gets --p (-1 above, 0 centred, +1 below).
     CSS moves the scene, emblem and text by different amounts. */
  let parallaxCards = [];
  const PARALLAX_SEL = ".card-inner, .theme-scene, .theme-emblem, .theme-pattern, .card-bar, .portrait";
  const layerCache = new WeakMap();
  function layersOf(c) {
    let l = layerCache.get(c);
    if (!l) { l = Array.prototype.slice.call(c.querySelectorAll(PARALLAX_SEL)); layerCache.set(c, l); }
    return l;
  }
  // values are set on the moving layers only (not the whole card), so the
  // browser does not have to restyle every word of the quote on each frame
  function setP(c, p, pa) {
    if (c.__p === p) return;
    c.__p = p;
    layersOf(c).forEach(function (el) {
      if (p === null) { el.style.removeProperty("--p"); el.style.removeProperty("--pa"); }
      else { el.style.setProperty("--p", p); el.style.setProperty("--pa", pa); }
    });
  }
  function clearParallax() {
    parallaxCards.forEach(function (c) { setP(c, null, null); });
    parallaxCards = [];
  }
  function parallax() {
    if (SDA || reduceMotion || qualityNow !== "high") return;
    const h = cardHeight(), top = els.feed.scrollTop;
    const idx = Math.floor(top / h);
    const kids = els.feed.children;
    const now = [kids[idx - 1], kids[idx], kids[idx + 1], kids[idx + 2]].filter(Boolean);
    // read all positions first, then write (avoids forced re-layouts)
    const vals = now.map(function (c) { return Math.max(-1, Math.min(1, (c.offsetTop - top) / h)); });
    parallaxCards.forEach(function (c) { if (now.indexOf(c) === -1) setP(c, null, null); });
    now.forEach(function (c, i) { setP(c, vals[i].toFixed(3), Math.abs(vals[i]).toFixed(3)); });
    parallaxCards = now;
  }

  function renderChips() {
    els.chips.innerHTML = '<p class="find-label">' + esc(t("categories")) + '</p><div class="find-chips">' + CATEGORIES.map(function (c) {
      return '<button class="chip" data-cat="' + c + '" aria-pressed="' + (state.category === c) + '"><span>' + esc(catLabel(c)) + "</span></button>";
    }).join("") + '</div><p class="find-label">' + esc(t("moods")) + '</p><div class="find-chips">' + MOODS.map(function (m) {
      return '<button class="chip chip-mood" data-mood="' + m + '" aria-pressed="' + (state.mood === m) + '"><span>' + esc(t("mood_" + m)) + "</span></button>";
    }).join("") + "</div>";
    els.findBtn.setAttribute("aria-label", t("findOpen"));
    renderFilterPill();
  }
  // the chosen category stays visible after the panel closes
  function renderFilterPill() {
    const names = [];
    if (state.category !== "all") names.push(catLabel(state.category));
    if (state.mood) names.push(t("mood_" + state.mood));
    els.filterPill.hidden = !names.length || !els.searchBar.hidden;
    els.filterPill.innerHTML = "<span>" + esc(names.join(" · ")) + ' <b aria-hidden="true">✕</b></span>';
    els.filterPill.setAttribute("aria-label", t("filterClear") + ": " + names.join(", "));
    els.findBtn.classList.toggle("has-filter", names.length > 0);
    requestAnimationFrame(measureHeader);
  }

  function renderLangMenu() {
    els.langMenu.innerHTML = Object.keys(LANGS).map(function (code) {
      return '<button class="lang-option" role="menuitemradio" lang="' + code + '" data-lang="' + code + '" aria-checked="' + (state.lang === code) + '">' +
        "<span>" + esc(LANGS[code].label) + '</span><span class="tick" aria-hidden="true">✓</span></button>';
    }).join("") + accountHtml() + dailyHtml() + '<button class="lang-option fb-option" data-feedback="1"><span>' + esc(t("fb_menu")) + "</span></button>" + supportHtml() + installHtml();
    els.langCode.textContent = LANGS[state.lang].short;
    els.langBtn.setAttribute("aria-label", t("language") + ": " + LANGS[state.lang].label);
  }

  function renderStaticText() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $(".tabs").setAttribute("data-active", state.tab);
    els.searchInput.placeholder = t("searchPlaceholder");
    els.searchClose.setAttribute("aria-label", t("searchClose"));
    $$(".tab").forEach(function (b) {
      const on = b.getAttribute("data-tab") === state.tab;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
    updateSavedCount();
  }

  function updateSavedCount() {
    const n = Store.getState().saves.length;
    els.savedCount.hidden = n === 0;
    els.savedCount.textContent = toLocalDigits(n);
  }

  function renderAll() {
    renderStaticText();
    renderChips();
    renderLangMenu();
    renderFeed();
    requestAnimationFrame(measureHeader);
  }

  /* header height -> CSS variable so cards never hide under it */
  function measureHeader() {
    const h = Math.ceil(els.header.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--header-h", h + "px");
  }

  /* IntersectionObserver: animate cards as they enter the screen */
  let observer = null;
  function observeList(cards) {
    if (!("IntersectionObserver" in window)) {
      cards.forEach(function (c) { c.classList.add("is-visible", "is-live"); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          // reveal plays once and stays (no reverse animation on the card you scroll away from);
          // only the endless effects stop when the card is off screen
          if (e.isIntersecting) e.target.classList.add("is-visible");
          e.target.classList.toggle("is-live", e.isIntersecting);
          if (e.isIntersecting) {
            const id = e.target.getAttribute("data-id");
            if (id) Seen.add(id);
            if (e.target.classList.contains("is-qotd")) Seen.markQotd();
          }
        });
      }, { root: els.feed, threshold: 0.8 });
    }
    cards.forEach(function (c) { observer.observe(c); });
  }
  function observeCards(root) {
    if (observer) observer.disconnect();
    observeList($$(".card", root));
  }

  /* ---------------------------------------------------------
     5. INTERACTIONS
     --------------------------------------------------------- */
  let toastTimer = null;
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove("show"); }, 1800);
  }

  /* ---------- Copy ---------- */
  function quotePlainText(q) {
    let str = "\u201C" + pick(q.text) + "\u201D\n\u2014 " + pick(q.author);
    const orig = originalOf(q);
    if (orig) str = orig.text + (orig.translated ? " (" + translatedLabel(orig) + ")" : "") + "\n" + str;
    if (q.confidence === "attributed") str += " (" + t("attributed") + ")";
    str += "\n" + pick(q.sourceNote) + "\n\nGenio \u00B7 " + t("tagline");
    if (location.protocol.indexOf("http") === 0) str += "\n" + location.origin + location.pathname;
    return str;
  }
  function copyText(str) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(str).catch(function () { return legacyCopy(str); });
    }
    return legacyCopy(str);
  }
  function legacyCopy(str) {
    return new Promise(function (resolve, reject) {
      const ta = document.createElement("textarea");
      ta.value = str; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      ok ? resolve() : reject(new Error("copy failed"));
    });
  }
  function quoteById(id) {
    for (let i = 0; i < ALL_QUOTES.length; i++) if (ALL_QUOTES[i].id === id) return ALL_QUOTES[i];
    return null;
  }
  function onCopy(card, btn) {
    const q = quoteById(card.getAttribute("data-id"));
    if (!q) return;
    track("copy/" + q.id);
    copyText(quotePlainText(q)).then(function () {
      btn.classList.add("done"); popAnim(btn);
      setTimeout(function () { btn.classList.remove("done"); }, 1600);
      toast(t("copied"));
    }, function () { toast(t("copyFail")); });
  }

  /* ---------- Three-dot menu on the card (Share, Copy) ---------- */
  function closeMore(refocus) {
    const m = $(".more-menu", els.feed);
    if (!m) return;
    const b = m.parentNode.querySelector(".card-more");
    m.remove();
    b.setAttribute("aria-expanded", "false");
    if (refocus) b.focus({ preventScroll: true });
  }
  function onMore(card, btn) {
    const wasOpen = btn.getAttribute("aria-expanded") === "true";
    closeMore();
    if (wasOpen) return;
    const item = function (a) { return '<button class="more-item" data-action="' + a + '">' + ICONS[a] + "<span>" + esc(t(a)) + "</span></button>"; };
    btn.insertAdjacentHTML("afterend", '<div class="more-menu">' + (SOCIAL ? item("send") : "") + item("share") + item("copy") + "</div>");
    btn.setAttribute("aria-expanded", "true");
    card.querySelector(".more-item").focus({ preventScroll: true });
  }

  /* ---------- Share as image (canvas, no libraries) ---------- */
  const LOGO_URI = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="28" fill="#0F3D3A"/><path d="M84.6 42.8 A30 30 0 1 0 90 60 L62 60" fill="none" stroke="#FFF7EE" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M93 20 Q93 31 104 31 Q93 31 93 42 Q93 31 82 31 Q93 31 93 20Z" fill="#F5DABF" stroke="#F5DABF" stroke-width="3" stroke-linejoin="round"/></svg>');

  function loadImg(src) {
    return new Promise(function (resolve) {
      if (!src) { resolve(null); return; }
      const img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }
  function cssUrl(el) {
    if (!el) return null;
    const bg = getComputedStyle(el).backgroundImage || "";
    const i = bg.indexOf('url("data:');
    if (i === -1) return null;
    const j = bg.indexOf('")', i);
    return j === -1 ? null : bg.slice(i + 5, j);
  }
  function wrapLines(ctx, text, maxW) {
    const cjk = /[\u3040-\u30FF\u4E00-\u9FFF]/.test(text);   // Chinese and Japanese have no spaces between words
    const words = cjk ? text.match(/[^\s，。、；：？！][，。、；：？！]*/g) : text.split(/\s+/), lines = [], gap = cjk ? "" : " ";
    let line = "";
    words.forEach(function (w) {
      const test = line ? line + gap + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }

  function drawShareImage(q, card, withArt) {
    const W = 1080, H = 1350, PAD = 96;
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d");
    const cs = getComputedStyle(card);
    const c1 = cs.getPropertyValue("--c1").trim() || "#0F3D3A";
    const c2 = cs.getPropertyValue("--c2").trim() || "#5E1B22";
    const c3 = cs.getPropertyValue("--c3").trim() || "#7A2A32";
    const bn = state.lang === "bn";
    const fontMain = bn ? '"Hind Siliguri", "Noto Sans Arabic", sans-serif' : '"Space Grotesk", "Noto Sans Arabic", sans-serif';

    const g = ctx.createLinearGradient(0, 0, W * 0.6, H);
    g.addColorStop(0, c1); g.addColorStop(0.55, c2); g.addColorStop(1, c3);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W * 0.85, H * 0.12, 0, W * 0.85, H * 0.12, W * 0.6);
    glow.addColorStop(0, "rgba(245, 218, 191,0.22)"); glow.addColorStop(1, "rgba(245, 218, 191,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    const pending = [loadImg(LOGO_URI)];
    if (withArt) {
      pending.push(loadImg(cssUrl(card.querySelector(".theme-pattern"))));
      pending.push(loadImg(cssUrl(card.querySelector(".theme-emblem"))));
      pending.push(loadImg(cssUrl(card.querySelector(".theme-scene"))));
      const ph = card.querySelector(".av-photo img");
      pending.push(loadImg(ph ? ph.src : null));
    }
    return Promise.all(pending).then(function (imgs) {
      const logo = imgs[0], pat = imgs[1], emb = imgs[2], scene = imgs[3], face = imgs[4];
      if (pat) {
        ctx.save(); ctx.globalAlpha = 0.07;
        const sc = 2; const pc = document.createElement("canvas");
        pc.width = (pat.width || 40) * sc; pc.height = (pat.height || 40) * sc;
        pc.getContext("2d").drawImage(pat, 0, 0, pc.width, pc.height);
        ctx.fillStyle = ctx.createPattern(pc, "repeat"); ctx.fillRect(0, 0, W, H); ctx.restore();
      }
      if (emb) { ctx.save(); ctx.globalAlpha = 0.14; ctx.drawImage(emb, W - 520, 150, 640, 640); ctx.restore(); }
      if (scene) {
        ctx.save(); ctx.globalAlpha = 0.85; ctx.drawImage(scene, -120, H - 660, W + 240, 660); ctx.restore();
        const fade = ctx.createLinearGradient(0, H - 700, 0, H - 380);
        fade.addColorStop(0, c2); fade.addColorStop(1, "rgba(0, 0, 0,0)");
        ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = fade; ctx.fillRect(0, H - 700, W, 320); ctx.restore();
      }

      // brand row
      if (logo) ctx.drawImage(logo, PAD, PAD - 10, 84, 84);
      ctx.fillStyle = "#FFF7EE"; ctx.textBaseline = "alphabetic";
      ctx.font = '700 54px "Space Grotesk", sans-serif'; ctx.fillText("Genio", PAD + 104, PAD + 44);
      ctx.fillStyle = "#F5DABF"; ctx.font = (bn ? '500 26px "Hind Siliguri", sans-serif' : '500 20px "Space Grotesk", sans-serif');
      ctx.fillText(bn ? t("tagline") : "W O R D S   O F   G R E A T   M I N D S", PAD + 106, PAD + 76);

      // category line
      let y = PAD + 190;
      ctx.font = "600 30px " + fontMain; ctx.fillStyle = "#F5DABF";
      let meta = t("cat_" + q.category);
      if (placeOf(q)) meta += "  \u00B7  " + placeOf(q);
      // a long place name gets smaller letters so it never runs off the picture
      for (let size = 29; size >= 20 && ctx.measureText(meta).width > W - PAD * 2; size--) ctx.font = "600 " + size + "px " + fontMain;
      ctx.fillText(meta, PAD, y);
      if (q.confidence === "attributed") {
        ctx.font = "500 26px " + fontMain; ctx.fillStyle = "rgba(252, 243, 234,0.85)";
        ctx.fillText(t("attributed"), PAD, y + 44); y += 44;
      }

      // big quote mark
      y += 70;
      ctx.fillStyle = "#F5DABF"; ctx.font = '700 150px Georgia, serif'; ctx.fillText("\u201C", PAD - 8, y + 70);
      y += 100;

      const maxW = W - PAD * 2;
      const orig = originalOf(q);
      if (orig) {
        const rtl = orig.dir === "rtl";
        const face0 = orig.lang === "en" ? '"Space Grotesk", sans-serif' : orig.lang === "bn" ? '"Hind Siliguri", sans-serif'
          : orig.lang === "la" ? "Georgia, serif" : rtl ? '"Noto Sans Arabic", sans-serif' : "sans-serif";
        // shrink a long original so the translation still has room
        let osize = rtl ? 52 : 46, olh, olines;
        do {
          ctx.font = (orig.lang === "la" ? "italic " : "") + "500 " + osize + "px " + face0;
          olh = Math.round(osize * (rtl ? 1.55 : 1.4));
          olines = [];
          orig.text.split("\n").forEach(function (part) { olines = olines.concat(wrapLines(ctx, part, maxW)); });
          osize -= 3;
        } while (olines.length * olh > 300 && osize > 28);
        ctx.fillStyle = "#FFF7EE";
        ctx.save();
        if (rtl) { ctx.direction = "rtl"; ctx.textAlign = "right"; }
        olines.forEach(function (ln) { ctx.fillText(ln, rtl ? W - PAD : PAD, y); y += olh; });
        ctx.restore();
        if (orig.translated) {
          ctx.font = "500 24px " + fontMain; ctx.fillStyle = "rgba(252, 243, 234,0.75)";
          ctx.fillText(translatedLabel(orig), PAD, y - 10); y += 24;
        }
        y += 18;
      }

      // fit the quote text
      const text = pick(q.text);
      const bottomLimit = H - 330;
      let size = 66, lines, lh;
      do {
        ctx.font = "500 " + size + "px " + fontMain;
        lh = Math.round(size * (bn ? 1.55 : 1.32));
        lines = wrapLines(ctx, text, maxW);
        size -= 3;
      } while (y + lines.length * lh > bottomLimit - 170 && size > 30);
      ctx.fillStyle = "#FFF7EE";
      ctx.shadowColor = "rgba(5, 26, 25,0.6)"; ctx.shadowBlur = 18;
      lines.forEach(function (ln) { y += lh; ctx.fillText(ln, PAD, y); });
      ctx.shadowBlur = 0;

      // gold line + author
      y += 50;
      const gl = ctx.createLinearGradient(PAD, 0, PAD + 120, 0);
      gl.addColorStop(0, "#F5DABF"); gl.addColorStop(1, "rgba(245, 218, 191,0)");
      ctx.fillStyle = gl; ctx.fillRect(PAD, y, 120, 4);
      y += 62;
      let tx = PAD;
      if (face) {
        const R = 56, cx = PAD + R, cy = y - 14;
        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
        const sw = Math.min(face.width, face.height);
        ctx.drawImage(face, (face.width - sw) / 2, 0, sw, sw, cx - R, cy - R, R * 2, R * 2);
        ctx.restore();
        ctx.strokeStyle = "#F5DABF"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R + 2, 0, Math.PI * 2); ctx.stroke();
        tx = PAD + R * 2 + 30;
      }
      ctx.fillStyle = "#F5DABF"; ctx.font = "700 40px " + fontMain; ctx.fillText(pick(q.author), tx, y);
      y += 46;
      ctx.fillStyle = "rgba(252, 243, 234,0.9)"; ctx.font = "400 28px " + fontMain;
      wrapLines(ctx, pick(q.role), maxW - (tx - PAD)).slice(0, 2).forEach(function (ln) { ctx.fillText(ln, tx, y); y += 38; });
      if (face) y = Math.max(y, y + 10);
      ctx.fillStyle = "rgba(252, 243, 234,0.72)"; ctx.font = "400 24px " + fontMain;
      wrapLines(ctx, pick(q.sourceNote), maxW).slice(0, 2).forEach(function (ln) { ctx.fillText(ln, PAD, y + 4); y += 34; });

      // footer
      ctx.fillStyle = "rgba(9, 38, 36,0.55)"; ctx.fillRect(0, H - 96, W, 96);
      ctx.fillStyle = "rgba(252, 243, 234,0.85)"; ctx.font = "500 26px " + fontMain;
      ctx.fillText("Genio \u00B7 " + (bn ? "মহান মানুষদের কথা" : "Words of Great Minds"), PAD, H - 38);

      return new Promise(function (resolve, reject) {
        try {
          cv.toBlob(function (b) { b ? resolve(b) : reject(new Error("no blob")); }, "image/png");
        } catch (e) { reject(e); }
      });
    });
  }

  let sharing = false;
  function onShare(card, btn) {
    if (sharing) return;
    const q = quoteById(card.getAttribute("data-id"));
    if (!q) return;
    sharing = true;
    track("share/" + q.id);
    btn.classList.add("busy");
    toast(t("shareMaking"));
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fontsReady
      .then(function () { return drawShareImage(q, card, true); })
      .catch(function () { return drawShareImage(q, card, false); })   // some browsers block SVG art on canvas
      .then(function (blob) {
        const file = new File([blob], "genio-" + q.id + ".png", { type: "image/png" });
        const text = quotePlainText(q);
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          return navigator.share({ files: [file], title: "Genio", text: text });
        }
        // fallback: download the picture, and copy the text so it can be pasted
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = file.name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        copyText(text).catch(function () {});
        toast(t("shareDownloaded"));
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") return;     // user closed the share sheet
        toast(t("shareFail"));
      })
      .then(function () { sharing = false; btn.classList.remove("busy"); });
  }

  /* ---------- Search ---------- */
  let searchTimer = null;
  function openSearch() {
    els.searchBar.hidden = false;
    els.chips.hidden = !!state.query;
    els.findBtn.setAttribute("aria-expanded", "true");
    els.searchInput.placeholder = t("searchPlaceholder");
    renderFilterPill();      // the keyboard is not opened here: it would cover the categories
  }
  function closeSearch() {
    els.searchBar.hidden = true;
    els.chips.hidden = true;
    els.findBtn.setAttribute("aria-expanded", "false");
    els.searchInput.value = "";
    if (state.query) { state.query = ""; transition(renderFeed); }
    renderFilterPill();
  }
  function onSearchInput() {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      const v = els.searchInput.value.trim();
      if (v === state.query || els.searchBar.hidden) return;
      state.query = v;
      els.chips.hidden = !!v;      // typing: make room for the results
      renderFeed();
    }, 220);
  }
  function updateSearchCount() {
    if (!els.searchCount) return;
    els.searchCount.textContent = state.query ? t("results").replace("{n}", toLocalDigits(feed.base.length)) : "";
  }

  function popAnim(btn) {
    if (reduceMotion) return;
    btn.classList.remove("pop");
    void btn.offsetWidth; // restart animation
    btn.classList.add("pop");
  }

  function heartBurst(btn, color) {
    if (reduceMotion) return;
    const b = document.createElement("span");
    b.className = "burst";
    b.setAttribute("aria-hidden", "true");
    const svg = btn.querySelector("svg");
    const colors = color ? [color] : ["#E85C6C", "#F5DABF", "#F2A0A8", "#FFF7EE"];
    let html = "";
    for (let i = 0; i < 10; i++) {
      html += '<i style="--a:' + (i * 36) + 'deg;--bc:' + colors[i % colors.length] + '"></i>';
    }
    b.innerHTML = html;
    // centre the burst on the icon
    const r = btn.getBoundingClientRect(), ir = svg.getBoundingClientRect();
    b.style.left = (ir.left - r.left + ir.width / 2) + "px";
    b.style.top = (ir.top - r.top + ir.height / 2) + "px";
    btn.appendChild(b);
    setTimeout(function () { b.remove(); }, 700);
  }

  // the same quote can appear more than once in the endless feed
  function sameCards(id) {
    return $$(".card", els.feed).filter(function (c) { return c.getAttribute("data-id") === id; });
  }

  function onLike(card, btn) {
    const id = card.getAttribute("data-id");
    if (SOCIAL) { onLikeOnline(id, btn); return; }
    const on = Store.toggleLike(id);
    sameCards(id).forEach(function (c) {
      const b = c.querySelector(".act-like");
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", on ? t("unlike") : t("like"));
      b.querySelector(".num").textContent = toLocalDigits(on ? 1 : 0);
    });
    popAnim(btn);
    if (on) heartBurst(btn);
  }

  function onSave(card, btn) {
    const id = card.getAttribute("data-id");
    const on = Store.toggleSave(id);
    sameCards(id).forEach(function (c) {
      const b = c.querySelector(".act-save");
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", on ? t("unsave") : t("save"));
    });
    popAnim(btn);
    if (on) heartBurst(btn, "#F5DABF");
    toast(on ? t("toastSaved") : t("toastUnsaved"));
    updateSavedCount();
    syncSoon();
  }

  /* fade the feed out, change things, fade back in */
  function transition(change) {
    if (reduceMotion) { change(); return; }
    els.feed.classList.add("is-fading");
    setTimeout(function () {
      change();
      requestAnimationFrame(function () { els.feed.classList.remove("is-fading"); });
    }, 200);
  }

  function setTab(tab) {
    if (tab === state.tab) { smoothTop(); return; }
    transition(function () { state.tab = tab; renderStaticText(); renderFeed(); });
  }
  function markChips() {
    $$("[data-cat]", els.chips).forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-cat") === state.category); });
    $$("[data-mood]", els.chips).forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-mood") === state.mood); });
    renderFilterPill();
  }
  function setMood(m) {
    state.mood = state.mood === m ? "" : m;   // tap again = off
    markChips();
    track("mood/" + (state.mood || "off"));
    transition(renderFeed);
  }
  function setCategory(cat) {
    if (cat === state.category && !(cat === "all" && state.mood)) { smoothTop(); return; }
    state.category = cat;
    if (cat === "all") state.mood = "";
    markChips();
    transition(renderFeed);
  }
  function setLang(lang) {
    closeLangMenu();
    if (!LANGS[lang] || lang === state.lang) return;
    const keepTop = els.feed.scrollTop;
    const apply = function () {
      state.lang = lang;
      Store.setLang(lang);
      syncSoon();
      renderStaticText();
      renderChips();
      renderLangMenu();
      renderWindow();          // same cards, new language, same place
      updateSearchCount();
      els.feed.scrollTop = keepTop;
      requestAnimationFrame(measureHeader);
    };
    if (reduceMotion) { apply(); return; }
    els.app.classList.add("is-switching");
    setTimeout(function () {
      apply();
      requestAnimationFrame(function () { els.app.classList.remove("is-switching"); });
    }, 180);
  }
  function smoothTop() {
    if (feed.start > 0) { transition(renderFeed); return; }   // far down the endless feed: rebuild from the start
    els.feed.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  function openLangMenu() {
    els.langMenu.hidden = false;
    els.langBtn.setAttribute("aria-expanded", "true");
    const cur = els.langMenu.querySelector('[aria-checked="true"]');
    if (cur) cur.focus({ preventScroll: true });
  }
  function closeLangMenu() {
    els.langMenu.hidden = true;
    els.langBtn.setAttribute("aria-expanded", "false");
  }

  /* ---------- Visitor counting (optional, privacy-friendly) ----------
     Turned on only when index.html sets GENIO_CONFIG.goatcounter
     (see README). No cookies, no personal data.                       */
  const CONFIG = window.GENIO_CONFIG || {};
  function startAnalytics() {
    const code = String(CONFIG.goatcounter || "").trim();
    if (!/^[a-z0-9-]+$/i.test(code) || location.protocol.indexOf("http") !== 0) return;
    const sc = document.createElement("script");
    sc.async = true;
    sc.src = "https://gc.zgo.at/count.js";
    sc.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count");
    document.head.appendChild(sc);
  }
  function track(path) {
    try {
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: path, event: true });
    } catch (e) { /* counting must never break the site */ }
  }

  /* ---------- About a person (tap the name or picture) ---------- */
  const PEOPLE = window.GENIO_PEOPLE || {};
  let sheetEl = null, sheetReturn = null;
  function personPicture(name) {
    const q = ALL_QUOTES.filter(function (x) { return x.author.en === name; })[0];
    if (!q) return "";
    return avatarHtml(q).replace('class="avatar', 'class="avatar sheet-avatar');
  }
  function openPerson(name, from) {
    const info = PEOPLE[name];
    const q = ALL_QUOTES.filter(function (x) { return x.author.en === name; })[0];
    if (!q) return;
    closePerson(true);
    sheetReturn = from || null;
    const row = function (label, val) { return val ? '<div class="sheet-row"><dt>' + esc(label) + "</dt><dd>" + esc(val) + "</dd></div>" : ""; };
    const ph = PHOTOS[name];
    const credit = ph && ph.src && !symbolOf(name) ? '<p class="sheet-credit">' + esc(t("photo")) + ": " + esc(ph.credit || "") + " · " + esc(ph.license || "") + "</p>" : "";
    const html =
      '<div class="sheet-backdrop" data-close="1"></div>' +
      '<section class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">' +
        '<div class="sheet-grip" aria-hidden="true"></div>' +
        '<button class="sheet-close" data-close="1" aria-label="' + esc(t("close")) + '"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>' +
        '<div class="sheet-head">' + personPicture(name) +
          '<div><p class="sheet-kicker">' + esc(t("about")) + '</p><h2 id="sheetTitle" class="sheet-name">' + nameHtml(pick(q.author)) + "</h2>" +
          '<p class="sheet-role">' + esc(info && info.field ? pick(info.field) : pick(q.role)) + "</p></div></div>" +
        (info ? '<dl class="sheet-facts">' + row(t("years"), info.years ? (state.lang === "bn" ? toLocalDigits(info.years) : info.years) : "") + row(t("country"), info.country ? pick(info.country) : "") + "</dl>" +
          (info.bio ? '<p class="sheet-bio">' + esc(pick(info.bio)) + "</p>" : "") : "") +
        (info && info.wiki ? '<a class="sheet-wiki" href="' + esc(info.wiki) + '" target="_blank" rel="noopener">' + esc(t("wiki")) + ' <span aria-hidden="true">↗</span></a>' : "") +
        credit +
      "</section>";
    mountSheet(html);
    track("person/" + name);
  }
  function mountSheet(html) {
    sheetEl = document.createElement("div");
    sheetEl.className = "sheet-wrap";
    sheetEl.innerHTML = html;
    document.body.appendChild(sheetEl);
    sheetEl.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closePerson(); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (sheetEl) sheetEl.classList.add("is-open"); }); });
    const cb = sheetEl.querySelector(".sheet-close");
    if (cb) cb.focus({ preventScroll: true });
  }

  /* ---------- Feedback (sent to a free Formspree form; see README step 13) ---------- */
  function feedbackId() {
    const id = String(CONFIG.formspree || "").trim();
    return /^[a-z0-9]+$/i.test(id) ? id : "";
  }
  function openFeedback(from) {
    closePerson(true);
    sheetReturn = from || null;
    const rate = function (v) { return '<label class="fb-rate"><input type="radio" name="rating" value="' + v + '"><span>' + esc(t("fb_r_" + v)) + "</span></label>"; };
    const html =
      '<div class="sheet-backdrop" data-close="1"></div>' +
      '<section class="sheet sheet-fb" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">' +
        '<div class="sheet-grip" aria-hidden="true"></div>' +
        '<button class="sheet-close" data-close="1" aria-label="' + esc(t("close")) + '"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>' +
        '<form class="fb-form" novalidate>' +
          '<h2 id="sheetTitle" class="sheet-name fb-title">' + esc(t("fb_title")) + "</h2>" +
          '<p class="fb-sub">' + esc(t("fb_sub")) + "</p>" +
          '<fieldset class="fb-rates"><legend>' + esc(t("fb_rate")) + "</legend>" + rate("good") + rate("ok") + rate("bad") + "</fieldset>" +
          '<label class="fb-field"><span>' + esc(t("fb_good")) + '</span><textarea name="good" rows="3" maxlength="2000"></textarea></label>' +
          '<label class="fb-field"><span>' + esc(t("fb_bad")) + '</span><textarea name="bad" rows="3" maxlength="2000"></textarea></label>' +
          '<label class="fb-field"><span>' + esc(t("fb_contact")) + '</span><input type="email" name="email" maxlength="200" autocomplete="email"></label>' +
          '<input type="text" name="_gotcha" class="fb-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
          '<p class="fb-status" role="status" aria-live="polite"></p>' +
          '<button type="submit" class="sheet-wiki fb-send">' + esc(t("fb_send")) + "</button>" +
        "</form>" +
      "</section>";
    mountSheet(html);
    const form = sheetEl.querySelector(".fb-form");
    form.addEventListener("submit", function (e) { e.preventDefault(); sendFeedback(form); });
    form.addEventListener("input", function () { const st = form.querySelector(".fb-status"); if (st && st.classList.contains("is-error")) { st.textContent = ""; st.className = "fb-status"; } });
    form.addEventListener("change", function () { const st = form.querySelector(".fb-status"); if (st && st.classList.contains("is-error")) { st.textContent = ""; st.className = "fb-status"; } });
    track("feedback/open");
  }
  function sendFeedback(form) {
    const status = form.querySelector(".fb-status");
    const btn = form.querySelector(".fb-send");
    const data = new FormData(form);
    const good = String(data.get("good") || "").trim(), bad = String(data.get("bad") || "").trim();
    const rating = String(data.get("rating") || "");
    status.className = "fb-status";
    if (!good && !bad && !rating) { status.textContent = t("fb_empty"); status.classList.add("is-error"); return; }
    if (String(data.get("_gotcha") || "")) return;
    const id = feedbackId();
    if (!id) { status.textContent = t("fb_off"); status.classList.add("is-error"); return; }
    btn.disabled = true; btn.textContent = t("fb_sending");
    const body = { rating: rating, good: good, bad: bad, email: String(data.get("email") || "").trim(), language: state.lang, page: location.href.split("#")[0] };
    fetch("https://formspree.io/f/" + id, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error("bad"); })
      .then(function () {
        form.innerHTML = '<p class="fb-done">' + esc(t("fb_thanks")) + "</p>";
        track("feedback/sent");
        setTimeout(function () { closePerson(); }, 1800);
      })
      .catch(function () { status.textContent = t("fb_error"); status.classList.add("is-error"); btn.disabled = false; btn.textContent = t("fb_send"); });
  }
  /* ---------- Online likes + comments (see social.js and firestore.rules) ---------- */
  const closeSvg = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  let commentsOpenFor = null;

  function socialErr(e) {
    const c = (e && e.code) || "";
    if (c === "empty") return t("cm_err_empty");
    if (c === "too-long") return t("cm_err_long");
    if (c === "no-links") return t("cm_err_links");
    if (c === "too-fast") return t("cm_err_fast");
    if (c === "denied") return t("cm_err_denied");
    if (c === "domain") return t("si_err_domain");
    if (c === "app") return t("si_err_app");
    if (c === "browser") return t("si_browser");
    return t("cm_err_net");
  }
  function timeAgo(ms) {
    const m = Math.max(0, Math.round((Date.now() - ms) / 60000));
    if (m < 1) return t("ago_now");
    if (m < 60) return t("ago_m").replace("{n}", toLocalDigits(m));
    const h = Math.round(m / 60);
    if (h < 24) return t("ago_h").replace("{n}", toLocalDigits(h));
    return t("ago_d").replace("{n}", toLocalDigits(Math.round(h / 24)));
  }
  function paintStats(id, st) {
    if (!st) return;
    sameCards(id).forEach(function (c) {
      const b = c.querySelector(".act-like");
      if (b) {
        b.setAttribute("aria-pressed", st.liked);
        b.setAttribute("aria-label", st.liked ? t("unlike") : t("like"));
        b.querySelector(".num").textContent = toLocalDigits(st.likes);
      }
      const cm = c.querySelector(".act-comment .num");
      if (cm) cm.textContent = toLocalDigits(st.comments);
    });
  }
  function hydrateCard(card, fresh) {
    const id = card.getAttribute("data-id");
    if (!id) return;
    SOCIAL.stats(id, fresh).then(function (st) { paintStats(id, st); }, function () { /* offline: keep blanks */ });
  }
  function hydrateAll(fresh) {
    const seen = {};
    $$(".card[data-id]", els.feed).forEach(function (c) {
      const id = c.getAttribute("data-id");
      if (seen[id]) return; seen[id] = true;
      hydrateCard(c, fresh);
    });
  }
  /* round account button in the header (picture = my emoji, red dot = friend requests) */
  let meBtn = null;
  function paintMeBtn() {
    if (!meBtn) return;
    const u = SOCIAL.user();
    const req = friendCache && u ? friendCache.incoming.length : 0, unread = u ? unreadCount() : 0, n = req + unread;
    meBtn.innerHTML = (u ? avatarBubble(SOCIAL.profile() || { emoji: "🙂", color: 0 }, "md") : ICONS.person) + (n ? '<span class="me-dot">' + toLocalDigits(n) + "</span>" : "");
    meBtn.setAttribute("aria-label", t("me_btn") + (req ? ", " + t("me_requests").replace("{n}", toLocalDigits(req)) : "") + (unread ? ", " + t("me_unread").replace("{n}", toLocalDigits(unread)) : ""));
  }
  function openAccount() {
    const u = SOCIAL.user();
    if (!u) { openSignIn(meBtn, openAccount); return; }
    closePerson(true);
    sheetReturn = meBtn;
    const p = SOCIAL.profile() || { name: u.name, username: "", emoji: "🙂", color: 0 };
    const n = friendCache ? friendCache.incoming.length : 0;
    mountSheet(sheetShell("sheet-pf",
      '<div class="pf-head">' + avatarBubble(p, "lg") + '<div><h2 id="sheetTitle" class="sheet-name">' + esc(p.name) + "</h2>" +
        (p.username ? '<p class="fr-handle">@' + esc(p.username) + "</p>" : "") + "</div></div>" +
      '<div class="me-list">' +
        '<button class="me-item" data-go="profile"><span>✏️</span>' + esc(t("pf_edit")) + "</button>" +
        '<button class="me-item" data-go="chats"><span>💬</span>' + esc(t("ms_menu")) + (unreadCount() ? '<b class="me-dot">' + toLocalDigits(unreadCount()) + "</b>" : "") + "</button>" +
        '<button class="me-item" data-go="friends"><span>👥</span>' + esc(t("fr_menu")) + (n ? '<b class="me-dot">' + toLocalDigits(n) + "</b>" : "") + "</button>" +
        '<button class="me-item" data-go="out"><span>🚪</span>' + esc(t("so_menu")) + "</button>" +
      "</div>"));
    const wrapA = sheetEl;
    loadFriends().then(function (d) {
      const fb = wrapA.querySelector('[data-go="friends"]');
      if (sheetEl !== wrapA || !fb || fb.querySelector(".me-dot") || !d.incoming.length) return;
      fb.insertAdjacentHTML("beforeend", '<b class="me-dot">' + toLocalDigits(d.incoming.length) + "</b>");
    }, function () { /* offline */ });
    sheetEl.addEventListener("click", function (e) {
      const g = e.target.closest("[data-go]");
      if (!g) return;
      const go = g.getAttribute("data-go");
      if (go === "profile") openMyProfile(meBtn);
      else if (go === "chats") openChats(meBtn);
      else if (go === "friends") openFriends(meBtn);
      else { closePerson(); doSignOut(); }
    });
  }

  /* ---------- saved quotes, likes and language follow the account ---------- */
  let syncTimer = null;
  function syncSoon() {
    if (!SOCIAL || !SOCIAL.user()) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncNow, 1500);
  }
  function syncNow() {
    clearTimeout(syncTimer); syncTimer = null;
    if (!SOCIAL || !SOCIAL.user()) return;
    SOCIAL.sync({ get: Store.getState, set: applySynced }).then(function (n) {
      // a moment later, so the message is already in the language that came back
      if (n > 0) setTimeout(function () { toast(t("syncBack").replace("{n}", toLocalDigits(n))); }, 400);
    }, function (e) {
      // offline or refused: everything is still on this phone, and the next change or visit tries again
      if (window.console) console.warn("Genio sync:", e && e.code || e);
    });
  }
  function applySynced(d) {
    const old = Store.getState();
    Store.replace(d);
    if (d.lang && d.lang !== state.lang) setLang(d.lang);
    if (old.saves.slice().sort().join() === d.saves.slice().sort().join()) return;
    updateSavedCount();
    if (state.tab === "saved") { renderFeed(); return; }
    $$(".card[data-id]", els.feed).forEach(function (c) {
      const b = c.querySelector(".act-save"), on = d.saves.indexOf(c.getAttribute("data-id")) !== -1;
      if (!b) return;
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", on ? t("unsave") : t("save"));
    });
  }

  function startSocial() {
    if (!SOCIAL) return;
    meBtn = document.createElement("button");
    meBtn.className = "me-btn"; meBtn.id = "meBtn"; meBtn.type = "button";
    const lang = $(".lang");
    lang.parentNode.insertBefore(meBtn, lang);
    document.documentElement.classList.add("has-me");
    meBtn.addEventListener("click", openAccount);
    paintMeBtn();
    if ("MutationObserver" in window) {
      new MutationObserver(function (list) {
        list.forEach(function (m) {
          Array.prototype.forEach.call(m.addedNodes, function (n) {
            if (n.nodeType === 1 && n.classList.contains("card") && n.hasAttribute("data-id")) hydrateCard(n);
          });
        });
      }).observe(els.feed, { childList: true });
    }
    let syncedUid = "";
    SOCIAL.onChange(function () {
      friendCache = null; chatCache = {}; chatsAt = 0;
      renderLangMenu();
      paintMeBtn();
      const uid = SOCIAL.user() ? SOCIAL.user().uid : "";
      if (uid && uid !== syncedUid) syncNow();
      syncedUid = uid;
      if (uid) chatsReady().catch(function () { /* offline */ });
      hydrateAll(true);
      if (commentsOpenFor && sheetEl) renderCommentForm();
    });
    setInterval(function () { refreshUnread(UNREAD_EVERY - 1000); }, UNREAD_EVERY);
    document.addEventListener("visibilitychange", function () { refreshUnread(60000); });
    // leaving the app: send a waiting change now; coming back: fetch changes from other phones
    document.addEventListener("visibilitychange", function () { if (!document.hidden || syncTimer) syncNow(); });
    SOCIAL.onNativeSignIn = function (u) {
      closePerson();
      toast(u ? t("si_hello").replace("{name}", u.name) : t("si_err"));
    };
    SOCIAL.init().then(function () { hydrateAll(); }, function () { /* could not load: likes stay blank */ });
  }

  function accountHtml() {
    if (!SOCIAL) return "";
    const u = SOCIAL.user();
    return u
      ? '<button class="lang-option acct-option" data-myprofile="1">' + avatarBubble(SOCIAL.profile(), "sm") + "<span>" + esc(t("pf_menu")) + "</span></button>" +
        '<button class="lang-option" data-friends="1"><span>' + esc(t("fr_menu")) + "</span></button>" +
        '<button class="lang-option" data-signout="1"><span>' + esc(t("so_menu")) + '</span><span class="acct-name">' + esc(u.name) + "</span></button>"
      : '<button class="lang-option acct-option" data-signin="1">' + ICONS.google + "<span>" + esc(t("si_menu")) + "</span></button>" +
        '<button class="lang-option" data-myprofile="1"><span>' + esc(t("pf_menu")) + "</span></button>" +
        '<button class="lang-option" data-friends="1"><span>' + esc(t("fr_menu")) + "</span></button>";
  }

  function onLikeOnline(id, btn) {
    if (!SOCIAL.user()) { openSignIn(btn, function () { onLikeOnline(id, btn); }); return; }
    const p = SOCIAL.toggleLike(id);
    const st = SOCIAL.cached(id);
    paintStats(id, st);
    popAnim(btn);
    if (st && st.liked) heartBurst(btn);
    p.then(function (now) { paintStats(id, now); Store.setLike(id, now.liked); syncSoon(); }, function (e) { paintStats(id, SOCIAL.cached(id)); toast(socialErr(e)); });
  }

  function openSignIn(from, after) {
    closePerson(true);
    commentsOpenFor = null;
    sheetReturn = from || null;
    const html =
      '<div class="sheet-backdrop" data-close="1"></div>' +
      '<section class="sheet sheet-signin" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">' +
        '<div class="sheet-grip" aria-hidden="true"></div>' +
        '<button class="sheet-close" data-close="1" aria-label="' + esc(t("close")) + '">' + closeSvg + "</button>" +
        '<h2 id="sheetTitle" class="sheet-name fb-title">' + esc(t("si_title")) + "</h2>" +
        '<p class="fb-sub">' + esc(t("si_text")) + "</p>" +
        (SOCIAL.isDemo ? '<p class="cm-note">' + esc(t("cm_demo")) + "</p>" : "") +
        '<p class="fb-status" role="status" aria-live="polite"></p>' +
        '<button type="button" class="google-btn" data-google="1">' + ICONS.google + "<span>" + esc(t("si_btn")) + "</span></button>" +
      "</section>";
    mountSheet(html);
    const btn = sheetEl.querySelector("[data-google]");
    btn.addEventListener("click", function () {
      const status = sheetEl && sheetEl.querySelector(".fb-status");
      btn.disabled = true;
      SOCIAL.signIn().then(function () {
        const u = SOCIAL.user();
        closePerson();
        if (u) { toast(t("si_hello").replace("{name}", u.name)); track("social/signin"); if (after) after(); }
      }, function (e) {
        btn.disabled = false;
        if (e && e.code === "cancelled") return;
        if (e && e.code === "browser") { if (status) { status.textContent = t("si_browser"); status.className = "fb-status"; } return; }
        if (status) {
          status.textContent = e && (e.code === "domain" || e.code === "app") ? socialErr(e) : t("si_err") + (e && e.code ? " (" + String(e.code).replace("auth/", "") + ")" : "");
          status.className = "fb-status is-error";
        }
      });
    });
  }
  function doSignOut() {
    SOCIAL.signOut().then(function () { toast(t("si_bye")); }, function () { toast(t("cm_err_net")); });
  }

  function openComments(qid, from) {
    const q = quoteById(qid);
    if (!q) return;
    closePerson(true);
    sheetReturn = from || null;
    commentsOpenFor = qid;
    const html =
      '<div class="sheet-backdrop" data-close="1"></div>' +
      '<section class="sheet sheet-cm" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">' +
        '<div class="sheet-grip" aria-hidden="true"></div>' +
        '<button class="sheet-close" data-close="1" aria-label="' + esc(t("close")) + '">' + closeSvg + "</button>" +
        '<h2 id="sheetTitle" class="sheet-name cm-title">' + esc(t("cm_title")) + ' <span class="cm-count"></span></h2>' +
        '<p class="cm-quote">“' + esc(pick(q.text).slice(0, 90)) + (pick(q.text).length > 90 ? "…" : "") + "” — " + esc(pick(q.author)) + "</p>" +
        (SOCIAL.isDemo ? '<p class="cm-note">' + esc(t("cm_demo")) + "</p>" : "") +
        '<p class="cm-note cm-owner" hidden>' + esc(t("cm_owner")) + "</p>" +
        '<ul class="cm-list" aria-live="polite"><li class="cm-empty">' + esc(t("cm_loading")) + "</li></ul>" +
        '<div class="cm-foot"></div>' +
      "</section>";
    mountSheet(html);
    renderCommentForm();
    loadComments(qid);
    track("comments/open");
  }
  let commentRows = [];
  function loadComments(qid) {
    SOCIAL.comments(qid).then(function (rows) {
      if (commentsOpenFor !== qid || !sheetEl) return;
      commentRows = rows;
      renderCommentList();
    }, function () {
      const list = sheetEl && sheetEl.querySelector(".cm-list");
      if (list && commentsOpenFor === qid) list.innerHTML = '<li class="cm-empty">' + esc(t("cm_err_load")) + "</li>";
    });
  }
  function renderCommentList() {
    if (!sheetEl) return;
    const list = sheetEl.querySelector(".cm-list");
    if (!list) return;
    const me = SOCIAL.user(), isAdmin = SOCIAL.isAdmin();
    const st = SOCIAL.cached(commentsOpenFor);
    const n = st ? Math.max(st.comments, commentRows.length) : commentRows.length;
    sheetEl.querySelector(".cm-count").textContent = n ? "(" + toLocalDigits(n) + ")" : "";
    const owner = sheetEl.querySelector(".cm-owner");
    if (owner) owner.hidden = !isAdmin || SOCIAL.isDemo;
    if (!commentRows.length) { list.innerHTML = '<li class="cm-empty">' + esc(t("cm_empty")) + "</li>"; return; }
    list.innerHTML = commentRows.map(function (c) {
      const mine = me && c.uid === me.uid;
      const tools = (mine || isAdmin ? '<button class="cm-tool" data-del="' + esc(c.id) + '">' + esc(t("cm_delete")) + "</button>" : "") +
        (isAdmin && !mine ? '<button class="cm-tool cm-block" data-block="' + esc(c.uid) + '" data-name="' + esc(c.name) + '">' + esc(t("cm_block")) + "</button>" : "");
      return '<li class="cm-item' + (mine ? " is-mine" : "") + '">' +
        '<button class="cm-av" data-user="' + esc(c.uid) + '" aria-label="' + esc(c.name) + '">' + esc((c.name || "?").trim().charAt(0).toUpperCase()) + "</button>" +
        '<div class="cm-body"><p class="cm-head"><button class="cm-name" data-user="' + esc(c.uid) + '">' + esc(mine ? t("cm_you") : c.name) + '</button><span class="cm-time">' + esc(timeAgo(c.t)) + "</span></p>" +
        '<p class="cm-text">' + esc(c.text) + "</p>" + (tools ? '<p class="cm-tools">' + tools + "</p>" : "") + "</div></li>";
    }).join("");
  }
  function renderCommentForm() {
    if (!sheetEl) return;
    const foot = sheetEl.querySelector(".cm-foot");
    if (!foot) return;
    const u = SOCIAL.user();
    if (!u) {
      foot.innerHTML = '<p class="cm-signin-text">' + esc(t("si_title")) + "</p>" +
        '<button type="button" class="google-btn" data-cm-signin="1">' + ICONS.google + "<span>" + esc(t("si_btn")) + "</span></button>";
    } else {
      foot.innerHTML = '<form class="cm-form" novalidate>' +
        '<textarea name="text" rows="2" maxlength="' + SOCIAL.MAX_TEXT + '" placeholder="' + esc(t("cm_place")) + '" aria-label="' + esc(t("cm_place")) + '"></textarea>' +
        '<button type="submit" class="cm-send">' + esc(t("cm_send")) + "</button>" +
        '<p class="fb-status cm-status" role="status" aria-live="polite"></p></form>';
    }
    renderCommentList();
    bindCommentSheet();
  }
  /* ---------- Profiles + friends (social.js; rules in firestore.rules) ---------- */
  const AV_COLORS = ["#6C151E", "#175A56", "#8A4B12", "#3C3F8F", "#7A2F6B", "#1F6F3F", "#9C2F2F", "#2B5C8A", "#5E5A12", "#4B2E83", "#0F6E6E", "#7D3C1F"];
  let friendCache = null;
  function avatarBubble(p, size) {
    const e = p && p.emoji ? p.emoji : "🙂";
    const c = AV_COLORS[(p && p.color) || 0] || AV_COLORS[0];
    return '<span class="pf-av' + (size ? " pf-av-" + size : "") + '" style="background:' + c + '" aria-hidden="true">' + esc(e) + "</span>";
  }
  function profErr(e) {
    const c = (e && e.code) || "";
    if (c === "bad-name") return t("pf_err_name");
    if (c === "bad-handle") return t("pf_err_handle");
    if (c === "taken") return t("pf_err_taken");
    return socialErr(e);
  }
  function sheetShell(cls, inner) {
    return '<div class="sheet-backdrop" data-close="1"></div>' +
      '<section class="sheet ' + cls + '" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">' +
        '<div class="sheet-grip" aria-hidden="true"></div>' +
        '<button class="sheet-close" data-close="1" aria-label="' + esc(t("close")) + '">' + closeSvg + "</button>" + inner + "</section>";
  }
  function loadFriends(fresh) {
    if (friendCache && !fresh) return Promise.resolve(friendCache);
    return SOCIAL.friendsData().then(function (d) { friendCache = d; paintMeBtn(); return d; });
  }
  function relationTo(uid) {
    if (!friendCache) return "none";
    const has = function (list) { return list.some(function (p) { return p.uid === uid; }); };
    if (has(friendCache.friends)) return "friend";
    if (has(friendCache.incoming)) return "received";
    if (has(friendCache.outgoing)) return "sent";
    return "none";
  }
  function relationButtons(uid) {
    const r = relationTo(uid);
    if (r === "friend") return '<button class="cm-send" data-chat="' + esc(uid) + '">' + esc(t("ms_btn")) + '</button><span class="fr-badge">' + esc(t("fr_is")) + '</span><button class="cm-tool" data-fr="unfriend" data-uid="' + esc(uid) + '">' + esc(t("fr_unfriend")) + "</button>";
    if (r === "received") return '<button class="cm-send" data-fr="accept" data-uid="' + esc(uid) + '">' + esc(t("fr_accept")) + '</button><button class="cm-tool" data-fr="decline" data-uid="' + esc(uid) + '">' + esc(t("fr_decline")) + "</button>";
    if (r === "sent") return '<span class="fr-badge">' + esc(t("fr_sent")) + '</span><button class="cm-tool" data-fr="cancel" data-uid="' + esc(uid) + '">' + esc(t("fr_cancel")) + "</button>";
    return '<button class="cm-send" data-fr="add" data-uid="' + esc(uid) + '">' + esc(t("fr_add")) + "</button>";
  }
  function personRow(p, buttons) {
    return '<li class="fr-row"><button class="fr-who" data-user="' + esc(p.uid) + '">' + avatarBubble(p) +
      '<span class="fr-txt"><b>' + esc(p.name) + "</b>" + (p.username ? '<span class="fr-handle">@' + esc(p.username) + "</span>" : "") + "</span></button>" +
      '<span class="fr-btns">' + (buttons || "") + "</span></li>";
  }
  // one handler for all friend buttons in any sheet
  function doFriendAction(btn, after) {
    const act = btn.getAttribute("data-fr"), uid = btn.getAttribute("data-uid");
    if (act === "unfriend" && !askTwice(btn, t("fr_sure_unfriend"))) return;
    btn.disabled = true;
    const map = { add: SOCIAL.sendRequest, cancel: SOCIAL.cancelRequest, accept: SOCIAL.accept, decline: SOCIAL.decline, unfriend: SOCIAL.unfriend };
    map[act].call(SOCIAL, uid).then(function () {
      if (act === "accept") toast(t("fr_now"));
      if (act === "add") track("friends/request");
      return loadFriends(true);
    }).then(after, function (e) { btn.disabled = false; toast(socialErr(e)); });
  }

  function openUser(uid) {
    const me = SOCIAL.user();
    if (me && uid === me.uid) { openMyProfile(); return; }
    closePerson(true);
    mountSheet(sheetShell("sheet-pf", '<div class="pf-view"><p class="cm-empty">' + esc(t("cm_loading")) + "</p></div>"));
    const wrap = sheetEl;
    Promise.all([SOCIAL.getProfile(uid), me ? loadFriends(true).catch(function () { return null; }) : Promise.resolve(null)]).then(function (r) {
      if (sheetEl !== wrap) return;
      const p = r[0], box = wrap.querySelector(".pf-view");
      if (!p) { box.innerHTML = '<p class="cm-empty">' + esc(t("fr_profile_none")) + "</p>"; return; }
      const paint = function () {
        box.innerHTML = '<div class="pf-head">' + avatarBubble(p, "lg") + '<div><h2 id="sheetTitle" class="sheet-name">' + esc(p.name) + "</h2>" +
          '<p class="fr-handle">@' + esc(p.username) + "</p></div></div>" +
          (p.bio ? '<p class="sheet-bio">' + esc(p.bio) + "</p>" : "") +
          '<div class="fr-actions">' + (me ? relationButtons(uid) : '<button type="button" class="google-btn" data-pf-signin="1">' + ICONS.google + "<span>" + esc(t("si_btn")) + "</span></button>") + "</div>";
      };
      paint();
      wrap.addEventListener("click", function (e) {
        const b = e.target.closest("[data-fr]");
        if (b) { doFriendAction(b, function () { if (sheetEl === wrap) paint(); }); return; }
        if (e.target.closest("[data-chat]")) { openChat(p); return; }
        if (e.target.closest("[data-pf-signin]")) openSignIn(null, function () { openUser(uid); });
      });
    }, function () { const box = wrap.querySelector(".pf-view"); if (box) box.innerHTML = '<p class="cm-empty">' + esc(t("cm_err_net")) + "</p>"; });
  }

  function openMyProfile(from) {
    if (!SOCIAL.user()) { openSignIn(from, function () { openMyProfile(); }); return; }
    closePerson(true);
    sheetReturn = from || null;
    const p = Object.assign({ name: SOCIAL.user().name, username: "", bio: "", emoji: "🙂", color: 0 }, SOCIAL.profile() || {});
    const html = sheetShell("sheet-fb sheet-pf",
      '<form class="fb-form pf-form" novalidate>' +
        '<div class="pf-head"><span class="pf-preview">' + avatarBubble(p, "lg") + '</span><h2 id="sheetTitle" class="sheet-name fb-title">' + esc(t("pf_title")) + "</h2></div>" +
        '<fieldset class="pf-pick"><legend>' + esc(t("pf_pic")) + "</legend>" + SOCIAL.EMOJIS.map(function (em) {
          return '<label class="pf-emo"><input type="radio" name="emoji" value="' + esc(em) + '"' + (em === p.emoji ? " checked" : "") + "><span>" + esc(em) + "</span></label>";
        }).join("") + "</fieldset>" +
        '<fieldset class="pf-pick"><legend>' + esc(t("pf_color")) + "</legend>" + AV_COLORS.map(function (c, i) {
          return '<label class="pf-col"><input type="radio" name="color" value="' + i + '"' + (i === p.color ? " checked" : "") + ' aria-label="' + (i + 1) + '"><span style="background:' + c + '"></span></label>';
        }).join("") + "</fieldset>" +
        '<label class="fb-field"><span>' + esc(t("pf_name")) + '</span><input id="pfName" name="name" maxlength="40" autocomplete="name" value="' + esc(p.name) + '"></label>' +
        '<label class="fb-field"><span>' + esc(t("pf_user")) + ' <small class="pf-hint">' + esc(t("pf_user_hint")) + '</small></span><span class="pf-at"><b>@</b><input id="pfUser" name="username" maxlength="20" autocapitalize="off" autocomplete="off" spellcheck="false" value="' + esc(p.username) + '"></span></label>' +
        '<label class="fb-field"><span>' + esc(t("pf_bio")) + '</span><textarea id="pfBio" name="bio" rows="2" maxlength="160">' + esc(p.bio) + "</textarea></label>" +
        '<p class="fb-status" role="status" aria-live="polite"></p>' +
        '<button type="submit" class="sheet-wiki fb-send">' + esc(t("pf_save")) + "</button>" +
      "</form>");
    mountSheet(html);
    const form = sheetEl.querySelector(".pf-form");
    const preview = function () {
      const d = new FormData(form);
      form.querySelector(".pf-preview").innerHTML = avatarBubble({ emoji: d.get("emoji"), color: Number(d.get("color")) }, "lg");
    };
    form.addEventListener("change", preview);
    form.addEventListener("input", function () { const st = form.querySelector(".fb-status"); if (st.classList.contains("is-error")) { st.textContent = ""; st.className = "fb-status"; } });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const d = new FormData(form), st = form.querySelector(".fb-status"), btn = form.querySelector(".fb-send");
      st.className = "fb-status"; st.textContent = ""; btn.disabled = true;
      SOCIAL.saveProfile({ name: d.get("name"), username: d.get("username"), bio: d.get("bio"), emoji: d.get("emoji"), color: Number(d.get("color")) })
        .then(function () { btn.disabled = false; toast(t("pf_saved")); closePerson(); renderLangMenu(); paintMeBtn(); },
          function (er) { btn.disabled = false; st.textContent = profErr(er); st.classList.add("is-error"); });
    });
  }

  function openFriends(from) {
    if (!SOCIAL.user()) { openSignIn(from, function () { openFriends(); }); return; }
    closePerson(true);
    sheetReturn = from || null;
    mountSheet(sheetShell("sheet-cm sheet-fr",
      '<h2 id="sheetTitle" class="sheet-name cm-title">' + esc(t("fr_title")) + "</h2>" +
      '<label class="fr-search"><input id="frSearch" type="search" autocomplete="off" autocapitalize="off" placeholder="' + esc(t("fr_search")) + '" aria-label="' + esc(t("fr_search")) + '"></label>' +
      '<div class="fr-body"><ul class="fr-results"></ul><div class="fr-lists"><p class="cm-empty">' + esc(t("cm_loading")) + "</p></div></div>"));
    const wrap = sheetEl, input = wrap.querySelector("#frSearch"), results = wrap.querySelector(".fr-results"), lists = wrap.querySelector(".fr-lists");
    const section = function (title, rows) { return rows ? '<h3 class="fr-h">' + esc(title) + '</h3><ul class="fr-ul">' + rows + "</ul>" : ""; };
    const paintLists = function () {
      const d = friendCache || { friends: [], incoming: [], outgoing: [] };
      lists.innerHTML =
        section(t("fr_incoming"), d.incoming.map(function (p) { return personRow(p, relationButtons(p.uid)); }).join("")) +
        '<h3 class="fr-h">' + esc(t("fr_list")) + (d.friends.length ? " (" + toLocalDigits(d.friends.length) + ")" : "") + "</h3>" +
        (d.friends.length ? '<ul class="fr-ul">' + d.friends.map(function (p) { return personRow(p, chatButton(p)); }).join("") + "</ul>" : '<p class="cm-empty">' + esc(t("fr_empty")) + "</p>") +
        section(t("fr_outgoing"), d.outgoing.map(function (p) { return personRow(p, relationButtons(p.uid)); }).join(""));
    };
    let lastResults = [];
    const paintResults = function () {
      results.innerHTML = lastResults === null ? '<li class="cm-empty">' + esc(t("fr_none_found")) + "</li>"
        : lastResults.map(function (p) { return personRow(p, relationButtons(p.uid)); }).join("");
    };
    loadFriends(true).then(function () { if (sheetEl === wrap) paintLists(); }, function () { lists.innerHTML = '<p class="cm-empty">' + esc(t("cm_err_net")) + "</p>"; });
    let timer = 0, seq = 0;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      const q = input.value.trim();
      if (q.replace(/^@/, "").length < 2) { lastResults = []; paintResults(); return; }
      timer = setTimeout(function () {
        const my = ++seq;
        SOCIAL.search(q).then(function (list) { if (my !== seq || sheetEl !== wrap) return; lastResults = list.length ? list : null; paintResults(); }, function () { /* offline */ });
      }, 350);
    });
    wrap.addEventListener("click", function (e) {
      const b = e.target.closest("[data-fr]");
      if (b) { doFriendAction(b, function () { if (sheetEl === wrap) { paintLists(); paintResults(); } }); return; }
      const c = e.target.closest("[data-chat]");
      if (c) { openChat(friendByUid(c.getAttribute("data-chat"))); return; }
      const who = e.target.closest("[data-user]");
      if (who) openUser(who.getAttribute("data-user"));
    });
  }

  /* ---------- Messages between friends (chats/ in firestore.rules) ----------
     There is no live connection (the small Firebase build has none), so an open chat asks
     for new messages every few seconds, and the header dot is refreshed now and then. */
  const CHAT_FAST = 5000, CHAT_SLOW = 20000, CHAT_ACTIVE = 2 * 60 * 1000, UNREAD_EVERY = 3 * 60 * 1000;
  let chatCache = {}, chatsAt = 0;        // { friendUid: { t, unread } }
  function loadChats() {
    chatsAt = Date.now();
    return SOCIAL.chats().then(function (list) {
      const next = {};
      list.forEach(function (c) { next[c.uid] = c; });
      chatCache = next; paintMeBtn();
    });
  }
  function refreshUnread(gap) {
    if (!SOCIAL.user() || document.hidden || Date.now() - chatsAt < gap) return;
    loadChats().catch(function () { /* offline */ });
  }
  function unreadCount() {
    return friendCache ? friendCache.friends.filter(function (p) { return chatCache[p.uid] && chatCache[p.uid].unread; }).length : 0;
  }
  function msgErr(e) {
    const c = (e && e.code) || "";
    if (c === "too-long") return t("ms_err_long");
    if (c === "no-links") return t("ms_err_links");
    if (c === "denied") return t("ms_err_denied");
    return socialErr(e);
  }
  function chatButton(p) {
    const c = chatCache[p.uid];
    return '<button class="cm-send ms-open" data-chat="' + esc(p.uid) + '" aria-label="' + esc(t("ms_btn") + ": " + p.name + (c && c.unread ? ", " + t("ms_new") : "")) + '">' + esc(t("ms_btn")) + (c && c.unread ? '<i class="ms-dot"></i>' : "") + "</button>";
  }
  function friendByUid(uid) {
    return (friendCache ? friendCache.friends : []).filter(function (p) { return p.uid === uid; })[0] || null;
  }
  // newest chat first, then friends without a chat
  function friendsByChat() {
    const at = function (p) { return chatCache[p.uid] ? chatCache[p.uid].t : 0; };
    return friendCache.friends.slice().sort(function (a, b) { return at(b) - at(a); });
  }
  const noFriendsHtml = function () {
    return '<div class="ms-none"><p class="cm-empty">' + esc(t("ms_none")) + '</p><button type="button" class="cm-send" data-find="1">' + esc(t("ms_find")) + "</button></div>";
  };
  const chatsReady = function () { return Promise.all([loadFriends(true), loadChats()]); };

  function openChats(from) {
    if (!SOCIAL.user()) { openSignIn(from, function () { openChats(); }); return; }
    closePerson(true);
    sheetReturn = from || null;
    mountSheet(sheetShell("sheet-cm sheet-fr",
      '<h2 id="sheetTitle" class="sheet-name cm-title">' + esc(t("ms_menu")) + '</h2><div class="fr-body"><p class="cm-empty">' + esc(t("cm_loading")) + "</p></div>"));
    const wrap = sheetEl, body = wrap.querySelector(".fr-body");
    chatsReady().then(function () {
      if (sheetEl !== wrap) return;
      const list = friendsByChat();
      body.innerHTML = list.length ? '<ul class="fr-ul">' + list.map(function (p) {
        const c = chatCache[p.uid];
        return '<li class="fr-row' + (c && c.unread ? " is-unread" : "") + '"><button class="fr-who" data-chat="' + esc(p.uid) + '">' + avatarBubble(p) +
          '<span class="fr-txt"><b>' + esc(p.name) + '</b><span class="fr-handle">' + esc(c ? (c.unread ? t("ms_new") + " · " : "") + timeAgo(c.t) : "@" + p.username) + "</span></span>" +
          (c && c.unread ? '<i class="ms-dot"></i>' : "") + "</button></li>";
      }).join("") + "</ul>" : noFriendsHtml();
    }, function () { body.innerHTML = '<p class="cm-empty">' + esc(t("cm_err_net")) + "</p>"; });
    wrap.addEventListener("click", function (e) {
      const c = e.target.closest("[data-chat]");
      if (c) openChat(friendByUid(c.getAttribute("data-chat")));
      else if (e.target.closest("[data-find]")) openFriends(meBtn);
    });
  }

  /* three-dot menu on a card > "Send to a friend" */
  function openSendQuote(qid, from) {
    const q = quoteById(qid);
    if (!q) return;
    if (!SOCIAL.user()) { openSignIn(from, function () { openSendQuote(qid, from); }); return; }
    closePerson(true);
    sheetReturn = from || null;
    mountSheet(sheetShell("sheet-cm sheet-fr",
      '<h2 id="sheetTitle" class="sheet-name cm-title">' + esc(t("ms_send_title")) + "</h2>" +
      '<p class="cm-quote">“' + esc(pick(q.text).slice(0, 90)) + (pick(q.text).length > 90 ? "…" : "") + "” — " + esc(pick(q.author)) + "</p>" +
      '<div class="fr-body"><p class="cm-empty">' + esc(t("cm_loading")) + '</p></div><p class="fb-status cm-status" role="status" aria-live="polite"></p>'));
    const wrap = sheetEl, body = wrap.querySelector(".fr-body"), status = wrap.querySelector(".cm-status");
    chatsReady().then(function () {
      if (sheetEl !== wrap) return;
      const list = friendsByChat();
      body.innerHTML = list.length ? '<ul class="fr-ul">' + list.map(function (p) {
        return personRow(p, '<button class="cm-send" data-sendto="' + esc(p.uid) + '" aria-label="' + esc(t("cm_send") + ": " + p.name) + '">' + esc(t("cm_send")) + "</button>");
      }).join("") + "</ul>" : noFriendsHtml();
    }, function () { body.innerHTML = '<p class="cm-empty">' + esc(t("cm_err_net")) + "</p>"; });
    wrap.addEventListener("click", function (e) {
      if (e.target.closest("[data-find]")) { openFriends(from); return; }
      const who = e.target.closest("[data-user]");
      if (who) { openUser(who.getAttribute("data-user")); return; }
      const b = e.target.closest("[data-sendto]");
      if (!b) return;
      b.disabled = true; status.textContent = ""; status.className = "fb-status cm-status";
      SOCIAL.sendMessage(b.getAttribute("data-sendto"), "", qid).then(function () {
        b.textContent = t("ms_sent"); b.removeAttribute("aria-label");
        track("messages/quote");
      }, function (er) { b.disabled = false; status.textContent = msgErr(er); status.classList.add("is-error"); });
    });
  }

  function messageHtml(m, me) {
    const mine = m.by === me, q = m.q ? quoteById(m.q) : null;
    return '<li class="ms-item' + (mine ? " is-mine" : "") + '"><div class="ms-bubble">' +
      (q ? '<button class="ms-quote" data-openq="' + esc(m.q) + '" aria-label="' + esc(t("ms_open_quote")) + '"><span>“' + esc(pick(q.text)) + "”</span><b>— " + esc(pick(q.author)) + "</b></button>"
        : m.q ? '<p class="cm-text">' + esc(t("ms_quote_gone")) + "</p>" : "") +
      (m.text ? '<p class="cm-text">' + esc(m.text) + "</p>" : "") + "</div>" +
      '<p class="ms-foot"><span>' + esc(timeAgo(m.t)) + "</span>" + (mine ? '<button data-delmsg="' + esc(m.id) + '">' + esc(t("cm_delete")) + "</button>" : "") + "</p></li>";
  }
  function openChat(p) {
    const u = SOCIAL.user();
    if (!p || !u) return;
    closePerson(true);
    sheetReturn = meBtn;
    mountSheet(sheetShell("sheet-cm sheet-chat",
      '<div class="ms-head"><button class="ms-back" data-back="1" aria-label="' + esc(t("ms_back")) + '">' + ICONS.back + "</button>" +
        '<button class="fr-who" data-user="' + esc(p.uid) + '">' + avatarBubble(p) + '<span class="fr-txt"><b id="sheetTitle">' + esc(p.name) + "</b>" + (p.username ? '<span class="fr-handle">@' + esc(p.username) + "</span>" : "") + "</span></button></div>" +
      (SOCIAL.isDemo ? '<p class="cm-note">' + esc(t("cm_demo")) + "</p>" : "") +
      '<div class="ms-scroll"><button class="cm-tool ms-older" hidden>' + esc(t("ms_older")) + '</button><ul class="ms-list" aria-live="polite"><li class="cm-empty">' + esc(t("cm_loading")) + "</li></ul></div>" +
      '<div class="cm-foot"><form class="cm-form ms-form" novalidate>' +
        '<textarea name="text" rows="1" maxlength="' + SOCIAL.MAX_MSG + '" placeholder="' + esc(t("ms_place")) + '" aria-label="' + esc(t("ms_place")) + '"></textarea>' +
        '<button type="submit" class="cm-send">' + esc(t("cm_send")) + "</button>" +
        '<p class="fb-status cm-status" role="status" aria-live="polite"></p></form></div>'));
    const wrap = sheetEl, box = wrap.querySelector(".ms-scroll"), list = wrap.querySelector(".ms-list"), older = wrap.querySelector(".ms-older");
    const form = wrap.querySelector(".ms-form"), input = form.querySelector("textarea"), send = form.querySelector(".cm-send"), status = form.querySelector(".cm-status");
    const open = function () { return sheetEl === wrap && SOCIAL.user() && SOCIAL.user().uid === u.uid; };
    let rows = [], cursor = null, started = false, busy = null, active = Date.now(), timer = 0;

    const paint = function () {
      list.innerHTML = rows.length ? rows.map(function (m) { return messageHtml(m, u.uid); }).join("") : '<li class="cm-empty">' + esc(t("ms_empty")) + "</li>";
    };
    const toEnd = function () { box.scrollTop = box.scrollHeight; };
    const seen = function () {
      if (chatCache[p.uid]) chatCache[p.uid].unread = false;
      paintMeBtn();
      SOCIAL.markSeen(p.uid).catch(function () { /* the dot comes back, nothing is lost */ });
    };
    // first call loads the last page, later calls only what is newer than the cursor
    const fetchNew = function () {
      if (busy) return busy;
      busy = SOCIAL.messages(p.uid, cursor ? { after: cursor } : {}).then(function (got) {
        busy = null;
        if (!open()) return;
        const first = !started; started = true;
        const fresh = got.filter(function (m) { return !rows.some(function (r) { return r.id === m.id; }); });
        if (first) older.hidden = got.length < SOCIAL.MSG_PAGE;
        if (!fresh.length) { if (first) paint(); return; }
        const near = first || box.scrollHeight - box.scrollTop - box.clientHeight < 120;
        rows = rows.concat(fresh); cursor = rows[rows.length - 1];
        active = Date.now();
        paint();
        if (near) toEnd();
        const c = chatCache[p.uid];
        if (fresh.some(function (m) { return m.by !== u.uid; }) && (!first || !c || c.unread)) seen();
      }, function (e) { busy = null; throw e; });
      return busy;
    };
    const loop = function () {
      clearTimeout(timer);
      if (!open()) return;
      timer = setTimeout(function () {
        if (!open()) return;
        if (document.hidden) { loop(); return; }
        fetchNew().then(loop, loop);
      }, Date.now() - active < CHAT_ACTIVE ? CHAT_FAST : CHAT_SLOW);
    };
    fetchNew().then(loop, function () {
      if (open()) list.innerHTML = '<li class="cm-empty">' + esc(t("cm_err_net")) + "</li>";
      loop();
    });

    older.addEventListener("click", function () {
      if (!rows.length) return;
      older.disabled = true;
      SOCIAL.messages(p.uid, { before: rows[0] }).then(function (got) {
        older.disabled = false; older.hidden = got.length < SOCIAL.MSG_PAGE;
        const h = box.scrollHeight;
        rows = got.concat(rows); paint();
        box.scrollTop += box.scrollHeight - h;
      }, function (e) { older.disabled = false; toast(socialErr(e)); });
    });
    input.addEventListener("input", function () {
      active = Date.now();
      input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight + 2, 120) + "px";
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.textContent = ""; status.className = "fb-status cm-status";
      const text = input.value;
      send.disabled = true;
      SOCIAL.sendMessage(p.uid, text).then(function () {
        send.disabled = false; active = Date.now();
        if (input.value === text) { input.value = ""; input.style.height = ""; }
        track("messages/sent");
        // a request already on its way may have missed this message, so ask once more after it
        return (busy || Promise.resolve()).catch(function () {}).then(fetchNew).then(toEnd, function () { /* next round shows it */ }).then(loop);
      }, function (er) { send.disabled = false; status.textContent = msgErr(er); status.classList.add("is-error"); });
    });
    wrap.addEventListener("click", function (e) {
      if (e.target.closest("[data-back]")) { openChats(meBtn); return; }
      const who = e.target.closest("[data-user]");
      if (who) { openUser(who.getAttribute("data-user")); return; }
      const oq = e.target.closest("[data-openq]");
      if (oq) { closePerson(); window.genioShowQuote(oq.getAttribute("data-openq")); return; }
      const del = e.target.closest("[data-delmsg]");
      if (!del || !askTwice(del, t("cm_sure"))) return;
      const id = del.getAttribute("data-delmsg");
      del.disabled = true;
      SOCIAL.removeMessage(p.uid, id).then(function () {
        rows = rows.filter(function (m) { return m.id !== id; }); paint();
      }, function (er) { del.disabled = false; toast(socialErr(er)); });
    });
    track("messages/open");
  }

  // first tap asks "sure?" on the button itself, second tap does it (confirm() is blocked in some app views)
  function askTwice(btn, question) {
    if (btn.getAttribute("data-armed")) return true;
    const old = btn.textContent;
    btn.setAttribute("data-armed", "1"); btn.textContent = question; btn.classList.add("is-armed");
    setTimeout(function () { if (btn.isConnected) { btn.removeAttribute("data-armed"); btn.textContent = old; btn.classList.remove("is-armed"); } }, 4000);
    return false;
  }
  function bindCommentSheet() {
    if (!sheetEl || sheetEl.getAttribute("data-cm-bound")) return;
    sheetEl.setAttribute("data-cm-bound", "1");
    const wrap = sheetEl;
    wrap.addEventListener("click", function (e) {
      const qid = commentsOpenFor;
      const who = e.target.closest("[data-user]");
      if (who) { openUser(who.getAttribute("data-user")); return; }
      if (e.target.closest("[data-cm-signin]")) {
        openSignIn(null, function () { openComments(qid); });
        return;
      }
      const del = e.target.closest("[data-del]");
      if (del) {
        if (!askTwice(del, t("cm_sure"))) return;
        const cid = del.getAttribute("data-del");
        del.disabled = true;
        SOCIAL.removeComment(qid, cid).then(function () {
          commentRows = commentRows.filter(function (c) { return c.id !== cid; });
          renderCommentList(); paintStats(qid, SOCIAL.cached(qid)); toast(t("cm_deleted"));
        }, function (er) { del.disabled = false; toast(socialErr(er)); });
        return;
      }
      const blk = e.target.closest("[data-block]");
      if (blk) {
        if (!askTwice(blk, t("cm_sureBlock").replace("{name}", blk.getAttribute("data-name") || ""))) return;
        SOCIAL.ban(blk.getAttribute("data-block")).then(function () { toast(t("cm_blocked")); }, function (er) { toast(socialErr(er)); });
      }
    });
    wrap.addEventListener("submit", function (e) {
      const form = e.target.closest(".cm-form");
      if (!form) return;
      e.preventDefault();
      const qid = commentsOpenFor;
      const box = form.querySelector("textarea"), send = form.querySelector(".cm-send"), status = form.querySelector(".cm-status");
      status.textContent = ""; status.className = "fb-status cm-status";
      send.disabled = true;
      SOCIAL.addComment(qid, box.value).then(function (c) {
        send.disabled = false;
        box.value = "";
        commentRows.unshift(c);
        renderCommentList(); paintStats(qid, SOCIAL.cached(qid));
        track("comments/sent");
      }, function (er) {
        send.disabled = false;
        status.textContent = socialErr(er); status.classList.add("is-error");
      });
    });
  }

  function closePerson(now) {
    if (!sheetEl) return;
    const el = sheetEl; sheetEl = null; commentsOpenFor = null;
    if (now || reduceMotion) el.remove();
    else { el.classList.remove("is-open"); setTimeout(function () { el.remove(); }, 380); }
    if (sheetReturn && !now) { try { sheetReturn.focus({ preventScroll: true }); } catch (e) {} }
    sheetReturn = null;
  }

  /* ---------- Morning quote (Android app v4 and later) ----------
     The app itself sends the notification. The site only shows the
     On/Off line in the menu and opens the quote that was tapped.    */
  const DailyApp = window.GenioAndroid && window.GenioAndroid.dailySet ? window.GenioAndroid : null;
  function dailyHtml() {
    if (!DailyApp) return "";
    const on = DailyApp.dailyOn();
    return '<button class="lang-option daily-option" role="menuitemcheckbox" data-daily="1" aria-checked="' + on + '"><span>' + esc(t("daily")) +
      '</span><span class="daily-state">' + esc(t(on ? "daily_on" : "daily_off")) + "</span></button>";
  }
  function toggleDaily() {
    const on = !DailyApp.dailyOn();
    closeLangMenu();
    DailyApp.dailySet(on);          // turning on: the app asks for permission and confirms by itself
    if (!on) toast(t("dailyStopped"));
    track(on ? "daily/on" : "daily/off");
  }
  // called by the app
  // the Android app (v5+) asks this first when the phone's Back button is pressed:
  // closes the open panel and answers true, or answers false when nothing is open
  window.genioBack = function () {
    if (sheetEl) { closePerson(); return true; }
    if ($(".more-menu", els.feed)) { closeMore(true); return true; }
    if (!els.langMenu.hidden) { closeLangMenu(); return true; }
    if (!els.searchBar.hidden) { closeSearch(); return true; }
    return false;
  };
  window.genioDailyChanged = function () { if (els.langMenu.hidden) renderLangMenu(); };
  window.genioShowQuote = function (id) {
    const q = ALL_QUOTES.filter(function (x) { return x.id === id; })[0];
    if (!q) return;
    if (sheetEl) closePerson(true);
    closeLangMenu();
    state.tab = "all"; state.category = "all"; state.mood = ""; state.query = "";
    closeSearch();
    openFirst = q;
    renderStaticText(); renderChips(); renderFeed();
  };

  /* ---------- Install as a phone app ---------- */
  let installEvent = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    installEvent = e;
    renderLangMenu();
  });
  window.addEventListener("appinstalled", function () { installEvent = null; renderLangMenu(); toast(t("installed")); track("installed"); });
  function supportHtml() {
    const mail = String(CONFIG.supportEmail || "").trim();
    if (!mail) return "";
    return '<a class="lang-option support-option" data-support="1" href="mailto:' + esc(mail) + '"><span>' + esc(t("support")) + "<small>" + esc(mail) + "</small></span></a>";
  }
  function installHtml() {
    if (isStandalone || location.protocol.indexOf("http") !== 0) return "";
    if (installEvent) return '<button class="lang-option install-option" data-install="1"><span>📲 ' + esc(t("install")) + "</span></button>";
    if (isIOS) return '<p class="install-hint">📲 ' + esc(t("iosInstall")) + "</p>";
    return "";
  }
  function doInstall() {
    if (!installEvent) return;
    const ev = installEvent; installEvent = null;
    closeLangMenu();
    track("install-click");
    ev.prompt();
    if (ev.userChoice) ev.userChoice.then(function (r) { if (r && r.outcome) track("install-" + r.outcome); renderLangMenu(); });
  }

  function bindEvents() {
    // feed: like / save / browse / top (event delegation = one listener)
    els.feed.addEventListener("click", function (e) {
      const who = e.target.closest("[data-person]");
      if (who) { openPerson(who.getAttribute("data-person"), who); return; }
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.getAttribute("data-action");
      const card = btn.closest(".card");
      els.feed.classList.add("has-scrolled"); hasScrolled = true;
      if (action === "more") { onMore(card, btn); return; }
      const inMenu = !!btn.closest(".more-menu");
      const target = inMenu ? card.querySelector(".card-more") : btn;   // the menu goes away, so feedback shows on the dots
      if (inMenu) closeMore(true);
      if (action === "like") onLike(card, btn);
      else if (action === "comment") openComments(card.getAttribute("data-id"), btn);
      else if (action === "save") onSave(card, btn);
      else if (action === "send") openSendQuote(card.getAttribute("data-id"), target);
      else if (action === "copy") onCopy(card, target);
      else if (action === "share") onShare(card, target);
      else if (action === "browse") {
        transition(function () { state.tab = "all"; state.category = "all"; state.mood = ""; renderStaticText(); renderChips(); renderFeed(); });
      } else if (action === "top") smoothTop();
    });

    els.feed.addEventListener("scroll", onFeedScroll, { passive: true });
    els.feed.addEventListener("scroll", function () { closeMore(); }, { passive: true });
    document.addEventListener("click", function (e) { if (!e.target.closest(".more-menu, .card-more")) closeMore(); });
    if (HAS_SCROLLEND) els.feed.addEventListener("scrollend", updateWindow, { passive: true });

    // if a photo fails to load, show the initials instead
    els.feed.addEventListener("error", function (e) {
      const img = e.target;
      if (!img || img.tagName !== "IMG" || !img.parentNode || !img.parentNode.classList.contains("av-photo")) return;
      const box = img.parentNode;
      const card = box.closest(".card");
      const q = card && quoteById(card.getAttribute("data-id"));
      if (q) box.outerHTML = silhouetteHtml(q).replace('class="avatar av-sil"', 'class="avatar av-sil" style="opacity:1;transform:none"');
    }, true);

    // tabs
    $$(".tab").forEach(function (b) {
      b.addEventListener("click", function () { setTab(b.getAttribute("data-tab")); });
    });

    // categories and moods (inside the search panel)
    els.findBtn.addEventListener("click", function () { if (els.searchBar.hidden) openSearch(); else closeSearch(); });
    els.chips.addEventListener("click", function (e) {
      const md = e.target.closest("[data-mood]"), c = e.target.closest("[data-cat]");
      if (!md && !c) return;
      closeSearch();
      if (md) setMood(md.getAttribute("data-mood")); else setCategory(c.getAttribute("data-cat"));
    });
    els.filterPill.addEventListener("click", function () { setCategory("all"); });
    document.addEventListener("click", function (e) {
      if (!els.chips.hidden && !e.target.closest(".header")) closeSearch();
    });

    // search
    els.searchInput.addEventListener("input", onSearchInput);
    els.searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); els.searchInput.blur(); }
    });
    els.searchClose.addEventListener("click", closeSearch);

    // language
    els.langBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (els.langMenu.hidden) openLangMenu(); else closeLangMenu();
    });
    els.langMenu.addEventListener("click", function (e) {
      if (e.target.closest("[data-install]")) { doInstall(); return; }
      if (e.target.closest("[data-daily]")) { toggleDaily(); return; }
      if (e.target.closest("[data-support]")) { track("support/email"); closeLangMenu(); return; }   // the link itself opens the mail app
      if (e.target.closest("[data-feedback]")) { closeLangMenu(); openFeedback(els.langBtn); return; }
      if (e.target.closest("[data-signin]")) { closeLangMenu(); openSignIn(els.langBtn); return; }
      if (e.target.closest("[data-signout]")) { closeLangMenu(); doSignOut(); return; }
      if (e.target.closest("[data-myprofile]")) { closeLangMenu(); openMyProfile(els.langBtn); return; }
      if (e.target.closest("[data-friends]")) { closeLangMenu(); openFriends(els.langBtn); return; }
      const o = e.target.closest("[data-lang]");
      if (o) setLang(o.getAttribute("data-lang"));
    });
    document.addEventListener("click", function (e) {
      if (!els.langMenu.hidden && !e.target.closest(".lang")) closeLangMenu();
    });

    // logo = back to top of All
    $("#brandLink").addEventListener("click", function (e) {
      e.preventDefault();
      if (state.tab !== "all" || state.category !== "all" || state.mood) {
        transition(function () { state.tab = "all"; state.category = "all"; state.mood = ""; renderStaticText(); renderChips(); renderFeed(); });
      } else smoothTop();
    });

    // keyboard (desktop): arrows / j k move between cards, Esc closes menu
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (sheetEl) { closePerson(); return; }
        if ($(".more-menu", els.feed)) { closeMore(true); return; }
        if (!els.searchBar.hidden) { closeSearch(); return; }
        closeLangMenu(); els.langBtn.focus(); return;
      }
      if (sheetEl) return;
      const act = document.activeElement;
      if ((e.key === "Enter" || e.key === " ") && act && act.hasAttribute && act.hasAttribute("data-person")) { e.preventDefault(); openPerson(act.getAttribute("data-person"), act); return; }
      const tag = (act && act.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || !els.langMenu.hidden) return;
      let dir = 0;
      if (e.key === "ArrowDown" || e.key === "j" || e.key === "PageDown") dir = 1;
      if (e.key === "ArrowUp" || e.key === "k" || e.key === "PageUp") dir = -1;
      if (!dir) return;
      e.preventDefault();
      els.feed.scrollBy({ top: dir * els.feed.clientHeight, behavior: reduceMotion ? "auto" : "smooth" });
    });

    // keep header measurement correct
    if ("ResizeObserver" in window) new ResizeObserver(measureHeader).observe(els.header);
    window.addEventListener("resize", measureHeader);
  }

  /* ---------------------------------------------------------
     6. START
     --------------------------------------------------------- */
  bindEvents();
  renderAll();
  startAnalytics();
  startSocial();
  if (!Store.isAvailable()) setTimeout(function () { toast(t("toastStorage")); }, 800);
})();
