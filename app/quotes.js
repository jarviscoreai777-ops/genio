/*
  Genio — quotes.js
  -----------------
  All quotes live here. Each quote:
    id          unique text id, e.g. "q57"
    category    one of: faith, philosophy, science, athletes, film, business, rulers, writers, fun
    confidence  "verified"   = clear, checkable source
                "attributed" = popular, but the original source is unclear
                               (the card shows the "Commonly attributed" label)
    text        { en, bn }   the quote itself
    author      { en, bn }
    role        { en, bn }   short line under the name
    sourceNote  { en, bn }   where it comes from
    origin      region/civilization -> picks the card's cultural theme:
                arabic, persian, roman, greek, chinese, indian, bengali,
                european, americas, african, levant, japanese
                (any other value, e.g. "korean", uses a plain colour card)
    original    (optional) { text, lang, dir } original-language line,
                e.g. Arabic for Qur'an verses (dir "rtl")

  To add a language later (for example Hindi "hi"), add a "hi" key next to
  "en" and "bn" in each object. Missing keys fall back to English.
*/

const PROPHET = {
  author: { en: "Prophet Muhammad ﷺ", bn: "হযরত মুহাম্মদ ﷺ" },
  role: { en: "Prophet of Islam", bn: "ইসলামের নবী" }
};
const QURAN = {
  author: { en: "The Holy Qur'an", bn: "পবিত্র কুরআন" }
};
const QURAN_NOTE_BN = "বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে";

window.GENIO_QUOTES = [
  /* ---------------- Faith & Wisdom ---------------- */
  {
    id: "q01", category: "faith", confidence: "verified", origin: "arabic",
    ...QURAN,
    role: { en: "Surah Ash-Sharh, 94:5", bn: "সূরা আশ-শারহ, ৯৪:৫" },
    original: { text: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", lang: "ar", dir: "rtl" },
    text: {
      en: "For indeed, with hardship [will be] ease.",
      bn: "নিশ্চয়ই কষ্টের সাথেই স্বস্তি রয়েছে।"
    },
    sourceNote: { en: "Qur'an 94:5 · English: Sahih International", bn: "কুরআন ৯৪:৫ · " + QURAN_NOTE_BN }
  },
  {
    id: "q02", category: "faith", confidence: "verified", origin: "arabic",
    ...QURAN,
    role: { en: "Surah Al-Baqarah, 2:286", bn: "সূরা আল-বাকারা, ২:২৮৬" },
    original: { text: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", lang: "ar", dir: "rtl" },
    text: {
      en: "Allah does not charge a soul except [with that within] its capacity.",
      bn: "আল্লাহ কোনো প্রাণের উপর তার সাধ্যের অতিরিক্ত বোঝা চাপান না।"
    },
    sourceNote: { en: "Qur'an 2:286 · English: Sahih International", bn: "কুরআন ২:২৮৬ · " + QURAN_NOTE_BN }
  },
  {
    id: "q03", category: "faith", confidence: "verified", origin: "arabic",
    ...QURAN,
    role: { en: "Surah Ar-Ra'd, 13:11", bn: "সূরা আর-রাদ, ১৩:১১" },
    original: { text: "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ", lang: "ar", dir: "rtl" },
    text: {
      en: "Indeed, Allah will not change the condition of a people until they change what is in themselves.",
      bn: "নিশ্চয়ই আল্লাহ কোনো জাতির অবস্থা পরিবর্তন করেন না, যতক্ষণ না তারা নিজেরা নিজেদের অবস্থা পরিবর্তন করে।"
    },
    sourceNote: { en: "Qur'an 13:11 · English: Sahih International", bn: "কুরআন ১৩:১১ · " + QURAN_NOTE_BN }
  },
  {
    id: "q04", category: "faith", confidence: "verified", origin: "arabic",
    ...QURAN,
    role: { en: "Surah Ta-Ha, 20:114", bn: "সূরা ত্বা-হা, ২০:১১৪" },
    original: { text: "وَقُل رَّبِّ زِدْنِي عِلْمًا", lang: "ar", dir: "rtl" },
    text: {
      en: "And say, \"My Lord, increase me in knowledge.\"",
      bn: "আর বলো, \"হে আমার রব, আমার জ্ঞান বৃদ্ধি করে দিন।\""
    },
    sourceNote: { en: "Qur'an 20:114 · English: Sahih International", bn: "কুরআন ২০:১১৪ · " + QURAN_NOTE_BN }
  },
  {
    id: "q05", category: "faith", confidence: "verified", origin: "arabic",
    ...QURAN,
    role: { en: "Surah Al-Baqarah, 2:153", bn: "সূরা আল-বাকারা, ২:১৫৩" },
    original: { text: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", lang: "ar", dir: "rtl" },
    text: {
      en: "Indeed, Allah is with the patient.",
      bn: "নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।"
    },
    sourceNote: { en: "Qur'an 2:153 · English: Sahih International", bn: "কুরআন ২:১৫৩ · " + QURAN_NOTE_BN }
  },
  {
    id: "q06", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: {
      en: "Actions are judged by intentions, and every person will get what they intended.",
      bn: "সকল কাজ নিয়তের উপর নির্ভরশীল, আর প্রত্যেক ব্যক্তি তা-ই পাবে যা সে নিয়ত করেছে।"
    },
    sourceNote: { en: "Hadith · Sahih al-Bukhari 1; Sahih Muslim 1907", bn: "হাদিস · সহিহ বুখারি ১; সহিহ মুসলিম ১৯০৭" }
  },
  {
    id: "q07", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: {
      en: "The strong person is not the one who overpowers others in wrestling; the strong person is the one who controls himself when angry.",
      bn: "কুস্তিতে অন্যকে হারিয়ে দেওয়া ব্যক্তি শক্তিশালী নয়; বরং শক্তিশালী সে, যে রাগের সময় নিজেকে নিয়ন্ত্রণ করে।"
    },
    sourceNote: { en: "Hadith · Sahih al-Bukhari 6114; Sahih Muslim 2609", bn: "হাদিস · সহিহ বুখারি ৬১১৪; সহিহ মুসলিম ২৬০৯" }
  },
  {
    id: "q08", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: {
      en: "None of you truly believes until he loves for his brother what he loves for himself.",
      bn: "তোমাদের কেউ প্রকৃত মুমিন হতে পারবে না, যতক্ষণ না সে নিজের জন্য যা পছন্দ করে, তার ভাইয়ের জন্যও তা পছন্দ করে।"
    },
    sourceNote: { en: "Hadith · Sahih al-Bukhari 13; Sahih Muslim 45", bn: "হাদিস · সহিহ বুখারি ১৩; সহিহ মুসলিম ৪৫" }
  },
  {
    id: "q09", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: {
      en: "The most beloved deeds to Allah are those done regularly, even if they are small.",
      bn: "আল্লাহর কাছে সবচেয়ে প্রিয় আমল হলো যা নিয়মিত করা হয়, যদিও তা অল্প হয়।"
    },
    sourceNote: { en: "Hadith · Sahih al-Bukhari 6464; Sahih Muslim 783", bn: "হাদিস · সহিহ বুখারি ৬৪৬৪; সহিহ মুসলিম ৭৮৩" }
  },
  {
    id: "q10", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: {
      en: "Whoever believes in Allah and the Last Day, let him speak good or remain silent.",
      bn: "যে আল্লাহ ও শেষ দিবসে বিশ্বাস রাখে, সে যেন ভালো কথা বলে অথবা চুপ থাকে।"
    },
    sourceNote: { en: "Hadith · Sahih al-Bukhari 6018; Sahih Muslim 47", bn: "হাদিস · সহিহ বুখারি ৬০১৮; সহিহ মুসলিম ৪৭" }
  },
  {
    id: "q11", category: "faith", confidence: "verified", origin: "levant",
    author: { en: "The Bible", bn: "বাইবেল" },
    role: { en: "1 Corinthians 13:4", bn: "১ করিন্থীয় ১৩:৪" },
    text: { en: "Love is patient, love is kind.", bn: "ভালোবাসা ধৈর্যশীল, ভালোবাসা দয়ালু।" },
    sourceNote: { en: "New International Version (NIV)", bn: "ইংরেজি: NIV অনুবাদ" }
  },
  {
    id: "q12", category: "faith", confidence: "verified", origin: "levant",
    author: { en: "The Bible", bn: "বাইবেল" },
    role: { en: "Luke 6:31", bn: "লূক ৬:৩১" },
    text: {
      en: "Do to others as you would have them do to you.",
      bn: "অন্যরা তোমার সাথে যেমন ব্যবহার করুক বলে তুমি চাও, তুমিও তাদের সাথে তেমন ব্যবহার করো।"
    },
    sourceNote: { en: "New International Version (NIV)", bn: "ইংরেজি: NIV অনুবাদ" }
  },
  {
    id: "q13", category: "faith", confidence: "verified", origin: "levant",
    author: { en: "The Bible", bn: "বাইবেল" },
    role: { en: "Ecclesiastes 3:1", bn: "উপদেশক ৩:১" },
    text: {
      en: "To every thing there is a season, and a time to every purpose under the heaven.",
      bn: "সবকিছুর জন্য একটি সময় আছে, আকাশের নিচে প্রতিটি কাজের জন্য একটি নির্দিষ্ট সময় আছে।"
    },
    sourceNote: { en: "King James Version (KJV)", bn: "ইংরেজি: KJV অনুবাদ" }
  },
  {
    id: "q14", category: "faith", confidence: "verified", origin: "indian",
    author: { en: "Bhagavad Gita", bn: "শ্রীমদ্ভগবদ্গীতা" },
    role: { en: "Chapter 2, Verse 47", bn: "অধ্যায় ২, শ্লোক ৪৭" },
    original: { text: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन", lang: "sa", dir: "ltr" },
    text: {
      en: "You have a right to your actions alone, never to their fruits.",
      bn: "কর্মেই তোমার অধিকার, কর্মফলে কখনো নয়।"
    },
    sourceNote: { en: "Gita 2.47 · common translation; wording varies", bn: "গীতা ২.৪৭ · প্রচলিত অনুবাদ; শব্দ ভিন্ন হতে পারে" }
  },
  {
    id: "q15", category: "faith", confidence: "verified", origin: "indian",
    author: { en: "Gautama Buddha", bn: "গৌতম বুদ্ধ" },
    role: { en: "Founder of Buddhism", bn: "বৌদ্ধ ধর্মের প্রবর্তক" },
    text: {
      en: "Hatred is never appeased by hatred in this world. By non-hatred alone is hatred appeased. This is a law eternal.",
      bn: "এই জগতে শত্রুতা দিয়ে কখনো শত্রুতা দূর হয় না; শুধু অশত্রুতা দিয়েই শত্রুতা দূর হয়। এটাই চিরন্তন নিয়ম।"
    },
    sourceNote: { en: "Dhammapada, verse 5 (tr. Acharya Buddharakkhita)", bn: "ধম্মপদ, শ্লোক ৫" }
  },
  {
    id: "q16", category: "faith", confidence: "verified", origin: "indian",
    author: { en: "Gautama Buddha", bn: "গৌতম বুদ্ধ" },
    role: { en: "Founder of Buddhism", bn: "বৌদ্ধ ধর্মের প্রবর্তক" },
    text: {
      en: "Though one may conquer a thousand times a thousand men in battle, yet he indeed is the noblest victor who conquers himself.",
      bn: "যুদ্ধে কেউ লক্ষ লক্ষ মানুষকে জয় করতে পারে, কিন্তু যে নিজেকে জয় করে, সে-ই সবচেয়ে শ্রেষ্ঠ বিজয়ী।"
    },
    sourceNote: { en: "Dhammapada, verse 103 (tr. Acharya Buddharakkhita)", bn: "ধম্মপদ, শ্লোক ১০৩" }
  },
  {
    id: "q17", category: "faith", confidence: "verified", origin: "indian",
    author: { en: "Guru Nanak", bn: "গুরু নানক" },
    role: { en: "Founder of Sikhism", bn: "শিখ ধর্মের প্রবর্তক" },
    text: {
      en: "Truth is higher than everything; but higher still is truthful living.",
      bn: "সত্য সবকিছুর ঊর্ধ্বে; কিন্তু তার চেয়েও উঁচু হলো সত্যনিষ্ঠ জীবনযাপন।"
    },
    sourceNote: { en: "Guru Granth Sahib, Sri Raag, Ang 62", bn: "গুরু গ্রন্থ সাহিব, শ্রী রাগ, পৃষ্ঠা ৬২" }
  },
  {
    id: "q18", category: "faith", confidence: "verified", origin: "levant",
    author: { en: "Hillel the Elder", bn: "হিলেল দ্য এল্ডার" },
    role: { en: "Jewish sage", bn: "ইহুদি ধর্মীয় পণ্ডিত" },
    text: {
      en: "If I am not for myself, who will be for me? And if I am only for myself, what am I? And if not now, when?",
      bn: "আমি যদি নিজের পাশে না দাঁড়াই, কে দাঁড়াবে? আর যদি শুধু নিজের জন্যই বাঁচি, তবে আমি কী? আর এখন না হলে, কখন?"
    },
    sourceNote: { en: "Pirkei Avot (Ethics of the Fathers) 1:14", bn: "পিরকেই আভোত ১:১৪" }
  },
  {
    id: "q19", category: "faith", confidence: "verified", origin: "persian",
    author: { en: "Zoroastrian teaching", bn: "জরথুস্ত্রীয় শিক্ষা" },
    role: { en: "Core principle of Zoroastrianism", bn: "জরথুস্ত্র ধর্মের মূল নীতি" },
    text: { en: "Good thoughts, good words, good deeds.", bn: "ভালো চিন্তা, ভালো কথা, ভালো কাজ।" },
    sourceNote: { en: "\"Humata, Hukhta, Hvarshta\" (Avestan)", bn: "\"হুমাত, হুখত, হ্বর্শত\" (আবেস্তান ভাষা)" }
  },

  /* ---------------- Scientists & Thinkers ---------------- */
  {
    id: "q20", category: "science", confidence: "verified", origin: "european",
    author: { en: "Albert Einstein", bn: "আলবার্ট আইনস্টাইন" },
    role: { en: "Physicist, Nobel laureate", bn: "পদার্থবিজ্ঞানী, নোবেল বিজয়ী" },
    text: { en: "Imagination is more important than knowledge.", bn: "কল্পনাশক্তি জ্ঞানের চেয়েও গুরুত্বপূর্ণ।" },
    sourceNote: { en: "Interview, The Saturday Evening Post, 1929", bn: "সাক্ষাৎকার, দ্য স্যাটারডে ইভনিং পোস্ট, ১৯২৯" }
  },
  {
    id: "q21", category: "science", confidence: "verified", origin: "european",
    author: { en: "Albert Einstein", bn: "আলবার্ট আইনস্টাইন" },
    role: { en: "Physicist, Nobel laureate", bn: "পদার্থবিজ্ঞানী, নোবেল বিজয়ী" },
    text: {
      en: "Life is like riding a bicycle. To keep your balance, you must keep moving.",
      bn: "জীবন সাইকেল চালানোর মতো। ভারসাম্য রাখতে হলে তোমাকে চলতেই হবে।"
    },
    sourceNote: { en: "Letter to his son Eduard, 1930", bn: "ছেলে এডুয়ার্ডকে লেখা চিঠি, ১৯৩০" }
  },
  {
    id: "q22", category: "science", confidence: "verified", origin: "european",
    author: { en: "Isaac Newton", bn: "আইজ্যাক নিউটন" },
    role: { en: "Mathematician and physicist", bn: "গণিতবিদ ও পদার্থবিজ্ঞানী" },
    text: {
      en: "If I have seen further, it is by standing on the shoulders of giants.",
      bn: "আমি যদি একটু বেশি দূর দেখে থাকি, তা মহান মানুষদের কাঁধে দাঁড়িয়ে আছি বলেই।"
    },
    sourceNote: { en: "Letter to Robert Hooke, 1675 (modern spelling)", bn: "রবার্ট হুককে লেখা চিঠি, ১৬৭৫" }
  },
  {
    id: "q23", category: "science", confidence: "attributed", origin: "european",
    author: { en: "Nikola Tesla", bn: "নিকোলা টেসলা" },
    role: { en: "Inventor and engineer", bn: "উদ্ভাবক ও প্রকৌশলী" },
    text: {
      en: "The present is theirs; the future, for which I really worked, is mine.",
      bn: "বর্তমান তাদের; কিন্তু ভবিষ্যৎ, যার জন্য আমি সত্যিই কাজ করেছি, তা আমার।"
    },
    sourceNote: { en: "Widely attributed; original source unclear", bn: "ব্যাপকভাবে প্রচলিত; মূল উৎস অস্পষ্ট" }
  },
  {
    id: "q24", category: "science", confidence: "attributed", origin: "european",
    author: { en: "Marie Curie", bn: "মারি কুরি" },
    role: { en: "Physicist and chemist, two Nobel Prizes", bn: "পদার্থ ও রসায়নবিদ, দুইবার নোবেল বিজয়ী" },
    text: {
      en: "Nothing in life is to be feared, it is only to be understood.",
      bn: "জীবনে কোনো কিছুকেই ভয় পাওয়ার নেই, শুধু বোঝার আছে।"
    },
    sourceNote: { en: "Widely attributed; quoted in later books", bn: "ব্যাপকভাবে প্রচলিত; পরবর্তী বইয়ে উদ্ধৃত" }
  },
  {
    id: "q25", category: "science", confidence: "attributed", origin: "european",
    author: { en: "Leonardo da Vinci", bn: "লিওনার্দো দা ভিঞ্চি" },
    role: { en: "Artist, inventor, scientist", bn: "শিল্পী, উদ্ভাবক, বিজ্ঞানী" },
    text: {
      en: "Iron rusts from disuse; stagnant water loses its purity; even so does inaction sap the vigour of the mind.",
      bn: "ব্যবহার না করলে লোহায় মরিচা ধরে, আটকে থাকা পানি বিশুদ্ধতা হারায়; তেমনি অলসতা মনের শক্তি কেড়ে নেয়।"
    },
    sourceNote: { en: "Attributed to his notebooks; translations vary", bn: "তাঁর নোটবুক থেকে বলে প্রচলিত; অনুবাদ ভিন্ন" }
  },
  {
    id: "q26", category: "science", confidence: "verified", origin: "americas",
    author: { en: "Richard Feynman", bn: "রিচার্ড ফাইনম্যান" },
    role: { en: "Physicist, Nobel laureate", bn: "পদার্থবিজ্ঞানী, নোবেল বিজয়ী" },
    text: {
      en: "The first principle is that you must not fool yourself — and you are the easiest person to fool.",
      bn: "প্রথম নীতি হলো, নিজেকে কখনো ধোঁকা দেবে না — আর নিজেকেই ধোঁকা দেওয়া সবচেয়ে সহজ।"
    },
    sourceNote: { en: "\"Cargo Cult Science\", Caltech speech, 1974", bn: "\"কার্গো কাল্ট সায়েন্স\", ক্যালটেক বক্তৃতা, ১৯৭৪" }
  },
  {
    id: "q27", category: "science", confidence: "verified", origin: "arabic",
    author: { en: "Ibn al-Haytham", bn: "ইবনুল হাইসাম" },
    role: { en: "Scientist, pioneer of optics", bn: "বিজ্ঞানী, আলোকবিজ্ঞানের পথিকৃৎ" },
    text: {
      en: "The seeker after truth is not one who studies the writings of the ancients and puts his trust in them, but the one who questions them.",
      bn: "সত্যের সন্ধানী সে নয়, যে পূর্বসূরিদের লেখা পড়ে চোখ বুজে বিশ্বাস করে; বরং সে, যে সেগুলো নিয়ে প্রশ্ন তোলে।"
    },
    sourceNote: { en: "Doubts Concerning Ptolemy (shortened translation)", bn: "\"টলেমি সম্পর্কে সন্দেহ\" গ্রন্থ (সংক্ষেপিত অনুবাদ)" }
  },
  {
    id: "q28", category: "science", confidence: "attributed", origin: "indian",
    author: { en: "A. P. J. Abdul Kalam", bn: "এ. পি. জে. আবদুল কালাম" },
    role: { en: "Scientist, former President of India", bn: "বিজ্ঞানী, ভারতের সাবেক রাষ্ট্রপতি" },
    text: {
      en: "You have to dream before your dreams can come true.",
      bn: "স্বপ্ন সত্যি হওয়ার আগে তোমাকে স্বপ্ন দেখতে হবে।"
    },
    sourceNote: { en: "Widely attributed; exact source unclear", bn: "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট" }
  },

  /* ---------------- Athletes ---------------- */
  {
    id: "q29", category: "athletes", confidence: "verified", origin: "americas",
    author: { en: "Muhammad Ali", bn: "মোহাম্মদ আলী" },
    role: { en: "Boxer, three-time world heavyweight champion", bn: "বক্সার, তিনবারের বিশ্ব হেভিওয়েট চ্যাম্পিয়ন" },
    text: { en: "Float like a butterfly, sting like a bee.", bn: "প্রজাপতির মতো ভেসে বেড়াও, মৌমাছির মতো হুল ফোটাও।" },
    sourceNote: { en: "Before the Sonny Liston fight, 1964", bn: "সনি লিস্টনের সাথে লড়াইয়ের আগে, ১৯৬৪" }
  },
  {
    id: "q30", category: "athletes", confidence: "attributed", origin: "americas",
    author: { en: "Muhammad Ali", bn: "মোহাম্মদ আলী" },
    role: { en: "Boxer, three-time world heavyweight champion", bn: "বক্সার, তিনবারের বিশ্ব হেভিওয়েট চ্যাম্পিয়ন" },
    text: {
      en: "Service to others is the rent you pay for your room here on earth.",
      bn: "অন্যের সেবা করাই হলো এই পৃথিবীতে তোমার থাকার ঘরের ভাড়া।"
    },
    sourceNote: { en: "Widely attributed; exact first source unclear", bn: "ব্যাপকভাবে প্রচলিত; প্রথম উৎস অস্পষ্ট" }
  },
  {
    id: "q31", category: "athletes", confidence: "verified", origin: "americas",
    author: { en: "Michael Jordan", bn: "মাইকেল জর্ডান" },
    role: { en: "Basketball player, six-time NBA champion", bn: "বাস্কেটবল খেলোয়াড়, ছয়বারের NBA চ্যাম্পিয়ন" },
    text: {
      en: "I've failed over and over and over again in my life. And that is why I succeed.",
      bn: "জীবনে আমি বারবার, বারবার ব্যর্থ হয়েছি। আর সেজন্যই আমি সফল।"
    },
    sourceNote: { en: "Nike TV advertisement, 1997", bn: "নাইকির টিভি বিজ্ঞাপন, ১৯৯৭" }
  },
  {
    id: "q32", category: "athletes", confidence: "attributed", origin: "european",
    author: { en: "Cristiano Ronaldo", bn: "ক্রিস্টিয়ানো রোনালদো" },
    role: { en: "Footballer, five-time Ballon d'Or winner", bn: "ফুটবলার, পাঁচবার ব্যালন ডি'অর বিজয়ী" },
    text: { en: "Talent without working hard is nothing.", bn: "কঠোর পরিশ্রম ছাড়া প্রতিভার কোনো মূল্য নেই।" },
    sourceNote: { en: "Widely attributed; exact source unclear", bn: "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট" }
  },

  /* ---------------- Business ---------------- */
  {
    id: "q33", category: "business", confidence: "verified", origin: "americas",
    author: { en: "Steve Jobs", bn: "স্টিভ জবস" },
    role: { en: "Co-founder of Apple", bn: "অ্যাপলের সহ-প্রতিষ্ঠাতা" },
    text: {
      en: "Your time is limited, so don't waste it living someone else's life.",
      bn: "তোমার সময় সীমিত, তাই অন্য কারও জীবন যাপন করে তা নষ্ট কোরো না।"
    },
    sourceNote: { en: "Stanford commencement speech, 2005", bn: "স্ট্যানফোর্ড সমাবর্তন বক্তৃতা, ২০০৫" }
  },
  {
    id: "q34", category: "business", confidence: "verified", origin: "americas",
    author: { en: "Steve Jobs", bn: "স্টিভ জবস" },
    role: { en: "Co-founder of Apple", bn: "অ্যাপলের সহ-প্রতিষ্ঠাতা" },
    text: { en: "Stay hungry. Stay foolish.", bn: "ক্ষুধার্ত থাকো। বোকা থাকো। (শেখার আগ্রহ কখনো হারিয়ো না)" },
    sourceNote: { en: "Stanford speech, 2005 (quoting the Whole Earth Catalog)", bn: "স্ট্যানফোর্ড বক্তৃতা, ২০০৫ (Whole Earth Catalog থেকে উদ্ধৃত)" }
  },
  {
    id: "q35", category: "business", confidence: "verified", origin: "americas",
    author: { en: "Warren Buffett", bn: "ওয়ারেন বাফেট" },
    role: { en: "Investor, CEO of Berkshire Hathaway", bn: "বিনিয়োগকারী, বার্কশায়ার হ্যাথাওয়ের প্রধান" },
    text: { en: "Price is what you pay. Value is what you get.", bn: "দাম হলো যা তুমি দাও। মূল্য হলো যা তুমি পাও।" },
    sourceNote: { en: "Berkshire Hathaway shareholder letter, 2008", bn: "বার্কশায়ার হ্যাথাওয়ে শেয়ারহোল্ডার চিঠি, ২০০৮" }
  },
  {
    id: "q36", category: "business", confidence: "attributed", origin: "americas",
    author: { en: "Elon Musk", bn: "ইলন মাস্ক" },
    role: { en: "Entrepreneur, SpaceX and Tesla", bn: "উদ্যোক্তা, স্পেসএক্স ও টেসলা" },
    text: {
      en: "When something is important enough, you do it even if the odds are not in your favor.",
      bn: "কোনো কিছু যথেষ্ট গুরুত্বপূর্ণ হলে, সম্ভাবনা তোমার পক্ষে না থাকলেও তুমি তা করবে।"
    },
    sourceNote: { en: "Popular wording of a 2014 TV interview remark", bn: "২০১৪ সালের এক টিভি সাক্ষাৎকারের প্রচলিত রূপ" }
  },

  /* ---------------- Rulers & Commanders ---------------- */
  {
    id: "q37", category: "rulers", confidence: "verified", origin: "roman",
    author: { en: "Julius Caesar", bn: "জুলিয়াস সিজার" },
    role: { en: "Roman general and statesman", bn: "রোমান সেনাপতি ও রাষ্ট্রনায়ক" },
    original: { text: "Veni, vidi, vici.", lang: "la", dir: "ltr" },
    text: { en: "I came, I saw, I conquered.", bn: "এলাম, দেখলাম, জয় করলাম।" },
    sourceNote: { en: "47 BC, reported by Plutarch and Suetonius", bn: "খ্রিস্টপূর্ব ৪৭, প্লুতার্ক ও সুয়েটোনিয়াসের বর্ণনা" }
  },
  {
    id: "q38", category: "rulers", confidence: "attributed", origin: "greek",
    author: { en: "Alexander the Great", bn: "আলেকজান্ডার দ্য গ্রেট" },
    role: { en: "King of Macedon", bn: "মেসিডোনিয়ার রাজা" },
    text: {
      en: "There is nothing impossible to him who will try.",
      bn: "যে চেষ্টা করে, তার কাছে অসম্ভব বলে কিছু নেই।"
    },
    sourceNote: { en: "Traditionally attributed; no direct record", bn: "ঐতিহ্যগতভাবে প্রচলিত; সরাসরি রেকর্ড নেই" }
  },
  {
    id: "q39", category: "rulers", confidence: "attributed", origin: "arabic",
    author: { en: "Khalid ibn al-Walid", bn: "খালিদ বিন ওয়ালিদ (রা.)" },
    role: { en: "Companion of the Prophet, military commander", bn: "সাহাবি, সেনাপতি" },
    text: {
      en: "I sought martyrdom in so many battles, yet I die in my bed. May the eyes of cowards never sleep.",
      bn: "শাহাদাতের আশায় আমি অসংখ্য যুদ্ধ করেছি, তবু আজ বিছানায় মৃত্যুবরণ করছি। কাপুরুষদের চোখে যেন কখনো ঘুম না আসে।"
    },
    sourceNote: { en: "Deathbed words in early histories; wording varies", bn: "প্রাচীন ইতিহাসগ্রন্থে বর্ণিত শেষ কথা; শব্দ ভিন্ন হতে পারে" }
  },
  {
    id: "q40", category: "rulers", confidence: "verified", origin: "chinese",
    author: { en: "Sun Tzu", bn: "সান জু" },
    role: { en: "Chinese general and strategist", bn: "চীনা সেনাপতি ও রণকৌশলবিদ" },
    text: {
      en: "Supreme excellence consists in breaking the enemy's resistance without fighting.",
      bn: "যুদ্ধ না করেই শত্রুর প্রতিরোধ ভেঙে দেওয়াই সর্বোচ্চ দক্ষতা।"
    },
    sourceNote: { en: "The Art of War, ch. 3 (tr. Lionel Giles)", bn: "দ্য আর্ট অব ওয়ার, অধ্যায় ৩" }
  },
  {
    id: "q41", category: "rulers", confidence: "verified", origin: "indian",
    author: { en: "Emperor Ashoka", bn: "সম্রাট অশোক" },
    role: { en: "Mauryan emperor of ancient India", bn: "প্রাচীন ভারতের মৌর্য সম্রাট" },
    text: {
      en: "Whoever praises his own religion and condemns others, out of excessive devotion, only harms his own religion.",
      bn: "যে অতিরিক্ত ভক্তির কারণে নিজের ধর্মের প্রশংসা আর অন্যের ধর্মের নিন্দা করে, সে আসলে নিজের ধর্মেরই ক্ষতি করে।"
    },
    sourceNote: { en: "Rock Edict XII (shortened translation)", bn: "শিলালিপি ১২ (সংক্ষেপিত অনুবাদ)" }
  },
  {
    id: "q42", category: "rulers", confidence: "verified", origin: "african",
    author: { en: "Nelson Mandela", bn: "নেলসন ম্যান্ডেলা" },
    role: { en: "First Black President of South Africa", bn: "দক্ষিণ আফ্রিকার প্রথম কৃষ্ণাঙ্গ প্রেসিডেন্ট" },
    text: {
      en: "I learned that courage was not the absence of fear, but the triumph over it.",
      bn: "আমি শিখেছি, সাহস মানে ভয় না থাকা নয়, বরং ভয়কে জয় করা।"
    },
    sourceNote: { en: "Long Walk to Freedom (autobiography), 1994", bn: "আত্মজীবনী \"লং ওয়াক টু ফ্রিডম\", ১৯৯৪" }
  },
  {
    id: "q43", category: "rulers", confidence: "verified", origin: "african",
    author: { en: "Nelson Mandela", bn: "নেলসন ম্যান্ডেলা" },
    role: { en: "First Black President of South Africa", bn: "দক্ষিণ আফ্রিকার প্রথম কৃষ্ণাঙ্গ প্রেসিডেন্ট" },
    text: {
      en: "Education is the most powerful weapon which you can use to change the world.",
      bn: "শিক্ষাই সবচেয়ে শক্তিশালী অস্ত্র, যা দিয়ে তুমি পৃথিবীকে বদলে দিতে পারো।"
    },
    sourceNote: { en: "Speech in Johannesburg, 2003", bn: "জোহানেসবার্গে বক্তৃতা, ২০০৩" }
  },

  /* ---------------- Writers, Poets & Philosophers ---------------- */
  {
    id: "q44", category: "philosophy", confidence: "verified", origin: "greek",
    author: { en: "Socrates", bn: "সক্রেটিস" },
    role: { en: "Greek philosopher", bn: "গ্রিক দার্শনিক" },
    text: { en: "The unexamined life is not worth living.", bn: "যে জীবন নিজেকে প্রশ্ন করে না, সে জীবন যাপনের যোগ্য নয়।" },
    sourceNote: { en: "Plato, Apology 38a", bn: "প্লেটো, অ্যাপোলজি ৩৮ক" }
  },
  {
    id: "q45", category: "philosophy", confidence: "verified", origin: "greek",
    author: { en: "Plato", bn: "প্লেটো" },
    role: { en: "Greek philosopher", bn: "গ্রিক দার্শনিক" },
    text: { en: "The beginning is the most important part of the work.", bn: "শুরুটাই কাজের সবচেয়ে গুরুত্বপূর্ণ অংশ।" },
    sourceNote: { en: "The Republic, Book II, 377a", bn: "দ্য রিপাবলিক, খণ্ড ২, ৩৭৭ক" }
  },
  {
    id: "q46", category: "philosophy", confidence: "verified", origin: "greek",
    author: { en: "Aristotle", bn: "অ্যারিস্টটল" },
    role: { en: "Greek philosopher", bn: "গ্রিক দার্শনিক" },
    text: {
      en: "One swallow does not make a summer, nor does one day.",
      bn: "একটি পাখি দেখেই যেমন গ্রীষ্ম আসে না, তেমনি একটি দিনেও আসে না।"
    },
    sourceNote: { en: "Nicomachean Ethics, Book I, ch. 7 (tr. W. D. Ross)", bn: "নিকোমাকিয়ান এথিক্স, খণ্ড ১, অধ্যায় ৭" }
  },
  {
    id: "q47", category: "philosophy", confidence: "verified", origin: "roman",
    author: { en: "Marcus Aurelius", bn: "মার্কাস অরেলিয়াস" },
    role: { en: "Roman emperor and Stoic philosopher", bn: "রোমান সম্রাট ও স্টোয়িক দার্শনিক" },
    text: {
      en: "The impediment to action advances action. What stands in the way becomes the way.",
      bn: "কাজের পথের বাধাই কাজকে এগিয়ে নেয়। যা পথ আটকায়, সেটাই হয়ে ওঠে পথ।"
    },
    sourceNote: { en: "Meditations 5.20 (tr. Gregory Hays)", bn: "মেডিটেশনস ৫.২০" }
  },
  {
    id: "q48", category: "philosophy", confidence: "verified", origin: "chinese",
    author: { en: "Confucius", bn: "কনফুসিয়াস" },
    role: { en: "Chinese philosopher", bn: "চীনা দার্শনিক" },
    text: {
      en: "What you do not want done to yourself, do not do to others.",
      bn: "নিজের প্রতি যা করা হোক তুমি চাও না, তা অন্যের প্রতিও কোরো না।"
    },
    sourceNote: { en: "Analects 15.24 (tr. James Legge)", bn: "অ্যানালেক্টস ১৫.২৪" }
  },
  {
    id: "q49", category: "philosophy", confidence: "verified", origin: "chinese",
    author: { en: "Lao Tzu", bn: "লাও জু" },
    role: { en: "Chinese philosopher, founder of Taoism", bn: "চীনা দার্শনিক, তাওবাদের প্রবর্তক" },
    text: {
      en: "A journey of a thousand miles begins with a single step.",
      bn: "হাজার মাইলের যাত্রা শুরু হয় একটি মাত্র পদক্ষেপ দিয়ে।"
    },
    sourceNote: { en: "Tao Te Ching, ch. 64 (common translation)", bn: "তাও তে চিং, অধ্যায় ৬৪" }
  },
  {
    id: "q50", category: "writers", confidence: "attributed", origin: "persian",
    author: { en: "Rumi", bn: "জালালুদ্দিন রুমি" },
    role: { en: "Persian poet and Sufi mystic", bn: "পারস্যের কবি ও সুফি সাধক" },
    text: {
      en: "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.",
      bn: "গতকাল আমি চালাক ছিলাম, তাই পৃথিবী বদলাতে চেয়েছিলাম। আজ আমি জ্ঞানী, তাই নিজেকে বদলাচ্ছি।"
    },
    sourceNote: { en: "Popular modern wording; not found in his known works", bn: "আধুনিক প্রচলিত রূপ; তাঁর পরিচিত রচনায় পাওয়া যায়নি" }
  },
  {
    id: "q51", category: "writers", confidence: "verified", origin: "persian",
    author: { en: "Saadi Shirazi", bn: "শেখ সাদী" },
    role: { en: "Persian poet", bn: "পারস্যের কবি" },
    original: { text: "بنی‌آدم اعضای یکدیگرند\nکه در آفرینش ز یک گوهرند", lang: "fa", dir: "rtl" },
    text: {
      en: "Human beings are members of one body, created from one essence.",
      bn: "আদম সন্তানেরা একে অপরের অঙ্গ, কারণ সৃষ্টিতে তারা একই উপাদান থেকে তৈরি।"
    },
    sourceNote: { en: "Gulistan, Chapter 1 (translation varies)", bn: "গুলিস্তাঁ, অধ্যায় ১ (অনুবাদ ভিন্ন হতে পারে)" }
  },
  {
    id: "q52", category: "writers", confidence: "verified", origin: "bengali",
    author: { en: "Rabindranath Tagore", bn: "রবীন্দ্রনাথ ঠাকুর" },
    role: { en: "Poet, Nobel laureate 1913", bn: "কবি, ১৯১৩ সালে নোবেল বিজয়ী" },
    text: {
      en: "If no one responds to your call, then walk alone.",
      bn: "যদি তোর ডাক শুনে কেউ না আসে তবে একলা চলো রে।"
    },
    sourceNote: { en: "Song \"Ekla Chalo Re\", 1905 (original in Bangla)", bn: "গান \"একলা চলো রে\", ১৯০৫ (মূল বাংলা)" }
  },
  {
    id: "q53", category: "writers", confidence: "verified", origin: "bengali",
    author: { en: "Rabindranath Tagore", bn: "রবীন্দ্রনাথ ঠাকুর" },
    role: { en: "Poet, Nobel laureate 1913", bn: "কবি, ১৯১৩ সালে নোবেল বিজয়ী" },
    text: {
      en: "Faith is the bird that feels the light and sings when the dawn is still dark.",
      bn: "বিশ্বাস হলো সেই পাখি, যে ভোর অন্ধকার থাকতেই আলো অনুভব করে গান গায়।"
    },
    sourceNote: { en: "Fireflies, 1928 (written in English)", bn: "ফায়ারফ্লাইজ, ১৯২৮ (মূল ইংরেজি)" }
  },
  {
    id: "q54", category: "writers", confidence: "verified", origin: "bengali",
    author: { en: "Kazi Nazrul Islam", bn: "কাজী নজরুল ইসলাম" },
    role: { en: "National Poet of Bangladesh", bn: "বাংলাদেশের জাতীয় কবি" },
    text: {
      en: "Say, O hero — say: my head is held high!",
      bn: "বল বীর — বল উন্নত মম শির!"
    },
    sourceNote: { en: "Poem \"Bidrohi\" (The Rebel), 1922 · original in Bangla", bn: "কবিতা \"বিদ্রোহী\", ১৯২২ (মূল বাংলা)" }
  },
  {
    id: "q55", category: "writers", confidence: "verified", origin: "bengali",
    author: { en: "Kazi Nazrul Islam", bn: "কাজী নজরুল ইসলাম" },
    role: { en: "National Poet of Bangladesh", bn: "বাংলাদেশের জাতীয় কবি" },
    text: {
      en: "I sing the song of equality — nothing is greater than human beings, nothing more glorious.",
      bn: "গাহি সাম্যের গান — মানুষের চেয়ে বড় কিছু নাই, নহে কিছু মহীয়ান।"
    },
    sourceNote: { en: "Poem \"Manush\" (Human), Samyabadi, 1925 · original in Bangla", bn: "কবিতা \"মানুষ\", সাম্যবাদী, ১৯২৫ (মূল বাংলা)" }
  },
  {
    id: "q56", category: "writers", confidence: "verified", origin: "indian",
    author: { en: "Mahatma Gandhi", bn: "মহাত্মা গান্ধী" },
    role: { en: "Leader of India's independence movement", bn: "ভারতের স্বাধীনতা আন্দোলনের নেতা" },
    text: {
      en: "The weak can never forgive. Forgiveness is the attribute of the strong.",
      bn: "দুর্বলেরা কখনো ক্ষমা করতে পারে না। ক্ষমা শক্তিমানের গুণ।"
    },
    sourceNote: { en: "Young India, 2 April 1931", bn: "ইয়ং ইন্ডিয়া পত্রিকা, ২ এপ্রিল ১৯৩১" }
  },
  {
    id: "q57", category: "writers", confidence: "verified", origin: "european",
    author: { en: "William Shakespeare", bn: "উইলিয়াম শেক্সপিয়ার" },
    role: { en: "English playwright and poet", bn: "ইংরেজ নাট্যকার ও কবি" },
    text: { en: "This above all: to thine own self be true.", bn: "সবচেয়ে বড় কথা: নিজের প্রতি সত্য থাকো।" },
    sourceNote: { en: "Hamlet, Act 1, Scene 3", bn: "হ্যামলেট, অঙ্ক ১, দৃশ্য ৩" }
  },
  /* ================= Added in version 2 ================= */

  /* ----- Qur'an ----- */
  {
    id: "q58", category: "faith", confidence: "verified", origin: "arabic", ...QURAN,
    role: { en: "Surah Al-Baqarah, 2:152", bn: "সূরা আল-বাকারা, ২:১৫২" },
    original: { text: "فَاذْكُرُونِي أَذْكُرْكُمْ", lang: "ar", dir: "rtl" },
    text: { en: "So remember Me; I will remember you.", bn: "অতএব তোমরা আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করব।" },
    sourceNote: { en: "Qur'an 2:152 · English: Sahih International", bn: "কুরআন ২:১৫২ · " + QURAN_NOTE_BN }
  },
  {
    id: "q59", category: "faith", confidence: "verified", origin: "arabic", ...QURAN,
    role: { en: "Surah Ar-Ra'd, 13:28", bn: "সূরা আর-রাদ, ১৩:২৮" },
    original: { text: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", lang: "ar", dir: "rtl" },
    text: { en: "Unquestionably, by the remembrance of Allah hearts are assured.", bn: "জেনে রাখো, আল্লাহর স্মরণেই অন্তর প্রশান্তি পায়।" },
    sourceNote: { en: "Qur'an 13:28 · English: Sahih International", bn: "কুরআন ১৩:২৮ · " + QURAN_NOTE_BN }
  },
  {
    id: "q60", category: "faith", confidence: "verified", origin: "arabic", ...QURAN,
    role: { en: "Surah Al-Hujurat, 49:13", bn: "সূরা আল-হুজুরাত, ৪৯:১৩" },
    original: { text: "إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ", lang: "ar", dir: "rtl" },
    text: { en: "Indeed, the most noble of you in the sight of Allah is the most righteous of you.", bn: "নিশ্চয়ই আল্লাহর কাছে তোমাদের মধ্যে সবচেয়ে সম্মানিত সে, যে সবচেয়ে বেশি তাকওয়াবান (আল্লাহভীরু)।" },
    sourceNote: { en: "Qur'an 49:13 · English: Sahih International", bn: "কুরআন ৪৯:১৩ · " + QURAN_NOTE_BN }
  },
  {
    id: "q61", category: "faith", confidence: "verified", origin: "arabic", ...QURAN,
    role: { en: "Surah Az-Zumar, 39:53", bn: "সূরা আয-যুমার, ৩৯:৫৩" },
    original: { text: "لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ", lang: "ar", dir: "rtl" },
    text: { en: "Do not despair of the mercy of Allah.", bn: "আল্লাহর রহমত থেকে নিরাশ হয়ো না।" },
    sourceNote: { en: "Qur'an 39:53 · English: Sahih International", bn: "কুরআন ৩৯:৫৩ · " + QURAN_NOTE_BN }
  },
  {
    id: "q62", category: "faith", confidence: "verified", origin: "arabic", ...QURAN,
    role: { en: "Surah Al-Baqarah, 2:256", bn: "সূরা আল-বাকারা, ২:২৫৬" },
    original: { text: "لَا إِكْرَاهَ فِي الدِّينِ", lang: "ar", dir: "rtl" },
    text: { en: "There shall be no compulsion in [acceptance of] the religion.", bn: "দ্বীন (ধর্ম) গ্রহণের ব্যাপারে কোনো জবরদস্তি নেই।" },
    sourceNote: { en: "Qur'an 2:256 · English: Sahih International", bn: "কুরআন ২:২৫৬ · " + QURAN_NOTE_BN }
  },
  {
    id: "q63", category: "faith", confidence: "verified", origin: "arabic", ...QURAN,
    role: { en: "Surah An-Najm, 53:39", bn: "সূরা আন-নাজম, ৫৩:৩৯" },
    original: { text: "وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ", lang: "ar", dir: "rtl" },
    text: { en: "And that there is not for man except that [good] for which he strives.", bn: "আর মানুষ তা-ই পায়, যার জন্য সে চেষ্টা করে।" },
    sourceNote: { en: "Qur'an 53:39 · English: Sahih International", bn: "কুরআন ৫৩:৩৯ · " + QURAN_NOTE_BN }
  },
  {
    id: "q64", category: "faith", confidence: "verified", origin: "arabic", ...QURAN,
    role: { en: "Surah Al-Alaq, 96:1", bn: "সূরা আল-আলাক, ৯৬:১" },
    original: { text: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ", lang: "ar", dir: "rtl" },
    text: { en: "Recite in the name of your Lord who created.", bn: "পড়ো তোমার রবের নামে, যিনি সৃষ্টি করেছেন।" },
    sourceNote: { en: "Qur'an 96:1 · English: Sahih International", bn: "কুরআন ৯৬:১ · " + QURAN_NOTE_BN }
  },
  {
    id: "q65", category: "faith", confidence: "verified", origin: "arabic", ...QURAN,
    role: { en: "Surah Al-Ma'idah, 5:32", bn: "সূরা আল-মায়িদা, ৫:৩২" },
    original: { text: "وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا", lang: "ar", dir: "rtl" },
    text: { en: "And whoever saves one, it is as if he had saved mankind entirely.", bn: "আর যে একজনের প্রাণ বাঁচাল, সে যেন সমগ্র মানবজাতির প্রাণ বাঁচাল।" },
    sourceNote: { en: "Qur'an 5:32 · English: Sahih International", bn: "কুরআন ৫:৩২ · " + QURAN_NOTE_BN }
  },

  /* ----- Hadith ----- */
  {
    id: "q66", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: { en: "Make things easy and do not make them difficult; give good news and do not drive people away.", bn: "সহজ করো, কঠিন কোরো না; সুসংবাদ দাও, মানুষকে দূরে সরিয়ে দিয়ো না।" },
    sourceNote: { en: "Hadith · Sahih al-Bukhari 69; Sahih Muslim 1734", bn: "হাদিস · সহিহ বুখারি ৬৯; সহিহ মুসলিম ১৭৩৪" }
  },
  {
    id: "q67", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: { en: "The best of you are those who learn the Qur'an and teach it.", bn: "তোমাদের মধ্যে সর্বোত্তম সে, যে কুরআন শেখে এবং অন্যকে শেখায়।" },
    sourceNote: { en: "Hadith · Sahih al-Bukhari 5027", bn: "হাদিস · সহিহ বুখারি ৫০২৭" }
  },
  {
    id: "q68", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: { en: "Allah does not look at your appearance or your wealth, but He looks at your hearts and your deeds.", bn: "আল্লাহ তোমাদের চেহারা ও সম্পদের দিকে তাকান না, বরং তিনি তাকান তোমাদের অন্তর ও কাজের দিকে।" },
    sourceNote: { en: "Hadith · Sahih Muslim 2564", bn: "হাদিস · সহিহ মুসলিম ২৫৬৪" }
  },
  {
    id: "q69", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: { en: "A good word is charity.", bn: "একটি ভালো কথাও সদকা (দান)।" },
    sourceNote: { en: "Hadith · Sahih al-Bukhari 2989; Sahih Muslim 1009", bn: "হাদিস · সহিহ বুখারি ২৯৮৯; সহিহ মুসলিম ১০০৯" }
  },
  {
    id: "q70", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: { en: "Your smile in the face of your brother is charity.", bn: "তোমার ভাইয়ের সামনে তোমার হাসিমুখও সদকা।" },
    sourceNote: { en: "Hadith · Jami at-Tirmidhi 1956 (graded hasan)", bn: "হাদিস · জামে তিরমিজি ১৯৫৬ (হাসান)" }
  },
  {
    id: "q71", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: { en: "Whoever does not thank people has not thanked Allah.", bn: "যে মানুষের কৃতজ্ঞতা প্রকাশ করে না, সে আল্লাহরও কৃতজ্ঞতা প্রকাশ করে না।" },
    sourceNote: { en: "Hadith · Sunan Abi Dawud 4811; Jami at-Tirmidhi 1954", bn: "হাদিস · সুনান আবু দাউদ ৪৮১১; জামে তিরমিজি ১৯৫৪" }
  },
  {
    id: "q72", category: "faith", confidence: "verified", origin: "arabic", ...PROPHET,
    text: { en: "A believer is not stung from the same hole twice.", bn: "মুমিন একই গর্ত থেকে দুইবার দংশিত হয় না।" },
    sourceNote: { en: "Hadith · Sahih al-Bukhari 6133; Sahih Muslim 2998", bn: "হাদিস · সহিহ বুখারি ৬১৩৩; সহিহ মুসলিম ২৯৯৮" }
  },
  {
    id: "q73", category: "rulers", confidence: "verified", origin: "arabic",
    author: { en: "Umar ibn al-Khattab", bn: "উমর ইবনুল খাত্তাব (রা.)" },
    role: { en: "Second Caliph of Islam", bn: "ইসলামের দ্বিতীয় খলিফা" },
    text: { en: "Take account of yourselves before you are taken to account.", bn: "তোমাদের হিসাব নেওয়ার আগেই নিজেদের হিসাব নিজেরা নাও।" },
    sourceNote: { en: "Reported in Jami at-Tirmidhi, after hadith 2459", bn: "জামে তিরমিজিতে বর্ণিত (হাদিস ২৪৫৯-এর পরে)" }
  },
  {
    id: "q74", category: "faith", confidence: "attributed", origin: "arabic",
    author: { en: "Ali ibn Abi Talib", bn: "আলী ইবনে আবি তালিব (রা.)" },
    role: { en: "Fourth Caliph of Islam", bn: "ইসলামের চতুর্থ খলিফা" },
    text: { en: "The worth of every person is in what they do well.", bn: "প্রত্যেক মানুষের মূল্য তার দক্ষতার মধ্যে।" },
    sourceNote: { en: "Nahj al-Balagha, saying 81 (later compilation)", bn: "নাহজুল বালাগা, বাণী ৮১ (পরবর্তী সংকলন)" }
  },

  /* ----- Persia ----- */
  {
    id: "q75", category: "writers", confidence: "verified", origin: "persian",
    author: { en: "Saadi Shirazi", bn: "শেখ সাদী" },
    role: { en: "Persian poet", bn: "পারস্যের কবি" },
    text: { en: "One who learns but does not act is like one who ploughs but does not sow.", bn: "যে শেখে কিন্তু সে অনুযায়ী কাজ করে না, সে যেন জমি চাষ করল কিন্তু বীজ বুনল না।" },
    sourceNote: { en: "Gulistan, Chapter 8 (translation varies)", bn: "গুলিস্তাঁ, অধ্যায় ৮ (অনুবাদ ভিন্ন হতে পারে)" }
  },
  {
    id: "q76", category: "writers", confidence: "verified", origin: "persian",
    author: { en: "Omar Khayyam", bn: "ওমর খৈয়াম" },
    role: { en: "Persian poet, mathematician and astronomer", bn: "পারস্যের কবি, গণিতবিদ ও জ্যোতির্বিদ" },
    text: { en: "The Moving Finger writes; and, having writ, moves on.", bn: "নিয়তির আঙুল লিখে চলে; একবার লিখে ফেললে, তা এগিয়ে যায় (আর ফেরে না)।" },
    sourceNote: { en: "Rubaiyat, tr. Edward FitzGerald (a free translation)", bn: "রুবাইয়াত, এডওয়ার্ড ফিটজেরাল্ডের ভাবানুবাদ" }
  },

  /* ----- Ancient Rome ----- */
  {
    id: "q77", category: "philosophy", confidence: "verified", origin: "roman",
    author: { en: "Seneca", bn: "সেনেকা" },
    role: { en: "Roman Stoic philosopher", bn: "রোমান স্টোয়িক দার্শনিক" },
    text: { en: "While we are postponing, life speeds by.", bn: "আমরা যখন কাজ ফেলে রাখি, জীবন তখন দ্রুত চলে যায়।" },
    sourceNote: { en: "Letters to Lucilius, 1.2 (tr. R. M. Gummere)", bn: "লুসিলিয়াসকে লেখা চিঠি, ১.২" }
  },
  {
    id: "q78", category: "philosophy", confidence: "verified", origin: "roman",
    author: { en: "Seneca", bn: "সেনেকা" },
    role: { en: "Roman Stoic philosopher", bn: "রোমান স্টোয়িক দার্শনিক" },
    text: { en: "We suffer more often in imagination than in reality.", bn: "আমরা বাস্তবের চেয়ে কল্পনাতেই বেশি কষ্ট পাই।" },
    sourceNote: { en: "Letters to Lucilius, 13.4 (common translation)", bn: "লুসিলিয়াসকে লেখা চিঠি, ১৩.৪" }
  },
  {
    id: "q79", category: "philosophy", confidence: "verified", origin: "roman",
    author: { en: "Marcus Aurelius", bn: "মার্কাস অরেলিয়াস" },
    role: { en: "Roman emperor and Stoic philosopher", bn: "রোমান সম্রাট ও স্টোয়িক দার্শনিক" },
    text: { en: "The soul becomes dyed with the colour of its thoughts.", bn: "মন তার চিন্তার রঙেই রঙিন হয়ে ওঠে।" },
    sourceNote: { en: "Meditations 5.16 (common translation)", bn: "মেডিটেশনস ৫.১৬" }
  },
  {
    id: "q80", category: "philosophy", confidence: "verified", origin: "roman",
    author: { en: "Cicero", bn: "সিসেরো" },
    role: { en: "Roman statesman and orator", bn: "রোমান রাষ্ট্রনায়ক ও বক্তা" },
    text: { en: "Gratitude is not only the greatest of virtues, but the parent of all the others.", bn: "কৃতজ্ঞতা শুধু সবচেয়ে বড় গুণই নয়, এটি সব গুণের জননী।" },
    sourceNote: { en: "Pro Plancio, 80", bn: "প্রো প্লানকিও, ৮০" }
  },
  {
    id: "q81", category: "writers", confidence: "verified", origin: "roman",
    author: { en: "Horace", bn: "হোরেস" },
    role: { en: "Roman poet", bn: "রোমান কবি" },
    original: { text: "Carpe diem, quam minimum credula postero.", lang: "la", dir: "ltr" },
    text: { en: "Seize the day, trusting as little as possible in tomorrow.", bn: "আজকের দিনটাকে কাজে লাগাও, আগামীকালের উপর যত কম সম্ভব ভরসা করো।" },
    sourceNote: { en: "Odes, Book 1, Ode 11", bn: "ওডস, খণ্ড ১, ওড ১১" }
  },
  {
    id: "q82", category: "writers", confidence: "verified", origin: "roman",
    author: { en: "Virgil", bn: "ভার্জিল" },
    role: { en: "Roman poet", bn: "রোমান কবি" },
    original: { text: "Audentes fortuna iuvat.", lang: "la", dir: "ltr" },
    text: { en: "Fortune favours the bold.", bn: "ভাগ্য সাহসীদের সাহায্য করে।" },
    sourceNote: { en: "Aeneid, Book 10, line 284", bn: "ইনিড, খণ্ড ১০, পঙ্‌ক্তি ২৮৪" }
  },
  {
    id: "q83", category: "writers", confidence: "verified", origin: "roman",
    author: { en: "Ovid", bn: "ওভিড" },
    role: { en: "Roman poet", bn: "রোমান কবি" },
    original: { text: "Gutta cavat lapidem.", lang: "la", dir: "ltr" },
    text: { en: "Dripping water hollows out stone.", bn: "ফোঁটা ফোঁটা পানিও পাথরে গর্ত করে ফেলে।" },
    sourceNote: { en: "Epistulae ex Ponto, 4.10.5", bn: "এপিস্টুলাই এক্স পন্টো, ৪.১০.৫" }
  },

  /* ----- Ancient Greece ----- */
  {
    id: "q84", category: "philosophy", confidence: "verified", origin: "greek",
    author: { en: "Epictetus", bn: "এপিক্টেটাস" },
    role: { en: "Greek Stoic philosopher", bn: "গ্রিক স্টোয়িক দার্শনিক" },
    text: { en: "Men are disturbed not by things, but by the views which they take of things.", bn: "মানুষ ঘটনার কারণে অস্থির হয় না, বরং ঘটনাকে সে কীভাবে দেখে তার কারণে অস্থির হয়।" },
    sourceNote: { en: "Enchiridion, 5 (tr. Elizabeth Carter)", bn: "এনকিরিডিয়ন, ৫" }
  },
  {
    id: "q85", category: "science", confidence: "verified", origin: "greek",
    author: { en: "Archimedes", bn: "আর্কিমিডিস" },
    role: { en: "Greek mathematician and inventor", bn: "গ্রিক গণিতবিদ ও উদ্ভাবক" },
    text: { en: "Give me a place to stand, and I will move the Earth.", bn: "আমাকে দাঁড়ানোর একটা জায়গা দাও, আমি পৃথিবীকে নাড়িয়ে দেব।" },
    sourceNote: { en: "Reported by Pappus of Alexandria (about the lever)", bn: "আলেকজান্দ্রিয়ার প্যাপাসের বর্ণনা (লিভার প্রসঙ্গে)" }
  },
  {
    id: "q86", category: "science", confidence: "verified", origin: "greek",
    author: { en: "Hippocrates", bn: "হিপোক্রেটিস" },
    role: { en: "Greek physician, father of medicine", bn: "গ্রিক চিকিৎসক, চিকিৎসাবিজ্ঞানের জনক" },
    text: { en: "Life is short, the art long.", bn: "জীবন ছোট, কিন্তু শেখার বিদ্যা দীর্ঘ।" },
    sourceNote: { en: "Aphorisms, 1.1", bn: "অ্যাফোরিজমস, ১.১" }
  },
  {
    id: "q87", category: "philosophy", confidence: "verified", origin: "greek",
    author: { en: "Epicurus", bn: "এপিকিউরাস" },
    role: { en: "Greek philosopher", bn: "গ্রিক দার্শনিক" },
    text: { en: "Do not spoil what you have by desiring what you have not.", bn: "যা নেই তার আকাঙ্ক্ষায় যা আছে তা নষ্ট কোরো না।" },
    sourceNote: { en: "Vatican Sayings, 35", bn: "ভ্যাটিকান উক্তি, ৩৫" }
  },
  {
    id: "q88", category: "philosophy", confidence: "attributed", origin: "greek",
    author: { en: "Heraclitus", bn: "হেরাক্লিটাস" },
    role: { en: "Greek philosopher", bn: "গ্রিক দার্শনিক" },
    text: { en: "No one ever steps in the same river twice.", bn: "কেউ কখনো একই নদীতে দুইবার নামতে পারে না।" },
    sourceNote: { en: "Popular wording of his idea, as reported by Plato", bn: "প্লেটোর বর্ণিত তাঁর ধারণার প্রচলিত রূপ" }
  },

  /* ----- China ----- */
  {
    id: "q89", category: "philosophy", confidence: "verified", origin: "chinese",
    author: { en: "Confucius", bn: "কনফুসিয়াস" },
    role: { en: "Chinese philosopher", bn: "চীনা দার্শনিক" },
    text: { en: "Learning without thought is labour lost; thought without learning is perilous.", bn: "চিন্তা ছাড়া শেখা বৃথা পরিশ্রম; আর শেখা ছাড়া চিন্তা বিপজ্জনক।" },
    sourceNote: { en: "Analects 2.15 (tr. James Legge)", bn: "অ্যানালেক্টস ২.১৫" }
  },
  {
    id: "q90", category: "philosophy", confidence: "verified", origin: "chinese",
    author: { en: "Confucius", bn: "কনফুসিয়াস" },
    role: { en: "Chinese philosopher", bn: "চীনা দার্শনিক" },
    text: { en: "When you know a thing, to hold that you know it; and when you do not know a thing, to allow that you do not know it — this is knowledge.", bn: "যা জানো তা জানো বলে মানা, আর যা জানো না তা জানো না বলে স্বীকার করা — এটাই প্রকৃত জ্ঞান।" },
    sourceNote: { en: "Analects 2.17 (tr. James Legge)", bn: "অ্যানালেক্টস ২.১৭" }
  },
  {
    id: "q91", category: "philosophy", confidence: "verified", origin: "chinese",
    author: { en: "Lao Tzu", bn: "লাও জু" },
    role: { en: "Chinese philosopher, founder of Taoism", bn: "চীনা দার্শনিক, তাওবাদের প্রবর্তক" },
    text: { en: "He who knows others is wise; he who knows himself is enlightened.", bn: "যে অন্যকে চেনে সে জ্ঞানী; যে নিজেকে চেনে সে আলোকিত।" },
    sourceNote: { en: "Tao Te Ching, ch. 33 (common translation)", bn: "তাও তে চিং, অধ্যায় ৩৩" }
  },
  {
    id: "q92", category: "rulers", confidence: "verified", origin: "chinese",
    author: { en: "Sun Tzu", bn: "সান জু" },
    role: { en: "Chinese general and strategist", bn: "চীনা সেনাপতি ও রণকৌশলবিদ" },
    text: { en: "If you know the enemy and know yourself, you need not fear the result of a hundred battles.", bn: "শত্রুকে জানো আর নিজেকে জানো, তাহলে শত যুদ্ধের ফলাফল নিয়েও ভয়ের কিছু নেই।" },
    sourceNote: { en: "The Art of War, ch. 3 (tr. Lionel Giles)", bn: "দ্য আর্ট অব ওয়ার, অধ্যায় ৩" }
  },
  {
    id: "q93", category: "athletes", confidence: "verified", origin: "chinese",
    author: { en: "Bruce Lee", bn: "ব্রুস লি" },
    role: { en: "Martial artist and actor", bn: "মার্শাল আর্টিস্ট ও অভিনেতা" },
    text: { en: "Empty your mind, be formless, shapeless, like water. Be water, my friend.", bn: "মনকে খালি করো, পানির মতো আকারহীন হও। পানি হও, বন্ধু।" },
    sourceNote: { en: "The Pierre Berton Show, TV interview, 1971", bn: "পিয়ের বার্টন শো, টিভি সাক্ষাৎকার, ১৯৭১" }
  },

  /* ----- India ----- */
  {
    id: "q94", category: "faith", confidence: "verified", origin: "indian",
    author: { en: "Bhagavad Gita", bn: "শ্রীমদ্ভগবদ্গীতা" },
    role: { en: "Chapter 6, Verse 5", bn: "অধ্যায় ৬, শ্লোক ৫" },
    original: { text: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत्", lang: "sa", dir: "ltr" },
    text: { en: "Lift yourself up by your own self; do not let yourself down. You alone are your own friend, and you alone are your own enemy.", bn: "নিজেই নিজেকে উন্নত করো, নিজেকে নিচে নামিয়ো না। কারণ মানুষ নিজেই নিজের বন্ধু, আবার নিজেই নিজের শত্রু।" },
    sourceNote: { en: "Gita 6.5 · common translation; wording varies", bn: "গীতা ৬.৫ · প্রচলিত অনুবাদ" }
  },
  {
    id: "q95", category: "faith", confidence: "verified", origin: "indian",
    author: { en: "Gautama Buddha", bn: "গৌতম বুদ্ধ" },
    role: { en: "Founder of Buddhism", bn: "বৌদ্ধ ধর্মের প্রবর্তক" },
    text: { en: "Mind precedes all mental states. Mind is their chief; they are all mind-wrought.", bn: "মনই সবকিছুর আগে আসে। মনই প্রধান; সবকিছু মন থেকেই সৃষ্টি।" },
    sourceNote: { en: "Dhammapada, verse 1 (tr. Acharya Buddharakkhita)", bn: "ধম্মপদ, শ্লোক ১" }
  },
  {
    id: "q96", category: "faith", confidence: "verified", origin: "indian",
    author: { en: "Gautama Buddha", bn: "গৌতম বুদ্ধ" },
    role: { en: "Founder of Buddhism", bn: "বৌদ্ধ ধর্মের প্রবর্তক" },
    text: { en: "Overcome the angry by non-anger; overcome the wicked by goodness; overcome the miser by generosity; overcome the liar by truth.", bn: "রাগকে জয় করো অক্রোধ দিয়ে, মন্দকে জয় করো ভালো দিয়ে, কৃপণকে জয় করো দান দিয়ে, মিথ্যাবাদীকে জয় করো সত্য দিয়ে।" },
    sourceNote: { en: "Dhammapada, verse 223 (tr. Acharya Buddharakkhita)", bn: "ধম্মপদ, শ্লোক ২২৩" }
  },
  {
    id: "q97", category: "faith", confidence: "verified", origin: "indian",
    author: { en: "Swami Vivekananda", bn: "স্বামী বিবেকানন্দ" },
    role: { en: "Hindu monk and teacher", bn: "হিন্দু সন্ন্যাসী ও শিক্ষক" },
    text: { en: "Arise, awake, and stop not till the goal is reached.", bn: "ওঠো, জাগো, লক্ষ্যে না পৌঁছানো পর্যন্ত থেমো না।" },
    sourceNote: { en: "His lectures, based on the Katha Upanishad", bn: "তাঁর বক্তৃতা, কঠ উপনিষদ অবলম্বনে" }
  },
  {
    id: "q98", category: "writers", confidence: "verified", origin: "indian",
    author: { en: "Mahatma Gandhi", bn: "মহাত্মা গান্ধী" },
    role: { en: "Leader of India's independence movement", bn: "ভারতের স্বাধীনতা আন্দোলনের নেতা" },
    text: { en: "Strength does not come from physical capacity. It comes from an indomitable will.", bn: "শক্তি শরীরের সামর্থ্য থেকে আসে না। শক্তি আসে অদম্য ইচ্ছা থেকে।" },
    sourceNote: { en: "\"The Doctrine of the Sword\", Young India, 1920", bn: "\"দ্য ডকট্রিন অব দ্য সোর্ড\", ইয়ং ইন্ডিয়া, ১৯২০" }
  },
  {
    id: "q99", category: "writers", confidence: "attributed", origin: "indian",
    author: { en: "Kabir", bn: "কবীর" },
    role: { en: "Poet and saint", bn: "কবি ও সাধক" },
    original: { text: "काल करे सो आज कर, आज करे सो अब", lang: "hi", dir: "ltr" },
    text: { en: "What you would do tomorrow, do today; what you would do today, do now.", bn: "কাল যা করবে তা আজ করো, আজ যা করবে তা এখনই করো।" },
    sourceNote: { en: "Traditional couplet (doha) attributed to Kabir", bn: "কবীরের নামে প্রচলিত দোহা" }
  },

  /* ----- Bengal ----- */
  {
    id: "q100", category: "writers", confidence: "verified", origin: "bengali",
    author: { en: "Rabindranath Tagore", bn: "রবীন্দ্রনাথ ঠাকুর" },
    role: { en: "Poet, Nobel laureate 1913", bn: "কবি, ১৯১৩ সালে নোবেল বিজয়ী" },
    text: { en: "Where the mind is without fear and the head is held high.", bn: "চিত্ত যেথা ভয়শূন্য, উচ্চ যেথা শির।" },
    sourceNote: { en: "Gitanjali (English), poem 35, 1912", bn: "নৈবেদ্য (মূল বাংলা); ইংরেজি গীতাঞ্জলি, কবিতা ৩৫" }
  },
  {
    id: "q101", category: "writers", confidence: "verified", origin: "bengali",
    author: { en: "Rabindranath Tagore", bn: "রবীন্দ্রনাথ ঠাকুর" },
    role: { en: "Poet, Nobel laureate 1913", bn: "কবি, ১৯১৩ সালে নোবেল বিজয়ী" },
    text: { en: "If you shed tears when you miss the sun, you also miss the stars.", bn: "সূর্য হারিয়ে যদি চোখের জল ফেলো, তবে তারাদেরও হারাবে।" },
    sourceNote: { en: "Stray Birds, 1916 (written in English)", bn: "স্ট্রে বার্ডস, ১৯১৬ (মূল ইংরেজি)" }
  },
  {
    id: "q102", category: "writers", confidence: "verified", origin: "bengali",
    author: { en: "Kazi Nazrul Islam", bn: "কাজী নজরুল ইসলাম" },
    role: { en: "National Poet of Bangladesh", bn: "বাংলাদেশের জাতীয় কবি" },
    text: { en: "I will not stay shut in a closed room; this time I will see the world.", bn: "থাকব না কো বদ্ধ ঘরে, দেখব এবার জগৎটাকে।" },
    sourceNote: { en: "Poem \"Sankalpa\" (Resolve) · original in Bangla", bn: "কবিতা \"সংকল্প\" (মূল বাংলা)" }
  },
  {
    id: "q103", category: "writers", confidence: "verified", origin: "bengali",
    author: { en: "Jibanananda Das", bn: "জীবনানন্দ দাশ" },
    role: { en: "Bengali poet", bn: "বাংলা কবি" },
    text: { en: "I will come back again to the banks of the Dhansiri — to this Bengal.", bn: "আবার আসিব ফিরে ধানসিড়িটির তীরে — এই বাংলায়।" },
    sourceNote: { en: "Rupashi Bangla · original in Bangla", bn: "রূপসী বাংলা (মূল বাংলা)" }
  },
  {
    id: "q104", category: "writers", confidence: "verified", origin: "bengali",
    author: { en: "Sukanta Bhattacharya", bn: "সুকান্ত ভট্টাচার্য" },
    role: { en: "Bengali poet", bn: "বাংলা কবি" },
    text: { en: "A new child has arrived; we must make room for it.", bn: "এসেছে নতুন শিশু, তাকে ছেড়ে দিতে হবে স্থান।" },
    sourceNote: { en: "Poem \"Chharpatra\" · original in Bangla", bn: "কবিতা \"ছাড়পত্র\" (মূল বাংলা)" }
  },
  {
    id: "q105", category: "faith", confidence: "verified", origin: "bengali",
    author: { en: "Lalon Shah", bn: "লালন সাঁই" },
    role: { en: "Baul mystic poet", bn: "বাউল সাধক ও কবি" },
    text: { en: "Everyone asks: what caste is Lalon in this world?", bn: "সব লোকে কয় লালন কী জাত সংসারে।" },
    sourceNote: { en: "Baul song · original in Bangla", bn: "বাউল গান (মূল বাংলা)" }
  },

  /* ----- Europe ----- */
  {
    id: "q106", category: "writers", confidence: "verified", origin: "european",
    author: { en: "William Shakespeare", bn: "উইলিয়াম শেক্সপিয়ার" },
    role: { en: "English playwright and poet", bn: "ইংরেজ নাট্যকার ও কবি" },
    text: { en: "Some are born great, some achieve greatness, and some have greatness thrust upon 'em.", bn: "কেউ জন্ম থেকেই মহান, কেউ মহত্ত্ব অর্জন করে, আর কারও উপর মহত্ত্ব চাপিয়ে দেওয়া হয়।" },
    sourceNote: { en: "Twelfth Night, Act 2, Scene 5", bn: "টুয়েলফথ নাইট, অঙ্ক ২, দৃশ্য ৫" }
  },
  {
    id: "q107", category: "writers", confidence: "verified", origin: "european",
    author: { en: "William Shakespeare", bn: "উইলিয়াম শেক্সপিয়ার" },
    role: { en: "English playwright and poet", bn: "ইংরেজ নাট্যকার ও কবি" },
    text: { en: "The fault, dear Brutus, is not in our stars, but in ourselves.", bn: "প্রিয় ব্রুটাস, দোষ আমাদের ভাগ্যের তারায় নয়, দোষ আমাদের নিজেদের মধ্যে।" },
    sourceNote: { en: "Julius Caesar, Act 1, Scene 2", bn: "জুলিয়াস সিজার, অঙ্ক ১, দৃশ্য ২" }
  },
  {
    id: "q108", category: "philosophy", confidence: "verified", origin: "european",
    author: { en: "René Descartes", bn: "রেনে দেকার্ত" },
    role: { en: "French philosopher and mathematician", bn: "ফরাসি দার্শনিক ও গণিতবিদ" },
    original: { text: "Je pense, donc je suis.", lang: "fr", dir: "ltr" },
    text: { en: "I think, therefore I am.", bn: "আমি চিন্তা করি, তাই আমি আছি।" },
    sourceNote: { en: "Discourse on the Method, 1637", bn: "ডিসকোর্স অন দ্য মেথড, ১৬৩৭" }
  },
  {
    id: "q109", category: "philosophy", confidence: "verified", origin: "european",
    author: { en: "Francis Bacon", bn: "ফ্রান্সিস বেকন" },
    role: { en: "English philosopher and statesman", bn: "ইংরেজ দার্শনিক ও রাষ্ট্রনায়ক" },
    original: { text: "Ipsa scientia potestas est.", lang: "la", dir: "ltr" },
    text: { en: "Knowledge itself is power.", bn: "জ্ঞানই শক্তি।" },
    sourceNote: { en: "Meditationes Sacrae, 1597", bn: "মেডিটেশনেস সাক্রে, ১৫৯৭" }
  },
  {
    id: "q110", category: "science", confidence: "verified", origin: "european",
    author: { en: "Charles Darwin", bn: "চার্লস ডারউইন" },
    role: { en: "Naturalist, theory of evolution", bn: "প্রকৃতিবিদ, বিবর্তনবাদের প্রবক্তা" },
    text: { en: "A man who dares to waste one hour of time has not discovered the value of life.", bn: "যে একটি ঘণ্টাও নষ্ট করতে সাহস পায়, সে এখনও জীবনের মূল্য বোঝেনি।" },
    sourceNote: { en: "Letter to his sister Susan, 1836", bn: "বোন সুসানকে লেখা চিঠি, ১৮৩৬" }
  },
  {
    id: "q111", category: "science", confidence: "verified", origin: "european",
    author: { en: "Louis Pasteur", bn: "লুই পাস্তুর" },
    role: { en: "French chemist and microbiologist", bn: "ফরাসি রসায়নবিদ ও অণুজীববিজ্ঞানী" },
    text: { en: "In the fields of observation, chance favours only the prepared mind.", bn: "পর্যবেক্ষণের ক্ষেত্রে সুযোগ শুধু প্রস্তুত মনকেই সাহায্য করে।" },
    sourceNote: { en: "Lecture at the University of Lille, 1854", bn: "লিল বিশ্ববিদ্যালয়ে বক্তৃতা, ১৮৫৪" }
  },
  {
    id: "q112", category: "writers", confidence: "verified", origin: "european",
    author: { en: "Johann Wolfgang von Goethe", bn: "ইয়োহান ভোলফগাং ফন গ্যোটে" },
    role: { en: "German poet and thinker", bn: "জার্মান কবি ও চিন্তাবিদ" },
    text: { en: "Knowing is not enough; we must apply. Willing is not enough; we must do.", bn: "শুধু জানা যথেষ্ট নয়, কাজে লাগাতে হবে। শুধু ইচ্ছা যথেষ্ট নয়, করতে হবে।" },
    sourceNote: { en: "Wilhelm Meister's Journeyman Years (Maxims)", bn: "ভিলহেল্ম মাইস্টার্স ভান্ডারইয়ারে (উক্তি অংশ)" }
  },
  {
    id: "q113", category: "writers", confidence: "verified", origin: "european",
    author: { en: "Leo Tolstoy", bn: "লিও তলস্তয়" },
    role: { en: "Russian novelist", bn: "রুশ ঔপন্যাসিক" },
    text: { en: "Everybody thinks of changing humanity, and nobody thinks of changing himself.", bn: "সবাই মানবজাতিকে বদলানোর কথা ভাবে, কিন্তু কেউ নিজেকে বদলানোর কথা ভাবে না।" },
    sourceNote: { en: "\"Three Methods of Reform\", 1900", bn: "\"সংস্কারের তিন পথ\", ১৯০০" }
  },
  {
    id: "q114", category: "philosophy", confidence: "verified", origin: "european",
    author: { en: "Friedrich Nietzsche", bn: "ফ্রিডরিখ নিৎশে" },
    role: { en: "German philosopher", bn: "জার্মান দার্শনিক" },
    text: { en: "He who has a why to live can bear almost any how.", bn: "যার বেঁচে থাকার একটা 'কেন' আছে, সে প্রায় যেকোনো 'কীভাবে' সহ্য করতে পারে।" },
    sourceNote: { en: "Twilight of the Idols, Maxims 12, 1889", bn: "টোয়াইলাইট অব দ্য আইডলস, ১৮৮৯" }
  },
  {
    id: "q115", category: "rulers", confidence: "verified", origin: "european",
    author: { en: "Winston Churchill", bn: "উইনস্টন চার্চিল" },
    role: { en: "British Prime Minister", bn: "ব্রিটিশ প্রধানমন্ত্রী" },
    text: { en: "Never give in, never give in, never, never, never.", bn: "কখনো হার মেনো না, কখনো হার মেনো না, কখনো না, কখনো না, কখনো না।" },
    sourceNote: { en: "Speech at Harrow School, 1941", bn: "হ্যারো স্কুলে বক্তৃতা, ১৯৪১" }
  },
  {
    id: "q116", category: "rulers", confidence: "verified", origin: "european",
    author: { en: "Queen Elizabeth I", bn: "রানি প্রথম এলিজাবেথ" },
    role: { en: "Queen of England", bn: "ইংল্যান্ডের রানি" },
    text: { en: "I know I have the body of a weak and feeble woman; but I have the heart and stomach of a king.", bn: "আমি জানি আমার শরীর এক দুর্বল নারীর; কিন্তু আমার আছে একজন রাজার হৃদয় ও সাহস।" },
    sourceNote: { en: "Speech to the troops at Tilbury, 1588", bn: "টিলবেরিতে সৈন্যদের উদ্দেশে বক্তৃতা, ১৫৮৮" }
  },
  {
    id: "q117", category: "science", confidence: "verified", origin: "european",
    author: { en: "Marie Curie", bn: "মারি কুরি" },
    role: { en: "Physicist and chemist, two Nobel Prizes", bn: "পদার্থ ও রসায়নবিদ, দুইবার নোবেল বিজয়ী" },
    text: { en: "One never notices what has been done; one can only see what remains to be done.", bn: "যা করা হয়ে গেছে তা কেউ খেয়াল করে না; চোখে পড়ে শুধু যা করা বাকি।" },
    sourceNote: { en: "Letter to her brother, 1894", bn: "ভাইকে লেখা চিঠি, ১৮৯৪" }
  },
  {
    id: "q118", category: "science", confidence: "attributed", origin: "european",
    author: { en: "Michelangelo", bn: "মাইকেলেঞ্জেলো" },
    role: { en: "Renaissance sculptor and painter", bn: "রেনেসাঁ যুগের ভাস্কর ও চিত্রশিল্পী" },
    original: { text: "Ancora imparo.", lang: "it", dir: "ltr" },
    text: { en: "I am still learning.", bn: "আমি এখনও শিখছি।" },
    sourceNote: { en: "Traditionally attributed, said in old age", bn: "বৃদ্ধ বয়সে বলেছিলেন বলে প্রচলিত" }
  },
  {
    id: "q119", category: "science", confidence: "verified", origin: "european",
    author: { en: "Isaac Newton", bn: "আইজ্যাক নিউটন" },
    role: { en: "Mathematician and physicist", bn: "গণিতবিদ ও পদার্থবিজ্ঞানী" },
    text: { en: "I seem to have been only like a boy playing on the seashore, whilst the great ocean of truth lay all undiscovered before me.", bn: "আমার মনে হয় আমি কেবল সমুদ্রতীরে খেলা করা এক বালক, আর সত্যের বিশাল সাগর আমার সামনে অনাবিষ্কৃত পড়ে আছে।" },
    sourceNote: { en: "Recorded in Joseph Spence's Anecdotes (shortened)", bn: "জোসেফ স্পেন্সের \"অ্যানেকডোটস\"-এ লিপিবদ্ধ (সংক্ষেপিত)" }
  },
  {
    id: "q120", category: "science", confidence: "verified", origin: "european",
    author: { en: "Albert Einstein", bn: "আলবার্ট আইনস্টাইন" },
    role: { en: "Physicist, Nobel laureate", bn: "পদার্থবিজ্ঞানী, নোবেল বিজয়ী" },
    text: { en: "The important thing is not to stop questioning. Curiosity has its own reason for existing.", bn: "গুরুত্বপূর্ণ হলো প্রশ্ন করা থামিয়ে না দেওয়া। কৌতূহলের নিজেরই বেঁচে থাকার কারণ আছে।" },
    sourceNote: { en: "Interview in LIFE magazine, 1955", bn: "লাইফ ম্যাগাজিনে সাক্ষাৎকার, ১৯৫৫" }
  },
  {
    id: "q121", category: "writers", confidence: "verified", origin: "european",
    author: { en: "Anne Frank", bn: "আনা ফ্রাংক" },
    role: { en: "Diarist", bn: "ডায়েরি লেখিকা" },
    text: { en: "How wonderful it is that nobody need wait a single moment before starting to improve the world.", bn: "কী চমৎকার যে, পৃথিবীকে ভালো করার কাজ শুরু করতে কাউকে এক মুহূর্তও অপেক্ষা করতে হয় না।" },
    sourceNote: { en: "The Diary of a Young Girl, 26 March 1944", bn: "আনা ফ্রাংকের ডায়েরি, ২৬ মার্চ ১৯৪৪" }
  },

  /* ----- The Americas ----- */
  {
    id: "q122", category: "rulers", confidence: "verified", origin: "americas",
    author: { en: "Abraham Lincoln", bn: "আব্রাহাম লিংকন" },
    role: { en: "16th President of the United States", bn: "যুক্তরাষ্ট্রের ১৬তম প্রেসিডেন্ট" },
    text: { en: "With malice toward none, with charity for all.", bn: "কারও প্রতি বিদ্বেষ নয়, সবার প্রতি সদয়তা।" },
    sourceNote: { en: "Second Inaugural Address, 1865", bn: "দ্বিতীয় অভিষেক ভাষণ, ১৮৬৫" }
  },
  {
    id: "q123", category: "faith", confidence: "verified", origin: "americas",
    author: { en: "Martin Luther King Jr.", bn: "মার্টিন লুথার কিং জুনিয়র" },
    role: { en: "Minister and civil rights leader", bn: "ধর্মযাজক ও নাগরিক অধিকার আন্দোলনের নেতা" },
    text: { en: "Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that.", bn: "অন্ধকার দিয়ে অন্ধকার দূর হয় না, শুধু আলোই তা পারে। ঘৃণা দিয়ে ঘৃণা দূর হয় না, শুধু ভালোবাসাই তা পারে।" },
    sourceNote: { en: "Strength to Love, 1963", bn: "স্ট্রেংথ টু লাভ, ১৯৬৩" }
  },
  {
    id: "q124", category: "writers", confidence: "verified", origin: "americas",
    author: { en: "Helen Keller", bn: "হেলেন কেলার" },
    role: { en: "Author and activist, deaf and blind", bn: "লেখিকা ও সমাজকর্মী, দৃষ্টি ও শ্রবণপ্রতিবন্ধী" },
    text: { en: "Optimism is the faith that leads to achievement.", bn: "আশাবাদ হলো সেই বিশ্বাস, যা সাফল্যের পথে নিয়ে যায়।" },
    sourceNote: { en: "Optimism (essay), 1903", bn: "\"অপটিমিজম\" প্রবন্ধ, ১৯০৩" }
  },
  {
    id: "q125", category: "science", confidence: "verified", origin: "americas",
    author: { en: "Thomas Edison", bn: "টমাস এডিসন" },
    role: { en: "Inventor", bn: "উদ্ভাবক" },
    text: { en: "Genius is one per cent inspiration and ninety-nine per cent perspiration.", bn: "প্রতিভা হলো এক ভাগ অনুপ্রেরণা আর নিরানব্বই ভাগ ঘাম (পরিশ্রম)।" },
    sourceNote: { en: "Quoted in Harper's Monthly, 1932 (said earlier)", bn: "হার্পার্স মান্থলিতে উদ্ধৃত (আগে বলা)" }
  },
  {
    id: "q126", category: "writers", confidence: "verified", origin: "americas",
    author: { en: "Benjamin Franklin", bn: "বেঞ্জামিন ফ্রাংকলিন" },
    role: { en: "Writer, scientist, statesman", bn: "লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক" },
    text: { en: "Well done is better than well said.", bn: "ভালো বলার চেয়ে ভালো করা উত্তম।" },
    sourceNote: { en: "Poor Richard's Almanack, 1737", bn: "পুওর রিচার্ডস অ্যালম্যানাক, ১৭৩৭" }
  },
  {
    id: "q127", category: "writers", confidence: "verified", origin: "americas",
    author: { en: "Ralph Waldo Emerson", bn: "র‍্যালফ ওয়াল্ডো এমারসন" },
    role: { en: "American essayist and poet", bn: "মার্কিন প্রবন্ধকার ও কবি" },
    text: { en: "Trust thyself: every heart vibrates to that iron string.", bn: "নিজের উপর বিশ্বাস রাখো: প্রতিটি হৃদয় সেই দৃঢ় সুরেই কাঁপে।" },
    sourceNote: { en: "Self-Reliance (essay), 1841", bn: "\"সেলফ-রিলায়েন্স\" প্রবন্ধ, ১৮৪১" }
  },
  {
    id: "q128", category: "science", confidence: "verified", origin: "americas",
    author: { en: "Carl Sagan", bn: "কার্ল সেগান" },
    role: { en: "Astronomer and science writer", bn: "জ্যোতির্বিজ্ঞানী ও বিজ্ঞান লেখক" },
    text: { en: "We are a way for the cosmos to know itself.", bn: "আমরা হলাম মহাবিশ্বের নিজেকে জানার একটি উপায়।" },
    sourceNote: { en: "Cosmos (TV series), 1980", bn: "কসমস টিভি সিরিজ, ১৯৮০" }
  },
  {
    id: "q129", category: "science", confidence: "verified", origin: "americas",
    author: { en: "Neil Armstrong", bn: "নিল আর্মস্ট্রং" },
    role: { en: "Astronaut, first person on the Moon", bn: "নভোচারী, চাঁদে প্রথম মানুষ" },
    text: { en: "That's one small step for [a] man, one giant leap for mankind.", bn: "এটি একজন মানুষের জন্য ছোট্ট একটি পদক্ষেপ, কিন্তু মানবজাতির জন্য বিশাল এক লাফ।" },
    sourceNote: { en: "On the Moon, Apollo 11, 20 July 1969", bn: "চাঁদের বুকে, অ্যাপোলো ১১, ২০ জুলাই ১৯৬৯" }
  },
  {
    id: "q130", category: "business", confidence: "verified", origin: "americas",
    author: { en: "Steve Jobs", bn: "স্টিভ জবস" },
    role: { en: "Co-founder of Apple", bn: "অ্যাপলের সহ-প্রতিষ্ঠাতা" },
    text: { en: "The only way to do great work is to love what you do.", bn: "মহান কাজ করার একমাত্র উপায় হলো নিজের কাজকে ভালোবাসা।" },
    sourceNote: { en: "Stanford commencement speech, 2005", bn: "স্ট্যানফোর্ড সমাবর্তন বক্তৃতা, ২০০৫" }
  },
  {
    id: "q131", category: "business", confidence: "verified", origin: "americas",
    author: { en: "Warren Buffett", bn: "ওয়ারেন বাফেট" },
    role: { en: "Investor, CEO of Berkshire Hathaway", bn: "বিনিয়োগকারী, বার্কশায়ার হ্যাথাওয়ের প্রধান" },
    text: { en: "Be fearful when others are greedy and greedy when others are fearful.", bn: "অন্যরা যখন লোভী, তখন ভয় পাও; আর অন্যরা যখন ভীত, তখন সাহসী হও।" },
    sourceNote: { en: "Berkshire Hathaway shareholder letter, 1986", bn: "বার্কশায়ার হ্যাথাওয়ে শেয়ারহোল্ডার চিঠি, ১৯৮৬" }
  },
  {
    id: "q132", category: "business", confidence: "verified", origin: "americas",
    author: { en: "Bill Gates", bn: "বিল গেটস" },
    role: { en: "Co-founder of Microsoft", bn: "মাইক্রোসফটের সহ-প্রতিষ্ঠাতা" },
    text: { en: "Your most unhappy customers are your greatest source of learning.", bn: "তোমার সবচেয়ে অসন্তুষ্ট গ্রাহকরাই তোমার শেখার সবচেয়ে বড় উৎস।" },
    sourceNote: { en: "Business @ the Speed of Thought, 1999", bn: "বিজনেস @ দ্য স্পিড অব থট, ১৯৯৯" }
  },
  {
    id: "q133", category: "business", confidence: "verified", origin: "americas",
    author: { en: "Jeff Bezos", bn: "জেফ বেজোস" },
    role: { en: "Founder of Amazon", bn: "অ্যামাজনের প্রতিষ্ঠাতা" },
    text: { en: "We are what we choose.", bn: "আমরা যা বেছে নিই, আমরা তা-ই।" },
    sourceNote: { en: "Princeton graduation speech, 2010", bn: "প্রিন্সটন সমাবর্তন বক্তৃতা, ২০১০" }
  },
  {
    id: "q134", category: "business", confidence: "attributed", origin: "americas",
    author: { en: "Elon Musk", bn: "ইলন মাস্ক" },
    role: { en: "Entrepreneur, SpaceX and Tesla", bn: "উদ্যোক্তা, স্পেসএক্স ও টেসলা" },
    text: { en: "Failure is an option here. If things are not failing, you are not innovating enough.", bn: "এখানে ব্যর্থতা হতেই পারে। কিছু ব্যর্থ না হলে বুঝতে হবে তুমি যথেষ্ট নতুন কিছু করছ না।" },
    sourceNote: { en: "Popular wording from a 2005 magazine interview", bn: "২০০৫ সালের এক ম্যাগাজিন সাক্ষাৎকারের প্রচলিত রূপ" }
  },
  {
    id: "q135", category: "writers", confidence: "verified", origin: "americas",
    author: { en: "Paulo Coelho", bn: "পাওলো কোয়েলো" },
    role: { en: "Brazilian novelist", bn: "ব্রাজিলীয় ঔপন্যাসিক" },
    text: { en: "When you want something, all the universe conspires in helping you to achieve it.", bn: "তুমি যখন সত্যিই কিছু চাও, তখন পুরো মহাবিশ্ব তোমাকে তা পেতে সাহায্য করে।" },
    sourceNote: { en: "The Alchemist, 1988", bn: "দ্য অ্যালকেমিস্ট, ১৯৮৮" }
  },

  /* ----- Africa ----- */
  {
    id: "q136", category: "rulers", confidence: "attributed", origin: "african",
    author: { en: "Nelson Mandela", bn: "নেলসন ম্যান্ডেলা" },
    role: { en: "First Black President of South Africa", bn: "দক্ষিণ আফ্রিকার প্রথম কৃষ্ণাঙ্গ প্রেসিডেন্ট" },
    text: { en: "It always seems impossible until it's done.", bn: "কাজটা শেষ না হওয়া পর্যন্ত সবসময় অসম্ভবই মনে হয়।" },
    sourceNote: { en: "Widely attributed; original source unclear", bn: "ব্যাপকভাবে প্রচলিত; মূল উৎস অস্পষ্ট" }
  },
  {
    id: "q137", category: "rulers", confidence: "verified", origin: "african",
    author: { en: "Kofi Annan", bn: "কফি আনান" },
    role: { en: "UN Secretary-General, Nobel Peace Prize", bn: "জাতিসংঘের মহাসচিব, নোবেল শান্তি পুরস্কারজয়ী" },
    text: { en: "Knowledge is power. Information is liberating. Education is the premise of progress, in every society, in every family.", bn: "জ্ঞানই শক্তি। তথ্য মুক্তি দেয়। শিক্ষা প্রতিটি সমাজ ও প্রতিটি পরিবারের উন্নতির ভিত্তি।" },
    sourceNote: { en: "Speech at a World Bank conference, 1997", bn: "বিশ্বব্যাংকের এক সম্মেলনে বক্তৃতা, ১৯৯৭" }
  },
  {
    id: "q138", category: "writers", confidence: "verified", origin: "african",
    author: { en: "Chinua Achebe", bn: "চিনুয়া আচেবে" },
    role: { en: "Nigerian novelist", bn: "নাইজেরীয় ঔপন্যাসিক" },
    text: { en: "Until the lions have their own historians, the history of the hunt will always glorify the hunter.", bn: "যতদিন সিংহদের নিজেদের ইতিহাসবিদ না থাকবে, ততদিন শিকারের ইতিহাস শিকারিরই গুণগান গাইবে।" },
    sourceNote: { en: "The Paris Review interview, 1994 (an African proverb)", bn: "প্যারিস রিভিউ সাক্ষাৎকার, ১৯৯৪ (আফ্রিকান প্রবাদ)" }
  },
  {
    id: "q139", category: "philosophy", confidence: "verified", origin: "african",
    author: { en: "John S. Mbiti", bn: "জন এস. এমবিতি" },
    role: { en: "Kenyan philosopher, on Ubuntu thought", bn: "কেনিয়ার দার্শনিক, উবুন্টু দর্শন" },
    text: { en: "I am, because we are; and since we are, therefore I am.", bn: "আমি আছি, কারণ আমরা আছি; আর যেহেতু আমরা আছি, তাই আমি আছি।" },
    sourceNote: { en: "African Religions and Philosophy, 1969", bn: "আফ্রিকান রিলিজিয়নস অ্যান্ড ফিলোসফি, ১৯৬৯" }
  },
  {
    id: "q140", category: "rulers", confidence: "attributed", origin: "african",
    author: { en: "Wangari Maathai", bn: "ওয়াঙ্গারি মাথাই" },
    role: { en: "Environmentalist, Nobel Peace Prize", bn: "পরিবেশকর্মী, নোবেল শান্তি পুরস্কারজয়ী" },
    text: { en: "It's the little things citizens do. That's what will make the difference. My little thing is planting trees.", bn: "নাগরিকরা যে ছোট ছোট কাজ করে, সেগুলোই পরিবর্তন আনে। আমার ছোট কাজটি হলো গাছ লাগানো।" },
    sourceNote: { en: "Widely quoted from a documentary interview", bn: "একটি প্রামাণ্যচিত্রের সাক্ষাৎকার থেকে প্রচলিত" }
  },

  /* ----- Middle East (Bible) ----- */
  {
    id: "q141", category: "faith", confidence: "verified", origin: "levant",
    author: { en: "The Bible", bn: "বাইবেল" },
    role: { en: "Psalm 23:1", bn: "গীতসংহিতা ২৩:১" },
    text: { en: "The Lord is my shepherd; I shall not want.", bn: "প্রভু আমার পালক; আমার কোনো অভাব হবে না।" },
    sourceNote: { en: "King James Version (KJV)", bn: "ইংরেজি: KJV অনুবাদ" }
  },
  {
    id: "q142", category: "faith", confidence: "verified", origin: "levant",
    author: { en: "The Bible", bn: "বাইবেল" },
    role: { en: "Matthew 7:7", bn: "মথি ৭:৭" },
    text: { en: "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you.", bn: "চাও, তোমাকে দেওয়া হবে; খোঁজো, তুমি পাবে; দরজায় আঘাত করো, তোমার জন্য খুলে দেওয়া হবে।" },
    sourceNote: { en: "King James Version (KJV)", bn: "ইংরেজি: KJV অনুবাদ" }
  },
  {
    id: "q143", category: "faith", confidence: "verified", origin: "levant",
    author: { en: "The Bible", bn: "বাইবেল" },
    role: { en: "Philippians 4:13", bn: "ফিলিপীয় ৪:১৩" },
    text: { en: "I can do all this through him who gives me strength.", bn: "যিনি আমাকে শক্তি দেন, তাঁর মাধ্যমে আমি সবকিছু করতে পারি।" },
    sourceNote: { en: "New International Version (NIV)", bn: "ইংরেজি: NIV অনুবাদ" }
  },
  {
    id: "q144", category: "faith", confidence: "verified", origin: "levant",
    author: { en: "The Bible", bn: "বাইবেল" },
    role: { en: "Proverbs 27:17", bn: "হিতোপদেশ ২৭:১৭" },
    text: { en: "As iron sharpens iron, so one person sharpens another.", bn: "লোহা যেমন লোহাকে ধারালো করে, তেমনি একজন মানুষ আরেকজনকে ধারালো করে।" },
    sourceNote: { en: "New International Version (NIV)", bn: "ইংরেজি: NIV অনুবাদ" }
  },

  /* ----- Japan ----- */
  {
    id: "q145", category: "rulers", confidence: "verified", origin: "japanese",
    author: { en: "Miyamoto Musashi", bn: "মিয়ামোতো মুসাশি" },
    role: { en: "Japanese swordsman and strategist", bn: "জাপানি তলোয়ারবিদ ও রণকৌশলবিদ" },
    text: { en: "Do nothing which is of no use.", bn: "যে কাজের কোনো উপকার নেই, তা কোরো না।" },
    sourceNote: { en: "The Book of Five Rings, 1645 (tr. Victor Harris)", bn: "দ্য বুক অব ফাইভ রিংস, ১৬৪৫" }
  },
  {
    id: "q146", category: "writers", confidence: "verified", origin: "japanese",
    author: { en: "Japanese proverb", bn: "জাপানি প্রবাদ" },
    role: { en: "Traditional saying", bn: "প্রচলিত প্রবাদ" },
    original: { text: "七転び八起き", lang: "ja", dir: "ltr" },
    text: { en: "Fall seven times, stand up eight.", bn: "সাতবার পড়ো, আটবার ওঠো।" },
    sourceNote: { en: "\"Nana korobi ya oki\" — a proverb, no single author", bn: "\"নানা কোরোবি ইয়া ওকি\" — প্রবাদ, নির্দিষ্ট লেখক নেই" }
  },
  {
    id: "q147", category: "writers", confidence: "attributed", origin: "japanese",
    author: { en: "Matsuo Basho", bn: "মাতসুও বাশো" },
    role: { en: "Japanese haiku poet", bn: "জাপানি হাইকু কবি" },
    text: { en: "Do not seek to follow in the footsteps of the wise; seek what they sought.", bn: "জ্ঞানীদের পায়ের ছাপ অনুসরণ কোরো না; তাঁরা যা খুঁজেছিলেন, তা খোঁজো।" },
    sourceNote: { en: "Attributed; from a farewell letter to a student", bn: "প্রচলিত; এক শিষ্যকে লেখা বিদায়ী চিঠি থেকে" }
  },
  /* ----- More athletes ----- */
  {
    id: "q148", category: "athletes", confidence: "verified", origin: "americas",
    author: { en: "Wayne Gretzky", bn: "ওয়েন গ্রেটস্কি" },
    role: { en: "Canadian ice hockey legend", bn: "কানাডার আইস হকি কিংবদন্তি" },
    text: { en: "You miss 100% of the shots you don't take.", bn: "যে শট তুমি নাও না, তার ১০০ ভাগই মিস হয়।" },
    sourceNote: { en: "Quoted in The Hockey News, 1983", bn: "দ্য হকি নিউজে উদ্ধৃত, ১৯৮৩" }
  },
  {
    id: "q149", category: "athletes", confidence: "verified", origin: "americas",
    author: { en: "Billie Jean King", bn: "বিলি জিন কিং" },
    role: { en: "Tennis champion, 39 Grand Slam titles", bn: "টেনিস চ্যাম্পিয়ন, ৩৯টি গ্র্যান্ড স্ল্যাম শিরোপা" },
    text: { en: "Pressure is a privilege.", bn: "চাপ একটি সৌভাগ্য।" },
    sourceNote: { en: "Her book \"Pressure Is a Privilege\", 2008", bn: "তাঁর বই \"প্রেশার ইজ আ প্রিভিলেজ\", ২০০৮" }
  },
  {
    id: "q150", category: "athletes", confidence: "verified", origin: "americas",
    author: { en: "John Wooden", bn: "জন উডেন" },
    role: { en: "Basketball coach, 10 national titles", bn: "বাস্কেটবল কোচ, ১০টি জাতীয় শিরোপা" },
    text: { en: "Be quick, but don't hurry.", bn: "দ্রুত হও, কিন্তু তাড়াহুড়া কোরো না।" },
    sourceNote: { en: "His coaching motto, in his books", bn: "তাঁর কোচিং মূলমন্ত্র, তাঁর বইয়ে" }
  },
  {
    id: "q151", category: "athletes", confidence: "attributed", origin: "americas",
    author: { en: "Muhammad Ali", bn: "মোহাম্মদ আলী" },
    role: { en: "Boxer, three-time world heavyweight champion", bn: "বক্সার, তিনবারের বিশ্ব হেভিওয়েট চ্যাম্পিয়ন" },
    text: { en: "Don't quit. Suffer now and live the rest of your life as a champion.", bn: "হাল ছেড়ো না। এখন কষ্ট করো, আর বাকি জীবন চ্যাম্পিয়ন হয়ে বাঁচো।" },
    sourceNote: { en: "Widely attributed; exact source unclear", bn: "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট" }
  },
  {
    id: "q152", category: "athletes", confidence: "attributed", origin: "americas",
    author: { en: "Pelé", bn: "পেলে" },
    role: { en: "Brazilian footballer, three World Cups", bn: "ব্রাজিলের ফুটবলার, তিনবার বিশ্বকাপজয়ী" },
    text: { en: "Success is no accident. It is hard work, perseverance, learning, studying, sacrifice and most of all, love of what you are doing.", bn: "সাফল্য কোনো দুর্ঘটনা নয়। এটা কঠোর পরিশ্রম, লেগে থাকা, শেখা, পড়াশোনা, ত্যাগ — আর সবচেয়ে বেশি, নিজের কাজকে ভালোবাসা।" },
    sourceNote: { en: "Widely attributed; exact source unclear", bn: "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট" }
  },
  // ---- v6 additions: athletes, film & creators, fun, more ----
  {"id": "q153", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Kobe Bryant", "bn": "কোবি ব্রায়ান্ট"}, "role": {"en": "Basketball player, five-time NBA champion", "bn": "বাস্কেটবল খেলোয়াড়, পাঁচবারের NBA চ্যাম্পিয়ন"}, "text": {"en": "Everything negative – pressure, challenges – is all an opportunity for me to rise.", "bn": "সব নেতিবাচক জিনিস — চাপ, চ্যালেঞ্জ — সবই আমার জন্য ওপরে ওঠার সুযোগ।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q154", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Serena Williams", "bn": "সেরেনা উইলিয়ামস"}, "role": {"en": "Tennis player, 23 Grand Slam singles titles", "bn": "টেনিস খেলোয়াড়, ২৩টি গ্র্যান্ড স্ল্যাম একক শিরোপা"}, "text": {"en": "I really think a champion is defined not by their wins but by how they can recover when they fall.", "bn": "আমি মনে করি, চ্যাম্পিয়ন চেনা যায় জয় দিয়ে নয়, বরং পড়ে গেলে সে কীভাবে আবার উঠে দাঁড়ায় তা দিয়ে।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q155", "category": "athletes", "confidence": "verified", "origin": "european", "author": {"en": "Roger Federer", "bn": "রজার ফেদেরার"}, "role": {"en": "Tennis player, 20 Grand Slam titles", "bn": "টেনিস খেলোয়াড়, ২০টি গ্র্যান্ড স্ল্যাম শিরোপা"}, "text": {"en": "Effortless is a myth.", "bn": "অনায়াসে কিছু হয় — এটা একটা গল্পকথা।"}, "sourceNote": {"en": "Dartmouth College commencement speech, 2024", "bn": "ডার্টমাউথ কলেজের সমাবর্তন বক্তৃতা, ২০২৪"}},
  {"id": "q156", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Michael Phelps", "bn": "মাইকেল ফেলপস"}, "role": {"en": "Swimmer, 23 Olympic gold medals", "bn": "সাঁতারু, ২৩টি অলিম্পিক সোনা"}, "text": {"en": "You can't put a limit on anything. The more you dream, the farther you get.", "bn": "কোনো কিছুর সীমা বেঁধে দিও না। যত বড় স্বপ্ন দেখবে, তত দূর যাবে।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q157", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Usain Bolt", "bn": "উসাইন বোল্ট"}, "role": {"en": "Sprinter, 100 m world record holder", "bn": "দৌড়বিদ, ১০০ মিটারের বিশ্বরেকর্ডধারী"}, "text": {"en": "I don't think limits.", "bn": "আমি সীমা নিয়ে ভাবি না।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q158", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Lionel Messi", "bn": "লিওনেল মেসি"}, "role": {"en": "Footballer, 2022 World Cup winner", "bn": "ফুটবলার, ২০২২ বিশ্বকাপজয়ী"}, "text": {"en": "You have to fight to reach your dream. You have to sacrifice and work hard for it.", "bn": "স্বপ্নে পৌঁছাতে লড়তে হয়। এর জন্য ত্যাগ করতে হয়, কঠোর পরিশ্রম করতে হয়।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q159", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Mike Tyson", "bn": "মাইক টাইসন"}, "role": {"en": "Boxer, former undisputed heavyweight champion", "bn": "বক্সার, সাবেক অবিসংবাদিত হেভিওয়েট চ্যাম্পিয়ন"}, "text": {"en": "Everybody has a plan until they get punched in the mouth.", "bn": "মুখে ঘুসি খাওয়ার আগ পর্যন্ত সবারই একটা পরিকল্পনা থাকে।"}, "sourceNote": {"en": "Said to reporters before a 1987 fight; wording varies", "bn": "১৯৮৭ সালের এক লড়াইয়ের আগে সাংবাদিকদের বলা; শব্দ ভিন্ন হতে পারে"}},
  {"id": "q160", "category": "athletes", "confidence": "attributed", "origin": "indian", "author": {"en": "Sachin Tendulkar", "bn": "শচীন টেন্ডুলকার"}, "role": {"en": "Cricketer, 100 international centuries", "bn": "ক্রিকেটার, আন্তর্জাতিক ক্রিকেটে ১০০টি সেঞ্চুরি"}, "text": {"en": "People throw stones at you and you convert them into milestones.", "bn": "মানুষ তোমার দিকে পাথর ছুড়বে, আর তুমি সেগুলোকে মাইলফলকে বদলে দেবে।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q161", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Bobby Fischer", "bn": "ববি ফিশার"}, "role": {"en": "World chess champion, 1972", "bn": "বিশ্ব দাবা চ্যাম্পিয়ন, ১৯৭২"}, "text": {"en": "Chess is life.", "bn": "দাবাই জীবন।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q162", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Bobby Fischer", "bn": "ববি ফিশার"}, "role": {"en": "World chess champion, 1972", "bn": "বিশ্ব দাবা চ্যাম্পিয়ন, ১৯৭২"}, "text": {"en": "I don't believe in psychology. I believe in good moves.", "bn": "আমি মনস্তত্ত্বে বিশ্বাস করি না। আমি বিশ্বাস করি ভালো চালে।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q163", "category": "athletes", "confidence": "attributed", "origin": "european", "author": {"en": "Magnus Carlsen", "bn": "ম্যাগনাস কার্লসেন"}, "role": {"en": "Five-time world chess champion", "bn": "পাঁচবারের বিশ্ব দাবা চ্যাম্পিয়ন"}, "text": {"en": "Some people think that if their opponent plays a beautiful game, it's OK to lose. I don't. You have to be merciless.", "bn": "কেউ কেউ ভাবে প্রতিপক্ষ সুন্দর খেললে হারলেও চলে। আমি তা ভাবি না। তোমাকে নির্মম হতে হবে।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q164", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Babe Ruth", "bn": "বেব রুথ"}, "role": {"en": "Baseball legend", "bn": "বেসবল কিংবদন্তি"}, "text": {"en": "Every strike brings me closer to the next home run.", "bn": "প্রতিটা ব্যর্থ সুইং আমাকে পরের হোম রানের আরও কাছে নিয়ে যায়।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q165", "category": "film", "confidence": "attributed", "origin": "americas", "author": {"en": "Walt Disney", "bn": "ওয়াল্ট ডিজনি"}, "role": {"en": "Animator, founder of Disney", "bn": "অ্যানিমেটর, ডিজনির প্রতিষ্ঠাতা"}, "text": {"en": "The way to get started is to quit talking and begin doing.", "bn": "শুরু করার উপায় হলো কথা বলা থামিয়ে কাজ শুরু করা।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q166", "category": "film", "confidence": "attributed", "origin": "european", "author": {"en": "Charlie Chaplin", "bn": "চার্লি চ্যাপলিন"}, "role": {"en": "Actor and film director", "bn": "অভিনেতা ও চলচ্চিত্র পরিচালক"}, "text": {"en": "Life is a tragedy when seen in close-up, but a comedy in long-shot.", "bn": "কাছ থেকে দেখলে জীবন একটা ট্র্যাজেডি, দূর থেকে দেখলে কমেডি।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q167", "category": "film", "confidence": "attributed", "origin": "americas", "author": {"en": "Steven Spielberg", "bn": "স্টিভেন স্পিলবার্গ"}, "role": {"en": "Film director (Jaws, Jurassic Park)", "bn": "চলচ্চিত্র পরিচালক (জস, জুরাসিক পার্ক)"}, "text": {"en": "I dream for a living.", "bn": "স্বপ্ন দেখাই আমার পেশা।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q168", "category": "film", "confidence": "verified", "origin": "americas", "author": {"en": "James Cameron", "bn": "জেমস ক্যামেরন"}, "role": {"en": "Film director (Titanic, Avatar)", "bn": "চলচ্চিত্র পরিচালক (টাইটানিক, অ্যাভাটার)"}, "text": {"en": "If you set your goals ridiculously high and it's a failure, you will fail above everyone else's success.", "bn": "লক্ষ্য যদি হাস্যকর রকম উঁচুতে রাখো আর ব্যর্থও হও, তবু তোমার ব্যর্থতা অন্যদের সাফল্যের চেয়ে ওপরে থাকবে।"}, "sourceNote": {"en": "TED talk, 2010", "bn": "টেড টক, ২০১০"}},
  {"id": "q169", "category": "film", "confidence": "verified", "origin": "korean", "author": {"en": "Bong Joon-ho", "bn": "বং জুন-হো"}, "role": {"en": "Film director (Parasite)", "bn": "চলচ্চিত্র পরিচালক (প্যারাসাইট)"}, "text": {"en": "Once you overcome the one-inch-tall barrier of subtitles, you will be introduced to so many more amazing films.", "bn": "সাবটাইটেলের এক ইঞ্চি উঁচু দেয়ালটা পার হতে পারলেই তুমি আরও অনেক অসাধারণ সিনেমার দেখা পাবে।"}, "sourceNote": {"en": "Golden Globe Awards speech, 2020", "bn": "গোল্ডেন গ্লোব পুরস্কারের বক্তৃতা, ২০২০"}},
  {"id": "q170", "category": "film", "confidence": "verified", "origin": "americas", "author": {"en": "Martin Scorsese", "bn": "মার্টিন স্করসেজি"}, "role": {"en": "Film director (Taxi Driver, The Irishman)", "bn": "চলচ্চিত্র পরিচালক (ট্যাক্সি ড্রাইভার, দি আইরিশম্যান)"}, "text": {"en": "The most personal is the most creative.", "bn": "যা সবচেয়ে ব্যক্তিগত, সেটাই সবচেয়ে সৃষ্টিশীল।"}, "sourceNote": {"en": "As quoted by Bong Joon-ho, Academy Awards speech, 2020", "bn": "বং জুন-হোর উদ্ধৃতিতে, অস্কার বক্তৃতা, ২০২০"}},
  {"id": "q171", "category": "film", "confidence": "attributed", "origin": "japanese", "author": {"en": "Akira Kurosawa", "bn": "আকিরা কুরোসাওয়া"}, "role": {"en": "Film director (Seven Samurai)", "bn": "চলচ্চিত্র পরিচালক (সেভেন সামুরাই)"}, "text": {"en": "To be an artist means never to avert one's eyes.", "bn": "শিল্পী হওয়া মানে কখনো চোখ ফিরিয়ে না নেওয়া।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q172", "category": "film", "confidence": "verified", "origin": "americas", "author": {"en": "Casey Neistat", "bn": "কেসি নাইস্ট্যাট"}, "role": {"en": "YouTuber and filmmaker", "bn": "ইউটিউবার ও চলচ্চিত্র নির্মাতা"}, "text": {"en": "Do what you can't.", "bn": "যা পারো না, সেটাই করো।"}, "sourceNote": {"en": "Title and message of his 2017 YouTube film", "bn": "২০১৭ সালের তাঁর ইউটিউব ভিডিওর নাম ও মূল বার্তা"}},
  {"id": "q173", "category": "film", "confidence": "attributed", "origin": "americas", "author": {"en": "MrBeast (Jimmy Donaldson)", "bn": "মিস্টারবিস্ট (জিমি ডোনাল্ডসন)"}, "role": {"en": "YouTuber, most-subscribed creator", "bn": "ইউটিউবার, সবচেয়ে বেশি সাবস্ক্রাইবারের ক্রিয়েটর"}, "text": {"en": "Make a hundred videos and improve something every time.", "bn": "একশোটা ভিডিও বানাও, আর প্রতিবার কিছু একটা ভালো করো।"}, "sourceNote": {"en": "Advice he repeats in interviews; wording varies", "bn": "সাক্ষাৎকারে বারবার দেওয়া পরামর্শ; শব্দ ভিন্ন হতে পারে"}},
  {"id": "q174", "category": "film", "confidence": "attributed", "origin": "americas", "author": {"en": "Mark Rober", "bn": "মার্ক রোবার"}, "role": {"en": "Engineer (ex-NASA) and YouTuber", "bn": "প্রকৌশলী (সাবেক নাসা) ও ইউটিউবার"}, "text": {"en": "Focus on the princess, not the pits.", "bn": "খাদের দিকে না তাকিয়ে রাজকন্যার (লক্ষ্যের) দিকে মন দাও।"}, "sourceNote": {"en": "Idea from his TEDx talk “The Super Mario Effect”; wording varies", "bn": "তাঁর টেডএক্স বক্তৃতা “দ্য সুপার মারিও ইফেক্ট” থেকে; শব্দ ভিন্ন হতে পারে"}},
  {"id": "q175", "category": "film", "confidence": "attributed", "origin": "americas", "author": {"en": "Oprah Winfrey", "bn": "অপরাহ উইনফ্রে"}, "role": {"en": "TV host and media founder", "bn": "টিভি উপস্থাপক ও মিডিয়া প্রতিষ্ঠাতা"}, "text": {"en": "Turn your wounds into wisdom.", "bn": "তোমার ক্ষতগুলোকে প্রজ্ঞায় বদলে দাও।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q176", "category": "fun", "confidence": "verified", "origin": "americas", "author": {"en": "Levy Rozman (GothamChess)", "bn": "লেভি রোজম্যান (গথামচেস)"}, "role": {"en": "Chess YouTuber, International Master", "bn": "দাবা ইউটিউবার, ইন্টারন্যাশনাল মাস্টার"}, "text": {"en": "THE ROOOOOK!", "bn": "দ্য রুউউউউক!"}, "sourceNote": {"en": "His famous catchphrase when he sacrifices a rook – an internet meme. Just for fun!", "bn": "নৌকা (রুক) বিসর্জনের সময় তাঁর বিখ্যাত চিৎকার — ইন্টারনেট মিম। শুধু মজার জন্য!"}},
  {"id": "q177", "category": "fun", "confidence": "verified", "origin": "americas", "author": {"en": "Mark Twain", "bn": "মার্ক টোয়েন"}, "role": {"en": "Writer and humorist", "bn": "লেখক ও রসসাহিত্যিক"}, "text": {"en": "Never put off till tomorrow what may be done day after tomorrow just as well.", "bn": "যে কাজ পরশুও সমান ভালোভাবে করা যায়, সেটা কখনো কালকের জন্য ফেলে রেখো না।"}, "sourceNote": {"en": "“The Late Benjamin Franklin”, 1870", "bn": "“দ্য লেট বেঞ্জামিন ফ্র্যাংকলিন”, ১৮৭০"}},
  {"id": "q178", "category": "fun", "confidence": "verified", "origin": "european", "author": {"en": "Oscar Wilde", "bn": "অস্কার ওয়াইল্ড"}, "role": {"en": "Playwright and poet", "bn": "নাট্যকার ও কবি"}, "text": {"en": "I can resist everything except temptation.", "bn": "আমি সবকিছুই ঠেকাতে পারি, শুধু লোভ ছাড়া।"}, "sourceNote": {"en": "Lady Windermere's Fan, 1892", "bn": "লেডি উইন্ডারমেয়ার্স ফ্যান, ১৮৯২"}},
  {"id": "q179", "category": "science", "confidence": "attributed", "origin": "european", "author": {"en": "Albert Einstein", "bn": "আলবার্ট আইনস্টাইন"}, "role": {"en": "Physicist, Nobel laureate", "bn": "পদার্থবিদ, নোবেলজয়ী"}, "text": {"en": "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.", "bn": "দুটো জিনিস অসীম: মহাবিশ্ব আর মানুষের বোকামি; আর মহাবিশ্বের ব্যাপারে আমি নিশ্চিত নই।"}, "sourceNote": {"en": "Very popular, but no source from Einstein has been found", "bn": "খুবই প্রচলিত, কিন্তু আইনস্টাইনের লেখায় এর উৎস পাওয়া যায়নি"}},
  {"id": "q180", "category": "film", "confidence": "verified", "origin": "americas", "author": {"en": "Arnold Schwarzenegger", "bn": "আর্নল্ড শোয়ার্জনেগার"}, "role": {"en": "Actor, bodybuilder, former governor", "bn": "অভিনেতা, বডিবিল্ডার, সাবেক গভর্নর"}, "text": {"en": "I'll be back.", "bn": "আমি ফিরে আসব।"}, "sourceNote": {"en": "As the Terminator, The Terminator (1984)", "bn": "দ্য টার্মিনেটর (১৯৮৪) ছবিতে টার্মিনেটর চরিত্রে"}},
  {"id": "q181", "category": "science", "confidence": "attributed", "origin": "european", "author": {"en": "Galileo Galilei", "bn": "গ্যালিলিও গ্যালিলি"}, "role": {"en": "Astronomer and physicist", "bn": "জ্যোতির্বিদ ও পদার্থবিদ"}, "text": {"en": "And yet it moves.", "bn": "তবুও পৃথিবী ঘোরে।"}, "sourceNote": {"en": "A legend: first written down over 100 years after his death", "bn": "কিংবদন্তি: তাঁর মৃত্যুর ১০০ বছরেরও পরে প্রথম লেখা হয়"}},
  {"id": "q182", "category": "science", "confidence": "verified", "origin": "european", "author": {"en": "Stephen Hawking", "bn": "স্টিফেন হকিং"}, "role": {"en": "Theoretical physicist", "bn": "তাত্ত্বিক পদার্থবিদ"}, "text": {"en": "Look up at the stars and not down at your feet.", "bn": "পায়ের দিকে নয়, ওপরে তারাদের দিকে তাকাও।"}, "sourceNote": {"en": "London 2012 Paralympics opening ceremony", "bn": "লন্ডন ২০১২ প্যারালিম্পিকের উদ্বোধনী অনুষ্ঠান"}},
  {"id": "q183", "category": "science", "confidence": "attributed", "origin": "americas", "author": {"en": "Grace Hopper", "bn": "গ্রেস হপার"}, "role": {"en": "Computer scientist, US Navy rear admiral", "bn": "কম্পিউটার বিজ্ঞানী, মার্কিন নৌবাহিনীর রিয়ার অ্যাডমিরাল"}, "text": {"en": "It's easier to ask forgiveness than it is to get permission.", "bn": "অনুমতি পাওয়ার চেয়ে ক্ষমা চাওয়া সহজ।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q184", "category": "business", "confidence": "attributed", "origin": "chinese", "author": {"en": "Jack Ma", "bn": "জ্যাক মা"}, "role": {"en": "Founder of Alibaba", "bn": "আলিবাবার প্রতিষ্ঠাতা"}, "text": {"en": "Today is hard, tomorrow will be worse, but the day after tomorrow will be sunshine.", "bn": "আজ কঠিন, কাল আরও খারাপ হবে, কিন্তু পরশু রোদ উঠবে।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q185", "category": "business", "confidence": "attributed", "origin": "americas", "author": {"en": "Henry Ford", "bn": "হেনরি ফোর্ড"}, "role": {"en": "Founder of Ford Motor Company", "bn": "ফোর্ড মোটর কোম্পানির প্রতিষ্ঠাতা"}, "text": {"en": "Whether you think you can, or you think you can't – you're right.", "bn": "তুমি পারবে ভাবো বা পারবে না ভাবো — দুই ক্ষেত্রেই তুমি ঠিক।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q186", "category": "business", "confidence": "verified", "origin": "americas", "author": {"en": "Mark Zuckerberg", "bn": "মার্ক জাকারবার্গ"}, "role": {"en": "Founder of Facebook (Meta)", "bn": "ফেসবুক (মেটা)-এর প্রতিষ্ঠাতা"}, "text": {"en": "Move fast and break things.", "bn": "দ্রুত এগোও, ভাঙতে ভয় পেয়ো না।"}, "sourceNote": {"en": "Facebook's early motto for its engineers", "bn": "ফেসবুকের প্রকৌশলীদের জন্য শুরুর দিকের মূলমন্ত্র"}},
  {"id": "q187", "category": "writers", "confidence": "verified", "origin": "european", "author": {"en": "J. K. Rowling", "bn": "জে. কে. রোলিং"}, "role": {"en": "Author of Harry Potter", "bn": "হ্যারি পটারের লেখক"}, "text": {"en": "It is impossible to live without failing at something, unless you live so cautiously that you might as well not have lived at all.", "bn": "কোনো কিছুতে ব্যর্থ না হয়ে বাঁচা অসম্ভব — যদি না তুমি এত সাবধানে বাঁচো যে আসলে বাঁচাই হয় না।"}, "sourceNote": {"en": "Harvard commencement speech, 2008", "bn": "হার্ভার্ড সমাবর্তন বক্তৃতা, ২০০৮"}},
  {"id": "q188", "category": "writers", "confidence": "verified", "origin": "southasia", "author": {"en": "Malala Yousafzai", "bn": "মালালা ইউসুফজাই"}, "role": {"en": "Education activist, Nobel Peace Prize", "bn": "শিক্ষা আন্দোলনকর্মী, শান্তিতে নোবেলজয়ী"}, "text": {"en": "One child, one teacher, one book, one pen can change the world.", "bn": "একটি শিশু, একজন শিক্ষক, একটি বই আর একটি কলম পৃথিবী বদলে দিতে পারে।"}, "sourceNote": {"en": "Speech at the United Nations, 12 July 2013", "bn": "জাতিসংঘে বক্তৃতা, ১২ জুলাই ২০১৩"}},
  {"id": "q189", "category": "writers", "confidence": "attributed", "origin": "americas", "author": {"en": "Maya Angelou", "bn": "মায়া অ্যাঞ্জেলো"}, "role": {"en": "Poet and memoirist", "bn": "কবি ও আত্মজীবনীকার"}, "text": {"en": "We may encounter many defeats but we must not be defeated.", "bn": "আমরা অনেক হারের মুখোমুখি হতে পারি, কিন্তু নিজেরা হেরে গেলে চলবে না।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  // ---- v7 additions ----
  {"id": "q190", "category": "science", "confidence": "verified", "origin": "european", "author": {"en": "Ada Lovelace", "bn": "অ্যাডা লাভলেস"}, "role": {"en": "Mathematician, first computer programmer", "bn": "গণিতবিদ, প্রথম কম্পিউটার প্রোগ্রামার"}, "text": {"en": "The Analytical Engine weaves algebraical patterns just as the Jacquard loom weaves flowers and leaves.", "bn": "জ্যাকার্ড তাঁত যেমন ফুল আর পাতা বোনে, অ্যানালিটিক্যাল ইঞ্জিন তেমনি বীজগণিতের নকশা বোনে।"}, "sourceNote": {"en": "Notes on Menabrea's paper, 1843", "bn": "মেনাব্রেয়ার প্রবন্ধের ওপর তাঁর নোট, ১৮৪৩"}},
  {"id": "q191", "category": "science", "confidence": "verified", "origin": "european", "author": {"en": "Alan Turing", "bn": "অ্যালান টুরিং"}, "role": {"en": "Mathematician, father of computer science", "bn": "গণিতবিদ, কম্পিউটার বিজ্ঞানের জনক"}, "text": {"en": "We can only see a short distance ahead, but we can see plenty there that needs to be done.", "bn": "আমরা সামনে অল্প দূর পর্যন্তই দেখতে পাই, কিন্তু সেখানেই করার মতো অনেক কাজ দেখি।"}, "sourceNote": {"en": "“Computing Machinery and Intelligence”, 1950", "bn": "“কম্পিউটিং মেশিনারি অ্যান্ড ইন্টেলিজেন্স”, ১৯৫০"}},
  {"id": "q192", "category": "science", "confidence": "verified", "origin": "americas", "author": {"en": "Neil deGrasse Tyson", "bn": "নিল ডিগ্র্যাস টাইসন"}, "role": {"en": "Astrophysicist and science communicator", "bn": "জ্যোতির্পদার্থবিদ ও বিজ্ঞান প্রচারক"}, "text": {"en": "The good thing about science is that it's true whether or not you believe in it.", "bn": "বিজ্ঞানের ভালো দিক হলো, তুমি বিশ্বাস করো বা না করো, এটা সত্যই থাকে।"}, "sourceNote": {"en": "Real Time with Bill Maher, 2011", "bn": "রিয়েল টাইম উইথ বিল মার টিভি অনুষ্ঠান, ২০১১"}},
  {"id": "q193", "category": "science", "confidence": "verified", "origin": "americas", "author": {"en": "Isaac Asimov", "bn": "আইজ্যাক আসিমভ"}, "role": {"en": "Biochemist and science-fiction writer", "bn": "জৈব রসায়নবিদ ও কল্পবিজ্ঞান লেখক"}, "text": {"en": "The saddest aspect of life right now is that science gathers knowledge faster than society gathers wisdom.", "bn": "এখনকার জীবনের সবচেয়ে দুঃখের দিক হলো, সমাজ যত দ্রুত প্রজ্ঞা জমায়, বিজ্ঞান তার চেয়ে দ্রুত জ্ঞান জমায়।"}, "sourceNote": {"en": "Isaac Asimov's Book of Science and Nature Quotations, 1988", "bn": "আইজ্যাক আসিমভের বিজ্ঞান ও প্রকৃতি উদ্ধৃতি গ্রন্থ, ১৯৮৮"}},
  {"id": "q194", "category": "science", "confidence": "attributed", "origin": "european", "author": {"en": "Jane Goodall", "bn": "জেন গুডঅল"}, "role": {"en": "Primatologist, studied chimpanzees", "bn": "প্রাইমেট বিজ্ঞানী, শিম্পাঞ্জি নিয়ে গবেষক"}, "text": {"en": "What you do makes a difference, and you have to decide what kind of difference you want to make.", "bn": "তুমি যা করো তাতে পার্থক্য তৈরি হয়; তোমাকেই ঠিক করতে হবে কেমন পার্থক্য তৈরি করতে চাও।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q195", "category": "writers", "confidence": "verified", "origin": "european", "author": {"en": "George Orwell", "bn": "জর্জ অরওয়েল"}, "role": {"en": "Writer (1984, Animal Farm)", "bn": "লেখক (১৯৮৪, অ্যানিমেল ফার্ম)"}, "text": {"en": "If liberty means anything at all, it means the right to tell people what they do not want to hear.", "bn": "স্বাধীনতার যদি কোনো মানে থাকে, তা হলো মানুষ যা শুনতে চায় না তা বলার অধিকার।"}, "sourceNote": {"en": "Proposed preface to Animal Farm, 1945", "bn": "অ্যানিমেল ফার্মের প্রস্তাবিত ভূমিকা, ১৯৪৫"}},
  {"id": "q196", "category": "writers", "confidence": "verified", "origin": "americas", "author": {"en": "Ernest Hemingway", "bn": "আর্নেস্ট হেমিংওয়ে"}, "role": {"en": "Novelist, Nobel laureate", "bn": "ঔপন্যাসিক, নোবেলজয়ী"}, "text": {"en": "The world breaks everyone and afterward many are strong at the broken places.", "bn": "পৃথিবী সবাইকে ভাঙে, আর পরে অনেকেই সেই ভাঙা জায়গাতেই শক্ত হয়ে ওঠে।"}, "sourceNote": {"en": "A Farewell to Arms, 1929", "bn": "আ ফেয়ারওয়েল টু আর্মস, ১৯২৯"}},
  {"id": "q197", "category": "writers", "confidence": "verified", "origin": "european", "author": {"en": "Antoine de Saint-Exupéry", "bn": "আঁতোয়ান দ্য স্যাঁৎ-এক্সুপেরি"}, "role": {"en": "Writer and pilot (The Little Prince)", "bn": "লেখক ও বৈমানিক (দ্য লিটল প্রিন্স)"}, "text": {"en": "It is only with the heart that one can see rightly; what is essential is invisible to the eye.", "bn": "শুধু হৃদয় দিয়েই ঠিকভাবে দেখা যায়; যা আসল, তা চোখে দেখা যায় না।"}, "sourceNote": {"en": "The Little Prince, 1943", "bn": "দ্য লিটল প্রিন্স, ১৯৪৩"}},
  {"id": "q198", "category": "writers", "confidence": "verified", "origin": "european", "author": {"en": "Fyodor Dostoevsky", "bn": "ফিওদর দস্তয়েভস্কি"}, "role": {"en": "Novelist (Crime and Punishment)", "bn": "ঔপন্যাসিক (ক্রাইম অ্যান্ড পানিশমেন্ট)"}, "text": {"en": "Above all, don't lie to yourself.", "bn": "সবার আগে, নিজের কাছে মিথ্যা বোলো না।"}, "sourceNote": {"en": "The Brothers Karamazov, 1880", "bn": "দ্য ব্রাদার্স কারামাজভ, ১৮৮০"}},
  {"id": "q199", "category": "writers", "confidence": "verified", "origin": "european", "author": {"en": "Franz Kafka", "bn": "ফ্রানৎস কাফকা"}, "role": {"en": "Writer (The Metamorphosis)", "bn": "লেখক (দ্য মেটামরফোসিস)"}, "text": {"en": "A book must be the axe for the frozen sea within us.", "bn": "একটা বই হতে হবে আমাদের ভেতরের জমাট সাগর ভাঙার কুড়াল।"}, "sourceNote": {"en": "Letter to Oskar Pollak, 1904", "bn": "অস্কার পোলাককে লেখা চিঠি, ১৯০৪"}},
  {"id": "q200", "category": "writers", "confidence": "verified", "origin": "levant", "author": {"en": "Kahlil Gibran", "bn": "খলিল জিবরান"}, "role": {"en": "Poet and painter (The Prophet)", "bn": "কবি ও চিত্রশিল্পী (দ্য প্রফেট)"}, "text": {"en": "Work is love made visible.", "bn": "কাজ হলো চোখে দেখা যায় এমন ভালোবাসা।"}, "sourceNote": {"en": "The Prophet, 1923", "bn": "দ্য প্রফেট, ১৯২৩"}},
  {"id": "q201", "category": "writers", "confidence": "verified", "origin": "americas", "author": {"en": "Toni Morrison", "bn": "টনি মরিসন"}, "role": {"en": "Novelist, Nobel laureate", "bn": "ঔপন্যাসিক, নোবেলজয়ী"}, "text": {"en": "If there's a book that you want to read, but it hasn't been written yet, then you must write it.", "bn": "যে বই তুমি পড়তে চাও তা যদি এখনো লেখা না হয়ে থাকে, তবে সেটা তোমাকেই লিখতে হবে।"}, "sourceNote": {"en": "Speech to the Ohio Arts Council, 1981", "bn": "ওহাইও আর্টস কাউন্সিলে বক্তৃতা, ১৯৮১"}},
  {"id": "q202", "category":"philosophy", "confidence": "verified", "origin": "european", "author": {"en": "Albert Camus", "bn": "আলবেয়ার কামু"}, "role": {"en": "Writer and philosopher, Nobel laureate", "bn": "লেখক ও দার্শনিক, নোবেলজয়ী"}, "text": {"en": "In the depths of winter, I finally learned that within me there lay an invincible summer.", "bn": "শীতের গভীরে এসে অবশেষে বুঝলাম, আমার ভেতরে আছে এক অজেয় গ্রীষ্ম।"}, "sourceNote": {"en": "“Return to Tipasa”, 1952", "bn": "“রিটার্ন টু টিপাসা”, ১৯৫২"}},
  {"id": "q203", "category": "writers", "confidence": "verified", "origin": "european", "author": {"en": "Viktor Frankl", "bn": "ভিক্টর ফ্রাঙ্কল"}, "role": {"en": "Psychiatrist, Holocaust survivor", "bn": "মনোরোগ বিশেষজ্ঞ, হলোকাস্ট থেকে বেঁচে ফেরা"}, "text": {"en": "Everything can be taken from a man but one thing: the last of the human freedoms – to choose one's attitude in any given set of circumstances.", "bn": "মানুষের কাছ থেকে সব কেড়ে নেওয়া যায়, শুধু একটা জিনিস ছাড়া: যেকোনো অবস্থায় নিজের মনোভাব বেছে নেওয়ার শেষ স্বাধীনতা।"}, "sourceNote": {"en": "Man's Search for Meaning, 1946", "bn": "ম্যানস সার্চ ফর মিনিং, ১৯৪৬"}},
  {"id": "q204", "category": "rulers", "confidence": "verified", "origin": "americas", "author": {"en": "Franklin D. Roosevelt", "bn": "ফ্র্যাংকলিন ডি. রুজভেল্ট"}, "role": {"en": "32nd US President", "bn": "যুক্তরাষ্ট্রের ৩২তম প্রেসিডেন্ট"}, "text": {"en": "The only thing we have to fear is fear itself.", "bn": "আমাদের ভয় পাওয়ার মতো একমাত্র জিনিস হলো ভয় নিজেই।"}, "sourceNote": {"en": "First inaugural address, 1933", "bn": "প্রথম শপথ ভাষণ, ১৯৩৩"}},
  {"id": "q205", "category": "rulers", "confidence": "verified", "origin": "americas", "author": {"en": "John F. Kennedy", "bn": "জন এফ. কেনেডি"}, "role": {"en": "35th US President", "bn": "যুক্তরাষ্ট্রের ৩৫তম প্রেসিডেন্ট"}, "text": {"en": "Ask not what your country can do for you – ask what you can do for your country.", "bn": "দেশ তোমার জন্য কী করতে পারে তা জিজ্ঞেস কোরো না — জিজ্ঞেস করো তুমি দেশের জন্য কী করতে পারো।"}, "sourceNote": {"en": "Inaugural address, 1961", "bn": "শপথ ভাষণ, ১৯৬১"}},
  {"id": "q206", "category": "rulers", "confidence": "attributed", "origin": "european", "author": {"en": "Napoleon Bonaparte", "bn": "নেপোলিয়ন বোনাপার্ট"}, "role": {"en": "Emperor of the French", "bn": "ফরাসি সম্রাট"}, "text": {"en": "Impossible is a word to be found only in the dictionary of fools.", "bn": "‘অসম্ভব’ শব্দটা শুধু বোকাদের অভিধানেই পাওয়া যায়।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q207", "category": "rulers", "confidence": "verified", "origin": "turkish", "author": {"en": "Mustafa Kemal Atatürk", "bn": "মুস্তফা কামাল আতাতুর্ক"}, "role": {"en": "Founder of modern Turkey", "bn": "আধুনিক তুরস্কের প্রতিষ্ঠাতা"}, "text": {"en": "Peace at home, peace in the world.", "bn": "ঘরে শান্তি, বিশ্বে শান্তি।"}, "sourceNote": {"en": "His foreign-policy motto, 1931", "bn": "তাঁর পররাষ্ট্রনীতির মূলমন্ত্র, ১৯৩১"}},
  {"id": "q208", "category": "rulers", "confidence": "attributed", "origin": "indian", "author": {"en": "Tipu Sultan", "bn": "টিপু সুলতান"}, "role": {"en": "Ruler of Mysore, the “Tiger of Mysore”", "bn": "মহীশূরের শাসক, “মহীশূরের বাঘ”"}, "text": {"en": "It is better to live one day as a tiger than a thousand years as a sheep.", "bn": "ভেড়ার মতো হাজার বছর বাঁচার চেয়ে বাঘের মতো এক দিন বাঁচা ভালো।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q209", "category": "rulers", "confidence": "verified", "origin": "bengali", "author": {"en": "Netaji Subhas Chandra Bose", "bn": "নেতাজি সুভাষচন্দ্র বসু"}, "role": {"en": "Freedom fighter, leader of the Indian National Army", "bn": "স্বাধীনতা সংগ্রামী, আজাদ হিন্দ ফৌজের নেতা"}, "text": {"en": "Give me blood, and I will give you freedom!", "bn": "তোমরা আমাকে রক্ত দাও, আমি তোমাদের স্বাধীনতা দেব!"}, "sourceNote": {"en": "Speech in Burma, 4 July 1944", "bn": "বার্মায় ভাষণ, ৪ জুলাই ১৯৪৪"}},
  {"id": "q210", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Jesse Owens", "bn": "জেসি ওয়েন্স"}, "role": {"en": "Sprinter, four Olympic golds in 1936", "bn": "দৌড়বিদ, ১৯৩৬ অলিম্পিকে চারটি সোনা"}, "text": {"en": "We all have dreams. But in order to make dreams come into reality, it takes an awful lot of determination, dedication, self-discipline, and effort.", "bn": "আমাদের সবার স্বপ্ন আছে। কিন্তু স্বপ্নকে সত্যি করতে লাগে প্রচুর দৃঢ়তা, নিষ্ঠা, আত্মনিয়ন্ত্রণ আর চেষ্টা।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q211", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Simone Biles", "bn": "সিমোন বাইলস"}, "role": {"en": "Gymnast, most decorated in history", "bn": "জিমন্যাস্ট, ইতিহাসে সবচেয়ে বেশি পদকজয়ী"}, "text": {"en": "I'm not the next Usain Bolt or Michael Phelps. I'm the first Simone Biles.", "bn": "আমি পরের উসাইন বোল্ট বা মাইকেল ফেলপস নই। আমি প্রথম সিমোন বাইলস।"}, "sourceNote": {"en": "Said during the 2016 Rio Olympics; wording varies", "bn": "২০১৬ রিও অলিম্পিকের সময় বলা; শব্দ ভিন্ন হতে পারে"}},
  {"id": "q212", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Bruce Lee", "bn": "ব্রুস লি"}, "role": {"en": "Martial artist and actor", "bn": "মার্শাল আর্টিস্ট ও অভিনেতা"}, "text": {"en": "I fear not the man who has practiced 10,000 kicks once, but I fear the man who has practiced one kick 10,000 times.", "bn": "যে ১০,০০০ রকম লাথি একবার করে অনুশীলন করেছে, তাকে আমি ভয় পাই না; ভয় পাই তাকে, যে একটা লাথি ১০,০০০ বার অনুশীলন করেছে।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q213", "category": "film", "confidence": "verified", "origin": "americas", "author": {"en": "Stan Lee", "bn": "স্ট্যান লি"}, "role": {"en": "Comic writer, co-creator of Spider-Man", "bn": "কমিকস লেখক, স্পাইডার-ম্যানের সহস্রষ্টা"}, "text": {"en": "With great power there must also come great responsibility.", "bn": "বড় ক্ষমতার সাথে বড় দায়িত্বও আসতে হবে।"}, "sourceNote": {"en": "Amazing Fantasy #15, 1962", "bn": "অ্যামেজিং ফ্যান্টাসি #১৫, ১৯৬২"}},
  {"id": "q214", "category": "film", "confidence": "verified", "origin": "americas", "author": {"en": "Fred Rogers", "bn": "ফ্রেড রজার্স"}, "role": {"en": "TV host (Mister Rogers' Neighborhood)", "bn": "টিভি উপস্থাপক (মিস্টার রজার্স নেইবারহুড)"}, "text": {"en": "Look for the helpers. You will always find people who are helping.", "bn": "সাহায্যকারীদের খোঁজো। সবসময়ই এমন মানুষ পাবে যারা সাহায্য করছে।"}, "sourceNote": {"en": "Mister Rogers Talks with Parents, 1983 (advice from his mother)", "bn": "মিস্টার রজার্স টকস উইথ প্যারেন্টস, ১৯৮৩ (তাঁর মায়ের পরামর্শ)"}},
  {"id": "q215", "category": "film", "confidence": "verified", "origin": "americas", "author": {"en": "Jim Carrey", "bn": "জিম ক্যারি"}, "role": {"en": "Actor and comedian", "bn": "অভিনেতা ও কৌতুকশিল্পী"}, "text": {"en": "You can fail at what you don't want, so you might as well take a chance on doing what you love.", "bn": "যা চাও না তাতেও তুমি ব্যর্থ হতে পারো, তাই যা ভালোবাসো সেটা করার ঝুঁকিই নাও।"}, "sourceNote": {"en": "Maharishi University commencement speech, 2014", "bn": "মহর্ষি ইউনিভার্সিটির সমাবর্তন বক্তৃতা, ২০১৪"}},
  {"id": "q216", "category": "film", "confidence": "attributed", "origin": "americas", "author": {"en": "Denzel Washington", "bn": "ডেনজেল ওয়াশিংটন"}, "role": {"en": "Actor and director", "bn": "অভিনেতা ও পরিচালক"}, "text": {"en": "Ease is a greater threat to progress than hardship.", "bn": "কষ্টের চেয়ে আরাম উন্নতির জন্য বড় হুমকি।"}, "sourceNote": {"en": "Commencement speech; wording varies", "bn": "সমাবর্তন বক্তৃতা; শব্দ ভিন্ন হতে পারে"}},
  {"id": "q217", "category": "fun", "confidence": "verified", "origin": "americas", "author": {"en": "Yogi Berra", "bn": "ইয়োগি বেরা"}, "role": {"en": "Baseball player and coach", "bn": "বেসবল খেলোয়াড় ও কোচ"}, "text": {"en": "It ain't over till it's over.", "bn": "শেষ না হওয়া পর্যন্ত শেষ নয়।"}, "sourceNote": {"en": "Said about the 1973 pennant race", "bn": "১৯৭৩ সালের লিগ প্রতিযোগিতা নিয়ে বলা"}},
  {"id": "q218", "category": "fun", "confidence": "attributed", "origin": "americas", "author": {"en": "Groucho Marx", "bn": "গ্রুচো মার্ক্স"}, "role": {"en": "Comedian and actor", "bn": "কৌতুকশিল্পী ও অভিনেতা"}, "text": {"en": "I refuse to join any club that would have me as a member.", "bn": "যে ক্লাব আমাকে সদস্য করতে রাজি, সেই ক্লাবে আমি যোগ দিতে রাজি নই।"}, "sourceNote": {"en": "From a story in his memoir Groucho and Me, 1959", "bn": "তাঁর স্মৃতিকথা গ্রুচো অ্যান্ড মি (১৯৫৯)-এর এক গল্প থেকে"}},
  {"id": "q219", "category": "fun", "confidence": "verified", "origin": "americas", "author": {"en": "Mark Twain", "bn": "মার্ক টোয়েন"}, "role": {"en": "Writer and humorist", "bn": "লেখক ও রসসাহিত্যিক"}, "text": {"en": "The report of my death was an exaggeration.", "bn": "আমার মৃত্যুর খবরটা একটু বাড়িয়ে বলা হয়েছিল।"}, "sourceNote": {"en": "New York Journal, 1897", "bn": "নিউ ইয়র্ক জার্নাল, ১৮৯৭"}},
  {"id": "q220", "category": "fun", "confidence": "attributed", "origin": "european", "author": {"en": "Oscar Wilde", "bn": "অস্কার ওয়াইল্ড"}, "role": {"en": "Playwright and poet", "bn": "নাট্যকার ও কবি"}, "text": {"en": "Always forgive your enemies; nothing annoys them so much.", "bn": "শত্রুদের সবসময় ক্ষমা করে দিও; এর চেয়ে বেশি আর কিছুতে তারা বিরক্ত হয় না।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q221", "category": "fun", "confidence": "verified", "origin": "european", "author": {"en": "Douglas Adams", "bn": "ডগলাস অ্যাডামস"}, "role": {"en": "Writer (The Hitchhiker's Guide to the Galaxy)", "bn": "লেখক (দ্য হিচহাইকার্স গাইড টু দ্য গ্যালাক্সি)"}, "text": {"en": "The Answer to the Great Question… of Life, the Universe and Everything… is… Forty-two.", "bn": "জীবন, মহাবিশ্ব আর সবকিছুর মহাপ্রশ্নের উত্তর হলো… বিয়াল্লিশ।"}, "sourceNote": {"en": "The Hitchhiker's Guide to the Galaxy, 1979", "bn": "দ্য হিচহাইকার্স গাইড টু দ্য গ্যালাক্সি, ১৯৭৯"}},
  {"id": "q222", "category": "business", "confidence": "verified", "origin": "european", "author": {"en": "Richard Branson", "bn": "রিচার্ড ব্র্যানসন"}, "role": {"en": "Founder of Virgin Group", "bn": "ভার্জিন গ্রুপের প্রতিষ্ঠাতা"}, "text": {"en": "Screw it, let's do it.", "bn": "ধুর, চলো করেই ফেলি।"}, "sourceNote": {"en": "Title of his 2006 book", "bn": "তাঁর ২০০৬ সালের বইয়ের নাম"}},
  {"id": "q223", "category": "business", "confidence": "verified", "origin": "bengali", "author": {"en": "Muhammad Yunus", "bn": "মুহাম্মদ ইউনূস"}, "role": {"en": "Founder of Grameen Bank, Nobel Peace Prize", "bn": "গ্রামীণ ব্যাংকের প্রতিষ্ঠাতা, শান্তিতে নোবেলজয়ী"}, "text": {"en": "In a poverty-free world, the only place you would be able to see poverty is in the poverty museums.", "bn": "দারিদ্র্যমুক্ত পৃথিবীতে দারিদ্র্য দেখার একমাত্র জায়গা হবে দারিদ্র্য জাদুঘর।"}, "sourceNote": {"en": "Nobel Peace Prize lecture, 2006", "bn": "নোবেল শান্তি পুরস্কার বক্তৃতা, ২০০৬"}},
  {"id": "q224", "category": "business", "confidence": "verified", "origin": "indian", "author": {"en": "Satya Nadella", "bn": "সত্য নাদেলা"}, "role": {"en": "CEO of Microsoft", "bn": "মাইক্রোসফটের প্রধান নির্বাহী"}, "text": {"en": "Our industry does not respect tradition – it only respects innovation.", "bn": "আমাদের শিল্প ঐতিহ্যকে সম্মান করে না — শুধু উদ্ভাবনকে সম্মান করে।"}, "sourceNote": {"en": "First email to Microsoft employees as CEO, 2014", "bn": "সিইও হিসেবে মাইক্রোসফট কর্মীদের প্রথম ইমেইল, ২০১৪"}},
  // ---- v8 additions ----
  {"id": "q225", "category": "science", "confidence": "verified", "origin": "european", "author": {"en": "Galileo Galilei", "bn": "গ্যালিলিও গ্যালিলি"}, "role": {"en": "Astronomer and physicist", "bn": "জ্যোতির্বিদ ও পদার্থবিদ"}, "text": {"en": "Philosophy is written in this grand book – I mean the universe – which stands continually open to our gaze.", "bn": "দর্শন লেখা আছে এক বিশাল বইয়ে — মানে এই মহাবিশ্বে — যা সবসময় আমাদের চোখের সামনে খোলা।"}, "sourceNote": {"en": "The Assayer, 1623", "bn": "দ্য অ্যাসেয়ার, ১৬২৩"}},
  {"id": "q226", "category": "science", "confidence": "verified", "origin": "european", "author": {"en": "Max Planck", "bn": "মাক্স প্লাঙ্ক"}, "role": {"en": "Physicist, father of quantum theory", "bn": "পদার্থবিদ, কোয়ান্টাম তত্ত্বের জনক"}, "text": {"en": "A new scientific truth does not triumph by convincing its opponents, but rather because its opponents eventually die, and a new generation grows up that is familiar with it.", "bn": "নতুন বৈজ্ঞানিক সত্য বিরোধীদের বুঝিয়ে জেতে না; জেতে কারণ বিরোধীরা একসময় চলে যায়, আর নতুন প্রজন্ম সেটা জেনেই বড় হয়।"}, "sourceNote": {"en": "Scientific Autobiography, 1950", "bn": "সায়েন্টিফিক অটোবায়োগ্রাফি, ১৯৫০"}},
  {"id": "q227", "category": "science", "confidence": "verified", "origin": "european", "author": {"en": "Michael Faraday", "bn": "মাইকেল ফ্যারাডে"}, "role": {"en": "Physicist and chemist, pioneer of electricity", "bn": "পদার্থবিদ ও রসায়নবিদ, বিদ্যুৎ গবেষণার পথিকৃৎ"}, "text": {"en": "Nothing is too wonderful to be true, if it be consistent with the laws of nature.", "bn": "প্রকৃতির নিয়মের সাথে মিললে কোনো কিছুই সত্য হওয়ার পক্ষে অতিরিক্ত আশ্চর্য নয়।"}, "sourceNote": {"en": "Laboratory notebook, 1849", "bn": "গবেষণাগারের নোটবুক, ১৮৪৯"}},
  {"id": "q228", "category": "science", "confidence": "verified", "origin": "european", "author": {"en": "Rosalind Franklin", "bn": "রোজালিন্ড ফ্র্যাঙ্কলিন"}, "role": {"en": "Chemist, X-ray image of DNA", "bn": "রসায়নবিদ, ডিএনএর এক্স-রে ছবি তুলেছিলেন"}, "text": {"en": "Science and everyday life cannot and should not be separated.", "bn": "বিজ্ঞান আর দৈনন্দিন জীবনকে আলাদা করা যায় না, আর করা উচিতও না।"}, "sourceNote": {"en": "Letter to her father, around 1940", "bn": "বাবাকে লেখা চিঠি, আনুমানিক ১৯৪০"}},
  {"id": "q229", "category": "science", "confidence": "attributed", "origin": "americas", "author": {"en": "Katherine Johnson", "bn": "ক্যাথরিন জনসন"}, "role": {"en": "NASA mathematician", "bn": "নাসার গণিতবিদ"}, "text": {"en": "Like what you do, and then you will do your best.", "bn": "যা করো তা ভালোবাসো, তাহলেই তোমার সেরাটা করতে পারবে।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q230", "category": "writers", "confidence": "attributed", "origin": "arabic", "author": {"en": "Ibn Battuta", "bn": "ইবনে বতুতা"}, "role": {"en": "Traveller and explorer", "bn": "পর্যটক ও অভিযাত্রী"}, "text": {"en": "Travelling – it leaves you speechless, then turns you into a storyteller.", "bn": "ভ্রমণ — প্রথমে তোমাকে নির্বাক করে দেয়, তারপর বানিয়ে দেয় গল্পকার।"}, "sourceNote": {"en": "Very popular, but not found in his travel book (Rihla)", "bn": "খুব প্রচলিত, কিন্তু তাঁর ভ্রমণগ্রন্থে (রিহলা) পাওয়া যায় না"}},
  {"id": "q231", "category": "writers", "confidence": "attributed", "origin": "persian", "author": {"en": "Rumi", "bn": "রুমি"}, "role": {"en": "Persian poet and Sufi mystic", "bn": "ফারসি কবি ও সুফি সাধক"}, "text": {"en": "Raise your words, not voice. It is rain that grows flowers, not thunder.", "bn": "গলা নয়, কথার মান উঁচু করো। ফুল ফোটায় বৃষ্টি, বজ্র নয়।"}, "sourceNote": {"en": "Popular modern wording; not found in his known works", "bn": "প্রচলিত আধুনিক রূপ; তাঁর পরিচিত লেখায় পাওয়া যায় না"}},
  {"id": "q232", "category": "writers", "confidence": "attributed", "origin": "bengali", "author": {"en": "Rabindranath Tagore", "bn": "রবীন্দ্রনাথ ঠাকুর"}, "role": {"en": "Poet, Nobel laureate", "bn": "কবি, নোবেলজয়ী"}, "text": {"en": "You can't cross the sea merely by standing and staring at the water.", "bn": "শুধু দাঁড়িয়ে জলের দিকে তাকিয়ে থেকে সাগর পার হওয়া যায় না।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q233", "category": "writers", "confidence": "verified", "origin": "americas", "author": {"en": "Henry David Thoreau", "bn": "হেনরি ডেভিড থরো"}, "role": {"en": "Writer and naturalist", "bn": "লেখক ও প্রকৃতিবিদ"}, "text": {"en": "If one advances confidently in the direction of his dreams, and endeavors to live the life which he has imagined, he will meet with a success unexpected in common hours.", "bn": "কেউ যদি আত্মবিশ্বাস নিয়ে স্বপ্নের দিকে এগোয়, আর কল্পনার জীবনটা বাঁচার চেষ্টা করে, সে এমন সাফল্য পাবে যা সাধারণ সময়ে আশাও করা যায় না।"}, "sourceNote": {"en": "Walden, 1854", "bn": "ওয়ালডেন, ১৮৫৪"}},
  {"id": "q234", "category": "writers", "confidence": "verified", "origin": "americas", "author": {"en": "Walt Whitman", "bn": "ওয়াল্ট হুইটম্যান"}, "role": {"en": "Poet (Leaves of Grass)", "bn": "কবি (লিভস অব গ্রাস)"}, "text": {"en": "Do I contradict myself? Very well then I contradict myself. (I am large, I contain multitudes.)", "bn": "আমি কি নিজের কথার বিরোধিতা করি? বেশ, তাহলে করি। (আমি বিশাল, আমার ভেতরে বহু মানুষ।)"}, "sourceNote": {"en": "“Song of Myself”, 1855", "bn": "“সং অব মাইসেলফ”, ১৮৫৫"}},
  {"id": "q235", "category": "writers", "confidence": "verified", "origin": "americas", "author": {"en": "Emily Dickinson", "bn": "এমিলি ডিকিনসন"}, "role": {"en": "Poet", "bn": "কবি"}, "text": {"en": "“Hope” is the thing with feathers – that perches in the soul.", "bn": "“আশা” হলো পালকওয়ালা এক জিনিস — যে বসে থাকে আত্মার ডালে।"}, "sourceNote": {"en": "Poem written around 1861", "bn": "আনুমানিক ১৮৬১ সালে লেখা কবিতা"}},
  {"id": "q236", "category": "writers", "confidence": "verified", "origin": "americas", "author": {"en": "Robert Frost", "bn": "রবার্ট ফ্রস্ট"}, "role": {"en": "Poet, four Pulitzer Prizes", "bn": "কবি, চারবার পুলিৎজারজয়ী"}, "text": {"en": "Two roads diverged in a wood, and I – I took the one less traveled by, and that has made all the difference.", "bn": "বনের মধ্যে দুটো পথ দুই দিকে গেল, আর আমি — আমি নিলাম কম মানুষের হাঁটা পথটা, আর তাতেই সব বদলে গেল।"}, "sourceNote": {"en": "“The Road Not Taken”, 1916", "bn": "“দ্য রোড নট টেকেন”, ১৯১৬"}},
  {"id": "q237", "category": "writers", "confidence": "verified", "origin": "european", "author": {"en": "William Shakespeare", "bn": "উইলিয়াম শেক্সপিয়র"}, "role": {"en": "Playwright and poet", "bn": "নাট্যকার ও কবি"}, "text": {"en": "We know what we are, but know not what we may be.", "bn": "আমরা জানি আমরা কী, কিন্তু জানি না আমরা কী হতে পারি।"}, "sourceNote": {"en": "Hamlet, Act 4, Scene 5", "bn": "হ্যামলেট, অঙ্ক ৪, দৃশ্য ৫"}},
  {"id": "q238", "category": "writers", "confidence": "verified", "origin": "european", "author": {"en": "Charles Dickens", "bn": "চার্লস ডিকেন্স"}, "role": {"en": "Novelist (Oliver Twist)", "bn": "ঔপন্যাসিক (অলিভার টুইস্ট)"}, "text": {"en": "It was the best of times, it was the worst of times.", "bn": "সেটা ছিল সবচেয়ে ভালো সময়, সেটা ছিল সবচেয়ে খারাপ সময়।"}, "sourceNote": {"en": "A Tale of Two Cities, 1859", "bn": "আ টেল অব টু সিটিজ, ১৮৫৯"}},
  {"id": "q239", "category": "writers", "confidence": "verified", "origin": "european", "author": {"en": "J. R. R. Tolkien", "bn": "জে. আর. আর. টলকিন"}, "role": {"en": "Writer (The Lord of the Rings)", "bn": "লেখক (দ্য লর্ড অব দ্য রিংস)"}, "text": {"en": "All we have to decide is what to do with the time that is given us.", "bn": "আমাদের শুধু ঠিক করতে হবে, যে সময়টুকু দেওয়া হয়েছে তা দিয়ে কী করব।"}, "sourceNote": {"en": "The Fellowship of the Ring, 1954 (Gandalf)", "bn": "দ্য ফেলোশিপ অব দ্য রিং, ১৯৫৪ (গ্যান্ডালফের কথা)"}},
  {"id": "q240", "category": "writers", "confidence": "verified", "origin": "european", "author": {"en": "Leo Tolstoy", "bn": "লিও তলস্তয়"}, "role": {"en": "Novelist (War and Peace)", "bn": "ঔপন্যাসিক (ওয়ার অ্যান্ড পিস)"}, "text": {"en": "All happy families are alike; each unhappy family is unhappy in its own way.", "bn": "সব সুখী পরিবার একই রকম; প্রতিটি অসুখী পরিবার অসুখী নিজের মতো করে।"}, "sourceNote": {"en": "Anna Karenina, 1878", "bn": "আনা কারেনিনা, ১৮৭৮"}},
  {"id": "q241", "category": "writers", "confidence": "verified", "origin": "japanese", "author": {"en": "Haruki Murakami", "bn": "হারুকি মুরাকামি"}, "role": {"en": "Novelist", "bn": "ঔপন্যাসিক"}, "text": {"en": "If you only read the books that everyone else is reading, you can only think what everyone else is thinking.", "bn": "সবাই যে বই পড়ছে তুমি যদি শুধু সেগুলোই পড়ো, তবে তুমি শুধু তা-ই ভাবতে পারবে যা সবাই ভাবছে।"}, "sourceNote": {"en": "Norwegian Wood, 1987", "bn": "নরওয়েজিয়ান উড, ১৯৮৭"}},
  {"id": "q242", "category": "writers", "confidence": "verified", "origin": "chinese", "author": {"en": "Lu Xun", "bn": "লু শুন"}, "role": {"en": "Writer, father of modern Chinese literature", "bn": "লেখক, আধুনিক চীনা সাহিত্যের জনক"}, "text": {"en": "Hope is like a road in the country: there was never a road, but when many people walk on it, the road comes into existence.", "bn": "আশা গ্রামের পথের মতো: আগে কোনো পথ ছিল না, কিন্তু অনেক মানুষ হাঁটতে হাঁটতে পথ তৈরি হয়ে যায়।"}, "sourceNote": {"en": "“My Old Home”, 1921 (translated)", "bn": "“আমার পুরোনো বাড়ি”, ১৯২১ (অনূদিত)"}},
  {"id": "q243", "category":"philosophy", "confidence": "attributed", "origin": "chinese", "author": {"en": "Confucius", "bn": "কনফুসিয়াস"}, "role": {"en": "Chinese philosopher", "bn": "চীনা দার্শনিক"}, "text": {"en": "It does not matter how slowly you go as long as you do not stop.", "bn": "কত ধীরে যাচ্ছ তাতে কিছু আসে যায় না, যতক্ষণ না থেমে যাচ্ছ।"}, "sourceNote": {"en": "Popular, but not found in the Analects", "bn": "প্রচলিত, কিন্তু তাঁর অ্যানালেক্টস গ্রন্থে পাওয়া যায় না"}},
  {"id": "q244", "category": "rulers", "confidence": "verified", "origin": "americas", "author": {"en": "Martin Luther King Jr.", "bn": "মার্টিন লুথার কিং জুনিয়র"}, "role": {"en": "Civil-rights leader, Nobel Peace Prize", "bn": "নাগরিক অধিকার আন্দোলনের নেতা, শান্তিতে নোবেলজয়ী"}, "text": {"en": "The time is always right to do what is right.", "bn": "যা ঠিক, তা করার সময় সবসময়ই ঠিক।"}, "sourceNote": {"en": "Speech at Oberlin College, 1964", "bn": "ওবারলিন কলেজে বক্তৃতা, ১৯৬৪"}},
  {"id": "q245", "category": "rulers", "confidence": "attributed", "origin": "americas", "author": {"en": "Eleanor Roosevelt", "bn": "এলেনর রুজভেল্ট"}, "role": {"en": "Diplomat and human-rights activist", "bn": "কূটনীতিক ও মানবাধিকারকর্মী"}, "text": {"en": "No one can make you feel inferior without your consent.", "bn": "তোমার অনুমতি ছাড়া কেউ তোমাকে ছোট অনুভব করাতে পারে না।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q246", "category": "rulers", "confidence": "attributed", "origin": "african", "author": {"en": "Hannibal", "bn": "হানিবল"}, "role": {"en": "Carthaginian general", "bn": "কার্থেজের সেনাপতি"}, "text": {"en": "I will either find a way or make one.", "bn": "আমি হয় পথ খুঁজে নেব, নয়তো বানিয়ে নেব।"}, "sourceNote": {"en": "Traditionally attributed; no direct record", "bn": "প্রথাগতভাবে প্রচলিত; সরাসরি প্রমাণ নেই"}},
  {"id": "q247", "category": "athletes", "confidence": "verified", "origin": "americas", "author": {"en": "Ayrton Senna", "bn": "আয়ারটন সেনা"}, "role": {"en": "Formula 1 driver, three-time world champion", "bn": "ফর্মুলা ওয়ান চালক, তিনবারের বিশ্ব চ্যাম্পিয়ন"}, "text": {"en": "If you no longer go for a gap that exists, you are no longer a racing driver.", "bn": "যে ফাঁকটা আছে সেখানে যদি আর ঝাঁপ না দাও, তবে তুমি আর রেসিং ড্রাইভার নও।"}, "sourceNote": {"en": "Interview with Jackie Stewart, 1990", "bn": "জ্যাকি স্টুয়ার্টের সাথে সাক্ষাৎকার, ১৯৯০"}},
  {"id": "q248", "category": "athletes", "confidence": "attributed", "origin": "americas", "author": {"en": "Wilma Rudolph", "bn": "উইলমা রুডলফ"}, "role": {"en": "Sprinter, three Olympic golds in 1960", "bn": "দৌড়বিদ, ১৯৬০ অলিম্পিকে তিনটি সোনা"}, "text": {"en": "Never underestimate the power of dreams and the influence of the human spirit.", "bn": "স্বপ্নের শক্তি আর মানুষের মনোবলকে কখনো ছোট করে দেখো না।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q249", "category": "athletes", "confidence": "attributed", "origin": "european", "author": {"en": "Mikhail Tal", "bn": "মিখাইল তাল"}, "role": {"en": "World chess champion, “the Magician from Riga”", "bn": "বিশ্ব দাবা চ্যাম্পিয়ন, “রিগার জাদুকর”"}, "text": {"en": "You must take your opponent into a deep dark forest where 2+2=5, and the path leading out is only wide enough for one.", "bn": "প্রতিপক্ষকে নিয়ে যেতে হবে এমন এক গভীর অন্ধকার বনে, যেখানে ২+২=৫, আর বের হওয়ার পথে শুধু একজনেরই জায়গা আছে।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q250", "category": "film", "confidence": "verified", "origin": "americas", "author": {"en": "Tom Hanks", "bn": "টম হ্যাংকস"}, "role": {"en": "Actor, as Forrest Gump (1994)", "bn": "অভিনেতা, ফরেস্ট গাম্প (১৯৯৪) চরিত্রে"}, "text": {"en": "My mama always said life was like a box of chocolates. You never know what you're gonna get.", "bn": "মা সবসময় বলত, জীবন একটা চকলেটের বাক্সের মতো। কোনটা হাতে উঠবে, কখনো জানো না।"}, "sourceNote": {"en": "Line from the film Forrest Gump, 1994", "bn": "ফরেস্ট গাম্প ছবির সংলাপ, ১৯৯৪"}},
  {"id": "q251", "category": "business", "confidence": "verified", "origin": "americas", "author": {"en": "Jensen Huang", "bn": "জেনসেন হুয়াং"}, "role": {"en": "Founder and CEO of Nvidia", "bn": "এনভিডিয়ার প্রতিষ্ঠাতা ও প্রধান নির্বাহী"}, "text": {"en": "I wish upon you ample doses of pain and suffering.", "bn": "আমি চাই তোমরা প্রচুর কষ্ট আর যন্ত্রণার স্বাদ পাও (কারণ তা-ই মানুষকে শক্ত করে)।"}, "sourceNote": {"en": "Talk at Stanford, 2024", "bn": "স্ট্যানফোর্ডে আলোচনা, ২০২৪"}},
  {"id": "q252", "category": "business", "confidence": "attributed", "origin": "european", "author": {"en": "Coco Chanel", "bn": "কোকো শ্যানেল"}, "role": {"en": "Fashion designer, founder of Chanel", "bn": "ফ্যাশন ডিজাইনার, শ্যানেলের প্রতিষ্ঠাতা"}, "text": {"en": "In order to be irreplaceable one must always be different.", "bn": "অপরিহার্য হতে হলে সবসময় আলাদা হতে হয়।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q253", "category": "business", "confidence": "attributed", "origin": "japanese", "author": {"en": "Soichiro Honda", "bn": "সোইচিরো হোন্ডা"}, "role": {"en": "Founder of Honda", "bn": "হোন্ডার প্রতিষ্ঠাতা"}, "text": {"en": "Success is 99 percent failure.", "bn": "সাফল্য মানে ৯৯ ভাগ ব্যর্থতা।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q254", "category": "fun", "confidence": "verified", "origin": "european", "author": {"en": "Lewis Carroll", "bn": "লুইস ক্যারল"}, "role": {"en": "Writer (Alice in Wonderland)", "bn": "লেখক (অ্যালিস ইন ওয়ান্ডারল্যান্ড)"}, "text": {"en": "Why, sometimes I've believed as many as six impossible things before breakfast.", "bn": "আরে, কখনো কখনো আমি নাশতার আগেই ছয়টা অসম্ভব জিনিস বিশ্বাস করে ফেলেছি।"}, "sourceNote": {"en": "Through the Looking-Glass, 1871 (the White Queen)", "bn": "থ্রু দ্য লুকিং-গ্লাস, ১৮৭১ (সাদা রানির কথা)"}},
  {"id": "q255", "category": "athletes", "confidence": "verified", "origin": "americas", "author": {"en": "Muhammad Ali", "bn": "মোহাম্মদ আলী"}, "role": {"en": "Boxer, three-time world heavyweight champion", "bn": "বক্সার, তিনবারের বিশ্ব হেভিওয়েট চ্যাম্পিয়ন"}, "text": {"en": "I am the greatest!", "bn": "আমিই সর্বশ্রেষ্ঠ!"}, "sourceNote": {"en": "Shouted after beating Sonny Liston, 1964", "bn": "সনি লিস্টনকে হারানোর পর চিৎকার করে বলা, ১৯৬৪"}},
  {"id": "q256", "category": "fun", "confidence": "attributed", "origin": "european", "author": {"en": "Niels Bohr", "bn": "নিলস বোর"}, "role": {"en": "Physicist, Nobel laureate", "bn": "পদার্থবিদ, নোবেলজয়ী"}, "text": {"en": "Prediction is very difficult, especially about the future.", "bn": "ভবিষ্যদ্বাণী করা খুব কঠিন, বিশেষ করে ভবিষ্যৎ নিয়ে।"}, "sourceNote": {"en": "Often credited to him; probably an older Danish saying", "bn": "প্রায়ই তাঁর নামে চলে; সম্ভবত পুরোনো ডেনিশ প্রবাদ"}},
  {"id": "q257", "category": "fun", "confidence": "attributed", "origin": "european", "author": {"en": "Savielly Tartakower", "bn": "সাভিয়েলি তারতাকোয়ার"}, "role": {"en": "Chess grandmaster", "bn": "দাবা গ্র্যান্ডমাস্টার"}, "text": {"en": "The mistakes are all there, waiting to be made.", "bn": "ভুলগুলো সব ওখানেই আছে, শুধু করার অপেক্ষায়।"}, "sourceNote": {"en": "Widely attributed; exact source unclear", "bn": "ব্যাপকভাবে প্রচলিত; সঠিক উৎস অস্পষ্ট"}},
  {"id": "q258", "category": "fun", "confidence": "verified", "origin": "americas", "author": {"en": "Yogi Berra", "bn": "ইয়োগি বেরা"}, "role": {"en": "Baseball player and coach", "bn": "বেসবল খেলোয়াড় ও কোচ"}, "text": {"en": "When you come to a fork in the road, take it.", "bn": "রাস্তা যখন দুই ভাগ হয়ে যায়, তখন সেটা ধরে ফেলো।"}, "sourceNote": {"en": "Title of his 2001 book", "bn": "তাঁর ২০০১ সালের বইয়ের নাম"}},
  /* ---- v9: more checked quotes ---- */
  {"id":"q259","category":"science","confidence":"verified","origin":"european","author":{"en":"Albert Einstein","bn":"আলবার্ট আইনস্টাইন"},"role":{"en":"Physicist, Nobel laureate","bn":"পদার্থবিজ্ঞানী, নোবেল বিজয়ী"},"text":{"en":"A person who never made a mistake never tried anything new.","bn":"যে মানুষ কখনো ভুল করেনি, সে কখনো নতুন কিছু চেষ্টাই করেনি।"},"sourceNote":{"en":"Quoted by William Miller, Life magazine, 1955","bn":"উইলিয়াম মিলার, লাইফ ম্যাগাজিন, ১৯৫৫"}},
  {"id":"q260","category":"science","confidence":"attributed","origin":"european","author":{"en":"Albert Einstein","bn":"আলবার্ট আইনস্টাইন"},"role":{"en":"Physicist, Nobel laureate","bn":"পদার্থবিজ্ঞানী, নোবেল বিজয়ী"},"text":{"en":"In the middle of difficulty lies opportunity.","bn":"কঠিন সময়ের মাঝেই লুকিয়ে থাকে সুযোগ।"},"sourceNote":{"en":"Recorded by John Wheeler, 1979; widely quoted","bn":"জন হুইলার, ১৯৭৯; ব্যাপকভাবে উদ্ধৃত"}},
  {"id":"q261","category":"science","confidence":"verified","origin":"european","author":{"en":"Albert Einstein","bn":"আলবার্ট আইনস্টাইন"},"role":{"en":"Physicist, Nobel laureate","bn":"পদার্থবিজ্ঞানী, নোবেল বিজয়ী"},"text":{"en":"Only a life lived for others is a life worthwhile.","bn":"অন্যের জন্য বাঁচা জীবনই আসল মূল্যবান জীবন।"},"sourceNote":{"en":"The New York Times, 1932","bn":"দ্য নিউ ইয়র্ক টাইমস, ১৯৩২"}},
  {"id":"q262","category":"science","confidence":"verified","origin":"european","author":{"en":"Albert Einstein","bn":"আলবার্ট আইনস্টাইন"},"role":{"en":"Physicist, Nobel laureate","bn":"পদার্থবিজ্ঞানী, নোবেল বিজয়ী"},"text":{"en":"I have no special talents. I am only passionately curious.","bn":"আমার বিশেষ কোনো প্রতিভা নেই। আমি শুধু প্রবলভাবে কৌতূহলী।"},"sourceNote":{"en":"Letter to Carl Seelig, 1952","bn":"কার্ল জেলিগকে চিঠি, ১৯৫২"}},
  {"id":"q263","category":"science","confidence":"verified","origin":"european","author":{"en":"Isaac Newton","bn":"আইজ্যাক নিউটন"},"role":{"en":"Mathematician and physicist","bn":"গণিতবিদ ও পদার্থবিজ্ঞানী"},"text":{"en":"Truth is ever to be found in simplicity, and not in the multiplicity and confusion of things.","bn":"সত্য সবসময় সরলতার মধ্যে পাওয়া যায়, জটিলতা আর বিভ্রান্তির মধ্যে নয়।"},"sourceNote":{"en":"Fragments from a Treatise on Revelation","bn":"প্রত্যাদেশ বিষয়ক রচনার খসড়া"}},
  {"id":"q264","category":"science","confidence":"attributed","origin":"european","author":{"en":"Marie Curie","bn":"মারি কুরি"},"role":{"en":"Physicist and chemist, two Nobel Prizes","bn":"পদার্থ ও রসায়নবিদ, দুইবার নোবেল বিজয়ী"},"text":{"en":"Be less curious about people and more curious about ideas.","bn":"মানুষকে নিয়ে কম কৌতূহলী হও, ভাবনা নিয়ে বেশি কৌতূহলী হও।"},"sourceNote":{"en":"Quoted in Our Precarious Habitat, 1973","bn":"আওয়ার প্রিকেরিয়াস হ্যাবিট্যাট, ১৯৭৩"}},
  {"id":"q265","category":"science","confidence":"attributed","origin":"european","author":{"en":"Leonardo da Vinci","bn":"লিওনার্দো দা ভিঞ্চি"},"role":{"en":"Artist, inventor, scientist","bn":"শিল্পী, উদ্ভাবক, বিজ্ঞানী"},"text":{"en":"Learning never exhausts the mind.","bn":"শেখায় মন কখনো ক্লান্ত হয় না।"},"sourceNote":{"en":"Commonly attributed; source unclear","bn":"প্রচলিত; উৎস অস্পষ্ট"}},
  {"id":"q266","category":"science","confidence":"attributed","origin":"european","author":{"en":"Nikola Tesla","bn":"নিকোলা টেসলা"},"role":{"en":"Inventor and engineer","bn":"উদ্ভাবক ও প্রকৌশলী"},"text":{"en":"Our virtues and our failings are inseparable, like force and matter.","bn":"আমাদের গুণ আর দোষ আলাদা করা যায় না, ঠিক বল আর পদার্থের মতো।"},"sourceNote":{"en":"Commonly attributed; source unclear","bn":"প্রচলিত; উৎস অস্পষ্ট"}},
  {"id":"q267","category":"science","confidence":"verified","origin":"european","author":{"en":"Charles Darwin","bn":"চার্লস ডারউইন"},"role":{"en":"Naturalist, theory of evolution","bn":"প্রকৃতিবিদ, বিবর্তনবাদের প্রবক্তা"},"text":{"en":"Ignorance more frequently begets confidence than does knowledge.","bn":"জ্ঞানের চেয়ে অজ্ঞতাই বেশি আত্মবিশ্বাস জন্ম দেয়।"},"sourceNote":{"en":"The Descent of Man, 1871","bn":"দ্য ডিসেন্ট অব ম্যান, ১৮৭১"}},
  {"id":"q268","category":"science","confidence":"verified","origin":"americas","author":{"en":"Carl Sagan","bn":"কার্ল সেগান"},"role":{"en":"Astronomer and science writer","bn":"জ্যোতির্বিজ্ঞানী ও বিজ্ঞান লেখক"},"text":{"en":"Extraordinary claims require extraordinary evidence.","bn":"অসাধারণ দাবির জন্য অসাধারণ প্রমাণ লাগে।"},"sourceNote":{"en":"Cosmos (TV series), 1980","bn":"কসমস (টিভি সিরিজ), ১৯৮০"}},
  {"id":"q269","category":"science","confidence":"attributed","origin":"european","author":{"en":"Stephen Hawking","bn":"স্টিফেন হকিং"},"role":{"en":"Theoretical physicist","bn":"তাত্ত্বিক পদার্থবিদ"},"text":{"en":"However difficult life may seem, there is always something you can do and succeed at.","bn":"জীবন যত কঠিনই মনে হোক, সবসময় এমন কিছু থাকে যা তুমি করতে পারো আর সফল হতে পারো।"},"sourceNote":{"en":"Lecture, 2015","bn":"বক্তৃতা, ২০১৫"}},
  {"id":"q270","category":"science","confidence":"verified","origin":"indian","author":{"en":"A. P. J. Abdul Kalam","bn":"এ. পি. জে. আবদুল কালাম"},"role":{"en":"Scientist, former President of India","bn":"বিজ্ঞানী, ভারতের সাবেক রাষ্ট্রপতি"},"text":{"en":"If you want to shine like a sun, first burn like a sun.","bn":"সূর্যের মতো আলো ছড়াতে চাইলে আগে সূর্যের মতো জ্বলো।"},"sourceNote":{"en":"Wings of Fire, 1999","bn":"উইংস অব ফায়ার, ১৯৯৯"}},
  {"id":"q271","category":"science","confidence":"attributed","origin":"indian","author":{"en":"A. P. J. Abdul Kalam","bn":"এ. পি. জে. আবদুল কালাম"},"role":{"en":"Scientist, former President of India","bn":"বিজ্ঞানী, ভারতের সাবেক রাষ্ট্রপতি"},"text":{"en":"Excellence is a continuous process and not an accident.","bn":"উৎকর্ষ একটা চলমান প্রক্রিয়া, হঠাৎ ঘটে যাওয়া কিছু নয়।"},"sourceNote":{"en":"Speeches; widely quoted","bn":"বক্তৃতা; ব্যাপকভাবে উদ্ধৃত"}},
  {"id":"q272","category":"science","confidence":"attributed","origin":"americas","author":{"en":"Thomas Edison","bn":"টমাস এডিসন"},"role":{"en":"Inventor","bn":"উদ্ভাবক"},"text":{"en":"I have not failed. I've just found 10,000 ways that won't work.","bn":"আমি ব্যর্থ হইনি। শুধু ১০,০০০টা উপায় খুঁজে পেয়েছি যা কাজ করে না।"},"sourceNote":{"en":"Widely attributed; exact wording unclear","bn":"ব্যাপকভাবে প্রচলিত; সঠিক শব্দ অস্পষ্ট"}},
  {"id":"q273","category":"science","confidence":"verified","origin":"americas","author":{"en":"Thomas Edison","bn":"টমাস এডিসন"},"role":{"en":"Inventor","bn":"উদ্ভাবক"},"text":{"en":"There is no substitute for hard work.","bn":"কঠোর পরিশ্রমের কোনো বিকল্প নেই।"},"sourceNote":{"en":"Quoted in The Golden Book Magazine, 1932","bn":"দ্য গোল্ডেন বুক ম্যাগাজিন, ১৯৩২"}},
  {"id":"q274","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Early to bed and early to rise, makes a man healthy, wealthy, and wise.","bn":"তাড়াতাড়ি ঘুমানো আর তাড়াতাড়ি ওঠা মানুষকে সুস্থ, ধনী আর জ্ঞানী করে।"},"sourceNote":{"en":"Poor Richard's Almanack, 1735","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৩৫"}},
  {"id":"q275","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Lost time is never found again.","bn":"হারানো সময় আর কখনো ফিরে পাওয়া যায় না।"},"sourceNote":{"en":"Poor Richard's Almanack, 1748","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৪৮"}},
  {"id":"q276","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"All the world's a stage, and all the men and women merely players.","bn":"পুরো পৃথিবী একটা মঞ্চ, আর সব নারী-পুরুষ শুধু অভিনেতা।"},"sourceNote":{"en":"As You Like It, Act 2, Scene 7","bn":"অ্যাজ ইউ লাইক ইট, অঙ্ক ২, দৃশ্য ৭"}},
  {"id":"q277","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Love all, trust a few, do wrong to none.","bn":"সবাইকে ভালোবাসো, অল্প কয়েকজনকে বিশ্বাস করো, কারো ক্ষতি কোরো না।"},"sourceNote":{"en":"All's Well That Ends Well, Act 1, Scene 1","bn":"অল'স ওয়েল দ্যাট এন্ডস ওয়েল, অঙ্ক ১, দৃশ্য ১"}},
  {"id":"q278","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Our doubts are traitors, and make us lose the good we oft might win by fearing to attempt.","bn":"সন্দেহই বিশ্বাসঘাতক; চেষ্টা করতে ভয় পেয়ে আমরা অনেক ভালো জিনিস হারাই।"},"sourceNote":{"en":"Measure for Measure, Act 1, Scene 4","bn":"মেজার ফর মেজার, অঙ্ক ১, দৃশ্য ৪"}},
  {"id":"q279","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"The course of true love never did run smooth.","bn":"সত্যিকারের ভালোবাসার পথ কখনো মসৃণ হয়নি।"},"sourceNote":{"en":"A Midsummer Night's Dream, Act 1, Scene 1","bn":"আ মিডসামার নাইটস ড্রিম, অঙ্ক ১, দৃশ্য ১"}},
  {"id":"q280","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"There is nothing either good or bad, but thinking makes it so.","bn":"কোনো কিছুই ভালো বা খারাপ নয়, ভাবনাই তাকে তেমন করে তোলে।"},"sourceNote":{"en":"Hamlet, Act 2, Scene 2","bn":"হ্যামলেট, অঙ্ক ২, দৃশ্য ২"}},
  {"id":"q281","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Mark Twain","bn":"মার্ক টোয়েন"},"role":{"en":"Writer and humorist","bn":"লেখক ও রসসাহিত্যিক"},"text":{"en":"If you tell the truth you don't have to remember anything.","bn":"সত্য বললে তোমাকে কিছু মনে রাখতে হয় না।"},"sourceNote":{"en":"Notebook, 1894","bn":"নোটবুক, ১৮৯৪"}},
  {"id":"q282","category":"writers","confidence":"verified","origin":"european","author":{"en":"Oscar Wilde","bn":"অস্কার ওয়াইল্ড"},"role":{"en":"Playwright and poet","bn":"নাট্যকার ও কবি"},"text":{"en":"We are all in the gutter, but some of us are looking at the stars.","bn":"আমরা সবাই নর্দমায় আছি, কিন্তু আমাদের কেউ কেউ তারার দিকে তাকিয়ে আছে।"},"sourceNote":{"en":"Lady Windermere's Fan, 1892","bn":"লেডি উইন্ডারমিয়ার'স ফ্যান, ১৮৯২"}},
  {"id":"q283","category":"writers","confidence":"verified","origin":"european","author":{"en":"Oscar Wilde","bn":"অস্কার ওয়াইল্ড"},"role":{"en":"Playwright and poet","bn":"নাট্যকার ও কবি"},"text":{"en":"Experience is the name every one gives to their mistakes.","bn":"অভিজ্ঞতা হলো আমাদের ভুলগুলোর দেওয়া একটা নাম।"},"sourceNote":{"en":"Lady Windermere's Fan, 1892","bn":"লেডি উইন্ডারমিয়ার'স ফ্যান, ১৮৯২"}},
  {"id":"q284","category":"writers","confidence":"verified","origin":"european","author":{"en":"Oscar Wilde","bn":"অস্কার ওয়াইল্ড"},"role":{"en":"Playwright and poet","bn":"নাট্যকার ও কবি"},"text":{"en":"To live is the rarest thing in the world. Most people exist, that is all.","bn":"বাঁচা পৃথিবীর সবচেয়ে দুর্লভ জিনিস। বেশিরভাগ মানুষ শুধু টিকে থাকে।"},"sourceNote":{"en":"The Soul of Man under Socialism, 1891","bn":"দ্য সোল অব ম্যান আন্ডার সোশ্যালিজম, ১৮৯১"}},
  {"id":"q285","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Adopt the pace of nature: her secret is patience.","bn":"প্রকৃতির গতিতে চলো: তার রহস্য হলো ধৈর্য।"},"sourceNote":{"en":"Essay \"Education\", Lectures and Biographical Sketches, 1883","bn":"প্রবন্ধ \"এডুকেশন\", ১৮৮৩"}},
  {"id":"q286","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Our life is frittered away by detail. Simplify, simplify.","bn":"খুঁটিনাটিতে আমাদের জীবন ফুরিয়ে যায়। সহজ করো, সহজ করো।"},"sourceNote":{"en":"Walden, 1854","bn":"ওয়ালডেন, ১৮৫৪"}},
  {"id":"q287","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Emily Dickinson","bn":"এমিলি ডিকিনসন"},"role":{"en":"Poet","bn":"কবি"},"text":{"en":"Forever is composed of nows.","bn":"\"চিরকাল\" তৈরি হয় অনেকগুলো \"এখন\" দিয়ে।"},"sourceNote":{"en":"From her poem \"Forever – is composed of Nows –\"","bn":"তাঁর কবিতা \"Forever – is composed of Nows –\" থেকে"}},
  {"id":"q288","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Robert Frost","bn":"রবার্ট ফ্রস্ট"},"role":{"en":"Poet, four Pulitzer Prizes","bn":"কবি, চারবার পুলিৎজারজয়ী"},"text":{"en":"In three words I can sum up everything I've learned about life: it goes on.","bn":"জীবন সম্পর্কে যা শিখেছি তা তিন শব্দে বলা যায়: জীবন চলতে থাকে।"},"sourceNote":{"en":"Interview with Ray Josephs, 1954","bn":"রে জোসেফসের সাক্ষাৎকার, ১৯৫৪"}},
  {"id":"q289","category":"writers","confidence":"attributed","origin":"european","author":{"en":"Charles Dickens","bn":"চার্লস ডিকেন্স"},"role":{"en":"Novelist (Oliver Twist)","bn":"ঔপন্যাসিক (অলিভার টুইস্ট)"},"text":{"en":"No one is useless in this world who lightens the burdens of another.","bn":"যে অন্যের বোঝা হালকা করে, এ পৃথিবীতে সে কখনো অকেজো নয়।"},"sourceNote":{"en":"Commonly attributed; source unclear","bn":"প্রচলিত; উৎস অস্পষ্ট"}},
  {"id":"q290","category":"writers","confidence":"verified","origin":"european","author":{"en":"J. R. R. Tolkien","bn":"জে. আর. আর. টলকিন"},"role":{"en":"Writer (The Lord of the Rings)","bn":"লেখক (দ্য লর্ড অব দ্য রিংস)"},"text":{"en":"Not all those who wander are lost.","bn":"যারা ঘুরে বেড়ায়, তারা সবাই পথ হারায়নি।"},"sourceNote":{"en":"The Fellowship of the Ring, 1954","bn":"দ্য ফেলোশিপ অব দ্য রিং, ১৯৫৪"}},
  {"id":"q291","category":"writers","confidence":"verified","origin":"european","author":{"en":"Leo Tolstoy","bn":"লিও তলস্তয়"},"role":{"en":"Russian novelist","bn":"রুশ ঔপন্যাসিক"},"text":{"en":"The two most powerful warriors are patience and time.","bn":"সবচেয়ে শক্তিশালী দুই যোদ্ধা হলো ধৈর্য আর সময়।"},"sourceNote":{"en":"War and Peace, 1869","bn":"ওয়ার অ্যান্ড পিস, ১৮৬৯"}},
  {"id":"q292","category":"writers","confidence":"verified","origin":"european","author":{"en":"Fyodor Dostoevsky","bn":"ফিওদর দস্তয়েভস্কি"},"role":{"en":"Novelist (Crime and Punishment)","bn":"ঔপন্যাসিক (ক্রাইম অ্যান্ড পানিশমেন্ট)"},"text":{"en":"The soul is healed by being with children.","bn":"শিশুদের সঙ্গে থাকলে মন সেরে ওঠে।"},"sourceNote":{"en":"The Idiot, 1869","bn":"দ্য ইডিয়ট, ১৮৬৯"}},
  {"id":"q293","category":"writers","confidence":"verified","origin":"european","author":{"en":"George Orwell","bn":"জর্জ অরওয়েল"},"role":{"en":"Writer (1984, Animal Farm)","bn":"লেখক (১৯৮৪, অ্যানিমেল ফার্ম)"},"text":{"en":"Who controls the past controls the future: who controls the present controls the past.","bn":"যে অতীত নিয়ন্ত্রণ করে, সে ভবিষ্যৎ নিয়ন্ত্রণ করে; যে বর্তমান নিয়ন্ত্রণ করে, সে অতীত নিয়ন্ত্রণ করে।"},"sourceNote":{"en":"Nineteen Eighty-Four, 1949","bn":"নাইনটিন এইটি-ফোর, ১৯৪৯"}},
  {"id":"q294","category":"writers","confidence":"verified","origin":"european","author":{"en":"George Orwell","bn":"জর্জ অরওয়েল"},"role":{"en":"Writer (1984, Animal Farm)","bn":"লেখক (১৯৮৪, অ্যানিমেল ফার্ম)"},"text":{"en":"All animals are equal, but some animals are more equal than others.","bn":"সব প্রাণী সমান, কিন্তু কিছু প্রাণী অন্যদের চেয়ে বেশি সমান।"},"sourceNote":{"en":"Animal Farm, 1945","bn":"অ্যানিমেল ফার্ম, ১৯৪৫"}},
  {"id":"q295","category":"writers","confidence":"attributed","origin":"americas","author":{"en":"Ernest Hemingway","bn":"আর্নেস্ট হেমিংওয়ে"},"role":{"en":"Novelist, Nobel laureate","bn":"ঔপন্যাসিক, নোবেলজয়ী"},"text":{"en":"The best way to find out if you can trust somebody is to trust them.","bn":"কাউকে বিশ্বাস করা যায় কিনা জানার সবচেয়ে ভালো উপায় হলো তাকে বিশ্বাস করা।"},"sourceNote":{"en":"Commonly attributed; source unclear","bn":"প্রচলিত; উৎস অস্পষ্ট"}},
  {"id":"q296","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ernest Hemingway","bn":"আর্নেস্ট হেমিংওয়ে"},"role":{"en":"Novelist, Nobel laureate","bn":"ঔপন্যাসিক, নোবেলজয়ী"},"text":{"en":"But man is not made for defeat. A man can be destroyed but not defeated.","bn":"মানুষ হারার জন্য তৈরি নয়। মানুষকে ধ্বংস করা যায়, কিন্তু হারানো যায় না।"},"sourceNote":{"en":"The Old Man and the Sea, 1952","bn":"দ্য ওল্ড ম্যান অ্যান্ড দ্য সি, ১৯৫২"}},
  {"id":"q297","category":"writers","confidence":"verified","origin":"european","author":{"en":"Antoine de Saint-Exupéry","bn":"আঁতোয়ান দ্য স্যাঁৎ-এক্সুপেরি"},"role":{"en":"Writer and pilot (The Little Prince)","bn":"লেখক ও বৈমানিক (দ্য লিটল প্রিন্স)"},"text":{"en":"All grown-ups were once children... but only few of them remember it.","bn":"সব বড় মানুষই একসময় শিশু ছিল... কিন্তু খুব কম জনই তা মনে রাখে।"},"sourceNote":{"en":"The Little Prince, 1943 (dedication)","bn":"দ্য লিটল প্রিন্স, ১৯৪৩"}},
  {"id":"q298","category":"writers","confidence":"attributed","origin":"european","author":{"en":"Franz Kafka","bn":"ফ্রানৎস কাফকা"},"role":{"en":"Writer (The Metamorphosis)","bn":"লেখক (দ্য মেটামরফোসিস)"},"text":{"en":"Start with what is right rather than what is acceptable.","bn":"যা গ্রহণযোগ্য তা দিয়ে নয়, যা সঠিক তা দিয়ে শুরু করো।"},"sourceNote":{"en":"Conversations with Kafka (Gustav Janouch)","bn":"গুস্তাভ ইয়ানুখের \"কাফকার সঙ্গে কথোপকথন\""}},
  {"id":"q299","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Your children are not your children. They are the sons and daughters of Life's longing for itself.","bn":"তোমার সন্তান তোমার নয়। তারা জীবনের নিজের প্রতি আকাঙ্ক্ষার সন্তান।"},"sourceNote":{"en":"The Prophet, 1923","bn":"দ্য প্রফেট, ১৯২৩"}},
  {"id":"q300","category":"writers","confidence":"verified","origin":"european","author":{"en":"Viktor Frankl","bn":"ভিক্টর ফ্রাঙ্কল"},"role":{"en":"Psychiatrist, Holocaust survivor","bn":"মনোরোগ বিশেষজ্ঞ, হলোকাস্ট থেকে বেঁচে ফেরা"},"text":{"en":"When we are no longer able to change a situation, we are challenged to change ourselves.","bn":"যখন আর পরিস্থিতি বদলাতে পারি না, তখন নিজেদের বদলানোর চ্যালেঞ্জ আসে।"},"sourceNote":{"en":"Man's Search for Meaning, 1946","bn":"ম্যান'স সার্চ ফর মিনিং, ১৯৪৬"}},
  {"id":"q301","category":"writers","confidence":"verified","origin":"european","author":{"en":"J. K. Rowling","bn":"জে. কে. রোলিং"},"role":{"en":"Author of Harry Potter","bn":"হ্যারি পটারের লেখক"},"text":{"en":"It is our choices, Harry, that show what we truly are, far more than our abilities.","bn":"হ্যারি, আমাদের ক্ষমতার চেয়ে আমাদের বেছে নেওয়া পথই দেখায় আমরা আসলে কে।"},"sourceNote":{"en":"Harry Potter and the Chamber of Secrets, 1998 (Dumbledore)","bn":"হ্যারি পটার অ্যান্ড দ্য চেম্বার অব সিক্রেটস, ১৯৯৮"}},
  {"id":"q302","category":"writers","confidence":"attributed","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Let your life lightly dance on the edges of Time like dew on the tip of a leaf.","bn":"পাতার ডগায় শিশিরের মতো তোমার জীবন সময়ের কিনারায় হালকা নাচুক।"},"sourceNote":{"en":"Commonly cited as from Stray Birds; not confirmed","bn":"স্ট্রে বার্ডস থেকে বলে প্রচলিত; নিশ্চিত নয়"}},
  {"id":"q303","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"The butterfly counts not months but moments, and has time enough.","bn":"প্রজাপতি মাস গোনে না, মুহূর্ত গোনে, আর তার যথেষ্ট সময় থাকে।"},"sourceNote":{"en":"Fireflies, 1928","bn":"ফায়ারফ্লাইজ, ১৯২৮"}},
  {"id":"q304","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Clouds come floating into my life, no longer to carry rain or usher storm, but to add color to my sunset sky.","bn":"মেঘ এখন আমার জীবনে ভেসে আসে বৃষ্টি বা ঝড় আনতে নয়, আমার সন্ধ্যার আকাশে রং ছড়াতে।"},"sourceNote":{"en":"Stray Birds, 1916","bn":"স্ট্রে বার্ডস, ১৯১৬"}},
  {"id":"q305","category":"faith","confidence":"attributed","origin":"indian","author":{"en":"Swami Vivekananda","bn":"স্বামী বিবেকানন্দ"},"role":{"en":"Hindu monk and teacher","bn":"হিন্দু সন্ন্যাসী ও শিক্ষক"},"text":{"en":"Take up one idea. Make that one idea your life — think of it, dream of it, live on that idea.","bn":"একটা ভাবনা বেছে নাও। সেটাকেই জীবন বানাও: সেটা নিয়ে ভাবো, স্বপ্ন দেখো, সেটা নিয়েই বাঁচো।"},"sourceNote":{"en":"Raja Yoga (Complete Works, Vol. 1)","bn":"রাজযোগ (সম্পূর্ণ রচনাবলি, খণ্ড ১)"}},
  {"id":"q306","category":"faith","confidence":"attributed","origin":"indian","author":{"en":"Swami Vivekananda","bn":"স্বামী বিবেকানন্দ"},"role":{"en":"Hindu monk and teacher","bn":"হিন্দু সন্ন্যাসী ও শিক্ষক"},"text":{"en":"You cannot believe in God until you believe in yourself.","bn":"নিজেকে বিশ্বাস না করলে ঈশ্বরকে বিশ্বাস করতে পারবে না।"},"sourceNote":{"en":"Complete Works, Vol. 2 (Practical Vedanta)","bn":"সম্পূর্ণ রচনাবলি, খণ্ড ২"}},
  {"id":"q307","category":"faith","confidence":"verified","origin":"americas","author":{"en":"Martin Luther King Jr.","bn":"মার্টিন লুথার কিং জুনিয়র"},"role":{"en":"Minister and civil rights leader","bn":"ধর্মযাজক ও নাগরিক অধিকার আন্দোলনের নেতা"},"text":{"en":"If you can't fly then run, if you can't run then walk, if you can't walk then crawl, but whatever you do you have to keep moving forward.","bn":"উড়তে না পারলে দৌড়াও, দৌড়াতে না পারলে হাঁটো, হাঁটতে না পারলে হামাগুড়ি দাও, কিন্তু যাই করো, সামনে এগোতে থাকো।"},"sourceNote":{"en":"Speech at Spelman College, 1960","bn":"স্পেলম্যান কলেজে বক্তৃতা, ১৯৬০"}},
  {"id":"q308","category":"writers","confidence":"attributed","origin":"americas","author":{"en":"Helen Keller","bn":"হেলেন কেলার"},"role":{"en":"Author and activist, deaf and blind","bn":"লেখিকা ও সমাজকর্মী, দৃষ্টি ও শ্রবণপ্রতিবন্ধী"},"text":{"en":"Alone we can do so little; together we can do so much.","bn":"একা আমরা খুব কম করতে পারি; একসাথে অনেক কিছু।"},"sourceNote":{"en":"Quoted by Joseph Lash, Helen and Teacher, 1980","bn":"জোসেফ ল্যাশ, হেলেন অ্যান্ড টিচার, ১৯৮০"}},
  {"id":"q309","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Helen Keller","bn":"হেলেন কেলার"},"role":{"en":"Author and activist, deaf and blind","bn":"লেখিকা ও সমাজকর্মী, দৃষ্টি ও শ্রবণপ্রতিবন্ধী"},"text":{"en":"The best and most beautiful things in the world cannot be seen or even touched — they must be felt with the heart.","bn":"পৃথিবীর সবচেয়ে সুন্দর জিনিসগুলো দেখা বা ছোঁয়া যায় না; মন দিয়ে অনুভব করতে হয়।"},"sourceNote":{"en":"Letter, 1891","bn":"চিঠি, ১৮৯১"}},
  {"id":"q310","category":"writers","confidence":"verified","origin":"european","author":{"en":"Anne Frank","bn":"আনা ফ্রাংক"},"role":{"en":"Diarist","bn":"ডায়েরি লেখিকা"},"text":{"en":"Whoever is happy will make others happy too.","bn":"যে সুখী, সে অন্যদেরও সুখী করবে।"},"sourceNote":{"en":"The Diary of a Young Girl","bn":"দ্য ডায়েরি অব আ ইয়াং গার্ল"}},
  {"id":"q311","category":"rulers","confidence":"verified","origin":"americas","author":{"en":"John F. Kennedy","bn":"জন এফ. কেনেডি"},"role":{"en":"35th US President","bn":"যুক্তরাষ্ট্রের ৩৫তম প্রেসিডেন্ট"},"text":{"en":"Change is the law of life. And those who look only to the past or present are certain to miss the future.","bn":"পরিবর্তনই জীবনের নিয়ম। যারা শুধু অতীত বা বর্তমানের দিকে তাকায়, তারা ভবিষ্যৎ হারাবেই।"},"sourceNote":{"en":"Speech in Frankfurt, 1963","bn":"ফ্রাঙ্কফুর্টে বক্তৃতা, ১৯৬৩"}},
  {"id":"q312","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah At-Talaq, 65:3","bn":"সূরা আত-তালাক, ৬৫:৩"},"original":{"text":"وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ","lang":"ar","dir":"rtl"},"text":{"en":"And whoever relies upon Allah - then He is sufficient for him.","bn":"আর যে আল্লাহর ওপর ভরসা করে, তার জন্য তিনিই যথেষ্ট।"},"sourceNote":{"en":"Qur'an 65:3 · English: Sahih International","bn":"কুরআন ৬৫:৩ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q313","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Baqarah, 2:186","bn":"সূরা আল-বাকারা, ২:১৮৬"},"original":{"text":"وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ","lang":"ar","dir":"rtl"},"text":{"en":"And when My servants ask you concerning Me - indeed I am near.","bn":"আর আমার বান্দারা যখন তোমাকে আমার সম্পর্কে জিজ্ঞেস করে, (বলো) আমি তো কাছেই আছি।"},"sourceNote":{"en":"Qur'an 2:186 · English: Sahih International","bn":"কুরআন ২:১৮৬ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q314","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al Imran, 3:139","bn":"সূরা আলে ইমরান, ৩:১৩৯"},"original":{"text":"وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ","lang":"ar","dir":"rtl"},"text":{"en":"So do not weaken and do not grieve, and you will be superior if you are [true] believers.","bn":"তোমরা দুর্বল হয়ো না, দুঃখ কোরো না; তোমরাই বিজয়ী হবে, যদি তোমরা মুমিন হও।"},"sourceNote":{"en":"Qur'an 3:139 · English: Sahih International","bn":"কুরআন ৩:১৩৯ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q315","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Ar-Rahman, 55:13","bn":"সূরা আর-রহমান, ৫৫:১৩"},"original":{"text":"فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ","lang":"ar","dir":"rtl"},"text":{"en":"So which of the favors of your Lord would you deny?","bn":"অতএব তোমরা তোমাদের রবের কোন কোন নিয়ামত অস্বীকার করবে?"},"sourceNote":{"en":"Qur'an 55:13 · English: Sahih International","bn":"কুরআন ৫৫:১৩ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q316","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Ad-Duha, 93:5","bn":"সূরা আদ-দুহা, ৯৩:৫"},"original":{"text":"وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ","lang":"ar","dir":"rtl"},"text":{"en":"And your Lord is going to give you, and you will be satisfied.","bn":"আর অচিরেই তোমার রব তোমাকে দান করবেন, ফলে তুমি সন্তুষ্ট হবে।"},"sourceNote":{"en":"Qur'an 93:5 · English: Sahih International","bn":"কুরআন ৯৩:৫ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q317","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Do not become angry.","bn":"রাগ কোরো না।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 6116","bn":"হাদিস · সহিহ বুখারি ৬১১৬"}},
  {"id":"q318","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Allah is gentle and loves gentleness in all matters.","bn":"আল্লাহ কোমল, আর তিনি সব কাজে কোমলতা ভালোবাসেন।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 6927","bn":"হাদিস · সহিহ বুখারি ৬৯২৭"}},
  {"id":"q319","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"The best among you are those who have the best manners and character.","bn":"তোমাদের মধ্যে সেই ব্যক্তিই উত্তম, যার চরিত্র সবচেয়ে সুন্দর।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 3559","bn":"হাদিস · সহিহ বুখারি ৩৫৫৯"}},
  {"id":"q320","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Whoever is not merciful to people, Allah will not be merciful to him.","bn":"যে মানুষের প্রতি দয়া করে না, আল্লাহও তার প্রতি দয়া করেন না।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 7376; Sahih Muslim 2319","bn":"হাদিস · সহিহ বুখারি ৭৩৭৬; সহিহ মুসলিম ২৩১৯"}},
  {"id":"q321","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Purity is half of faith.","bn":"পবিত্রতা ঈমানের অর্ধেক।"},"sourceNote":{"en":"Hadith · Sahih Muslim 223","bn":"হাদিস · সহিহ মুসলিম ২২৩"}},
  {"id":"q322","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Whoever follows a path in pursuit of knowledge, Allah will make easy for him a path to Paradise.","bn":"যে জ্ঞানের খোঁজে কোনো পথে চলে, আল্লাহ তার জন্য জান্নাতের পথ সহজ করে দেন।"},"sourceNote":{"en":"Hadith · Sahih Muslim 2699","bn":"হাদিস · সহিহ মুসলিম ২৬৯৯"}},
  {"id":"q323","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Matthew 5:9","bn":"মথি ৫:৯"},"text":{"en":"Blessed are the peacemakers: for they shall be called the children of God.","bn":"ধন্য তারা, যারা শান্তি স্থাপন করে; কারণ তাদের ঈশ্বরের সন্তান বলা হবে।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q324","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Proverbs 15:1","bn":"হিতোপদেশ ১৫:১"},"text":{"en":"A soft answer turneth away wrath: but grievous words stir up anger.","bn":"নরম উত্তর রাগ দূর করে, কিন্তু কঠোর কথা রাগ বাড়িয়ে তোলে।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q325","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Matthew 6:34","bn":"মথি ৬:৩৪"},"text":{"en":"Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself.","bn":"তাই আগামীকালের জন্য দুশ্চিন্তা কোরো না; আগামীকাল নিজের চিন্তা নিজেই করবে।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q326","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Proverbs 16:18","bn":"হিতোপদেশ ১৬:১৮"},"text":{"en":"Pride goeth before destruction, and an haughty spirit before a fall.","bn":"ধ্বংসের আগে আসে অহংকার, আর পতনের আগে আসে উদ্ধত মন।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q327","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Psalm 46:10","bn":"গীতসংহিতা ৪৬:১০"},"text":{"en":"Be still, and know that I am God.","bn":"শান্ত হও, আর জেনো যে আমিই ঈশ্বর।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q328","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Galatians 6:7","bn":"গালাতীয় ৬:৭"},"text":{"en":"Whatsoever a man soweth, that shall he also reap.","bn":"মানুষ যা বোনে, তা-ই সে কাটবে।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q329","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Not to commit any sin, to do good, and to purify one's mind, that is the teaching of all the Awakened.","bn":"কোনো পাপ না করা, ভালো কাজ করা আর নিজের মন পবিত্র রাখা, এটাই সব জাগ্রত জ্ঞানীর শিক্ষা।"},"sourceNote":{"en":"Dhammapada, verse 183 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ১৮৩"}},
  {"id":"q330","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Health is the greatest of gifts, contentedness the best riches; trust is the best of relationships, Nirvana the highest happiness.","bn":"সুস্থতা সবচেয়ে বড় উপহার, সন্তুষ্টি সবচেয়ে বড় সম্পদ, বিশ্বাস সবচেয়ে ভালো সম্পর্ক, আর নির্বাণ সর্বোচ্চ সুখ।"},"sourceNote":{"en":"Dhammapada, verse 204 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ২০৪"}},
  {"id":"q331","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"As a solid rock is not shaken by the wind, wise people falter not amidst blame and praise.","bn":"যেমন শক্ত পাথর বাতাসে নড়ে না, তেমনি জ্ঞানীরা নিন্দা বা প্রশংসায় টলে না।"},"sourceNote":{"en":"Dhammapada, verse 81 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ৮১"}},
  {"id":"q332","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Even by the falling of water-drops a water-pot is filled; the wise man becomes full of good, even if he gather it little by little.","bn":"ফোঁটা ফোঁটা পানিতেই কলস ভরে; জ্ঞানী মানুষও অল্প অল্প করে ভালো জমিয়ে পূর্ণ হয়।"},"sourceNote":{"en":"Dhammapada, verse 122 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ১২২"}},
  {"id":"q333","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Not the perversities of others, not their sins of commission or omission, but his own misdeeds and negligences should a sage take notice of.","bn":"অন্যের দোষ বা ভুল নয়, জ্ঞানী মানুষ খেয়াল রাখে নিজের ভুল আর অবহেলার দিকে।"},"sourceNote":{"en":"Dhammapada, verse 50 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ৫০"}},
  {"id":"q334","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"No longer talk at all about the kind of man that a good man ought to be, but be such.","bn":"ভালো মানুষ কেমন হওয়া উচিত, তা নিয়ে আর কথা নয়; বরং নিজেই তেমন হও।"},"sourceNote":{"en":"Meditations 10.16 (tr. George Long, public domain)","bn":"মেডিটেশনস ১০.১৬"}},
  {"id":"q335","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"The best way of avenging thyself is not to become like the wrong doer.","bn":"প্রতিশোধের সবচেয়ে ভালো উপায় হলো অন্যায়কারীর মতো না হওয়া।"},"sourceNote":{"en":"Meditations 6.6 (tr. George Long, public domain)","bn":"মেডিটেশনস ৬.৬"}},
  {"id":"q336","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Look within. Within is the fountain of good, and it will ever bubble up, if thou wilt ever dig.","bn":"নিজের ভেতরে তাকাও। ভেতরেই আছে ভালোর ঝরনা; খুঁড়তে থাকলে তা সবসময় উপচে উঠবে।"},"sourceNote":{"en":"Meditations 7.59 (tr. George Long, public domain)","bn":"মেডিটেশনস ৭.৫৯"}},
  {"id":"q337","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Do not act as if thou wert going to live ten thousand years. While thou livest, while it is in thy power, be good.","bn":"এমনভাবে চলো না যেন দশ হাজার বছর বাঁচবে। যতদিন বেঁচে আছ, যতক্ষণ পারো, ভালো থাকো।"},"sourceNote":{"en":"Meditations 4.17 (tr. George Long, public domain)","bn":"মেডিটেশনস ৪.১৭"}},
  {"id":"q338","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"Hold every hour in your grasp.","bn":"প্রতিটা ঘণ্টা শক্ত করে ধরে রাখো।"},"sourceNote":{"en":"Moral Letters to Lucilius, Letter 1 (tr. R. M. Gummere, public domain)","bn":"লুসিলিয়াসকে চিঠি, চিঠি ১"}},
  {"id":"q339","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"It is not the man who has too little, but the man who craves more, that is poor.","bn":"যার কম আছে সে গরিব নয়; যে আরও বেশি চায়, সে-ই গরিব।"},"sourceNote":{"en":"Moral Letters to Lucilius, Letter 2 (tr. R. M. Gummere, public domain)","bn":"লুসিলিয়াসকে চিঠি, চিঠি ২"}},
  {"id":"q340","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"Men learn while they teach.","bn":"মানুষ শেখাতে শেখাতেই শেখে।"},"sourceNote":{"en":"Moral Letters to Lucilius, Letter 7 (tr. R. M. Gummere, public domain)","bn":"লুসিলিয়াসকে চিঠি, চিঠি ৭"}},
  {"id":"q341","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"It is not that we have a short space of time, but that we waste much of it.","bn":"আমাদের সময় কম, ব্যাপারটা তা নয়; আসলে আমরা অনেকটা সময় নষ্ট করি।"},"sourceNote":{"en":"On the Shortness of Life, 1 (tr. J. W. Basore, public domain)","bn":"জীবনের সংক্ষিপ্ততা প্রসঙ্গে, ১"}},
  {"id":"q342","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"If you would be loved, love.","bn":"ভালোবাসা পেতে চাইলে, ভালোবাসো।"},"sourceNote":{"en":"Moral Letters to Lucilius, Letter 9, quoting Hecato (tr. R. M. Gummere, public domain)","bn":"লুসিলিয়াসকে চিঠি, চিঠি ৯ (হেকাতোর উক্তি উদ্ধৃত)"}},
  {"id":"q343","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"When I walk along with two others, they may serve me as my teachers.","bn":"আমি যখন আরও দুজনের সাথে হাঁটি, তারা আমার শিক্ষক হতে পারে।"},"sourceNote":{"en":"Analects 7.22 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৭.২২"}},
  {"id":"q344","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"What the superior man seeks, is in himself. What the mean man seeks, is in others.","bn":"মহৎ মানুষ নিজের মধ্যে খোঁজে; ছোট মনের মানুষ অন্যের মধ্যে খোঁজে।"},"sourceNote":{"en":"Analects 15.21 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১৫.২১"}},
  {"id":"q345","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"The wise are free from perplexities; the virtuous from anxiety; and the bold from fear.","bn":"জ্ঞানী বিভ্রান্তি থেকে মুক্ত, সৎ মানুষ দুশ্চিন্তা থেকে মুক্ত, আর সাহসী ভয় থেকে মুক্ত।"},"sourceNote":{"en":"Analects 9.29 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৯.২৯"}},
  {"id":"q346","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"When we see men of worth, we should think of equaling them; when we see men of a contrary character, we should turn inwards and examine ourselves.","bn":"গুণী মানুষ দেখলে তাদের মতো হওয়ার কথা ভাবো; উল্টো চরিত্রের মানুষ দেখলে নিজের ভেতরটা পরীক্ষা করো।"},"sourceNote":{"en":"Analects 4.17 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৪.১৭"}},
  {"id":"q347","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"To have faults and not to reform them, this, indeed, should be pronounced having faults.","bn":"ভুল করে তা না শোধরানোই আসল ভুল।"},"sourceNote":{"en":"Analects 15.30 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১৫.৩০"}},
  {"id":"q348","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"If a man keeps cherishing his old knowledge, so as continually to be acquiring new, he may be a teacher of others.","bn":"যে পুরোনো জ্ঞান যত্নে রাখে আর সবসময় নতুন জ্ঞান অর্জন করে, সে অন্যদের শিক্ষক হতে পারে।"},"sourceNote":{"en":"Analects 2.11 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ২.১১"}},
  {"id":"q349","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"He who is satisfied with his lot is rich.","bn":"যে নিজের যা আছে তাতে সন্তুষ্ট, সে-ই ধনী।"},"sourceNote":{"en":"Tao Te Ching, ch. 33 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৩৩"}},
  {"id":"q350","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"The highest excellence is like that of water.","bn":"সর্বোচ্চ গুণ পানির মতো।"},"sourceNote":{"en":"Tao Te Ching, ch. 8 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৮"}},
  {"id":"q351","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"All difficult things in the world are sure to arise from a previous state in which they were easy, and all great things from one in which they were small.","bn":"পৃথিবীর সব কঠিন কাজ একসময় সহজ ছিল, আর সব বড় জিনিস একসময় ছোট ছিল।"},"sourceNote":{"en":"Tao Te Ching, ch. 63 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৬৩"}},
  {"id":"q352","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"Sincere words are not fine; fine words are not sincere.","bn":"সত্যিকারের কথা সুন্দর সাজানো হয় না; সাজানো কথা সত্যিকারের হয় না।"},"sourceNote":{"en":"Tao Te Ching, ch. 81 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৮১"}},
  {"id":"q353","category":"philosophy","confidence":"verified","origin":"greek","author":{"en":"Epictetus","bn":"এপিক্টেটাস"},"role":{"en":"Greek Stoic philosopher","bn":"গ্রিক স্টোয়িক দার্শনিক"},"text":{"en":"No man is free who is not master of himself.","bn":"যে নিজের ওপর কর্তৃত্ব রাখে না, সে স্বাধীন নয়।"},"sourceNote":{"en":"Fragments (Stobaeus), tr. George Long","bn":"খণ্ডাংশ"}},
  {"id":"q354","category":"philosophy","confidence":"verified","origin":"greek","author":{"en":"Epictetus","bn":"এপিক্টেটাস"},"role":{"en":"Greek Stoic philosopher","bn":"গ্রিক স্টোয়িক দার্শনিক"},"text":{"en":"If you want to improve, be content to be thought foolish and stupid.","bn":"উন্নতি করতে চাইলে, অন্যরা তোমাকে বোকা ভাবলে মেনে নাও।"},"sourceNote":{"en":"Enchiridion 13","bn":"এনকিরিডিয়ন ১৩"}},
  {"id":"q355","category":"philosophy","confidence":"attributed","origin":"greek","author":{"en":"Socrates","bn":"সক্রেটিস"},"role":{"en":"Greek philosopher","bn":"গ্রিক দার্শনিক"},"text":{"en":"I know that I know nothing.","bn":"আমি জানি যে আমি কিছুই জানি না।"},"sourceNote":{"en":"Paraphrase of Plato's Apology 21d","bn":"প্লেটোর অ্যাপোলজি ২১ঘ-এর সংক্ষিপ্ত রূপ"}},
  {"id":"q356","category":"philosophy","confidence":"verified","origin":"greek","author":{"en":"Aristotle","bn":"অ্যারিস্টটল"},"role":{"en":"Greek philosopher","bn":"গ্রিক দার্শনিক"},"text":{"en":"Man is by nature a political animal.","bn":"মানুষ স্বভাবতই সমাজবদ্ধ প্রাণী।"},"sourceNote":{"en":"Politics, Book 1","bn":"পলিটিক্স, খণ্ড ১"}},
  {"id":"q357","category":"philosophy","confidence":"attributed","origin":"greek","author":{"en":"Heraclitus","bn":"হেরাক্লিটাস"},"role":{"en":"Greek philosopher","bn":"গ্রিক দার্শনিক"},"text":{"en":"The only constant in life is change.","bn":"জীবনে একমাত্র স্থায়ী জিনিস হলো পরিবর্তন।"},"sourceNote":{"en":"Popular paraphrase of his fragments","bn":"তাঁর খণ্ডাংশের জনপ্রিয় রূপ"}},
  {"id":"q358","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Never leave that till to-morrow, which you can do to-day.","bn":"আজ যা করতে পারো, তা কালকের জন্য ফেলে রেখো না।"},"sourceNote":{"en":"Poor Richard's Almanack, 1757 (The Way to Wealth)","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৫৭"}},
  {"id":"q359","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Have you somewhat to do to-morrow, do it to-day.","bn":"কাল কিছু করার থাকলে, আজই করো।"},"sourceNote":{"en":"Poor Richard's Almanack, 1742","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৪২"}},
  {"id":"q360","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Mark Twain","bn":"মার্ক টোয়েন"},"role":{"en":"Writer and humorist","bn":"লেখক ও রসসাহিত্যিক"},"text":{"en":"Whenever you find yourself on the side of the majority, it is time to pause and reflect.","bn":"যখনই দেখবে তুমি সংখ্যাগরিষ্ঠের দলে, তখন একটু থেমে ভাবো।"},"sourceNote":{"en":"Notebook, 1904","bn":"নোটবুক, ১৯০৪"}},
  {"id":"q361","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Mark Twain","bn":"মার্ক টোয়েন"},"role":{"en":"Writer and humorist","bn":"লেখক ও রসসাহিত্যিক"},"text":{"en":"Courage is resistance to fear, mastery of fear — not absence of fear.","bn":"সাহস মানে ভয়কে রুখে দাঁড়ানো, ভয়কে জয় করা; ভয় না থাকা নয়।"},"sourceNote":{"en":"Pudd'nhead Wilson, 1894","bn":"পাডনহেড উইলসন, ১৮৯৪"}},
  {"id":"q362","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Mark Twain","bn":"মার্ক টোয়েন"},"role":{"en":"Writer and humorist","bn":"লেখক ও রসসাহিত্যিক"},"text":{"en":"Let us endeavor so to live that when we come to die even the undertaker will be sorry.","bn":"এমনভাবে বাঁচার চেষ্টা করি, যেন মারা গেলে কবর খোঁড়ার লোকটিও দুঃখ পায়।"},"sourceNote":{"en":"Pudd'nhead Wilson, 1894","bn":"পাডনহেড উইলসন, ১৮৯৪"}},
  {"id":"q363","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Cowards die many times before their deaths; the valiant never taste of death but once.","bn":"কাপুরুষ মৃত্যুর আগে বহুবার মরে; সাহসী মৃত্যুর স্বাদ নেয় একবারই।"},"sourceNote":{"en":"Julius Caesar, Act 2, Scene 2","bn":"জুলিয়াস সিজার, অঙ্ক ২, দৃশ্য ২"}},
  {"id":"q364","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Brevity is the soul of wit.","bn":"সংক্ষিপ্ততাই বুদ্ধির প্রাণ।"},"sourceNote":{"en":"Hamlet, Act 2, Scene 2","bn":"হ্যামলেট, অঙ্ক ২, দৃশ্য ২"}},
  {"id":"q365","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"How far that little candle throws his beams! So shines a good deed in a naughty world.","bn":"ছোট্ট মোমবাতি কত দূর আলো ছড়ায়! খারাপ পৃথিবীতে ভালো কাজও তেমনি জ্বলে।"},"sourceNote":{"en":"The Merchant of Venice, Act 5, Scene 1","bn":"দ্য মার্চেন্ট অব ভেনিস, অঙ্ক ৫, দৃশ্য ১"}},
  {"id":"q366","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Wisely and slow; they stumble that run fast.","bn":"ধীরে আর বুঝে চলো; যারা দ্রুত দৌড়ায়, তারাই হোঁচট খায়।"},"sourceNote":{"en":"Romeo and Juliet, Act 2, Scene 3","bn":"রোমিও অ্যান্ড জুলিয়েট, অঙ্ক ২, দৃশ্য ৩"}},
  {"id":"q367","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Nothing great was ever achieved without enthusiasm.","bn":"উৎসাহ ছাড়া কখনো বড় কিছু অর্জিত হয়নি।"},"sourceNote":{"en":"Essay \"Circles\", 1841","bn":"প্রবন্ধ \"সার্কেলস\", ১৮৪১"}},
  {"id":"q368","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"The only way to have a friend is to be one.","bn":"বন্ধু পাওয়ার একমাত্র উপায় হলো নিজে বন্ধু হওয়া।"},"sourceNote":{"en":"Essay \"Friendship\", 1841","bn":"প্রবন্ধ \"ফ্রেন্ডশিপ\", ১৮৪১"}},
  {"id":"q369","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"To be great is to be misunderstood.","bn":"মহান হওয়া মানে ভুল বোঝা হওয়া।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\", ১৮৪১"}},
  {"id":"q370","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Rather than love, than money, than fame, give me truth.","bn":"ভালোবাসা, টাকা বা খ্যাতির চেয়ে আমাকে সত্য দাও।"},"sourceNote":{"en":"Walden, 1854","bn":"ওয়ালডেন, ১৮৫৪"}},
  {"id":"q371","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"It is not enough to be busy; so are the ants. The question is: what are we busy about?","bn":"শুধু ব্যস্ত থাকাই যথেষ্ট নয়; পিঁপড়েরাও ব্যস্ত। প্রশ্ন হলো, আমরা কী নিয়ে ব্যস্ত?"},"sourceNote":{"en":"Letter to H. G. O. Blake, 1857","bn":"এইচ. জি. ও. ব্লেককে চিঠি, ১৮৫৭"}},
  {"id":"q372","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Walt Whitman","bn":"ওয়াল্ট হুইটম্যান"},"role":{"en":"Poet (Leaves of Grass)","bn":"কবি (লিভস অব গ্রাস)"},"text":{"en":"I am large, I contain multitudes.","bn":"আমি বিশাল, আমার ভেতরে অসংখ্য আমি।"},"sourceNote":{"en":"Song of Myself, Leaves of Grass","bn":"সং অব মাইসেলফ, লিভস অব গ্রাস"}},
  {"id":"q373","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Emily Dickinson","bn":"এমিলি ডিকিনসন"},"role":{"en":"Poet","bn":"কবি"},"text":{"en":"That it will never come again is what makes life so sweet.","bn":"আর কখনো ফিরে আসবে না, এটাই জীবনকে এত মধুর করে।"},"sourceNote":{"en":"Poem beginning \"That it will never come again\"","bn":"কবিতা \"That it will never come again\""}},
  {"id":"q374","category":"writers","confidence":"verified","origin":"european","author":{"en":"Charles Dickens","bn":"চার্লস ডিকেন্স"},"role":{"en":"Novelist (Oliver Twist)","bn":"ঔপন্যাসিক (অলিভার টুইস্ট)"},"text":{"en":"Have a heart that never hardens, and a temper that never tires, and a touch that never hurts.","bn":"এমন হৃদয় রাখো যা কখনো কঠিন হয় না, এমন মেজাজ যা কখনো ক্লান্ত হয় না, এমন স্পর্শ যা কখনো আঘাত করে না।"},"sourceNote":{"en":"Our Mutual Friend, 1865","bn":"আওয়ার মিউচুয়াল ফ্রেন্ড, ১৮৬৫"}},
  {"id":"q375","category":"writers","confidence":"verified","origin":"european","author":{"en":"Leo Tolstoy","bn":"লিও তলস্তয়"},"role":{"en":"Russian novelist","bn":"রুশ ঔপন্যাসিক"},"text":{"en":"There is no greatness where there is not simplicity, goodness, and truth.","bn":"যেখানে সরলতা, ভালোত্ব আর সত্য নেই, সেখানে মহত্ত্বও নেই।"},"sourceNote":{"en":"War and Peace, 1869","bn":"ওয়ার অ্যান্ড পিস, ১৮৬৯"}},
  {"id":"q376","category":"writers","confidence":"attributed","origin":"european","author":{"en":"Johann Wolfgang von Goethe","bn":"ইয়োহান ভোলফগাং ফন গ্যোটে"},"role":{"en":"German poet and thinker","bn":"জার্মান কবি ও চিন্তাবিদ"},"text":{"en":"Treat people as if they were what they ought to be, and you help them become what they are capable of being.","bn":"মানুষের সঙ্গে এমন আচরণ করো যেন তারা যা হওয়া উচিত তা-ই, তাহলে তুমি তাদের সেরা হতে সাহায্য করবে।"},"sourceNote":{"en":"Wilhelm Meister's Apprenticeship (paraphrase)","bn":"উইলহেম মাইস্টার্স অ্যাপ্রেন্টিসশিপ (সংক্ষিপ্ত রূপ)"}},
  {"id":"q377","category":"philosophy","confidence":"verified","origin":"european","author":{"en":"Friedrich Nietzsche","bn":"ফ্রিডরিখ নিৎশে"},"role":{"en":"German philosopher","bn":"জার্মান দার্শনিক"},"text":{"en":"That which does not kill us makes us stronger.","bn":"যা আমাদের মেরে ফেলে না, তা আমাদের আরও শক্ত করে।"},"sourceNote":{"en":"Twilight of the Idols, 1888","bn":"টোয়াইলাইট অব দ্য আইডলস, ১৮৮৮"}},
  {"id":"q378","category":"philosophy","confidence":"verified","origin":"european","author":{"en":"Friedrich Nietzsche","bn":"ফ্রিডরিখ নিৎশে"},"role":{"en":"German philosopher","bn":"জার্মান দার্শনিক"},"text":{"en":"Without music, life would be a mistake.","bn":"সংগীত ছাড়া জীবন একটা ভুল হতো।"},"sourceNote":{"en":"Twilight of the Idols, 1888","bn":"টোয়াইলাইট অব দ্য আইডলস, ১৮৮৮"}},
  {"id":"q379","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Generosity is giving more than you can, and pride is taking less than you need.","bn":"উদারতা মানে সামর্থ্যের চেয়ে বেশি দেওয়া, আর আত্মসম্মান মানে প্রয়োজনের চেয়ে কম নেওয়া।"},"sourceNote":{"en":"Sand and Foam, 1926","bn":"স্যান্ড অ্যান্ড ফোম, ১৯২৬"}},
  {"id":"q380","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"I have learned silence from the talkative, toleration from the intolerant, and kindness from the unkind.","bn":"বাচাল থেকে নীরবতা, অসহিষ্ণু থেকে সহনশীলতা আর নির্দয় থেকে দয়া শিখেছি।"},"sourceNote":{"en":"Sand and Foam, 1926","bn":"স্যান্ড অ্যান্ড ফোম, ১৯২৬"}},
  {"id":"q381","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Let life be beautiful like summer flowers and death like autumn leaves.","bn":"জীবন হোক গ্রীষ্মের ফুলের মতো সুন্দর, আর মৃত্যু হোক শরতের পাতার মতো।"},"sourceNote":{"en":"Stray Birds, 1916","bn":"স্ট্রে বার্ডস, ১৯১৬"}},
  {"id":"q382","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"The water in a vessel is sparkling; the water in the sea is dark. The small truth has words that are clear; the great truth has great silence.","bn":"পাত্রের পানি ঝলমল করে, সমুদ্রের পানি গাঢ়। ছোট সত্যের ভাষা স্পষ্ট; বড় সত্যের আছে গভীর নীরবতা।"},"sourceNote":{"en":"Stray Birds, 1916","bn":"স্ট্রে বার্ডস, ১৯১৬"}},
  {"id":"q383","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"We read the world wrong and say that it deceives us.","bn":"আমরা পৃথিবীকে ভুল পড়ি, আর বলি পৃথিবী আমাদের ঠকায়।"},"sourceNote":{"en":"Stray Birds, 1916","bn":"স্ট্রে বার্ডস, ১৯১৬"}},
  /* ---- more checked quotes ---- */
  {"id":"q384","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"The strong believer is better and more beloved to Allah than the weak believer, while there is good in both.","bn":"শক্তিশালী মুমিন দুর্বল মুমিনের চেয়ে উত্তম এবং আল্লাহর কাছে বেশি প্রিয়, তবে উভয়ের মধ্যেই কল্যাণ আছে।"},"sourceNote":{"en":"Hadith · Sahih Muslim 2664","bn":"হাদিস · সহিহ মুসলিম ২৬৬৪"}},
  {"id":"q385","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Richness is not having many possessions; rather, true richness is the richness of the soul.","bn":"অনেক সম্পদ থাকলেই ধনী হওয়া যায় না; আসল ধনী হলো মনের ধনী।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 6446; Sahih Muslim 1051","bn":"হাদিস · সহিহ বুখারি ৬৪৪৬; সহিহ মুসলিম ১০৫১"}},
  {"id":"q386","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Modesty brings nothing but good.","bn":"লজ্জাশীলতা কল্যাণ ছাড়া আর কিছুই আনে না।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 6117; Sahih Muslim 37","bn":"হাদিস · সহিহ বুখারি ৬১১৭; সহিহ মুসলিম ৩৭"}},
  {"id":"q387","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"The upper hand is better than the lower hand.","bn":"ওপরের হাত (যে দেয়) নিচের হাতের (যে নেয়) চেয়ে উত্তম।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 1429; Sahih Muslim 1033","bn":"হাদিস · সহিহ বুখারি ১৪২৯; সহিহ মুসলিম ১০৩৩"}},
  {"id":"q388","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Be in this world as if you were a stranger or a traveller.","bn":"দুনিয়ায় এমনভাবে থাকো, যেন তুমি একজন অপরিচিত বা পথিক।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 6416","bn":"হাদিস · সহিহ বুখারি ৬৪১৬"}},
  {"id":"q389","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Every act of goodness is charity.","bn":"প্রতিটি ভালো কাজই সদকা।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 6021; Sahih Muslim 1005","bn":"হাদিস · সহিহ বুখারি ৬০২১; সহিহ মুসলিম ১০০৫"}},
  {"id":"q390","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Fear Allah wherever you are; follow a bad deed with a good one and it will erase it; and treat people with good character.","bn":"যেখানেই থাকো আল্লাহকে ভয় করো; খারাপ কাজের পর ভালো কাজ করো, তা খারাপটাকে মুছে দেবে; আর মানুষের সঙ্গে সুন্দর আচরণ করো।"},"sourceNote":{"en":"Hadith · Jami at-Tirmidhi 1987","bn":"হাদিস · জামে তিরমিজি ১৯৮৭"}},
  {"id":"q391","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Feed the hungry, visit the sick, and set free the captive.","bn":"ক্ষুধার্তকে খাবার দাও, অসুস্থকে দেখতে যাও, আর বন্দিকে মুক্ত করো।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 5649","bn":"হাদিস · সহিহ বুখারি ৫৬৪৯"}},
  {"id":"q392","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Isra, 17:24","bn":"সূরা আল-ইসরা, ১৭:২৪"},"original":{"text":"وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا","lang":"ar","dir":"rtl"},"text":{"en":"And lower to them the wing of humility out of mercy and say, \"My Lord, have mercy upon them as they brought me up [when I was] small.\"","bn":"আর দয়াবশে তাদের প্রতি বিনয়ের ডানা নত করো এবং বলো, \"হে আমার রব, তাদের প্রতি দয়া করো, যেমন তারা আমাকে ছোটবেলায় লালন-পালন করেছেন।\""},"sourceNote":{"en":"Qur'an 17:24 · English: Sahih International","bn":"কুরআন ১৭:২৪ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q393","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah An-Nahl, 16:128","bn":"সূরা আন-নাহল, ১৬:১২৮"},"original":{"text":"إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا وَّالَّذِينَ هُم مُّحْسِنُونَ","lang":"ar","dir":"rtl"},"text":{"en":"Indeed, Allah is with those who fear Him and those who are doers of good.","bn":"নিশ্চয়ই আল্লাহ তাদের সঙ্গে আছেন, যারা তাঁকে ভয় করে এবং যারা সৎকর্ম করে।"},"sourceNote":{"en":"Qur'an 16:128 · English: Sahih International","bn":"কুরআন ১৬:১২৮ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q394","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Baqarah, 2:195","bn":"সূরা আল-বাকারা, ২:১৯৫"},"original":{"text":"وَأَحْسِنُوا إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ","lang":"ar","dir":"rtl"},"text":{"en":"And do good; indeed, Allah loves the doers of good.","bn":"আর সৎকর্ম করো; নিশ্চয়ই আল্লাহ সৎকর্মশীলদের ভালোবাসেন।"},"sourceNote":{"en":"Qur'an 2:195 · English: Sahih International","bn":"কুরআন ২:১৯৫ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q395","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah At-Tawbah, 9:40","bn":"সূরা আত-তাওবা, ৯:৪০"},"original":{"text":"لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا","lang":"ar","dir":"rtl"},"text":{"en":"Do not grieve; indeed Allah is with us.","bn":"দুঃখ কোরো না, নিশ্চয়ই আল্লাহ আমাদের সঙ্গে আছেন।"},"sourceNote":{"en":"Qur'an 9:40 · English: Sahih International","bn":"কুরআন ৯:৪০ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q396","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Ibrahim, 14:7","bn":"সূরা ইবরাহিম, ১৪:৭"},"original":{"text":"لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ","lang":"ar","dir":"rtl"},"text":{"en":"If you are grateful, I will surely increase you [in favor].","bn":"যদি তোমরা কৃতজ্ঞ হও, তবে আমি অবশ্যই তোমাদের আরও বাড়িয়ে দেব।"},"sourceNote":{"en":"Qur'an 14:7 · English: Sahih International","bn":"কুরআন ১৪:৭ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q397","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Ghafir, 40:60","bn":"সূরা গাফির, ৪০:৬০"},"original":{"text":"ادْعُونِي أَسْتَجِبْ لَكُمْ","lang":"ar","dir":"rtl"},"text":{"en":"Call upon Me; I will respond to you.","bn":"আমাকে ডাকো, আমি তোমাদের ডাকে সাড়া দেব।"},"sourceNote":{"en":"Qur'an 40:60 · English: Sahih International","bn":"কুরআন ৪০:৬০ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q398","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Isra, 17:81","bn":"সূরা আল-ইসরা, ১৭:৮১"},"original":{"text":"جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ إِنَّ الْبَاطِلَ كَانَ زَهُوقًا","lang":"ar","dir":"rtl"},"text":{"en":"Truth has come, and falsehood has departed. Indeed is falsehood, [by nature], ever bound to depart.","bn":"সত্য এসেছে, মিথ্যা বিলুপ্ত হয়েছে; নিশ্চয়ই মিথ্যা বিলুপ্ত হওয়ারই ছিল।"},"sourceNote":{"en":"Qur'an 17:81 · English: Sahih International","bn":"কুরআন ১৭:৮১ · বাংলা অর্থ প্রচলিত অনুবাদ অনুসারে"}},
  {"id":"q399","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Proverbs 4:23","bn":"হিতোপদেশ ৪:২৩"},"text":{"en":"Keep thy heart with all diligence; for out of it are the issues of life.","bn":"সব যত্ন দিয়ে তোমার হৃদয়কে রক্ষা করো, কারণ সেখান থেকেই জীবনের সবকিছু বের হয়।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q400","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Proverbs 17:22","bn":"হিতোপদেশ ১৭:২২"},"text":{"en":"A merry heart doeth good like a medicine.","bn":"আনন্দিত মন ওষুধের মতো উপকার করে।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q401","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Proverbs 3:5","bn":"হিতোপদেশ ৩:৫"},"text":{"en":"Trust in the LORD with all thine heart; and lean not unto thine own understanding.","bn":"সমস্ত হৃদয় দিয়ে প্রভুর ওপর ভরসা রাখো, আর নিজের বুদ্ধির ওপর নির্ভর কোরো না।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q402","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Psalm 118:24","bn":"গীতসংহিতা ১১৮:২৪"},"text":{"en":"This is the day which the LORD hath made; we will rejoice and be glad in it.","bn":"এই সেই দিন, যা প্রভু বানিয়েছেন; আমরা এতে আনন্দ করব ও খুশি হব।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q403","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Matthew 5:14","bn":"মথি ৫:১৪"},"text":{"en":"Ye are the light of the world.","bn":"তোমরাই জগতের আলো।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q404","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Ecclesiastes 9:10","bn":"উপদেশক ৯:১০"},"text":{"en":"Whatsoever thy hand findeth to do, do it with thy might.","bn":"তোমার হাতে যে কাজই আসুক, তা সর্বশক্তি দিয়ে করো।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q405","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"James 1:19","bn":"যাকোব ১:১৯"},"text":{"en":"Let every man be swift to hear, slow to speak, slow to wrath.","bn":"প্রত্যেকে শুনতে তৎপর, বলতে ধীর আর রাগে ধীর হোক।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q406","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Romans 12:21","bn":"রোমীয় ১২:২১"},"text":{"en":"Be not overcome of evil, but overcome evil with good.","bn":"মন্দের কাছে হেরে যেয়ো না, বরং ভালো দিয়ে মন্দকে জয় করো।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q407","category":"faith","confidence":"verified","origin":"levant","author":{"en":"The Bible","bn":"বাইবেল"},"role":{"en":"Proverbs 22:6","bn":"হিতোপদেশ ২২:৬"},"text":{"en":"Train up a child in the way he should go: and when he is old, he will not depart from it.","bn":"শিশুকে তার চলার সঠিক পথে শিক্ষা দাও; বড় হলেও সে সেই পথ ছাড়বে না।"},"sourceNote":{"en":"King James Version (public domain)","bn":"ইংরেজি: কিং জেমস সংস্করণ"}},
  {"id":"q408","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Earnestness is the path of immortality, thoughtlessness the path of death.","bn":"আন্তরিক মনোযোগই অমরত্বের পথ, অমনোযোগ মৃত্যুর পথ।"},"sourceNote":{"en":"Dhammapada, verse 21 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ২১"}},
  {"id":"q409","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Well-makers lead the water; fletchers bend the arrow; carpenters bend a log of wood; wise people fashion themselves.","bn":"সেচকারী পানিকে পথ দেখায়, তিরনির্মাতা তির বাঁকায়, কাঠমিস্ত্রি কাঠ গড়ে; জ্ঞানীরা নিজেকে গড়ে।"},"sourceNote":{"en":"Dhammapada, verse 80 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ৮০"}},
  {"id":"q410","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Let each man direct himself first to what is proper, then let him teach others; thus a wise man will not suffer.","bn":"প্রথমে নিজেকে সঠিক পথে চালাও, তারপর অন্যকে শেখাও; এভাবে জ্ঞানী কষ্ট পান না।"},"sourceNote":{"en":"Dhammapada, verse 158 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ১৫৮"}},
  {"id":"q411","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Let us live happily then, not hating those who hate us!","bn":"চলো সুখে বাঁচি, যারা আমাদের ঘৃণা করে তাদের ঘৃণা না করে!"},"sourceNote":{"en":"Dhammapada, verse 197 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ১৯৭"}},
  {"id":"q412","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Speak the truth, do not yield to anger; give, if thou art asked for little.","bn":"সত্য বলো, রাগের কাছে হার মেনো না; কেউ অল্প চাইলে দাও।"},"sourceNote":{"en":"Dhammapada, verse 224 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ২২৪"}},
  {"id":"q413","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"The fault of others is easily perceived, but that of oneself is difficult to perceive.","bn":"অন্যের দোষ সহজেই চোখে পড়ে, কিন্তু নিজের দোষ দেখা কঠিন।"},"sourceNote":{"en":"Dhammapada, verse 252 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ২৫২"}},
  {"id":"q414","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"You yourself must make an effort. The Buddhas are only preachers.","bn":"চেষ্টা তোমাকেই করতে হবে। বুদ্ধগণ শুধু পথ দেখান।"},"sourceNote":{"en":"Dhammapada, verse 276 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ২৭৬"}},
  {"id":"q415","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"In the morning when thou risest unwillingly, let this thought be present: I am rising to the work of a human being.","bn":"সকালে অনিচ্ছায় উঠলে মনে রেখো: আমি একজন মানুষের কাজ করতে উঠছি।"},"sourceNote":{"en":"Meditations 5.1 (tr. George Long, public domain)","bn":"মেডিটেশনস ৫.১"}},
  {"id":"q416","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Men exist for the sake of one another. Teach them then or bear with them.","bn":"মানুষ একে অপরের জন্যই বাঁচে। তাই তাদের শেখাও, নয়তো সহ্য করো।"},"sourceNote":{"en":"Meditations 8.59 (tr. George Long, public domain)","bn":"মেডিটেশনস ৮.৫৯"}},
  {"id":"q417","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Since it is possible that thou mayest depart from life this very moment, regulate every act and thought accordingly.","bn":"যেকোনো মুহূর্তে জীবন শেষ হতে পারে, তাই প্রতিটি কাজ আর ভাবনা সেভাবেই সাজাও।"},"sourceNote":{"en":"Meditations 2.11 (tr. George Long, public domain)","bn":"মেডিটেশনস ২.১১"}},
  {"id":"q418","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Nowhere either with more quiet or more freedom from trouble does a man retire than into his own soul.","bn":"মানুষ নিজের মনের ভেতরে যতটা শান্তি আর মুক্তি পায়, আর কোথাও তা পায় না।"},"sourceNote":{"en":"Meditations 4.3 (tr. George Long, public domain)","bn":"মেডিটেশনস ৪.৩"}},
  {"id":"q419","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"I have often wondered how it is that every man loves himself more than all the rest of men, but yet sets less value on his own opinion of himself than on the opinion of others.","bn":"প্রায়ই অবাক হই, প্রত্যেকে নিজেকে সবার চেয়ে বেশি ভালোবাসে, অথচ নিজের সম্পর্কে নিজের মতের চেয়ে অন্যের মতকে বেশি দাম দেয়।"},"sourceNote":{"en":"Meditations 12.4 (tr. George Long, public domain)","bn":"মেডিটেশনস ১২.৪"}},
  {"id":"q420","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"The perfection of moral character consists in this, in passing every day as the last.","bn":"চরিত্রের পূর্ণতা হলো প্রতিটি দিনকে শেষ দিনের মতো কাটানো।"},"sourceNote":{"en":"Meditations 7.69 (tr. George Long, public domain)","bn":"মেডিটেশনস ৭.৬৯"}},
  {"id":"q421","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"Nothing, Lucilius, is ours, except time.","bn":"লুসিলিয়াস, সময় ছাড়া আর কিছুই আমাদের নিজের নয়।"},"sourceNote":{"en":"Moral Letters to Lucilius, Letter 1 (tr. R. M. Gummere, public domain)","bn":"লুসিলিয়াসকে চিঠি, চিঠি ১"}},
  {"id":"q422","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"Everywhere means nowhere.","bn":"সব জায়গায় থাকা মানে কোথাও না থাকা।"},"sourceNote":{"en":"Moral Letters to Lucilius, Letter 2 (tr. R. M. Gummere, public domain)","bn":"লুসিলিয়াসকে চিঠি, চিঠি ২"}},
  {"id":"q423","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"If you live in harmony with nature you will never be poor; if you live according to what others think, you will never be rich.","bn":"প্রকৃতির সঙ্গে মিলে বাঁচলে কখনো গরিব হবে না; অন্যের ভাবনা অনুযায়ী বাঁচলে কখনো ধনী হবে না।"},"sourceNote":{"en":"Moral Letters to Lucilius, Letter 16 (tr. R. M. Gummere, public domain)","bn":"লুসিলিয়াসকে চিঠি, চিঠি ১৬"}},
  {"id":"q424","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"If a man knows not to which port he sails, no wind is favourable.","bn":"কোন বন্দরে যাচ্ছে না জানলে কোনো বাতাসই অনুকূল নয়।"},"sourceNote":{"en":"Moral Letters to Lucilius, Letter 71 (tr. R. M. Gummere, public domain)","bn":"লুসিলিয়াসকে চিঠি, চিঠি ৭১"}},
  {"id":"q425","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"You need a change of soul rather than a change of climate.","bn":"তোমার জায়গা বদলানো নয়, মন বদলানো দরকার।"},"sourceNote":{"en":"Moral Letters to Lucilius, Letter 28 (tr. R. M. Gummere, public domain)","bn":"লুসিলিয়াসকে চিঠি, চিঠি ২৮"}},
  {"id":"q426","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Seneca","bn":"সেনেকা"},"role":{"en":"Roman Stoic philosopher","bn":"রোমান স্টোয়িক দার্শনিক"},"text":{"en":"I feel, my dear Lucilius, that I am being not only reformed, but transformed.","bn":"প্রিয় লুসিলিয়াস, মনে হচ্ছে আমি শুধু শুধরে যাচ্ছি না, পুরো বদলে যাচ্ছি।"},"sourceNote":{"en":"Moral Letters to Lucilius, Letter 6 (tr. R. M. Gummere, public domain)","bn":"লুসিলিয়াসকে চিঠি, চিঠি ৬"}},
  {"id":"q427","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"To see what is right and not to do it is want of courage.","bn":"কী সঠিক তা দেখেও না করা মানে সাহসের অভাব।"},"sourceNote":{"en":"Analects 2.24 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ২.২৪"}},
  {"id":"q428","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"When you have faults, do not fear to abandon them.","bn":"ভুল থাকলে তা ছেড়ে দিতে ভয় পেয়ো না।"},"sourceNote":{"en":"Analects 1.8 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১.৮"}},
  {"id":"q429","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"Do not be desirous to have things done quickly; do not look at small advantages.","bn":"সবকিছু তাড়াতাড়ি করে ফেলার ইচ্ছা কোরো না; ছোট লাভের দিকে তাকিয়ো না।"},"sourceNote":{"en":"Analects 13.17 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১৩.১৭"}},
  {"id":"q430","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"The superior man is modest in his speech, but exceeds in his actions.","bn":"মহৎ মানুষ কথায় বিনয়ী, কিন্তু কাজে এগিয়ে।"},"sourceNote":{"en":"Analects 14.29 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১৪.২৯"}},
  {"id":"q431","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"If a man take no thought about what is distant, he will find sorrow near at hand.","bn":"যে দূরের কথা ভাবে না, দুঃখ তার খুব কাছেই থাকে।"},"sourceNote":{"en":"Analects 15.11 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১৫.১১"}},
  {"id":"q432","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"They who know the truth are not equal to those who love it, and they who love it are not equal to those who delight in it.","bn":"যারা সত্য জানে তারা সত্যকে ভালোবাসে এমন মানুষের সমান নয়; আর যারা ভালোবাসে, তারা সত্যে আনন্দ পায় এমন মানুষের সমান নয়।"},"sourceNote":{"en":"Analects 6.18 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৬.১৮"}},
  {"id":"q433","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"He who stands on his tiptoes does not stand firm.","bn":"যে পায়ের আঙুলে ভর দিয়ে দাঁড়ায়, সে শক্ত হয়ে দাঁড়াতে পারে না।"},"sourceNote":{"en":"Tao Te Ching, ch. 24 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ২৪"}},
  {"id":"q434","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"There is no calamity greater than to be discontented with one's lot.","bn":"নিজের যা আছে তাতে অসন্তুষ্ট থাকার চেয়ে বড় বিপদ আর নেই।"},"sourceNote":{"en":"Tao Te Ching, ch. 46 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৪৬"}},
  {"id":"q435","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"There is nothing in the world more soft and weak than water, and yet for attacking things that are firm and strong there is nothing that can take precedence of it.","bn":"পৃথিবীতে পানির চেয়ে নরম আর দুর্বল কিছু নেই, অথচ শক্ত আর কঠিন জিনিসকে হার মানাতে পানির চেয়ে এগিয়ে কিছু নেই।"},"sourceNote":{"en":"Tao Te Ching, ch. 78 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৭৮"}},
  {"id":"q436","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"He who knows does not care to speak; he who is ever ready to speak about it does not know it.","bn":"যে জানে সে বেশি বলে না; যে সবসময় বলতে তৈরি, সে আসলে জানে না।"},"sourceNote":{"en":"Tao Te Ching, ch. 56 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৫৬"}},
  {"id":"q437","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"God helps them that help themselves.","bn":"যে নিজেকে সাহায্য করে, স্রষ্টা তাকে সাহায্য করেন।"},"sourceNote":{"en":"Poor Richard's Almanack, 1736","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৩৬"}},
  {"id":"q438","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Haste makes waste.","bn":"তাড়াহুড়ায় অপচয় হয়।"},"sourceNote":{"en":"Poor Richard's Almanack, 1753","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৫৩"}},
  {"id":"q439","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Little strokes fell great oaks.","bn":"ছোট ছোট আঘাতেই বড় ওক গাছ পড়ে যায়।"},"sourceNote":{"en":"Poor Richard's Almanack, 1750","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৫০"}},
  {"id":"q440","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Hide not your talents, they for use were made. What's a sun-dial in the shade?","bn":"প্রতিভা লুকিয়ে রেখো না, তা ব্যবহারের জন্যই। ছায়ায় রাখা সূর্যঘড়ির কী দাম?"},"sourceNote":{"en":"Poor Richard's Almanack, 1750","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৫০"}},
  {"id":"q441","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Eat to live, and not live to eat.","bn":"বাঁচার জন্য খাও, খাওয়ার জন্য বেঁচো না।"},"sourceNote":{"en":"Poor Richard's Almanack, 1733","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৩৩"}},
  {"id":"q442","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"There never was a good war or a bad peace.","bn":"ভালো যুদ্ধ বা খারাপ শান্তি বলে কখনো কিছু ছিল না।"},"sourceNote":{"en":"Letter to Josiah Quincy, 1783","bn":"জোসাইয়া কুইন্সিকে চিঠি, ১৭৮৩"}},
  {"id":"q443","category":"fun","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"In this world nothing can be said to be certain, except death and taxes.","bn":"এই পৃথিবীতে মৃত্যু আর কর ছাড়া কোনো কিছুই নিশ্চিত বলা যায় না।"},"sourceNote":{"en":"Letter to Jean-Baptiste Le Roy, 1789","bn":"জঁ-বাপতিস্ত ল্য রোয়াকে চিঠি, ১৭৮৯"}},
  {"id":"q444","category":"fun","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Three may keep a secret, if two of them are dead.","bn":"তিনজন একটা গোপন কথা রাখতে পারে, যদি তাদের দুজন মারা যায়।"},"sourceNote":{"en":"Poor Richard's Almanack, 1735","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৩৫"}},
  {"id":"q445","category":"fun","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Fish and visitors stink in three days.","bn":"মাছ আর অতিথি, তিন দিনেই গন্ধ ছড়ায়।"},"sourceNote":{"en":"Poor Richard's Almanack, 1736","bn":"পুওর রিচার্ডস অ্যালম্যানাক, ১৭৩৬"}},
  {"id":"q446","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Whoso would be a man must be a nonconformist.","bn":"যে সত্যিকারের মানুষ হতে চায়, তাকে সবার মতো হলে চলবে না।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\", ১৮৪১"}},
  {"id":"q447","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"A foolish consistency is the hobgoblin of little minds.","bn":"বোকার মতো একই জিনিস আঁকড়ে থাকা ছোট মনের ভূত।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\", ১৮৪১"}},
  {"id":"q448","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Insist on yourself; never imitate.","bn":"নিজের ওপর দৃঢ় থাকো; কখনো নকল কোরো না।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\", ১৮৪১"}},
  {"id":"q449","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"The first wealth is health.","bn":"প্রথম সম্পদ হলো সুস্বাস্থ্য।"},"sourceNote":{"en":"The Conduct of Life, 1860","bn":"দ্য কন্ডাক্ট অব লাইফ, ১৮৬০"}},
  {"id":"q450","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Write it on your heart that every day is the best day in the year.","bn":"হৃদয়ে লিখে রাখো: প্রতিটা দিনই বছরের সেরা দিন।"},"sourceNote":{"en":"Society and Solitude (\"Works and Days\"), 1870","bn":"সোসাইটি অ্যান্ড সলিচিউড, ১৮৭০"}},
  {"id":"q451","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"The mass of men lead lives of quiet desperation.","bn":"বেশিরভাগ মানুষ নীরব হতাশার জীবন কাটায়।"},"sourceNote":{"en":"Walden, 1854","bn":"ওয়ালডেন, ১৮৫৪"}},
  {"id":"q452","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"I went to the woods because I wished to live deliberately.","bn":"আমি বনে গিয়েছিলাম, কারণ আমি ভেবেচিন্তে বাঁচতে চেয়েছিলাম।"},"sourceNote":{"en":"Walden, 1854","bn":"ওয়ালডেন, ১৮৫৪"}},
  {"id":"q453","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"If a man does not keep pace with his companions, perhaps it is because he hears a different drummer.","bn":"কেউ যদি সঙ্গীদের সঙ্গে তাল না মেলায়, হয়তো সে অন্য কোনো ঢোলের শব্দ শুনছে।"},"sourceNote":{"en":"Walden, 1854","bn":"ওয়ালডেন, ১৮৫৪"}},
  {"id":"q454","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Heaven is under our feet as well as over our heads.","bn":"স্বর্গ যেমন মাথার ওপরে, তেমনি পায়ের নিচেও।"},"sourceNote":{"en":"Walden, 1854","bn":"ওয়ালডেন, ১৮৫৪"}},
  {"id":"q455","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"A man is rich in proportion to the number of things which he can afford to let alone.","bn":"মানুষ ততটাই ধনী, যতগুলো জিনিস সে ছাড়াও চলতে পারে।"},"sourceNote":{"en":"Walden, 1854","bn":"ওয়ালডেন, ১৮৫৪"}},
  {"id":"q456","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Mark Twain","bn":"মার্ক টোয়েন"},"role":{"en":"Writer and humorist","bn":"লেখক ও রসসাহিত্যিক"},"text":{"en":"Always do right. This will gratify some people and astonish the rest.","bn":"সবসময় সঠিক কাজ করো। এতে কিছু মানুষ খুশি হবে, বাকিরা অবাক হবে।"},"sourceNote":{"en":"Card to the Young People's Society, Brooklyn, 1901","bn":"ব্রুকলিনের ইয়াং পিপলস সোসাইটিকে লেখা কার্ড, ১৯০১"}},
  {"id":"q457","category":"fun","confidence":"verified","origin":"americas","author":{"en":"Mark Twain","bn":"মার্ক টোয়েন"},"role":{"en":"Writer and humorist","bn":"লেখক ও রসসাহিত্যিক"},"text":{"en":"Few things are harder to put up with than the annoyance of a good example.","bn":"ভালো উদাহরণের বিরক্তির চেয়ে সহ্য করা কঠিন জিনিস খুব কমই আছে।"},"sourceNote":{"en":"Pudd'nhead Wilson, 1894","bn":"পাডনহেড উইলসন, ১৮৯৪"}},
  {"id":"q458","category":"fun","confidence":"verified","origin":"americas","author":{"en":"Mark Twain","bn":"মার্ক টোয়েন"},"role":{"en":"Writer and humorist","bn":"লেখক ও রসসাহিত্যিক"},"text":{"en":"Get your facts first, and then you can distort them as much as you please.","bn":"আগে তথ্যগুলো জোগাড় করো, তারপর ইচ্ছামতো বাঁকাতে পারবে।"},"sourceNote":{"en":"Quoted by Rudyard Kipling, From Sea to Sea, 1899","bn":"রুডইয়ার্ড কিপলিং, ফ্রম সি টু সি, ১৮৯৯"}},
  {"id":"q459","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Stray birds of summer come to my window to sing and fly away.","bn":"গ্রীষ্মের বিপথগামী পাখিরা আমার জানালায় আসে, গান গায়, তারপর উড়ে যায়।"},"sourceNote":{"en":"Stray Birds, 1916","bn":"স্ট্রে বার্ডস, ১৯১৬"}},
  {"id":"q460","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"If you shut your door to all errors truth will be shut out.","bn":"সব ভুলের জন্য দরজা বন্ধ করে দিলে সত্যও বাইরে আটকে যাবে।"},"sourceNote":{"en":"Stray Birds, 1916","bn":"স্ট্রে বার্ডস, ১৯১৬"}},
  {"id":"q461","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Every child comes with the message that God is not yet discouraged of man.","bn":"প্রতিটা শিশু এই বার্তা নিয়ে আসে যে, ঈশ্বর এখনও মানুষের ওপর আশা ছাড়েননি।"},"sourceNote":{"en":"Stray Birds, 1916","bn":"স্ট্রে বার্ডস, ১৯১৬"}},
  {"id":"q462","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"The roots below the earth claim no rewards for making the branches fruitful.","bn":"মাটির নিচের শিকড় ডালে ফল ধরানোর জন্য কোনো পুরস্কার চায় না।"},"sourceNote":{"en":"Stray Birds, 1916","bn":"স্ট্রে বার্ডস, ১৯১৬"}},
  {"id":"q463","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Trees are the earth's endless effort to speak to the listening heaven.","bn":"গাছ হলো শোনার অপেক্ষায় থাকা আকাশের সঙ্গে কথা বলার পৃথিবীর অবিরাম চেষ্টা।"},"sourceNote":{"en":"Fireflies, 1928","bn":"ফায়ারফ্লাইজ, ১৯২৮"}},
  {"id":"q464","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Do not say, \"It is morning,\" and dismiss it with a name of yesterday.","bn":"\"সকাল হয়েছে\" বলে গতকালের নাম দিয়ে আজকের সকালকে বিদায় দিয়ো না।"},"sourceNote":{"en":"Stray Birds, 1916","bn":"স্ট্রে বার্ডস, ১৯১৬"}},
  {"id":"q465","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Your pain is the breaking of the shell that encloses your understanding.","bn":"তোমার কষ্ট হলো সেই খোলস ভাঙা, যা তোমার বোধকে ঘিরে রেখেছিল।"},"sourceNote":{"en":"The Prophet, 1923","bn":"দ্য প্রফেট, ১৯২৩"}},
  {"id":"q466","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"The deeper that sorrow carves into your being, the more joy you can contain.","bn":"দুঃখ তোমার ভেতরে যত গভীরে খোদাই করে, তুমি তত বেশি আনন্দ ধরতে পারো।"},"sourceNote":{"en":"The Prophet, 1923","bn":"দ্য প্রফেট, ১৯২৩"}},
  {"id":"q467","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"You give but little when you give of your possessions. It is when you give of yourself that you truly give.","bn":"সম্পদ থেকে দিলে তুমি সামান্যই দাও। নিজেকে যখন দাও, তখনই আসলে দাও।"},"sourceNote":{"en":"The Prophet, 1923","bn":"দ্য প্রফেট, ১৯২৩"}},
  {"id":"q468","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Let there be spaces in your togetherness.","bn":"একসাথে থাকার মধ্যেও একটু ফাঁকা জায়গা রেখো।"},"sourceNote":{"en":"The Prophet, 1923","bn":"দ্য প্রফেট, ১৯২৩"}},
  {"id":"q469","category":"philosophy","confidence":"verified","origin":"greek","author":{"en":"Epictetus","bn":"এপিক্টেটাস"},"role":{"en":"Greek Stoic philosopher","bn":"গ্রিক স্টোয়িক দার্শনিক"},"text":{"en":"It is impossible for a man to learn what he thinks he already knows.","bn":"যে মনে করে সে আগেই জানে, তার পক্ষে সেটা শেখা অসম্ভব।"},"sourceNote":{"en":"Discourses 2.17","bn":"ডিসকোর্সেস ২.১৭"}},
  {"id":"q470","category":"philosophy","confidence":"verified","origin":"greek","author":{"en":"Epictetus","bn":"এপিক্টেটাস"},"role":{"en":"Greek Stoic philosopher","bn":"গ্রিক স্টোয়িক দার্শনিক"},"text":{"en":"First say to yourself what you would be; and then do what you have to do.","bn":"প্রথমে নিজেকে বলো তুমি কী হতে চাও; তারপর যা করার তা করো।"},"sourceNote":{"en":"Discourses 3.23","bn":"ডিসকোর্সেস ৩.২৩"}},
  {"id":"q471","category":"philosophy","confidence":"verified","origin":"greek","author":{"en":"Epictetus","bn":"এপিক্টেটাস"},"role":{"en":"Greek Stoic philosopher","bn":"গ্রিক স্টোয়িক দার্শনিক"},"text":{"en":"Some things are in our control and others not.","bn":"কিছু জিনিস আমাদের নিয়ন্ত্রণে, কিছু নয়।"},"sourceNote":{"en":"Enchiridion 1","bn":"এনকিরিডিয়ন ১"}},
  {"id":"q472","category":"rulers","confidence":"verified","origin":"americas","author":{"en":"Abraham Lincoln","bn":"আব্রাহাম লিংকন"},"role":{"en":"16th President of the United States","bn":"যুক্তরাষ্ট্রের ১৬তম প্রেসিডেন্ট"},"text":{"en":"Government of the people, by the people, for the people, shall not perish from the earth.","bn":"জনগণের, জনগণের দ্বারা, জনগণের জন্য সরকার পৃথিবী থেকে হারিয়ে যাবে না।"},"sourceNote":{"en":"Gettysburg Address, 1863","bn":"গেটিসবার্গ ভাষণ, ১৮৬৩"}},
  {"id":"q473","category":"rulers","confidence":"verified","origin":"americas","author":{"en":"Abraham Lincoln","bn":"আব্রাহাম লিংকন"},"role":{"en":"16th President of the United States","bn":"যুক্তরাষ্ট্রের ১৬তম প্রেসিডেন্ট"},"text":{"en":"A house divided against itself cannot stand.","bn":"নিজের বিরুদ্ধে বিভক্ত ঘর টিকে থাকতে পারে না।"},"sourceNote":{"en":"\"House Divided\" speech, 1858","bn":"\"হাউস ডিভাইডেড\" ভাষণ, ১৮৫৮"}},
  {"id":"q474","category":"science","confidence":"verified","origin":"european","author":{"en":"Albert Einstein","bn":"আলবার্ট আইনস্টাইন"},"role":{"en":"Physicist, Nobel laureate","bn":"পদার্থবিজ্ঞানী, নোবেল বিজয়ী"},"text":{"en":"Peace cannot be kept by force; it can only be achieved by understanding.","bn":"শক্তি দিয়ে শান্তি রাখা যায় না; শুধু বোঝাপড়া দিয়েই শান্তি আসে।"},"sourceNote":{"en":"Notes for a speech, 1930s (Einstein Archives)","bn":"বক্তৃতার নোট, ১৯৩০-এর দশক"}},
  {"id":"q475","category":"science","confidence":"verified","origin":"european","author":{"en":"Albert Einstein","bn":"আলবার্ট আইনস্টাইন"},"role":{"en":"Physicist, Nobel laureate","bn":"পদার্থবিজ্ঞানী, নোবেল বিজয়ী"},"text":{"en":"The world is in greater peril from those who tolerate or encourage evil than from those who actually commit it.","bn":"যারা মন্দ কাজ করে তাদের চেয়ে, যারা মন্দকে সহ্য করে বা উৎসাহ দেয়, তাদের কারণেই পৃথিবী বেশি বিপদে।"},"sourceNote":{"en":"Tribute to Pablo Casals, 1953","bn":"পাবলো কাসালসকে শ্রদ্ধাঞ্জলি, ১৯৫৩"}},
  {"id":"q476","category":"philosophy","confidence":"verified","origin":"greek","author":{"en":"Socrates","bn":"সক্রেটিস"},"role":{"en":"Greek philosopher","bn":"গ্রিক দার্শনিক"},"text":{"en":"The hour of departure has arrived, and we go our ways — I to die, and you to live. Which is better God only knows.","bn":"বিদায়ের সময় এসেছে, আমরা নিজ নিজ পথে যাই: আমি মরতে, তোমরা বাঁচতে। কোনটা ভালো, শুধু ঈশ্বরই জানেন।"},"sourceNote":{"en":"Plato, Apology 42a (tr. Benjamin Jowett, public domain)","bn":"প্লেটো, অ্যাপোলজি ৪২ক"}},
  {"id":"q477","category":"philosophy","confidence":"verified","origin":"greek","author":{"en":"Aristotle","bn":"অ্যারিস্টটল"},"role":{"en":"Greek philosopher","bn":"গ্রিক দার্শনিক"},"text":{"en":"We become just by doing just acts, temperate by doing temperate acts, brave by doing brave acts.","bn":"ন্যায় কাজ করেই আমরা ন্যায়বান হই, সংযমী কাজ করে সংযমী, সাহসী কাজ করে সাহসী।"},"sourceNote":{"en":"Nicomachean Ethics, Book 2 (tr. W. D. Ross, public domain)","bn":"নিকোমাকিয়ান এথিক্স, খণ্ড ২"}},
  {"id":"q478","category":"philosophy","confidence":"attributed","origin":"greek","author":{"en":"Aristotle","bn":"অ্যারিস্টটল"},"role":{"en":"Greek philosopher","bn":"গ্রিক দার্শনিক"},"text":{"en":"The roots of education are bitter, but the fruit is sweet.","bn":"শিক্ষার শিকড় তেতো, কিন্তু ফল মিষ্টি।"},"sourceNote":{"en":"Attributed to him by Diogenes Laertius; not in his own works","bn":"ডায়োজেনিস লেয়ারটিয়াস তাঁর নামে লিখেছেন; তাঁর নিজের লেখায় নেই"}},
  {"id":"q479","category":"science","confidence":"verified","origin":"european","author":{"en":"Charles Darwin","bn":"চার্লস ডারউইন"},"role":{"en":"Naturalist, theory of evolution","bn":"প্রকৃতিবিদ, বিবর্তনবাদের প্রবক্তা"},"text":{"en":"There is grandeur in this view of life.","bn":"জীবনকে এভাবে দেখার মধ্যে এক মহিমা আছে।"},"sourceNote":{"en":"On the Origin of Species, 1859 (closing lines)","bn":"অন দ্য অরিজিন অব স্পিসিস, ১৮৫৯"}},
  {"id":"q480","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"To be, or not to be, that is the question.","bn":"বাঁচা, নাকি না বাঁচা, প্রশ্ন সেটাই।"},"sourceNote":{"en":"Hamlet, Act 3, Scene 1","bn":"হ্যামলেট, অঙ্ক ৩, দৃশ্য ১"}},
  {"id":"q481","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"What's done cannot be undone.","bn":"যা হয়ে গেছে, তা আর ফেরানো যায় না।"},"sourceNote":{"en":"Macbeth, Act 5, Scene 1","bn":"ম্যাকবেথ, অঙ্ক ৫, দৃশ্য ১"}},
  {"id":"q482","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"The fool doth think he is wise, but the wise man knows himself to be a fool.","bn":"বোকা নিজেকে জ্ঞানী ভাবে, কিন্তু জ্ঞানী জানে সে আসলে বোকা।"},"sourceNote":{"en":"As You Like It, Act 5, Scene 1","bn":"অ্যাজ ইউ লাইক ইট, অঙ্ক ৫, দৃশ্য ১"}},
  {"id":"q483","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Be not afraid of greatness.","bn":"মহত্ত্বকে ভয় পেয়ো না।"},"sourceNote":{"en":"Twelfth Night, Act 2, Scene 5","bn":"টুয়েলফথ নাইট, অঙ্ক ২, দৃশ্য ৫"}},
  {"id":"q484","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Give every man thy ear, but few thy voice.","bn":"সবার কথা শোনো, কিন্তু অল্প কয়েকজনকে নিজের কথা বলো।"},"sourceNote":{"en":"Hamlet, Act 1, Scene 3","bn":"হ্যামলেট, অঙ্ক ১, দৃশ্য ৩"}},
  {"id":"q485","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Neither a borrower nor a lender be.","bn":"ধার নিয়ো না, ধার দিয়োও না।"},"sourceNote":{"en":"Hamlet, Act 1, Scene 3","bn":"হ্যামলেট, অঙ্ক ১, দৃশ্য ৩"}},
  {"id":"q486","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Uneasy lies the head that wears a crown.","bn":"যে মাথায় মুকুট, সে মাথা কখনো শান্তিতে ঘুমায় না।"},"sourceNote":{"en":"Henry IV, Part 2, Act 3, Scene 1","bn":"হেনরি দ্য ফোর্থ, পর্ব ২, অঙ্ক ৩, দৃশ্য ১"}},
  {"id":"q487","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Better three hours too soon than a minute too late.","bn":"এক মিনিট দেরির চেয়ে তিন ঘণ্টা আগে যাওয়া ভালো।"},"sourceNote":{"en":"The Merry Wives of Windsor, Act 2, Scene 2","bn":"দ্য মেরি ওয়াইভস অব উইন্ডসর, অঙ্ক ২, দৃশ্য ২"}},
  {"id":"q488","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Sweet are the uses of adversity.","bn":"বিপদেরও আছে মধুর উপকার।"},"sourceNote":{"en":"As You Like It, Act 2, Scene 1","bn":"অ্যাজ ইউ লাইক ইট, অঙ্ক ২, দৃশ্য ১"}},
  {"id":"q489","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Hell is empty and all the devils are here.","bn":"নরক খালি, সব শয়তান এখানেই।"},"sourceNote":{"en":"The Tempest, Act 1, Scene 2","bn":"দ্য টেম্পেস্ট, অঙ্ক ১, দৃশ্য ২"}},
  {"id":"q490","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Men at some time are masters of their fates.","bn":"কখনো কখনো মানুষই নিজের ভাগ্যের মালিক।"},"sourceNote":{"en":"Julius Caesar, Act 1, Scene 2","bn":"জুলিয়াস সিজার, অঙ্ক ১, দৃশ্য ২"}},
  {"id":"q491","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Words without thoughts never to heaven go.","bn":"ভাবনাহীন কথা কখনো স্বর্গে পৌঁছায় না।"},"sourceNote":{"en":"Hamlet, Act 3, Scene 3","bn":"হ্যামলেট, অঙ্ক ৩, দৃশ্য ৩"}},
  // ---- v17 additions (Dec 20): popular legends ----
  {"id":"q492","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Begin the morning by saying to thyself, I shall meet with the busy-body, the ungrateful, arrogant, deceitful, envious, unsocial.","bn":"সকালে নিজেকে বলে দিন শুরু করো: আজ আমার দেখা হবে অকারণে নাক-গলানো, অকৃতজ্ঞ, অহংকারী, প্রতারক, হিংসুটে আর অসামাজিক মানুষের সাথে।"},"sourceNote":{"en":"Meditations 2.1 (tr. George Long, public domain)","bn":"মেডিটেশনস ২.১"}},
  {"id":"q493","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"If it is not right, do not do it: if it is not true, do not say it.","bn":"যা ঠিক নয়, তা কোরো না; যা সত্য নয়, তা বোলো না।"},"sourceNote":{"en":"Meditations 12.17 (tr. George Long, public domain)","bn":"মেডিটেশনস ১২.১৭"}},
  {"id":"q494","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"The universe is transformation: life is opinion.","bn":"বিশ্বজগৎ মানেই পরিবর্তন; আর জীবন হলো আমাদের দৃষ্টিভঙ্গি।"},"sourceNote":{"en":"Meditations 4.3 (tr. George Long, public domain)","bn":"মেডিটেশনস ৪.৩"}},
  {"id":"q495","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Loss is nothing else than change.","bn":"হারানো আসলে পরিবর্তন ছাড়া আর কিছু নয়।"},"sourceNote":{"en":"Meditations 9.35 (tr. George Long, public domain)","bn":"মেডিটেশনস ৯.৩৫"}},
  {"id":"q496","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Consider how much more pain is brought on us by the anger and vexation caused by such acts than by the acts themselves.","bn":"ভেবে দেখো, যে কাজে আমরা রাগ করি, সেই কাজের চেয়ে আমাদের রাগ আর বিরক্তিই আমাদের অনেক বেশি কষ্ট দেয়।"},"sourceNote":{"en":"Meditations 11.18 (tr. George Long, public domain)","bn":"মেডিটেশনস ১১.১৮"}},
  {"id":"q497","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Adapt thyself to the things with which thy lot has been cast: and the men among whom thou hast received thy portion, love them, but do it truly, sincerely.","bn":"ভাগ্য তোমাকে যে অবস্থায় রেখেছে, তার সাথে মানিয়ে নাও; আর যাদের মাঝে তোমাকে রেখেছে, তাদের ভালোবাসো, তবে সত্যিকারভাবে, আন্তরিকভাবে।"},"sourceNote":{"en":"Meditations 6.39 (tr. George Long, public domain)","bn":"মেডিটেশনস ৬.৩৯"}},
  {"id":"q498","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Never value anything as profitable to thyself which shall compel thee to break thy promise, to lose thy self-respect.","bn":"যা তোমাকে কথা ভাঙতে বা আত্মসম্মান হারাতে বাধ্য করে, এমন কোনো কিছুকে কখনো নিজের লাভ মনে কোরো না।"},"sourceNote":{"en":"Meditations 3.7 (tr. George Long, public domain)","bn":"মেডিটেশনস ৩.৭"}},
  {"id":"q499","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Time is like a river made up of the events which happen, and a violent stream.","bn":"সময় যেন ঘটে যাওয়া ঘটনা দিয়ে তৈরি এক নদী, আর তার স্রোত খুব প্রবল।"},"sourceNote":{"en":"Meditations 4.43 (tr. George Long, public domain)","bn":"মেডিটেশনস ৪.৪৩"}},
  {"id":"q500","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Every man lives only this present time, which is an indivisible point; all the rest of his life is either past or it is uncertain.","bn":"প্রত্যেক মানুষ বাঁচে শুধু এই বর্তমান মুহূর্তে; জীবনের বাকি সবটুকু হয় অতীত, নয়তো অনিশ্চিত।"},"sourceNote":{"en":"Meditations 3.10 (tr. George Long, public domain)","bn":"মেডিটেশনস ৩.১০"}},
  {"id":"q501","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Be like the promontory against which the waves continually break, but it stands firm and tames the fury of the water around it.","bn":"সমুদ্রের সেই পাথুরে তীরের মতো হও, যার গায়ে ঢেউ বারবার আছড়ে পড়ে, তবু সে অটল দাঁড়িয়ে থাকে আর চারপাশের জলের রাগ শান্ত করে।"},"sourceNote":{"en":"Meditations 4.49 (tr. George Long, public domain)","bn":"মেডিটেশনস ৪.৪৯"}},
  {"id":"q502","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Take away thy opinion, and then there is taken away the complaint, \"I have been harmed.\"","bn":"নিজের ধারণাটা সরিয়ে দাও, তাহলে \"আমার ক্ষতি হয়েছে\" এই অভিযোগও সরে যাবে।"},"sourceNote":{"en":"Meditations 4.7 (tr. George Long, public domain)","bn":"মেডিটেশনস ৪.৭"}},
  {"id":"q503","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"When thou art offended at any man's fault, forthwith turn to thyself and reflect in what like manner thou dost err thyself.","bn":"অন্যের দোষে যখন বিরক্ত হও, সঙ্গে সঙ্গে নিজের দিকে তাকাও আর ভাবো, তুমি নিজেও একইভাবে কোথায় ভুল করো।"},"sourceNote":{"en":"Meditations 10.30 (tr. George Long, public domain)","bn":"মেডিটেশনস ১০.৩০"}},
  {"id":"q504","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"The art of life is more like the wrestler's art than the dancer's.","bn":"জীবনের শিল্প নাচের চেয়ে কুস্তির শিল্পের সাথেই বেশি মেলে।"},"sourceNote":{"en":"Meditations 7.61 (tr. George Long, public domain)","bn":"মেডিটেশনস ৭.৬১"}},
  {"id":"q505","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Death is such as generation is, a mystery of nature.","bn":"জন্মের মতোই মৃত্যুও প্রকৃতির এক রহস্য।"},"sourceNote":{"en":"Meditations 4.5 (tr. George Long, public domain)","bn":"মেডিটেশনস ৪.৫"}},
  {"id":"q506","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Very little indeed is necessary for living a happy life.","bn":"সুখী জীবনের জন্য আসলে খুব অল্প কিছুই দরকার।"},"sourceNote":{"en":"Meditations 7.67 (tr. George Long, public domain)","bn":"মেডিটেশনস ৭.৬৭"}},
  {"id":"q507","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Let it make no difference to thee whether thou art cold or warm, if thou art doing thy duty.","bn":"নিজের দায়িত্ব পালন করার সময় তোমার শীত লাগছে না গরম, তাতে যেন কিছু না যায় আসে।"},"sourceNote":{"en":"Meditations 6.2 (tr. George Long, public domain)","bn":"মেডিটেশনস ৬.২"}},
  {"id":"q508","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Confine thyself to the present.","bn":"নিজেকে বর্তমানের মধ্যেই রাখো।"},"sourceNote":{"en":"Meditations 7.29 (tr. George Long, public domain)","bn":"মেডিটেশনস ৭.২৯"}},
  {"id":"q509","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Short lived are both the praiser and the praised, and the rememberer and the remembered.","bn":"যে প্রশংসা করে আর যার প্রশংসা হয়, যে মনে রাখে আর যাকে মনে রাখা হয়, সবারই আয়ু ছোট।"},"sourceNote":{"en":"Meditations 8.21 (tr. George Long, public domain)","bn":"মেডিটেশনস ৮.২১"}},
  {"id":"q510","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Remember that to change thy opinion and to follow him who corrects thy error is as consistent with freedom as it is to persist in thy error.","bn":"মনে রেখো, নিজের মত বদলানো আর যে তোমার ভুল শুধরে দেয় তাকে মেনে নেওয়াও স্বাধীনতারই অংশ, ভুলে অটল থাকার মতোই।"},"sourceNote":{"en":"Meditations 8.16 (tr. George Long, public domain)","bn":"মেডিটেশনস ৮.১৬"}},
  {"id":"q511","category":"philosophy","confidence":"verified","origin":"roman","author":{"en":"Marcus Aurelius","bn":"মার্কাস অরেলিয়াস"},"role":{"en":"Roman emperor and Stoic philosopher","bn":"রোমান সম্রাট ও স্টোয়িক দার্শনিক"},"text":{"en":"Look round at the courses of the stars, as if thou wert going along with them.","bn":"তারাদের চলার পথের দিকে তাকাও, যেন তুমিও তাদের সাথে সাথে চলছ।"},"sourceNote":{"en":"Meditations 7.47 (tr. George Long, public domain)","bn":"মেডিটেশনস ৭.৪৭"}},
  {"id":"q512","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Some rise by sin, and some by virtue fall.","bn":"কেউ পাপ করে ওপরে ওঠে, আবার কেউ পুণ্য করেও পড়ে যায়।"},"sourceNote":{"en":"Measure for Measure, Act 2, Scene 1","bn":"মেজার ফর মেজার, অঙ্ক ২, দৃশ্য ১"}},
  {"id":"q513","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"The robb'd that smiles steals something from the thief.","bn":"যে চুরি হয়ে যাওয়ার পরও হাসে, সে চোরের কাছ থেকেই কিছু একটা চুরি করে নেয়।"},"sourceNote":{"en":"Othello, Act 1, Scene 3","bn":"ওথেলো, অঙ্ক ১, দৃশ্য ৩"}},
  {"id":"q514","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"How sharper than a serpent's tooth it is to have a thankless child!","bn":"অকৃতজ্ঞ সন্তান থাকা সাপের দাঁতের চেয়েও কত বেশি ধারালো!"},"sourceNote":{"en":"King Lear, Act 1, Scene 4","bn":"কিং লিয়ার, অঙ্ক ১, দৃশ্য ৪"}},
  {"id":"q515","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Nothing will come of nothing.","bn":"কিছু না থেকে কিছুই আসে না।"},"sourceNote":{"en":"King Lear, Act 1, Scene 1","bn":"কিং লিয়ার, অঙ্ক ১, দৃশ্য ১"}},
  {"id":"q516","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Things won are done; joy's soul lies in the doing.","bn":"জেতা জিনিস শেষ হয়ে যায়; আনন্দের প্রাণ লুকিয়ে থাকে করার মধ্যেই।"},"sourceNote":{"en":"Troilus and Cressida, Act 1, Scene 2","bn":"ট্রয়লাস অ্যান্ড ক্রেসিডা, অঙ্ক ১, দৃশ্য ২"}},
  {"id":"q517","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"There is a tide in the affairs of men, which, taken at the flood, leads on to fortune.","bn":"মানুষের জীবনে একটা জোয়ার আসে; জোয়ারের সময় তা ধরতে পারলে তা সৌভাগ্যের দিকে নিয়ে যায়।"},"sourceNote":{"en":"Julius Caesar, Act 4, Scene 3","bn":"জুলিয়াস সিজার, অঙ্ক ৪, দৃশ্য ৩"}},
  {"id":"q518","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Love looks not with the eyes, but with the mind; and therefore is wing'd Cupid painted blind.","bn":"ভালোবাসা চোখ দিয়ে দেখে না, দেখে মন দিয়ে; তাই ডানাওয়ালা কিউপিডকে অন্ধ করে আঁকা হয়।"},"sourceNote":{"en":"A Midsummer Night's Dream, Act 1, Scene 1","bn":"আ মিডসামার নাইটস ড্রিম, অঙ্ক ১, দৃশ্য ১"}},
  {"id":"q519","category":"fun","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Lord, what fools these mortals be!","bn":"হায় খোদা, এই মানুষগুলো কী বোকা!"},"sourceNote":{"en":"A Midsummer Night's Dream, Act 3, Scene 2","bn":"আ মিডসামার নাইটস ড্রিম, অঙ্ক ৩, দৃশ্য ২"}},
  {"id":"q520","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Though she be but little, she is fierce.","bn":"সে ছোট হতে পারে, কিন্তু ভীষণ তেজি।"},"sourceNote":{"en":"A Midsummer Night's Dream, Act 3, Scene 2","bn":"আ মিডসামার নাইটস ড্রিম, অঙ্ক ৩, দৃশ্য ২"}},
  {"id":"q521","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Parting is such sweet sorrow.","bn":"বিদায় এমনই এক মিষ্টি দুঃখ।"},"sourceNote":{"en":"Romeo and Juliet, Act 2, Scene 2","bn":"রোমিও অ্যান্ড জুলিয়েট, অঙ্ক ২, দৃশ্য ২"}},
  {"id":"q522","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"What's in a name? That which we call a rose by any other name would smell as sweet.","bn":"নামে কী আসে যায়? যাকে আমরা গোলাপ বলি, অন্য নামে ডাকলেও তার সুবাস একই মিষ্টি থাকবে।"},"sourceNote":{"en":"Romeo and Juliet, Act 2, Scene 2","bn":"রোমিও অ্যান্ড জুলিয়েট, অঙ্ক ২, দৃশ্য ২"}},
  {"id":"q523","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"All that glisters is not gold.","bn":"চকচক করলেই সোনা হয় না।"},"sourceNote":{"en":"The Merchant of Venice, Act 2, Scene 7","bn":"দ্য মার্চেন্ট অব ভেনিস, অঙ্ক ২, দৃশ্য ৭"}},
  {"id":"q524","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"The quality of mercy is not strain'd; it droppeth as the gentle rain from heaven.","bn":"দয়া জোর করে আদায় করা যায় না; তা আকাশ থেকে নরম বৃষ্টির মতো ঝরে পড়ে।"},"sourceNote":{"en":"The Merchant of Venice, Act 4, Scene 1","bn":"দ্য মার্চেন্ট অব ভেনিস, অঙ্ক ৪, দৃশ্য ১"}},
  {"id":"q525","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Our remedies oft in ourselves do lie, which we ascribe to heaven.","bn":"যে সমাধানের জন্য আমরা আকাশের দিকে তাকাই, তা প্রায়ই আমাদের নিজেদের মধ্যেই থাকে।"},"sourceNote":{"en":"All's Well That Ends Well, Act 1, Scene 1","bn":"অলস ওয়েল দ্যাট এন্ডস ওয়েল, অঙ্ক ১, দৃশ্য ১"}},
  {"id":"q526","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Life's but a walking shadow, a poor player that struts and frets his hour upon the stage.","bn":"জীবন শুধু এক চলমান ছায়া, এক বেচারা অভিনেতা, যে মঞ্চে তার নির্দিষ্ট সময়টুকু দাপিয়ে আর ছটফট করে কাটায়।"},"sourceNote":{"en":"Macbeth, Act 5, Scene 5","bn":"ম্যাকবেথ, অঙ্ক ৫, দৃশ্য ৫"}},
  {"id":"q527","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"What's past is prologue.","bn":"যা অতীত, তা কেবল ভূমিকা।"},"sourceNote":{"en":"The Tempest, Act 2, Scene 1","bn":"দ্য টেম্পেস্ট, অঙ্ক ২, দৃশ্য ১"}},
  {"id":"q528","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"We are such stuff as dreams are made on, and our little life is rounded with a sleep.","bn":"আমরা সেই উপাদানে তৈরি, যা দিয়ে স্বপ্ন তৈরি হয়; আর আমাদের ছোট্ট জীবনটা ঘিরে আছে এক ঘুম।"},"sourceNote":{"en":"The Tempest, Act 4, Scene 1","bn":"দ্য টেম্পেস্ট, অঙ্ক ৪, দৃশ্য ১"}},
  {"id":"q529","category":"fun","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"The lady protests too much, methinks.","bn":"আমার মনে হয়, ভদ্রমহিলা একটু বেশিই অস্বীকার করছেন।"},"sourceNote":{"en":"Hamlet, Act 3, Scene 2","bn":"হ্যামলেট, অঙ্ক ৩, দৃশ্য ২"}},
  {"id":"q530","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Thus conscience does make cowards of us all.","bn":"এভাবেই বিবেক আমাদের সবাইকে ভীতু বানিয়ে দেয়।"},"sourceNote":{"en":"Hamlet, Act 3, Scene 1","bn":"হ্যামলেট, অঙ্ক ৩, দৃশ্য ১"}},
  {"id":"q531","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"I wasted time, and now doth time waste me.","bn":"আমি সময় নষ্ট করেছি, আর এখন সময় আমাকে নষ্ট করছে।"},"sourceNote":{"en":"Richard II, Act 5, Scene 5","bn":"রিচার্ড দ্য সেকেন্ড, অঙ্ক ৫, দৃশ্য ৫"}},
  {"id":"q532","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"The better part of valour is discretion.","bn":"সাহসের সবচেয়ে ভালো অংশ হলো বিচক্ষণতা।"},"sourceNote":{"en":"Henry IV, Part 1, Act 5, Scene 4","bn":"হেনরি দ্য ফোর্থ, পর্ব ১, অঙ্ক ৫, দৃশ্য ৪"}},
  {"id":"q533","category":"fun","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"A horse! a horse! my kingdom for a horse!","bn":"একটা ঘোড়া! একটা ঘোড়া! একটা ঘোড়ার বদলে আমার পুরো রাজ্য দিয়ে দেব!"},"sourceNote":{"en":"Richard III, Act 5, Scene 4","bn":"রিচার্ড দ্য থার্ড, অঙ্ক ৫, দৃশ্য ৪"}},
  {"id":"q534","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Once more unto the breach, dear friends, once more.","bn":"আরেকবার ফাটলের দিকে, প্রিয় বন্ধুরা, আরও একবার।"},"sourceNote":{"en":"Henry V, Act 3, Scene 1","bn":"হেনরি দ্য ফিফথ, অঙ্ক ৩, দৃশ্য ১"}},
  {"id":"q535","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"We few, we happy few, we band of brothers.","bn":"আমরা অল্প কজন, আমরা সৌভাগ্যবান অল্প কজন, আমরা এক ভাইয়ের দল।"},"sourceNote":{"en":"Henry V, Act 4, Scene 3","bn":"হেনরি দ্য ফিফথ, অঙ্ক ৪, দৃশ্য ৩"}},
  {"id":"q536","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Modest doubt is call'd the beacon of the wise.","bn":"বিনয়ী সন্দেহকে বলা হয় জ্ঞানীর বাতিঘর।"},"sourceNote":{"en":"Troilus and Cressida, Act 2, Scene 2","bn":"ট্রয়লাস অ্যান্ড ক্রেসিডা, অঙ্ক ২, দৃশ্য ২"}},
  {"id":"q537","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Talkers are no good doers.","bn":"যারা বেশি কথা বলে, তারা ভালো কাজের লোক নয়।"},"sourceNote":{"en":"Richard III, Act 1, Scene 3","bn":"রিচার্ড দ্য থার্ড, অঙ্ক ১, দৃশ্য ৩"}},
  {"id":"q538","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"One touch of nature makes the whole world kin.","bn":"প্রকৃতির একটি ছোঁয়াই সারা পৃথিবীকে আত্মীয় করে তোলে।"},"sourceNote":{"en":"Troilus and Cressida, Act 3, Scene 3","bn":"ট্রয়লাস অ্যান্ড ক্রেসিডা, অঙ্ক ৩, দৃশ্য ৩"}},
  {"id":"q539","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Love sought is good, but given unsought is better.","bn":"চেয়ে পাওয়া ভালোবাসা ভালো, কিন্তু না চাইতেই পাওয়া ভালোবাসা আরও ভালো।"},"sourceNote":{"en":"Twelfth Night, Act 3, Scene 1","bn":"টুয়েলফথ নাইট, অঙ্ক ৩, দৃশ্য ১"}},
  {"id":"q540","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"If music be the food of love, play on.","bn":"সংগীত যদি ভালোবাসার খাবার হয়, তবে বাজিয়ে চলো।"},"sourceNote":{"en":"Twelfth Night, Act 1, Scene 1","bn":"টুয়েলফথ নাইট, অঙ্ক ১, দৃশ্য ১"}},
  {"id":"q541","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"How poor are they that have not patience!","bn":"যাদের ধৈর্য নেই, তারা কত গরিব!"},"sourceNote":{"en":"Othello, Act 2, Scene 3","bn":"ওথেলো, অঙ্ক ২, দৃশ্য ৩"}},
  {"id":"q542","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"The empty vessel makes the greatest sound.","bn":"খালি কলসি বাজে বেশি।"},"sourceNote":{"en":"Henry V, Act 4, Scene 4","bn":"হেনরি দ্য ফিফথ, অঙ্ক ৪, দৃশ্য ৪"}},
  {"id":"q543","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Be great in act, as you have been in thought.","bn":"চিন্তায় যেমন বড় ছিলে, কাজেও তেমন বড় হও।"},"sourceNote":{"en":"King John, Act 5, Scene 1","bn":"কিং জন, অঙ্ক ৫, দৃশ্য ১"}},
  {"id":"q544","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"The miserable have no other medicine but only hope.","bn":"দুঃখী মানুষের আশা ছাড়া আর কোনো ওষুধ নেই।"},"sourceNote":{"en":"Measure for Measure, Act 3, Scene 1","bn":"মেজার ফর মেজার, অঙ্ক ৩, দৃশ্য ১"}},
  {"id":"q545","category":"writers","confidence":"verified","origin":"european","author":{"en":"William Shakespeare","bn":"উইলিয়াম শেক্সপিয়ার"},"role":{"en":"English playwright and poet","bn":"ইংরেজ নাট্যকার ও কবি"},"text":{"en":"Ignorance is the curse of God, knowledge the wing wherewith we fly to heaven.","bn":"অজ্ঞতা হলো অভিশাপ, আর জ্ঞান হলো সেই ডানা, যা দিয়ে আমরা স্বর্গে উড়ে যাই।"},"sourceNote":{"en":"Henry VI, Part 2, Act 4, Scene 7","bn":"হেনরি দ্য সিক্সথ, পর্ব ২, অঙ্ক ৪, দৃশ্য ৭"}},
  {"id":"q546","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Sloth, like rust, consumes faster than labour wears; while the used key is always bright.","bn":"অলসতা মরিচার মতো, পরিশ্রমের চেয়েও দ্রুত ক্ষয় করে; আর যে চাবি ব্যবহার হয়, তা সবসময় চকচকে থাকে।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q547","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Dost thou love life? Then do not squander time, for that is the stuff life is made of.","bn":"তুমি কি জীবনকে ভালোবাসো? তাহলে সময় নষ্ট কোরো না, কারণ জীবন সময় দিয়েই তৈরি।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q548","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"The sleeping fox catches no poultry.","bn":"ঘুমন্ত শিয়াল কোনো মুরগি ধরতে পারে না।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q549","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"There will be sleeping enough in the grave.","bn":"ঘুমানোর যথেষ্ট সময় কবরে গিয়েই পাওয়া যাবে।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q550","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Drive thy business, let not that drive thee.","bn":"তুমি তোমার কাজ চালাও, কাজ যেন তোমাকে না চালায়।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q551","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Plough deep while sluggards sleep, and you shall have corn to sell and to keep.","bn":"অলসরা যখন ঘুমায়, তখন গভীর করে চাষ করো; তাহলে বিক্রি করার আর রাখার মতো ফসল পাবে।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q552","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"One to-day is worth two to-morrows.","bn":"একটা আজ দুটো আগামীকালের সমান দামি।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q553","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Diligence is the mother of good luck.","bn":"পরিশ্রমই সৌভাগ্যের মা।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q554","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"A little neglect may breed great mischief: for want of a nail the shoe was lost; for want of a shoe the horse was lost.","bn":"সামান্য অবহেলা থেকে বড় বিপদ হতে পারে: একটা পেরেকের অভাবে নাল হারাল, আর নালের অভাবে ঘোড়া।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q555","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"If you would have your business done, go; if not, send.","bn":"কাজটা সত্যিই করাতে চাইলে নিজে যাও; না চাইলে অন্যকে পাঠাও।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q556","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Beware of little expenses; a small leak will sink a great ship.","bn":"ছোট ছোট খরচ থেকে সাবধান; ছোট একটা ফুটোই বড় জাহাজ ডুবিয়ে দেয়।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q557","category":"fun","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Fools make feasts, and wise men eat them.","bn":"বোকারা ভোজের আয়োজন করে, আর বুদ্ধিমানরা তা খায়।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q558","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Experience keeps a dear school, but fools will learn in no other.","bn":"অভিজ্ঞতার স্কুলের বেতন অনেক বেশি, তবু বোকারা আর কোনো স্কুলে শেখে না।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q559","category":"fun","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"If you would know the value of money, go and try to borrow some.","bn":"টাকার মূল্য বুঝতে চাইলে কারও কাছে একটু ধার চেয়ে দেখো।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q560","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Pride breakfasted with Plenty, dined with Poverty, and supped with Infamy.","bn":"অহংকার সকালের নাশতা করে প্রাচুর্যের সাথে, দুপুরে খায় দারিদ্র্যের সাথে, আর রাতে খায় অপমানের সাথে।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q561","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"It is hard for an empty bag to stand upright.","bn":"খালি বস্তা সোজা হয়ে দাঁড়াতে পারে না।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q562","category":"fun","confidence":"verified","origin":"americas","author":{"en":"Benjamin Franklin","bn":"বেঞ্জামিন ফ্রাংকলিন"},"role":{"en":"Writer, scientist, statesman","bn":"লেখক, বিজ্ঞানী, রাষ্ট্রনায়ক"},"text":{"en":"Creditors have better memories than debtors.","bn":"যে ধার দেয়, তার স্মৃতিশক্তি যে ধার নেয় তার চেয়ে ভালো।"},"sourceNote":{"en":"The Way to Wealth, 1758 (sayings of Poor Richard)","bn":"দ্য ওয়ে টু ওয়েলথ, ১৭৫৮ (পুওর রিচার্ডের বাণী)"}},
  {"id":"q563","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Things do not change; we change.","bn":"জিনিস বদলায় না; আমরাই বদলাই।"},"sourceNote":{"en":"Walden, 1854 (Conclusion)","bn":"ওয়ালডেন, ১৮৫৪ (উপসংহার)"}},
  {"id":"q564","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"I had three chairs in my house; one for solitude, two for friendship, three for society.","bn":"আমার ঘরে তিনটা চেয়ার ছিল: একটা একাকীত্বের জন্য, দুটো বন্ধুত্বের জন্য, তিনটা সমাজের জন্য।"},"sourceNote":{"en":"Walden, 1854 (Visitors)","bn":"ওয়ালডেন, ১৮৫৪ (অতিথি)"}},
  {"id":"q565","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Every generation laughs at the old fashions, but follows religiously the new.","bn":"প্রত্যেক প্রজন্ম পুরোনো ফ্যাশন নিয়ে হাসে, কিন্তু নতুন ফ্যাশন অন্ধভাবে মেনে চলে।"},"sourceNote":{"en":"Walden, 1854 (Economy)","bn":"ওয়ালডেন, ১৮৫৪ (অর্থনীতি)"}},
  {"id":"q566","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"As if you could kill time without injuring eternity.","bn":"যেন অনন্তকালকে আঘাত না করেই সময় মেরে ফেলা যায়!"},"sourceNote":{"en":"Walden, 1854 (Economy)","bn":"ওয়ালডেন, ১৮৫৪ (অর্থনীতি)"}},
  {"id":"q567","category":"fun","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Beware of all enterprises that require new clothes.","bn":"যে কাজের জন্য নতুন জামা লাগে, সেই সব কাজ থেকে সাবধান।"},"sourceNote":{"en":"Walden, 1854 (Economy)","bn":"ওয়ালডেন, ১৮৫৪ (অর্থনীতি)"}},
  {"id":"q568","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Time is but the stream I go a-fishing in.","bn":"সময় তো শুধু সেই নদী, যেখানে আমি মাছ ধরতে যাই।"},"sourceNote":{"en":"Walden, 1854 (Where I Lived, and What I Lived For)","bn":"ওয়ালডেন, ১৮৫৪ (কোথায় থাকতাম, কীসের জন্য বাঁচতাম)"}},
  {"id":"q569","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"I never found the companion that was so companionable as solitude.","bn":"একাকীত্বের মতো এত ভালো সঙ্গী আমি আর কখনো পাইনি।"},"sourceNote":{"en":"Walden, 1854 (Solitude)","bn":"ওয়ালডেন, ১৮৫৪ (একাকীত্ব)"}},
  {"id":"q570","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"The cost of a thing is the amount of what I will call life which is required to be exchanged for it.","bn":"কোনো জিনিসের আসল দাম হলো, সেটা পেতে তোমাকে জীবনের কতটুকু বিনিময় করতে হয়।"},"sourceNote":{"en":"Walden, 1854 (Economy)","bn":"ওয়ালডেন, ১৮৫৪ (অর্থনীতি)"}},
  {"id":"q571","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"However mean your life is, meet it and live it; do not shun it and call it hard names.","bn":"তোমার জীবন যত সাধারণই হোক, তার মুখোমুখি হও আর তা যাপন করো; তা থেকে পালিয়ো না, তাকে গালিও দিয়ো না।"},"sourceNote":{"en":"Walden, 1854 (Conclusion)","bn":"ওয়ালডেন, ১৮৫৪ (উপসংহার)"}},
  {"id":"q572","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Love your life, poor as it is.","bn":"তোমার জীবনকে ভালোবাসো, তা যত দরিদ্রই হোক।"},"sourceNote":{"en":"Walden, 1854 (Conclusion)","bn":"ওয়ালডেন, ১৮৫৪ (উপসংহার)"}},
  {"id":"q573","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Only that day dawns to which we are awake.","bn":"শুধু সেই দিনটাই ভোর হয়, যার জন্য আমরা জেগে থাকি।"},"sourceNote":{"en":"Walden, 1854 (Conclusion)","bn":"ওয়ালডেন, ১৮৫৪ (উপসংহার)"}},
  {"id":"q574","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Goodness is the only investment that never fails.","bn":"ভালোমানুষিই একমাত্র বিনিয়োগ, যা কখনো ব্যর্থ হয় না।"},"sourceNote":{"en":"Walden, 1854 (Higher Laws)","bn":"ওয়ালডেন, ১৮৫৪ (উচ্চতর নিয়ম)"}},
  {"id":"q575","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Henry David Thoreau","bn":"হেনরি ডেভিড থরো"},"role":{"en":"Writer and naturalist","bn":"লেখক ও প্রকৃতিবিদ"},"text":{"en":"Under a government which imprisons any unjustly, the true place for a just man is also a prison.","bn":"যে সরকার কাউকে অন্যায়ভাবে জেলে ভরে, সেখানে একজন ন্যায়পরায়ণ মানুষের আসল জায়গাও জেলখানা।"},"sourceNote":{"en":"Civil Disobedience, 1849","bn":"সিভিল ডিসওবিডিয়েন্স (আইন অমান্য), ১৮৪৯"}},
  {"id":"q576","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Nothing can bring you peace but yourself.","bn":"তুমি নিজে ছাড়া আর কিছুই তোমাকে শান্তি দিতে পারে না।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\" (আত্মনির্ভরতা), ১৮৪১"}},
  {"id":"q577","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Nothing is at last sacred but the integrity of your own mind.","bn":"শেষ পর্যন্ত নিজের মনের সততা ছাড়া আর কিছুই পবিত্র নয়।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\" (আত্মনির্ভরতা), ১৮৪১"}},
  {"id":"q578","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Envy is ignorance; imitation is suicide.","bn":"হিংসা হলো অজ্ঞতা; অনুকরণ হলো আত্মহত্যা।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\" (আত্মনির্ভরতা), ১৮৪১"}},
  {"id":"q579","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"What I must do is all that concerns me, not what the people think.","bn":"আমার কী করা উচিত, শুধু সেটাই আমার ভাবনা; লোকে কী ভাবে, সেটা নয়।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\" (আত্মনির্ভরতা), ১৮৪১"}},
  {"id":"q580","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"The great man is he who in the midst of the crowd keeps with perfect sweetness the independence of solitude.","bn":"মহান মানুষ সেই, যে ভিড়ের মাঝেও পুরো মাধুর্য নিয়ে একাকীত্বের স্বাধীনতা ধরে রাখে।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\" (আত্মনির্ভরতা), ১৮৪১"}},
  {"id":"q581","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"In every work of genius we recognize our own rejected thoughts.","bn":"প্রতিটি প্রতিভাবান কাজে আমরা নিজেদেরই বাতিল করে দেওয়া চিন্তাগুলো চিনতে পারি।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\" (আত্মনির্ভরতা), ১৮৪১"}},
  {"id":"q582","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Discontent is the want of self-reliance: it is infirmity of will.","bn":"অসন্তোষ মানে আত্মনির্ভরতার অভাব; এটা ইচ্ছাশক্তির দুর্বলতা।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\" (আত্মনির্ভরতা), ১৮৪১"}},
  {"id":"q583","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Society everywhere is in conspiracy against the manhood of every one of its members.","bn":"সমাজ সব জায়গায় তার প্রত্যেক সদস্যের নিজস্বতার বিরুদ্ধে ষড়যন্ত্র করে।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\" (আত্মনির্ভরতা), ১৮৪১"}},
  {"id":"q584","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"The civilized man has built a coach, but has lost the use of his feet.","bn":"সভ্য মানুষ গাড়ি বানিয়েছে, কিন্তু নিজের পা ব্যবহার করতে ভুলে গেছে।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\" (আত্মনির্ভরতা), ১৮৪১"}},
  {"id":"q585","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Travelling is a fool's paradise.","bn":"ভ্রমণ হলো বোকার স্বর্গ।"},"sourceNote":{"en":"Essay \"Self-Reliance\", 1841","bn":"প্রবন্ধ \"সেলফ-রিলায়েন্স\" (আত্মনির্ভরতা), ১৮৪১"}},
  {"id":"q586","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"The reward of a thing well done is to have done it.","bn":"ভালোভাবে করা কাজের পুরস্কার হলো কাজটা করতে পারা।"},"sourceNote":{"en":"Essay \"New England Reformers\", 1844","bn":"প্রবন্ধ \"নিউ ইংল্যান্ড রিফর্মার্স\", ১৮৪৪"}},
  {"id":"q587","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"The only gift is a portion of thyself.","bn":"একমাত্র আসল উপহার হলো নিজের একটা অংশ দেওয়া।"},"sourceNote":{"en":"Essay \"Gifts\", 1844","bn":"প্রবন্ধ \"গিফটস\" (উপহার), ১৮৪৪"}},
  {"id":"q588","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"A friend is a person with whom I may be sincere. Before him I may think aloud.","bn":"বন্ধু সেই মানুষ, যার সাথে আমি মন খুলে সত্যি কথা বলতে পারি; যার সামনে জোরে জোরে ভাবতে পারি।"},"sourceNote":{"en":"Essay \"Friendship\", 1841","bn":"প্রবন্ধ \"ফ্রেন্ডশিপ\" (বন্ধুত্ব), ১৮৪১"}},
  {"id":"q589","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"People wish to be settled; only as far as they are unsettled is there any hope for them.","bn":"মানুষ থিতু হতে চায়; অথচ যতক্ষণ তারা অস্থির থাকে, ততক্ষণই তাদের নিয়ে আশা থাকে।"},"sourceNote":{"en":"Essay \"Circles\", 1841","bn":"প্রবন্ধ \"সার্কেলস\" (বৃত্ত), ১৮৪১"}},
  {"id":"q590","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"The years teach much which the days never know.","bn":"বছরগুলো এমন অনেক কিছু শেখায়, যা দিনগুলো কখনো জানে না।"},"sourceNote":{"en":"Essay \"Experience\", 1844","bn":"প্রবন্ধ \"এক্সপেরিয়েন্স\" (অভিজ্ঞতা), ১৮৪৪"}},
  {"id":"q591","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"To finish the moment, to find the journey's end in every step of the road, to live the greatest number of good hours, is wisdom.","bn":"মুহূর্তটাকে পূর্ণ করা, পথের প্রতিটি পদক্ষেপেই যাত্রার গন্তব্য খুঁজে পাওয়া, সবচেয়ে বেশি ভালো সময় কাটানো, এটাই প্রজ্ঞা।"},"sourceNote":{"en":"Essay \"Experience\", 1844","bn":"প্রবন্ধ \"এক্সপেরিয়েন্স\" (অভিজ্ঞতা), ১৮৪৪"}},
  {"id":"q592","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Self-trust is the essence of heroism.","bn":"নিজের ওপর আস্থাই বীরত্বের মূল কথা।"},"sourceNote":{"en":"Essay \"Heroism\", 1841","bn":"প্রবন্ধ \"হিরোইজম\" (বীরত্ব), ১৮৪১"}},
  {"id":"q593","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"The ancestor of every action is a thought.","bn":"প্রতিটি কাজের পূর্বপুরুষ হলো একটি চিন্তা।"},"sourceNote":{"en":"Essay \"Spiritual Laws\", 1841","bn":"প্রবন্ধ \"স্পিরিচুয়াল লজ\", ১৮৪১"}},
  {"id":"q594","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Let us be silent, so we may hear the whisper of the gods.","bn":"চলো চুপ করে থাকি, যাতে দেবতাদের ফিসফিসানি শুনতে পাই।"},"sourceNote":{"en":"Essay \"Spiritual Laws\", 1841","bn":"প্রবন্ধ \"স্পিরিচুয়াল লজ\", ১৮৪১"}},
  {"id":"q595","category":"writers","confidence":"verified","origin":"americas","author":{"en":"Ralph Waldo Emerson","bn":"র‍্যালফ ওয়াল্ডো এমারসন"},"role":{"en":"American essayist and poet","bn":"মার্কিন প্রবন্ধকার ও কবি"},"text":{"en":"Life is a series of surprises, and would not be worth taking or keeping if it were not.","bn":"জীবন হলো একের পর এক চমক; চমক না থাকলে এ জীবন নেওয়া বা রাখার মতো হতো না।"},"sourceNote":{"en":"Essay \"Experience\", 1844","bn":"প্রবন্ধ \"এক্সপেরিয়েন্স\" (অভিজ্ঞতা), ১৮৪৪"}},
  {"id":"q596","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"We come nearest to the great when we are great in humility.","bn":"বিনয়ে যখন আমরা বড় হই, তখনই আমরা মহানের সবচেয়ে কাছে আসি।"},"sourceNote":{"en":"Stray Birds, 1916, no. 57 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৫৭ নং (মূল ইংরেজি)"}},
  {"id":"q597","category":"fun","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"The sparrow is sorry for the peacock at the burden of its tail.","bn":"চড়ুই ময়ূরের জন্য দুঃখ করে, বেচারাকে এত ভারী লেজ বইতে হয়!"},"sourceNote":{"en":"Stray Birds, 1916, no. 58 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৫৮ নং (মূল ইংরেজি)"}},
  {"id":"q598","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Life is given to us, we earn it by giving it.","bn":"জীবন আমাদের দেওয়া হয়েছে; তা বিলিয়ে দিয়েই আমরা জীবনকে অর্জন করি।"},"sourceNote":{"en":"Stray Birds, 1916, no. 56 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৫৬ নং (মূল ইংরেজি)"}},
  {"id":"q599","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Man is a born child, his power is the power of growth.","bn":"মানুষ জন্ম থেকেই শিশু; তার শক্তি হলো বেড়ে ওঠার শক্তি।"},"sourceNote":{"en":"Stray Birds, 1916, no. 25 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ২৫ নং (মূল ইংরেজি)"}},
  {"id":"q600","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Love is life in its fulness like the cup with its wine.","bn":"ভালোবাসা হলো পূর্ণ জীবন, যেমন পানীয়ে ভরা পেয়ালা।"},"sourceNote":{"en":"Stray Birds, 1916, no. 284 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ২৮৪ নং (মূল ইংরেজি)"}},
  {"id":"q601","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"The bird wishes it were a cloud. The cloud wishes it were a bird.","bn":"পাখি ভাবে, যদি মেঘ হতাম! মেঘ ভাবে, যদি পাখি হতাম!"},"sourceNote":{"en":"Stray Birds, 1916, no. 35 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৩৫ নং (মূল ইংরেজি)"}},
  {"id":"q602","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"A mind all logic is like a knife all blade. It makes the hand bleed that uses it.","bn":"শুধু যুক্তিতে ভরা মন যেন হাতলহীন শুধু ফলার ছুরি; যে হাত তা ধরে, সেই হাতই রক্তাক্ত হয়।"},"sourceNote":{"en":"Stray Birds, 1916, no. 193 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ১৯৩ নং (মূল ইংরেজি)"}},
  {"id":"q603","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Man barricades against himself.","bn":"মানুষ নিজের বিরুদ্ধেই দেয়াল তোলে।"},"sourceNote":{"en":"Stray Birds, 1916, no. 79 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৭৯ নং (মূল ইংরেজি)"}},
  {"id":"q604","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Bigotry tries to keep truth safe in its hand with a grip that kills it.","bn":"গোঁড়ামি সত্যকে হাতের মুঠোয় নিরাপদ রাখতে চায়, কিন্তু এত শক্ত করে ধরে যে সত্যটাই মরে যায়।"},"sourceNote":{"en":"Fireflies, 1928 (written in English)","bn":"ফায়ারফ্লাইজ, ১৯২৮ (মূল ইংরেজি)"}},
  {"id":"q605","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Let the dead have the immortality of fame, but the living the immortality of love.","bn":"মৃতরা পাক খ্যাতির অমরত্ব, আর জীবিতরা পাক ভালোবাসার অমরত্ব।"},"sourceNote":{"en":"Stray Birds, 1916, no. 280 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ২৮০ নং (মূল ইংরেজি)"}},
  {"id":"q606","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"The grass seeks her crowd in the earth. The tree seeks his solitude of the sky.","bn":"ঘাস মাটিতে তার ভিড় খোঁজে; গাছ আকাশে খোঁজে তার একাকীত্ব।"},"sourceNote":{"en":"Stray Birds, 1916, no. 78 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৭৮ নং (মূল ইংরেজি)"}},
  {"id":"q607","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Wrong cannot afford defeat but Right can.","bn":"অন্যায় হারতে পারে না, কিন্তু ন্যায় হারলেও টিকে থাকে।"},"sourceNote":{"en":"Stray Birds, 1916, no. 68 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৬৮ নং (মূল ইংরেজি)"}},
  {"id":"q608","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"The noise of the moment scoffs at the music of the Eternal.","bn":"মুহূর্তের কোলাহল চিরন্তনের সংগীতকে নিয়ে ঠাট্টা করে।"},"sourceNote":{"en":"Stray Birds, 1916, no. 96 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৯৬ নং (মূল ইংরেজি)"}},
  {"id":"q609","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"The world has kissed my soul with its pain, asking for its return in songs.","bn":"পৃথিবী ব্যথা দিয়ে আমার প্রাণে চুমু দিয়েছে, আর বিনিময়ে চেয়েছে গান।"},"sourceNote":{"en":"Stray Birds, 1916, no. 167 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ১৬৭ নং (মূল ইংরেজি)"}},
  {"id":"q610","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Death belongs to life as birth does. The walk is in the raising of the foot as in the laying of it down.","bn":"জন্মের মতো মৃত্যুও জীবনেরই অংশ; হাঁটা মানে যেমন পা তোলা, তেমনি পা নামানোও।"},"sourceNote":{"en":"Stray Birds, 1916, no. 268 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ২৬৮ নং (মূল ইংরেজি)"}},
  {"id":"q611","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"The fish in the water is silent, the animal on the earth is noisy, the bird in the air is singing.","bn":"জলে মাছ নীরব, মাটিতে পশু কোলাহলমুখর, আর আকাশে পাখি গান গায়।"},"sourceNote":{"en":"Stray Birds, 1916, no. 43 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৪৩ নং (মূল ইংরেজি)"}},
  {"id":"q612","category":"fun","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Do not blame your food because you have no appetite.","bn":"তোমার খিদে নেই বলে খাবারকে দোষ দিয়ো না।"},"sourceNote":{"en":"Stray Birds, 1916, no. 40 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৪০ নং (মূল ইংরেজি)"}},
  {"id":"q613","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"The leaf becomes flower when it loves. The flower becomes fruit when it worships.","bn":"পাতা যখন ভালোবাসে, তখন ফুল হয়; ফুল যখন পূজা করে, তখন ফল হয়।"},"sourceNote":{"en":"Stray Birds, 1916, no. 133 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ১৩৩ নং (মূল ইংরেজি)"}},
  {"id":"q614","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Power said to the world, \"You are mine.\" The world kept it prisoner on her throne. Love said to the world, \"I am thine.\" The world gave it the freedom of her house.","bn":"ক্ষমতা পৃথিবীকে বলল, \"তুমি আমার।\" পৃথিবী তাকে নিজের সিংহাসনে বন্দি করে রাখল। ভালোবাসা পৃথিবীকে বলল, \"আমি তোমার।\" পৃথিবী তাকে নিজের ঘরে মুক্তভাবে থাকতে দিল।"},"sourceNote":{"en":"Stray Birds, 1916, no. 93 (written in English)","bn":"স্ট্রে বার্ডস, ১৯১৬, ৯৩ নং (মূল ইংরেজি)"}},
  {"id":"q615","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Let me not pray to be sheltered from dangers but to be fearless in facing them.","bn":"আমি যেন বিপদ থেকে রক্ষা পাওয়ার প্রার্থনা না করি, বরং বিপদের মুখোমুখি হতে যেন ভয় না পাই।"},"sourceNote":{"en":"Fruit-Gathering, 1916 (written in English)","bn":"ফ্রুট-গ্যাদারিং, ১৯১৬ (মূল ইংরেজি)"}},
  {"id":"q616","category":"writers","confidence":"verified","origin":"bengali","author":{"en":"Rabindranath Tagore","bn":"রবীন্দ্রনাথ ঠাকুর"},"role":{"en":"Poet, Nobel laureate 1913","bn":"কবি, ১৯১৩ সালে নোবেল বিজয়ী"},"text":{"en":"Deliverance is not for me in renunciation.","bn":"ত্যাগে আমার মুক্তি নয়।"},"sourceNote":{"en":"Gitanjali (Song Offerings), 1912, no. 73","bn":"গীতাঞ্জলি (ইংরেজি সংস্করণ), ১৯১২, ৭৩ নং"}},
  {"id":"q617","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Love gives naught but itself and takes naught but from itself.","bn":"ভালোবাসা নিজেকে ছাড়া আর কিছুই দেয় না, আর নিজের কাছ থেকে ছাড়া আর কিছুই নেয় না।"},"sourceNote":{"en":"The Prophet, 1923 (On Love)","bn":"দ্য প্রফেট, ১৯২৩ (ভালোবাসা প্রসঙ্গে)"}},
  {"id":"q618","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Love possesses not nor would it be possessed; for love is sufficient unto love.","bn":"ভালোবাসা কাউকে দখল করে না, নিজেও দখল হতে চায় না; কারণ ভালোবাসার জন্য ভালোবাসাই যথেষ্ট।"},"sourceNote":{"en":"The Prophet, 1923 (On Love)","bn":"দ্য প্রফেট, ১৯২৩ (ভালোবাসা প্রসঙ্গে)"}},
  {"id":"q619","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Forget not that the earth delights to feel your bare feet and the winds long to play with your hair.","bn":"ভুলে যেয়ো না, তোমার খালি পায়ের ছোঁয়া পেলে পৃথিবী খুশি হয়, আর বাতাস তোমার চুল নিয়ে খেলতে চায়।"},"sourceNote":{"en":"The Prophet, 1923 (On Clothes)","bn":"দ্য প্রফেট, ১৯২৩ (পোশাক প্রসঙ্গে)"}},
  {"id":"q620","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Your joy is your sorrow unmasked.","bn":"তোমার আনন্দ আসলে মুখোশ খুলে ফেলা তোমারই দুঃখ।"},"sourceNote":{"en":"The Prophet, 1923 (On Joy and Sorrow)","bn":"দ্য প্রফেট, ১৯২৩ (আনন্দ ও দুঃখ প্রসঙ্গে)"}},
  {"id":"q621","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Much of your pain is self-chosen.","bn":"তোমার অনেক কষ্টই তুমি নিজে বেছে নিয়েছ।"},"sourceNote":{"en":"The Prophet, 1923 (On Pain)","bn":"দ্য প্রফেট, ১৯২৩ (কষ্ট প্রসঙ্গে)"}},
  {"id":"q622","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"You are good when you are one with yourself.","bn":"তুমি যখন নিজের সাথে এক হয়ে থাকো, তখনই তুমি ভালো।"},"sourceNote":{"en":"The Prophet, 1923 (On Good and Evil)","bn":"দ্য প্রফেট, ১৯২৩ (ভালো ও মন্দ প্রসঙ্গে)"}},
  {"id":"q623","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Say not, \"I have found the truth,\" but rather, \"I have found a truth.\"","bn":"বোলো না, \"আমি সত্যটা খুঁজে পেয়েছি\"; বরং বলো, \"আমি একটা সত্য খুঁজে পেয়েছি।\""},"sourceNote":{"en":"The Prophet, 1923 (On Self-Knowledge)","bn":"দ্য প্রফেট, ১৯২৩ (আত্মজ্ঞান প্রসঙ্গে)"}},
  {"id":"q624","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"If he is indeed wise he does not bid you enter the house of his wisdom, but rather leads you to the threshold of your own mind.","bn":"শিক্ষক যদি সত্যিই জ্ঞানী হন, তিনি তোমাকে তাঁর জ্ঞানের ঘরে ঢুকতে বলেন না; বরং তোমাকে তোমার নিজের মনের দরজায় পৌঁছে দেন।"},"sourceNote":{"en":"The Prophet, 1923 (On Teaching)","bn":"দ্য প্রফেট, ১৯২৩ (শিক্ষা প্রসঙ্গে)"}},
  {"id":"q625","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"For what is your friend that you should seek him with hours to kill? Seek him always with hours to live.","bn":"বন্ধু কি এমন কেউ, যার কাছে শুধু সময় কাটাতে যাবে? তার কাছে যাও সবসময় সময়কে বাঁচিয়ে তুলতে।"},"sourceNote":{"en":"The Prophet, 1923 (On Friendship)","bn":"দ্য প্রফেট, ১৯২৩ (বন্ধুত্ব প্রসঙ্গে)"}},
  {"id":"q626","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Beauty is eternity gazing at itself in a mirror. But you are eternity and you are the mirror.","bn":"সৌন্দর্য হলো আয়নায় নিজের দিকে তাকিয়ে থাকা অনন্তকাল। কিন্তু তুমিই সেই অনন্তকাল, আর তুমিই সেই আয়না।"},"sourceNote":{"en":"The Prophet, 1923 (On Beauty)","bn":"দ্য প্রফেট, ১৯২৩ (সৌন্দর্য প্রসঙ্গে)"}},
  {"id":"q627","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"Ever has it been that love knows not its own depth until the hour of separation.","bn":"চিরকাল এমনই হয়েছে: বিচ্ছেদের সময় না আসা পর্যন্ত ভালোবাসা নিজের গভীরতা জানে না।"},"sourceNote":{"en":"The Prophet, 1923","bn":"দ্য প্রফেট, ১৯২৩"}},
  {"id":"q628","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"For life and death are one, even as the river and the sea are one.","bn":"কারণ জীবন আর মৃত্যু এক, যেমন নদী আর সমুদ্র এক।"},"sourceNote":{"en":"The Prophet, 1923 (On Death)","bn":"দ্য প্রফেট, ১৯২৩ (মৃত্যু প্রসঙ্গে)"}},
  {"id":"q629","category":"writers","confidence":"verified","origin":"levant","author":{"en":"Kahlil Gibran","bn":"খলিল জিবরান"},"role":{"en":"Poet and painter (The Prophet)","bn":"কবি ও চিত্রশিল্পী (দ্য প্রফেট)"},"text":{"en":"In the dew of little things the heart finds its morning and is refreshed.","bn":"ছোট ছোট জিনিসের শিশিরে হৃদয় তার ভোর খুঁজে পায়, আর সতেজ হয়ে ওঠে।"},"sourceNote":{"en":"The Prophet, 1923 (On Friendship)","bn":"দ্য প্রফেট, ১৯২৩ (বন্ধুত্ব প্রসঙ্গে)"}},
  {"id":"q630","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"He who overcomes others is strong; he who overcomes himself is mighty.","bn":"যে অন্যকে হারায় সে শক্তিশালী; যে নিজেকে জয় করে সে মহাশক্তিশালী।"},"sourceNote":{"en":"Tao Te Ching, ch. 33 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৩৩"}},
  {"id":"q631","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"The tree which fills the arms grew from the tiniest sprout; the tower of nine storeys rose from a small heap of earth.","bn":"দুই হাতে জড়িয়ে ধরার মতো বড় গাছও জন্মেছে ছোট্ট এক অঙ্কুর থেকে; নয়তলা মিনারও উঠেছে সামান্য মাটির স্তূপ থেকে।"},"sourceNote":{"en":"Tao Te Ching, ch. 64 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৬৪"}},
  {"id":"q632","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"The thirty spokes unite in the one nave; but it is on the empty space for the axle, that the use of the wheel depends.","bn":"ত্রিশটা স্পোক এক কেন্দ্রে মেলে; কিন্তু চাকার কাজ নির্ভর করে মাঝখানের ফাঁকা জায়গাটার ওপর।"},"sourceNote":{"en":"Tao Te Ching, ch. 11 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ১১"}},
  {"id":"q633","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"Governing a great state is like cooking small fish.","bn":"বড় রাষ্ট্র চালানো ছোট মাছ রান্না করার মতো (বেশি নাড়াচাড়া করলে ভেঙে যায়)।"},"sourceNote":{"en":"Tao Te Ching, ch. 60 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৬০"}},
  {"id":"q634","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"Recompense injury with kindness.","bn":"আঘাতের জবাব দাও দয়া দিয়ে।"},"sourceNote":{"en":"Tao Te Ching, ch. 63 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৬৩"}},
  {"id":"q635","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"The more that he expends for others, the more does he possess of his own; the more that he gives to others, the more does he have himself.","bn":"সে অন্যের জন্য যত খরচ করে, তার নিজের তত বাড়ে; অন্যকে যত দেয়, নিজে তত বেশি পায়।"},"sourceNote":{"en":"Tao Te Ching, ch. 81 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৮১"}},
  {"id":"q636","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Lao Tzu","bn":"লাও জু"},"role":{"en":"Chinese philosopher, founder of Taoism","bn":"চীনা দার্শনিক, তাওবাদের প্রবর্তক"},"text":{"en":"To those who are good to me, I am good; and to those who are not good to me, I am also good; and thus all get to be good.","bn":"যারা আমার সাথে ভালো, আমি তাদের সাথে ভালো; যারা ভালো নয়, তাদের সাথেও আমি ভালো; এভাবেই সবাই ভালো হয়ে ওঠে।"},"sourceNote":{"en":"Tao Te Ching, ch. 49 (tr. James Legge, public domain)","bn":"তাও তে চিং, অধ্যায় ৪৯"}},
  {"id":"q637","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"Is it not pleasant to learn with a constant perseverance and application?","bn":"অবিরাম চেষ্টা আর মনোযোগ দিয়ে শেখা কি আনন্দের নয়?"},"sourceNote":{"en":"Analects 1.1 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১.১"}},
  {"id":"q638","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"Fine words and an insinuating appearance are seldom associated with true virtue.","bn":"মিষ্টি কথা আর তোষামুদে চেহারার সাথে খাঁটি সদ্গুণ খুব কমই থাকে।"},"sourceNote":{"en":"Analects 1.3 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১.৩"}},
  {"id":"q639","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"I will not be afflicted at men's not knowing me; I will be afflicted that I do not know men.","bn":"লোকে আমাকে চেনে না বলে আমি দুঃখ করব না; আমি দুঃখ করব, আমি মানুষকে চিনি না বলে।"},"sourceNote":{"en":"Analects 1.16 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১.১৬"}},
  {"id":"q640","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"At fifteen, I had my mind bent on learning. At thirty, I stood firm.","bn":"পনেরো বছর বয়সে আমার মন শেখার দিকে ঝুঁকেছিল। ত্রিশে আমি দৃঢ় হয়ে দাঁড়িয়েছিলাম।"},"sourceNote":{"en":"Analects 2.4 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ২.৪"}},
  {"id":"q641","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"The superior man thinks of virtue; the small man thinks of comfort.","bn":"উন্নত মানুষ ভাবে সদ্গুণের কথা; ছোট মনের মানুষ ভাবে আরামের কথা।"},"sourceNote":{"en":"Analects 4.11 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৪.১১"}},
  {"id":"q642","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"The mind of the superior man is conversant with righteousness; the mind of the mean man is conversant with gain.","bn":"উন্নত মানুষের মন ন্যায়ের কথা বোঝে; ছোট মনের মানুষের মন বোঝে শুধু লাভের কথা।"},"sourceNote":{"en":"Analects 4.16 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৪.১৬"}},
  {"id":"q643","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"Virtue is not left to stand alone. He who practises it will have neighbours.","bn":"সদ্গুণ কখনো একা থাকে না; যে তা চর্চা করে, তার প্রতিবেশী জুটে যায়।"},"sourceNote":{"en":"Analects 4.25 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৪.২৫"}},
  {"id":"q644","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"Rotten wood cannot be carved.","bn":"পচা কাঠে খোদাই করা যায় না।"},"sourceNote":{"en":"Analects 5.9 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৫.৯"}},
  {"id":"q645","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"With coarse rice to eat, with water to drink, and my bended arm for a pillow; I have still joy in the midst of these things.","bn":"মোটা চালের ভাত, পানীয় শুধু জল, আর বালিশ বলতে ভাঁজ করা হাত; এসবের মাঝেও আমার আনন্দ আছে।"},"sourceNote":{"en":"Analects 7.15 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৭.১৫"}},
  {"id":"q646","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"The superior man is satisfied and composed; the mean man is always full of distress.","bn":"উন্নত মানুষ তৃপ্ত আর শান্ত থাকে; ছোট মনের মানুষ সবসময় দুশ্চিন্তায় ভরা থাকে।"},"sourceNote":{"en":"Analects 7.36 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৭.৩৬"}},
  {"id":"q647","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"The commander of the forces of a large state may be carried off, but the will of even a common man cannot be taken from him.","bn":"বড় রাষ্ট্রের সেনাপতিকেও ধরে নিয়ে যাওয়া যায়, কিন্তু একজন সাধারণ মানুষের ইচ্ছাশক্তিও কেড়ে নেওয়া যায় না।"},"sourceNote":{"en":"Analects 9.25 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৯.২৫"}},
  {"id":"q648","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"When the year becomes cold, then we know how the pine and the cypress are the last to lose their leaves.","bn":"বছর যখন শীতল হয়, তখনই আমরা বুঝি, পাইন আর সাইপ্রেস গাছ সবার শেষে পাতা ঝরায়।"},"sourceNote":{"en":"Analects 9.27 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৯.২৭"}},
  {"id":"q649","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"To go beyond is as wrong as to fall short.","bn":"সীমা ছাড়িয়ে যাওয়া আর কম পড়ে যাওয়া, দুটোই সমান ভুল।"},"sourceNote":{"en":"Analects 11.15 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১১.১৫"}},
  {"id":"q650","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"Learn as if you could not reach your object, and were always fearing also lest you should lose it.","bn":"এমনভাবে শেখো, যেন লক্ষ্যে এখনো পৌঁছাতে পারোনি, আর সবসময় ভয় পাও যেন যা শিখেছ তা হারিয়ে না যায়।"},"sourceNote":{"en":"Analects 8.17 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ৮.১৭"}},
  {"id":"q651","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"He who requires much from himself and little from others, will keep himself from being the object of resentment.","bn":"যে নিজের কাছে বেশি চায় আর অন্যের কাছে কম, সে কারও বিরক্তির কারণ হয় না।"},"sourceNote":{"en":"Analects 15.14 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১৫.১৪"}},
  {"id":"q652","category":"philosophy","confidence":"verified","origin":"chinese","author":{"en":"Confucius","bn":"কনফুসিয়াস"},"role":{"en":"Chinese philosopher","bn":"চীনা দার্শনিক"},"text":{"en":"By nature, men are nearly alike; by practice, they get to be wide apart.","bn":"স্বভাবে সব মানুষ প্রায় একই রকম; অভ্যাসের কারণেই তারা একে অন্যের থেকে অনেক দূরে সরে যায়।"},"sourceNote":{"en":"Analects 17.2 (tr. James Legge, public domain)","bn":"অ্যানালেক্টস ১৭.২"}},
  {"id":"q653","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"\"He abused me, he beat me, he defeated me, he robbed me,\" in those who harbour such thoughts hatred will never cease.","bn":"\"সে আমাকে গালি দিয়েছে, মেরেছে, হারিয়েছে, লুট করেছে\", যারা মনে এমন চিন্তা পুষে রাখে, তাদের ঘৃণা কখনো থামে না।"},"sourceNote":{"en":"Dhammapada, verse 3 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ৩"}},
  {"id":"q654","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"It is good to tame the mind, which is difficult to hold in and flighty, rushing wherever it listeth; a tamed mind brings happiness.","bn":"মনকে বশ করা ভালো; মন ধরে রাখা কঠিন, চঞ্চল, যেখানে খুশি ছুটে যায়। বশ করা মন সুখ আনে।"},"sourceNote":{"en":"Dhammapada, verse 35 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ৩৫"}},
  {"id":"q655","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Like a beautiful flower, full of colour, but without scent, are the fine but fruitless words of him who does not act accordingly.","bn":"যে কথামতো কাজ করে না, তার সুন্দর কিন্তু নিষ্ফল কথা হলো রঙে ভরা অথচ গন্ধহীন সুন্দর ফুলের মতো।"},"sourceNote":{"en":"Dhammapada, verse 51 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ৫১"}},
  {"id":"q656","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Long is the night to him who is awake; long is a mile to him who is tired; long is life to the foolish who do not know the true law.","bn":"জেগে থাকা মানুষের কাছে রাত দীর্ঘ; ক্লান্ত মানুষের কাছে এক মাইল দীর্ঘ; আর যে বোকা সত্যিকারের ধর্ম জানে না, তার কাছে জীবন দীর্ঘ।"},"sourceNote":{"en":"Dhammapada, verse 60 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ৬০"}},
  {"id":"q657","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"The fool who knows his foolishness, is wise at least so far. But a fool who thinks himself wise, he is called a fool indeed.","bn":"যে বোকা নিজের বোকামি জানে, সে অন্তত ততটুকু জ্ঞানী। কিন্তু যে বোকা নিজেকে জ্ঞানী ভাবে, তাকেই আসল বোকা বলা হয়।"},"sourceNote":{"en":"Dhammapada, verse 63 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ৬৩"}},
  {"id":"q658","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Even though a speech be a thousand words, but made up of senseless words, one word of sense is better, which if a man hears, he becomes quiet.","bn":"অর্থহীন হাজার কথার চেয়ে একটি অর্থপূর্ণ কথা ভালো, যা শুনলে মানুষ শান্ত হয়।"},"sourceNote":{"en":"Dhammapada, verse 100 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ১০০"}},
  {"id":"q659","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"Let no man think lightly of evil, saying in his heart, It will not come nigh unto me.","bn":"কেউ যেন মন্দকে হালকাভাবে না নেয়, মনে মনে না বলে, \"এটা আমার কাছে আসবে না।\""},"sourceNote":{"en":"Dhammapada, verse 121 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ১২১"}},
  {"id":"q660","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"All men tremble at punishment, all men fear death; remember that you are like unto them, and do not kill, nor cause slaughter.","bn":"সব মানুষ শাস্তিতে কাঁপে, সবাই মৃত্যুকে ভয় পায়; মনে রেখো তুমিও তাদের মতোই, তাই হত্যা কোরো না, হত্যা করিয়োও না।"},"sourceNote":{"en":"Dhammapada, verse 129 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ১২৯"}},
  {"id":"q661","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"By oneself the evil is done, by oneself one suffers; by oneself evil is left undone, by oneself one is purified.","bn":"নিজেই মানুষ মন্দ করে, নিজেই কষ্ট পায়; নিজেই মন্দ থেকে বিরত থাকে, নিজেই পবিত্র হয়।"},"sourceNote":{"en":"Dhammapada, verse 165 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ১৬৫"}},
  {"id":"q662","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"There is no fire like passion; there is no losing throw like hatred.","bn":"কামনার মতো আগুন নেই; ঘৃণার মতো হারের দান নেই।"},"sourceNote":{"en":"Dhammapada, verse 202 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ২০২"}},
  {"id":"q663","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"There never was, there never will be, nor is there now, a man who is always blamed, or a man who is always praised.","bn":"এমন মানুষ কখনো ছিল না, কখনো হবে না, এখনো নেই, যাকে সবসময় শুধু নিন্দা করা হয়, বা সবসময় শুধু প্রশংসা।"},"sourceNote":{"en":"Dhammapada, verse 228 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ২২৮"}},
  {"id":"q664","category":"faith","confidence":"verified","origin":"indian","author":{"en":"Gautama Buddha","bn":"গৌতম বুদ্ধ"},"role":{"en":"Founder of Buddhism","bn":"বৌদ্ধ ধর্মের প্রবর্তক"},"text":{"en":"If a man would hasten towards the good, he should keep his thought away from evil.","bn":"কেউ যদি দ্রুত ভালোর দিকে যেতে চায়, তার উচিত চিন্তাকে মন্দ থেকে দূরে রাখা।"},"sourceNote":{"en":"Dhammapada, verse 116 (tr. F. Max Müller, public domain)","bn":"ধম্মপদ, শ্লোক ১১৬"}},
  {"id":"q665","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Baqarah, 2:156","bn":"সূরা আল-বাকারা, ২:১৫৬"},"text":{"en":"Indeed we belong to Allah, and indeed to Him we will return.","bn":"নিশ্চয় আমরা সবাই আল্লাহর জন্য এবং আমরা সবাই তাঁরই সান্নিধ্যে ফিরে যাবো।"},"sourceNote":{"en":"Qur'an 2:156 · English: Sahih International (part of verse)","bn":"কুরআন ২:১৫৬ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q666","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Baqarah, 2:216","bn":"সূরা আল-বাকারা, ২:২১৬"},"text":{"en":"But perhaps you hate a thing and it is good for you; and perhaps you love a thing and it is bad for you. And Allah Knows, while you know not.","bn":"পক্ষান্তরে তোমাদের কাছে হয়তো কোন একটা বিষয় পছন্দসই নয়, অথচ তা তোমাদের জন্য কল্যাণকর। আর হয়তোবা কোন একটি বিষয় তোমাদের কাছে পছন্দনীয় অথচ তোমাদের জন্যে অকল্যাণকর। বস্তুতঃ আল্লাহই জানেন, তোমরা জান না।"},"sourceNote":{"en":"Qur'an 2:216 · English: Sahih International (part of verse)","bn":"কুরআন ২:২১৬ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q667","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Ali 'Imran, 3:159","bn":"সূরা আলে ইমরান, ৩:১৫৯"},"text":{"en":"And when you have decided, then rely upon Allah. Indeed, Allah loves those who rely [upon Him].","bn":"অতঃপর যখন কোন কাজের সিদ্ধান্ত গ্রহণ করে ফেলেন, তখন আল্লাহ তা’আলার উপর ভরসা করুন আল্লাহ তাওয়াক্কুল কারীদের ভালবাসেন।"},"sourceNote":{"en":"Qur'an 3:159 · English: Sahih International (part of verse)","bn":"কুরআন ৩:১৫৯ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q668","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Ali 'Imran, 3:173","bn":"সূরা আলে ইমরান, ৩:১৭৩"},"text":{"en":"Sufficient for us is Allah, and [He is] the best Disposer of affairs.","bn":"আমাদের জন্য আল্লাহই যথেষ্ট; কতই না চমৎকার কামিয়াবীদানকারী।"},"sourceNote":{"en":"Qur'an 3:173 · English: Sahih International (part of verse)","bn":"কুরআন ৩:১৭৩ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q669","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Ma'idah, 5:2","bn":"সূরা আল-মায়িদা, ৫:২"},"text":{"en":"And cooperate in righteousness and piety, but do not cooperate in sin and aggression.","bn":"সৎকর্ম ও খোদাভীতিতে একে অন্যের সাহায্য কর। পাপ ও সীমালঙ্ঘনের ব্যাপারে একে অন্যের সহায়তা করো না।"},"sourceNote":{"en":"Qur'an 5:2 · English: Sahih International (part of verse)","bn":"কুরআন ৫:২ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q670","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Ma'idah, 5:8","bn":"সূরা আল-মায়িদা, ৫:৮"},"text":{"en":"Be just; that is nearer to righteousness.","bn":"সুবিচার কর এটাই খোদাভীতির অধিক নিকটবর্তী।"},"sourceNote":{"en":"Qur'an 5:8 · English: Sahih International (part of verse)","bn":"কুরআন ৫:৮ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q671","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-A'raf, 7:199","bn":"সূরা আল-আরাফ, ৭:১৯৯"},"text":{"en":"Take what is given freely, enjoin what is good, and turn away from the ignorant.","bn":"আর ক্ষমা করার অভ্যাস গড়ে তোল, সৎকাজের নির্দেশ দাও এবং মূর্খ জাহেলদের থেকে দূরে সরে থাক।"},"sourceNote":{"en":"Qur'an 7:199 · English: Sahih International","bn":"কুরআন ৭:১৯৯ · বাংলা: মুহিউদ্দীন খানের অনুবাদ"},"original":{"text":"خُذِ الْعَفْوَ وَأْمُرْ بِالْعُرْفِ وَأَعْرِضْ عَنِ الْجَاهِلِينَ","lang":"ar","dir":"rtl"}},
  {"id":"q672","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Hud, 11:115","bn":"সূরা হুদ, ১১:১১৫"},"text":{"en":"And be patient, for indeed, Allah does not allow to be lost the reward of those who do good.","bn":"আর ধৈর্য্যধারণ কর, নিশ্চয়ই আল্লাহ পূণ্যবানদের প্রতিদান বিনষ্ট করেন না।"},"sourceNote":{"en":"Qur'an 11:115 · English: Sahih International","bn":"কুরআন ১১:১১৫ · বাংলা: মুহিউদ্দীন খানের অনুবাদ"},"original":{"text":"وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ","lang":"ar","dir":"rtl"}},
  {"id":"q673","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah An-Nahl, 16:90","bn":"সূরা আন-নাহল, ১৬:৯০"},"text":{"en":"Indeed, Allah orders justice and good conduct and giving to relatives and forbids immorality and bad conduct and oppression.","bn":"আল্লাহ ন্যায়পরায়ণতা, সদাচরণ এবং আত্নীয়-স্বজনকে দান করার আদেশ দেন এবং তিনি অশ্লীলতা, অসঙ্গত কাজ এবং অবাধ্যতা করতে বারণ করেন।"},"sourceNote":{"en":"Qur'an 16:90 · English: Sahih International (part of verse)","bn":"কুরআন ১৬:৯০ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q674","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Isra, 17:37","bn":"সূরা আল-ইসরা, ১৭:৩৭"},"text":{"en":"And do not walk upon the earth exultantly. Indeed, you will never tear the earth [apart], and you will never reach the mountains in height.","bn":"পৃথিবীতে দম্ভভরে পদচারণা করো না। নিশ্চয় তুমি তো ভূ পৃষ্ঠকে কখনই বিদীর্ণ করতে পারবে না এবং উচ্চতায় তুমি কখনই পর্বত প্রমাণ হতে পারবে না।"},"sourceNote":{"en":"Qur'an 17:37 · English: Sahih International","bn":"কুরআন ১৭:৩৭ · বাংলা: মুহিউদ্দীন খানের অনুবাদ"},"original":{"text":"وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا ۖ إِنَّكَ لَنْ تَخْرِقَ الْأَرْضَ وَلَنْ تَبْلُغَ الْجِبَالَ طُولًا","lang":"ar","dir":"rtl"}},
  {"id":"q675","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Furqan, 25:63","bn":"সূরা আল-ফুরকান, ২৫:৬৩"},"text":{"en":"And the servants of the Most Merciful are those who walk upon the earth easily, and when the ignorant address them [harshly], they say [words of] peace.","bn":"রহমান-এর বান্দা তারাই, যারা পৃথিবীতে নম্রভাবে চলাফেরা করে এবং তাদের সাথে যখন মুর্খরা কথা বলতে থাকে, তখন তারা বলে, সালাম।"},"sourceNote":{"en":"Qur'an 25:63 · English: Sahih International","bn":"কুরআন ২৫:৬৩ · বাংলা: মুহিউদ্দীন খানের অনুবাদ"},"original":{"text":"وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا","lang":"ar","dir":"rtl"}},
  {"id":"q676","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Ankabut, 29:69","bn":"সূরা আল-আনকাবুত, ২৯:৬৯"},"text":{"en":"And those who strive for Us - We will surely guide them to Our ways. And indeed, Allah is with the doers of good.","bn":"যারা আমার পথে সাধনায় আত্মনিয়োগ করে, আমি অবশ্যই তাদেরকে আমার পথে পরিচালিত করব। নিশ্চয় আল্লাহ সৎকর্মপরায়ণদের সাথে আছেন।"},"sourceNote":{"en":"Qur'an 29:69 · English: Sahih International","bn":"কুরআন ২৯:৬৯ · বাংলা: মুহিউদ্দীন খানের অনুবাদ"},"original":{"text":"وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ","lang":"ar","dir":"rtl"}},
  {"id":"q677","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Luqman, 31:19","bn":"সূরা লুকমান, ৩১:১৯"},"text":{"en":"And be moderate in your pace and lower your voice.","bn":"পদচারণায় মধ্যবর্তিতা অবলম্বন কর এবং কন্ঠস্বর নীচু কর।"},"sourceNote":{"en":"Qur'an 31:19 · English: Sahih International (part of verse)","bn":"কুরআন ৩১:১৯ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q678","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Fussilat, 41:34","bn":"সূরা ফুসসিলাত, ৪১:৩৪"},"text":{"en":"Repel [evil] by that [deed] which is better; and thereupon the one whom between you and him is enmity [will become] as though he was a devoted friend.","bn":"জওয়াবে তাই বলুন যা উৎকৃষ্ট। তখন দেখবেন আপনার সাথে যে ব্যক্তির শত্রুতা রয়েছে, সে যেন অন্তরঙ্গ বন্ধু।"},"sourceNote":{"en":"Qur'an 41:34 · English: Sahih International (part of verse)","bn":"কুরআন ৪১:৩৪ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q679","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Hujurat, 49:10","bn":"সূরা আল-হুজুরাত, ৪৯:১০"},"text":{"en":"The believers are but brothers, so make settlement between your brothers.","bn":"মুমিনরা তো পরস্পর ভাই-ভাই। অতএব, তোমরা তোমাদের দুই ভাইয়ের মধ্যে মীমাংসা করবে।"},"sourceNote":{"en":"Qur'an 49:10 · English: Sahih International (part of verse)","bn":"কুরআন ৪৯:১০ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q680","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Hujurat, 49:12","bn":"সূরা আল-হুজুরাত, ৪৯:১২"},"text":{"en":"O you who have believed, avoid much [negative] assumption. Indeed, some assumption is sin.","bn":"মুমিনগণ, তোমরা অনেক ধারণা থেকে বেঁচে থাক। নিশ্চয় কতক ধারণা গোনাহ।"},"sourceNote":{"en":"Qur'an 49:12 · English: Sahih International (part of verse)","bn":"কুরআন ৪৯:১২ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q681","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Qaf, 50:16","bn":"সূরা ক্বাফ, ৫০:১৬"},"text":{"en":"And We are closer to him than [his] jugular vein.","bn":"আমি তার গ্রীবাস্থিত ধমনী থেকেও অধিক নিকটবর্তী।"},"sourceNote":{"en":"Qur'an 50:16 · English: Sahih International (part of verse)","bn":"কুরআন ৫০:১৬ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q682","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Ar-Rahman, 55:60","bn":"সূরা আর-রাহমান, ৫৫:৬০"},"text":{"en":"Is the reward for good [anything] but good?","bn":"সৎকাজের প্রতিদান উত্তম পুরস্কার ব্যতীত কি হতে পারে?"},"sourceNote":{"en":"Qur'an 55:60 · English: Sahih International","bn":"কুরআন ৫৫:৬০ · বাংলা: মুহিউদ্দীন খানের অনুবাদ"},"original":{"text":"هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ","lang":"ar","dir":"rtl"}},
  {"id":"q683","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Hadid, 57:4","bn":"সূরা আল-হাদিদ, ৫৭:৪"},"text":{"en":"And He is with you wherever you are.","bn":"তিনি তোমাদের সাথে আছেন তোমরা যেখানেই থাক।"},"sourceNote":{"en":"Qur'an 57:4 · English: Sahih International (part of verse)","bn":"কুরআন ৫৭:৪ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q684","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah At-Talaq, 65:2","bn":"সূরা আত-তালাক, ৬৫:২"},"text":{"en":"And whoever fears Allah - He will make for him a way out.","bn":"আর যে আল্লাহকে ভয় করে, আল্লাহ তার জন্যে নিস্কৃতির পথ করে দেবেন।"},"sourceNote":{"en":"Qur'an 65:2 · English: Sahih International (part of verse)","bn":"কুরআন ৬৫:২ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q685","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Ad-Duha, 93:3","bn":"সূরা আদ-দুহা, ৯৩:৩"},"text":{"en":"Your Lord has not taken leave of you, nor has He detested [you].","bn":"আপনার পালনকর্তা আপনাকে ত্যাগ করেনি এবং আপনার প্রতি বিরূপও হননি।"},"sourceNote":{"en":"Qur'an 93:3 · English: Sahih International","bn":"কুরআন ৯৩:৩ · বাংলা: মুহিউদ্দীন খানের অনুবাদ"},"original":{"text":"مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ","lang":"ar","dir":"rtl"}},
  {"id":"q686","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Asr, 103:1-3","bn":"সূরা আল-আসর, ১০৩:১-৩"},"text":{"en":"By time, indeed, mankind is in loss, except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.","bn":"কসম সময়ের, নিশ্চয় মানুষ ক্ষতিগ্রস্ত; কিন্তু তারা নয়, যারা বিশ্বাস স্থাপন করে ও সৎকর্ম করে এবং পরস্পরকে তাকীদ করে সত্যের এবং তাকীদ করে সবরের।"},"sourceNote":{"en":"Qur'an 103:1-3 · English: Sahih International","bn":"কুরআন ১০৩:১-৩ · বাংলা: মুহিউদ্দীন খানের অনুবাদ"},"original":{"text":"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ وَالْعَصْرِ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ","lang":"ar","dir":"rtl"}},
  {"id":"q687","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Ta-Ha, 20:25-26","bn":"সূরা ত্বা-হা, ২০:২৫-২৬"},"text":{"en":"My Lord, expand for me my breast [with assurance] and ease for me my task.","bn":"হে আমার পালনকর্তা, আমার বক্ষ প্রশস্ত করে দিন এবং আমার কাজ সহজ করে দিন।"},"sourceNote":{"en":"Qur'an 20:25-26 · English: Sahih International","bn":"কুরআন ২০:২৫-২৬ · বাংলা: মুহিউদ্দীন খানের অনুবাদ"},"original":{"text":"قَالَ رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي","lang":"ar","dir":"rtl"}},
  {"id":"q688","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"The Holy Qur'an","bn":"পবিত্র কুরআন"},"role":{"en":"Surah Al-Qasas, 28:77","bn":"সূরা আল-কাসাস, ২৮:৭৭"},"text":{"en":"And do good as Allah has done good to you.","bn":"তুমি অনুগ্রহ কর, যেমন আল্লাহ তোমার প্রতি অনুগ্রহ করেছেন।"},"sourceNote":{"en":"Qur'an 28:77 · English: Sahih International (part of verse)","bn":"কুরআন ২৮:৭৭ · বাংলা: মুহিউদ্দীন খানের অনুবাদ (আয়াতের অংশ)"}},
  {"id":"q689","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"The best of you is the best to his wife, and I am the best of you to my wives.","bn":"তোমাদের মধ্যে সেই উত্তম, যে তার স্ত্রীর কাছে উত্তম; আর আমি আমার স্ত্রীদের কাছে তোমাদের সবার চেয়ে উত্তম।"},"sourceNote":{"en":"Hadith · Jami' at-Tirmidhi 3895 (graded sahih)","bn":"হাদিস · জামে তিরমিজি ৩৮৯৫ (সহিহ)"}},
  {"id":"q690","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Allah is beautiful and He loves beauty.","bn":"আল্লাহ সুন্দর, তিনি সৌন্দর্য ভালোবাসেন।"},"sourceNote":{"en":"Hadith · Sahih Muslim 91","bn":"হাদিস · সহিহ মুসলিম ৯১"}},
  {"id":"q691","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"He is not one of us who does not have mercy on our young and does not respect our elders.","bn":"যে আমাদের ছোটদের স্নেহ করে না আর বড়দের সম্মান করে না, সে আমাদের দলভুক্ত নয়।"},"sourceNote":{"en":"Hadith · Jami' at-Tirmidhi 1919 (graded sahih)","bn":"হাদিস · জামে তিরমিজি ১৯১৯ (সহিহ)"}},
  {"id":"q692","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Whoever relieves a believer of a hardship of this world, Allah will relieve him of a hardship of the Day of Resurrection.","bn":"যে কোনো মুমিনের দুনিয়ার একটি কষ্ট দূর করে, আল্লাহ কিয়ামতের দিন তার একটি কষ্ট দূর করবেন।"},"sourceNote":{"en":"Hadith · Sahih Muslim 2699","bn":"হাদিস · সহিহ মুসলিম ২৬৯৯"}},
  {"id":"q693","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Your mother, then your mother, then your mother, then your father.","bn":"তোমার মা, তারপর তোমার মা, তারপর তোমার মা, তারপর তোমার বাবা।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 5971; Sahih Muslim 2548","bn":"হাদিস · সহিহ বুখারি ৫৯৭১; সহিহ মুসলিম ২৫৪৮"}},
  {"id":"q694","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"A Muslim is the one from whose tongue and hands other Muslims are safe.","bn":"প্রকৃত মুসলিম সে, যার জিহ্বা ও হাত থেকে অন্য মুসলিমরা নিরাপদ থাকে।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 10","bn":"হাদিস · সহিহ বুখারি ১০"}},
  {"id":"q695","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"The religion is sincerity.","bn":"দ্বীন হলো আন্তরিকতা (কল্যাণ কামনা)।"},"sourceNote":{"en":"Hadith · Sahih Muslim 55","bn":"হাদিস · সহিহ মুসলিম ৫৫"}},
  {"id":"q696","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Leave what makes you doubt for what does not make you doubt.","bn":"যা তোমাকে সন্দেহে ফেলে, তা ছেড়ে দাও; যা সন্দেহে ফেলে না, তা গ্রহণ করো।"},"sourceNote":{"en":"Hadith · Jami' at-Tirmidhi 2518 (graded sahih)","bn":"হাদিস · জামে তিরমিজি ২৫১৮ (সহিহ)"}},
  {"id":"q697","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Part of the excellence of a person's Islam is that he leaves what does not concern him.","bn":"অপ্রয়োজনীয় বিষয় ছেড়ে দেওয়া একজন মানুষের ইসলামের সৌন্দর্যের অংশ।"},"sourceNote":{"en":"Hadith · Jami' at-Tirmidhi 2317 (graded sahih)","bn":"হাদিস · জামে তিরমিজি ২৩১৭ (সহিহ)"}},
  {"id":"q698","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Amazing is the affair of the believer: there is good for him in all of it. If something good happens, he is thankful, and if hardship befalls him, he is patient, and that is good for him.","bn":"মুমিনের ব্যাপারটা আশ্চর্যজনক, তার সব কিছুতেই কল্যাণ। ভালো কিছু হলে সে শুকরিয়া আদায় করে, আর বিপদ এলে সবর করে; দুটোই তার জন্য কল্যাণকর।"},"sourceNote":{"en":"Hadith · Sahih Muslim 2999","bn":"হাদিস · সহিহ মুসলিম ২৯৯৯"}},
  {"id":"q699","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"The merciful are shown mercy by the Most Merciful. Be merciful to those on the earth, and the One above the heavens will be merciful to you.","bn":"দয়ালুদের প্রতি পরম দয়ালু আল্লাহ দয়া করেন। তোমরা দুনিয়াবাসীর প্রতি দয়া করো, তাহলে আসমানের মালিক তোমাদের প্রতি দয়া করবেন।"},"sourceNote":{"en":"Hadith · Jami' at-Tirmidhi 1924 (graded sahih)","bn":"হাদিস · জামে তিরমিজি ১৯২৪ (সহিহ)"}},
  {"id":"q700","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Be mindful of Allah, and He will protect you.","bn":"আল্লাহর (বিধানের) হেফাজত করো, তিনি তোমাকে হেফাজত করবেন।"},"sourceNote":{"en":"Hadith · Jami' at-Tirmidhi 2516 (graded sahih)","bn":"হাদিস · জামে তিরমিজি ২৫১৬ (সহিহ)"}},
  {"id":"q701","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"The believers are like one body: if the eye is in pain, the whole body is in pain.","bn":"মুমিনরা এক দেহের মতো: চোখে ব্যথা হলে পুরো শরীর ব্যথা অনুভব করে।"},"sourceNote":{"en":"Hadith · Sahih Muslim 2586","bn":"হাদিস · সহিহ মুসলিম ২৫৮৬"}},
  {"id":"q702","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Help your brother, whether he is an oppressor or oppressed. (Help the oppressor) by stopping him from oppressing others.","bn":"তোমার ভাইকে সাহায্য করো, সে জালিম হোক বা মজলুম। (জালিমকে সাহায্য করা মানে) তাকে জুলুম করা থেকে থামানো।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 2444","bn":"হাদিস · সহিহ বুখারি ২৪৪৪"}},
  {"id":"q703","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"There are two blessings that many people are deceived into losing: health and free time.","bn":"দুটি নিয়ামতের ব্যাপারে অনেক মানুষ ধোঁকায় পড়ে আছে: সুস্থতা আর অবসর সময়।"},"sourceNote":{"en":"Hadith · Sahih al-Bukhari 6412","bn":"হাদিস · সহিহ বুখারি ৬৪১২"}},
  {"id":"q704","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Charity does not decrease wealth.","bn":"দান করলে সম্পদ কমে না।"},"sourceNote":{"en":"Hadith · Sahih Muslim 2588","bn":"হাদিস · সহিহ মুসলিম ২৫৮৮"}},
  {"id":"q705","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"Do not belittle any good deed, even meeting your brother with a cheerful face.","bn":"কোনো ভালো কাজকেই তুচ্ছ মনে কোরো না, এমনকি তোমার ভাইয়ের সাথে হাসিমুখে দেখা করাকেও।"},"sourceNote":{"en":"Hadith · Sahih Muslim 2626","bn":"হাদিস · সহিহ মুসলিম ২৬২৬"}},
  {"id":"q706","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"If you relied upon Allah as He should be relied upon, He would provide for you as He provides for the birds: they go out hungry in the morning and return full in the evening.","bn":"তোমরা যদি আল্লাহর ওপর যথাযথ ভরসা করতে, তিনি তোমাদের রিজিক দিতেন যেমন পাখিদের দেন: সকালে খালি পেটে বের হয়, সন্ধ্যায় ভরা পেটে ফেরে।"},"sourceNote":{"en":"Hadith · Jami' at-Tirmidhi 2344 (graded sahih)","bn":"হাদিস · জামে তিরমিজি ২৩৪৪ (সহিহ)"}},
  {"id":"q707","category":"faith","confidence":"verified","origin":"arabic","author":{"en":"Prophet Muhammad ﷺ","bn":"হযরত মুহাম্মদ ﷺ"},"role":{"en":"Prophet of Islam","bn":"ইসলামের নবী"},"text":{"en":"When a person dies, his deeds come to an end except for three: ongoing charity, knowledge that benefits others, and a righteous child who prays for him.","bn":"মানুষ মারা গেলে তার আমল বন্ধ হয়ে যায়, তিনটি ছাড়া: চলমান দান (সদকায়ে জারিয়া), উপকারী জ্ঞান, আর নেক সন্তান যে তার জন্য দোয়া করে।"},"sourceNote":{"en":"Hadith · Sahih Muslim 1631; Jami' at-Tirmidhi 1376","bn":"হাদিস · সহিহ মুসলিম ১৬৩১; জামে তিরমিজি ১৩৭৬"}}
];

/* One emoji shown after each quote (matches its meaning).
   Not used for scripture, the Prophet ﷺ or companions.
   To change one: edit it here, or remove the line to show none. */
window.GENIO_EMOJI = {
  q20: "💭", q21: "🚲", q22: "🔭", q23: "⚡", q24: "🔬", q25: "💧", q26: "🧠", q27: "🔍", q28: "🌠",
  q29: "🦋", q30: "🤝", q31: "🏀", q32: "💪", q33: "⏳", q34: "🔥", q35: "💎", q36: "🚀", q37: "⚔️",
  q38: "🏔️", q40: "♟️", q41: "🕊️", q42: "🦁", q43: "📚", q44: "🪞", q45: "🌱", q46: "🐦", q47: "🧱",
  q48: "🤲", q49: "👣", q50: "🌿", q51: "🫂", q52: "🚶", q53: "🌅", q54: "✊", q55: "🤝", q56: "🕊️",
  q57: "🪞", q75: "🌾", q76: "✍️", q77: "⏳", q78: "🌫️", q79: "🎨", q80: "🙏", q81: "🌞", q82: "🦅",
  q83: "💧", q84: "🧘", q85: "🌍", q86: "⌛", q87: "🍃", q88: "🌊", q89: "📖", q90: "💡", q91: "🧭",
  q92: "♟️", q93: "💧", q98: "💪", q99: "⏰", q100: "🕊️", q101: "✨", q102: "🌏", q103: "🏞️", q104: "👶",
  q106: "👑", q107: "⭐", q108: "🤔", q109: "📚", q110: "⏰", q111: "🔬", q112: "🛠️", q113: "🪞", q114: "🔥",
  q115: "✊", q116: "👑", q117: "🧪", q118: "🎨", q119: "🐚", q120: "❓", q121: "🌻", q122: "🤝", q124: "🌈",
  q125: "💡", q126: "✅", q127: "❤️", q128: "🌌", q129: "🌕", q130: "❤️", q131: "📈", q132: "📩", q133: "🧭",
  q134: "🚀", q135: "✨", q136: "🏔️", q137: "📚", q138: "🦁", q140: "🌳", q145: "🗡️", q146: "🌸", q147: "🍂",
  q148: "🏒", q149: "💎", q150: "⚡", q151: "🥊", q152: "⚽", q153: "🏀", q154: "🎾", q155: "🎾", q156: "🏊",
  q157: "⚡", q158: "⚽", q159: "🥊", q160: "🏏", q161: "♟️", q162: "♟️", q163: "♟️", q164: "⚾", q165: "🎬",
  q166: "🎭", q167: "🎥", q168: "🎯", q169: "🎞️", q170: "🎬", q171: "👁️", q172: "📹", q173: "📹", q174: "🍄",
  q175: "🩹", q176: "😱", q177: "😴", q178: "🍰", q179: "😂", q180: "🤖", q181: "🌍", q182: "🌌", q183: "😇",
  q184: "☀️", q185: "🧠", q186: "⚡", q187: "📖", q188: "✏️", q189: "🛡️",
  q190: "🧵", q191: "💻", q192: "🔭", q193: "🤖", q194: "🐒", q195: "🗣️", q196: "🛠️", q197: "🌹", q198: "🪞", q199: "📖", q200: "❤️", q201: "✍️", q202: "☀️", q203: "🕯️", q204: "🦁", q205: "🤝", q206: "📕", q207: "🕊️", q208: "🐅", q209: "✊", q210: "🏃", q211: "🤸", q212: "🥋", q213: "🕷️", q214: "🤗", q215: "🎭", q216: "🛋️", q217: "⚾", q218: "🥸", q219: "👻", q220: "😏", q221: "🌌", q222: "🚀", q223: "🏛️", q224: "💡",
  q225: "📖", q226: "🌱", q227: "⚡", q228: "🧬", q229: "🚀", q230: "🧭", q231: "🌧️", q232: "🌊", q233: "🌲", q234: "🌾", q235: "🪶", q236: "🛤️", q237: "🎭", q238: "🏙️", q239: "⏳", q240: "🏡", q241: "📚", q242: "🛤️", q243: "🐢", q244: "⏰", q245: "👑", q246: "🐘", q247: "🏎️", q248: "🏃‍♀️", q249: "🌲", q250: "🍫", q251: "💪", q252: "👗", q253: "🏍️", q254: "🐇", q255: "🏆", q256: "🔮", q257: "♟️", q258: "🍴",
  q259: "🧪", q260: "🌱", q261: "🤝", q262: "🔍", q263: "💎", q264: "💡", q265: "📚", q266: "⚡", q267: "🐢", q268: "🔬", q269: "🌠", q270: "☀️", q271: "🏅", q272: "💡", q273: "🔨", q274: "🌅", q275: "⏳", q276: "🎭", q277: "❤️", q278: "🗡️", q279: "💞", q280: "🤔", q281: "🧠", q282: "⭐", q283: "📝", q284: "🌿", q285: "🍃", q286: "🍂", q287: "⌛", q288: "🛤️", q289: "🫂", q290: "🧭", q291: "⏳", q292: "🧸", q293: "👁️", q294: "🐷", q295: "🤝", q296: "🌊", q297: "🌹", q298: "✔️", q299: "👪", q300: "🕯️", q301: "🪄", q302: "💧", q303: "🦋", q304: "🌅", q308: "🤝", q309: "💖", q310: "😊", q311: "🔄", q334: "🏛️", q335: "🕊️", q336: "⛲", q337: "⌛", q338: "⏰", q339: "🪙", q340: "👩‍🏫", q341: "⏳", q342: "❤️", q343: "🚶", q344: "🪞", q345: "🦁", q346: "🔎", q347: "🛠️", q348: "📜", q349: "🍵", q350: "💧", q351: "🌱", q352: "🗣️", q353: "🗝️", q354: "🌱", q355: "🦉", q356: "🏛️", q357: "🔄", q358: "📆", q359: "✅", q360: "🤔", q361: "🦁", q362: "😄", q363: "🛡️", q364: "✂️", q365: "🕯️", q366: "🐢", q367: "🔥", q368: "🤝", q369: "🌟", q370: "🔦", q371: "🐜", q372: "🌌", q373: "🍯", q374: "🫶", q375: "👑", q376: "🌻", q377: "💪", q378: "🎵", q379: "🎁", q380: "🤫", q381: "🍁", q382: "🌊", q383: "🌍",
  q415: "🌅", q416: "🤝", q417: "⏳", q418: "🧘", q419: "🪞", q420: "🌄", q421: "⏳", q422: "🎯", q423: "🌿", q424: "⛵", q425: "🧳", q426: "🦋", q427: "🦁", q428: "🛠️", q429: "🐢", q430: "🏗️", q431: "🔭", q432: "📚", q433: "🦶", q434: "🍃", q435: "💧", q436: "🤫", q437: "💪", q438: "🐢", q439: "🪓", q440: "☀️", q441: "🍽️", q442: "🕊️", q443: "😅", q444: "🤐", q445: "🐟", q446: "🦄", q447: "👻", q448: "🖐️", q449: "🍎", q450: "📅", q451: "🌫️", q452: "🌲", q453: "🥁", q454: "🌍", q455: "🍃", q456: "✅", q457: "😏", q458: "📰", q459: "🐦", q460: "🚪", q461: "👶", q462: "🌳", q463: "🌲", q464: "🌞", q465: "🥚", q466: "🏺", q467: "🎁", q468: "🌬️", q469: "🎓", q470: "🎯", q471: "⚖️", q472: "🏛️", q473: "🏠", q474: "🕊️", q475: "⚖️", q476: "🍂", q477: "🏛️", q478: "🍇", q479: "🌿", q480: "💀", q481: "🕰️", q482: "🃏", q483: "👑", q484: "👂", q485: "💰", q486: "👑", q487: "⏰", q488: "🍯", q489: "🌩️", q490: "🧭", q491: "🙏",
  q492: "🌅", q493: "⚖️", q494: "🌀", q495: "🍂", q496: "🔥", q497: "🤝", q498: "🛡️", q499: "🌊", q500: "⏳", q501: "🪨",
  q502: "🧘", q503: "🪞", q504: "🤼", q505: "🌗", q506: "🍃", q507: "🧭", q508: "📍", q509: "🕯️", q510: "🔄", q511: "✨",
  q512: "🎢", q513: "😊", q514: "🐍", q515: "🕳️", q516: "🛠️", q517: "🌊", q518: "💘", q519: "🤦", q520: "🐯", q521: "👋",
  q522: "🌹", q523: "✨", q524: "🌧️", q525: "🔑", q526: "🎭", q527: "📜", q528: "💤", q529: "🙄", q530: "😰", q531: "⌛",
  q532: "🧠", q533: "🐎", q534: "⚔️", q535: "🫂", q536: "🗼", q537: "🗣️", q538: "🌍", q539: "💝", q540: "🎶", q541: "🐢",
  q542: "🏺", q543: "🦁", q544: "💊", q545: "🪽", q546: "🔑", q547: "⏰", q548: "🦊", q549: "😴", q550: "🚗", q551: "🌾",
  q552: "📅", q553: "🍀", q554: "🔩", q555: "🚶", q556: "🚢", q557: "🍗", q558: "🏫", q559: "💸", q560: "🦚", q561: "🎒",
  q562: "🧾", q563: "🔄", q564: "🪑", q565: "👗", q566: "⏳", q567: "👔", q568: "🎣", q569: "🌲", q570: "🏷️", q571: "🌱",
  q572: "❤️", q573: "🌄", q574: "💚", q575: "⛓️", q576: "🕊️", q577: "🧭", q578: "🪞", q579: "🎯", q580: "🌳", q581: "💡",
  q582: "💪", q583: "🎭", q584: "🦶", q585: "🧳", q586: "🏅", q587: "🎁", q588: "🤝", q589: "🌀", q590: "📆", q591: "🛤️",
  q592: "🦸", q593: "💭", q594: "🤫", q595: "🎁", q596: "🙇", q597: "🦚", q598: "🎁", q599: "🌱", q600: "🍷", q601: "☁️",
  q602: "🔪", q603: "🧱", q604: "✊", q605: "💞", q606: "🌳", q607: "⚖️", q608: "🎼", q609: "🎵", q610: "👣", q611: "🐦",
  q612: "🍛", q613: "🌸", q614: "👑", q615: "🛡️", q616: "🌼", q617: "💗", q618: "🕊️", q619: "🌬️", q620: "🎭", q621: "🩹",
  q622: "☯️", q623: "🔎", q624: "🚪", q625: "🤝", q626: "🪞", q627: "💔", q628: "🌊", q629: "💧", q630: "💪", q631: "🌱",
  q632: "☸️", q633: "🐟", q634: "🤲", q635: "🎁", q636: "💛", q637: "📖", q638: "🎭", q639: "🧐", q640: "📈", q641: "🌟",
  q642: "⚖️", q643: "🏘️", q644: "🪵", q645: "🍚", q646: "😌", q647: "🔥", q648: "🌲", q649: "🎯", q650: "📚", q651: "🙂",
  q652: "🔁"
};


/* Moods: which quotes show under each mood button. A quote can be in more than one. */
window.GENIO_MOODS = {
  motivation: ["q14", "q18", "q21", "q24", "q25", "q28", "q29", "q33", "q34", "q36", "q37", "q38", "q42", "q45", "q47", "q49", "q54", "q63", "q75", "q77", "q81", "q82", "q85", "q97", "q98", "q99", "q100", "q102", "q112", "q114", "q115", "q116", "q121", "q126", "q129", "q133", "q136", "q145", "q146", "q147", "q148", "q149", "q150", "q151", "q152", "q153", "q154", "q156", "q157", "q158", "q160", "q164", "q165", "q167", "q172", "q173", "q174", "q182", "q184", "q185", "q186", "q187", "q204", "q205", "q206", "q208", "q209", "q210", "q211", "q212", "q215", "q229", "q232", "q233", "q236", "q237", "q239", "q242", "q243", "q244", "q245", "q246", "q247", "q248", "q252", "q259", "q260", "q269", "q270", "q272", "q273", "q275", "q278", "q282", "q284", "q291", "q296", "q298", "q301", "q305", "q306", "q307", "q314", "q328", "q332", "q334", "q336", "q337", "q338", "q341", "q345", "q351", "q353", "q358", "q359", "q361", "q363", "q367", "q369", "q377", "q384", "q394", "q398", "q403", "q404", "q406", "q409", "q414", "q415", "q417", "q420", "q426", "q427", "q435", "q437", "q439", "q440", "q446", "q448", "q450", "q453", "q456", "q464", "q470", "q472", "q477", "q483", "q490", "q501", "q504", "q507", "q515", "q516", "q517", "q520", "q525", "q527", "q534", "q535", "q543", "q546", "q547", "q548", "q551", "q552", "q571", "q573", "q578", "q579", "q582", "q589", "q592", "q615", "q630", "q631", "q647", "q648", "q667", "q672", "q676", "q682"],
  sad: ["q01", "q05", "q11", "q14", "q15", "q31", "q52", "q53", "q76", "q78", "q83", "q94", "q101", "q103", "q114", "q123", "q146", "q151", "q154", "q166", "q175", "q184", "q187", "q189", "q196", "q202", "q203", "q215", "q235", "q242", "q260", "q269", "q272", "q279", "q280", "q282", "q288", "q290", "q292", "q296", "q300", "q304", "q307", "q312", "q313", "q314", "q316", "q325", "q331", "q369", "q373", "q377", "q381", "q390", "q395", "q397", "q400", "q401", "q418", "q425", "q451", "q453", "q461", "q465", "q466", "q471", "q476", "q480", "q481", "q488", "q489", "q495", "q501", "q502", "q505", "q513", "q521", "q526", "q531", "q544", "q571", "q572", "q609", "q610", "q620", "q621", "q627", "q628", "q629", "q639", "q645", "q648", "q656", "q663", "q665", "q666", "q672", "q683", "q684", "q685", "q698", "q706"],
  study: ["q04", "q17", "q20", "q22", "q25", "q27", "q43", "q44", "q67", "q72", "q75", "q86", "q89", "q90", "q91", "q92", "q93", "q95", "q100", "q108", "q109", "q111", "q113", "q117", "q118", "q119", "q120", "q128", "q132", "q137", "q138", "q142", "q144", "q152", "q161", "q162", "q169", "q170", "q171", "q188", "q190", "q191", "q192", "q193", "q195", "q199", "q201", "q225", "q226", "q227", "q228", "q230", "q237", "q241", "q259", "q262", "q263", "q264", "q265", "q267", "q268", "q270", "q271", "q274", "q275", "q283", "q293", "q294", "q305", "q311", "q322", "q326", "q332", "q338", "q340", "q341", "q343", "q346", "q347", "q348", "q351", "q354", "q355", "q356", "q358", "q359", "q360", "q364", "q366", "q371", "q380", "q383", "q407", "q408", "q409", "q410", "q413", "q415", "q421", "q422", "q424", "q428", "q429", "q431", "q432", "q436", "q438", "q443", "q447", "q460", "q469", "q473", "q475", "q477", "q478", "q479", "q482", "q484", "q487", "q508", "q510", "q523", "q531", "q536", "q537", "q542", "q545", "q546", "q547", "q549", "q552", "q553", "q554", "q558", "q566", "q581", "q590", "q593", "q599", "q602", "q623", "q624", "q631", "q637", "q640", "q644", "q650", "q652", "q654", "q657", "q686", "q687", "q696", "q697", "q703", "q707"],
  success: ["q23", "q31", "q32", "q35", "q45", "q106", "q110", "q112", "q117", "q124", "q125", "q126", "q130", "q132", "q134", "q135", "q151", "q152", "q154", "q155", "q158", "q164", "q168", "q173", "q184", "q187", "q200", "q210", "q212", "q215", "q216", "q224", "q233", "q252", "q253", "q271", "q273", "q274", "q305", "q308", "q319", "q328", "q367", "q371", "q387", "q396", "q404", "q424", "q429", "q430", "q439", "q470", "q483", "q485", "q486", "q487", "q517", "q543", "q550", "q551", "q553", "q555", "q556", "q570", "q586"],
  peace: ["q02", "q03", "q05", "q07", "q08", "q09", "q10", "q11", "q12", "q13", "q16", "q17", "q18", "q19", "q30", "q41", "q48", "q50", "q51", "q53", "q56", "q57", "q58", "q59", "q60", "q61", "q62", "q64", "q65", "q66", "q68", "q69", "q70", "q71", "q74", "q79", "q80", "q84", "q87", "q91", "q94", "q105", "q113", "q118", "q122", "q123", "q127", "q128", "q139", "q141", "q143", "q194", "q197", "q198", "q200", "q207", "q214", "q231", "q234", "q235", "q261", "q263", "q266", "q276", "q277", "q280", "q281", "q285", "q286", "q287", "q288", "q289", "q290", "q291", "q292", "q295", "q297", "q299", "q300", "q302", "q303", "q304", "q309", "q310", "q312", "q313", "q315", "q316", "q317", "q318", "q319", "q320", "q321", "q323", "q324", "q325", "q327", "q329", "q330", "q331", "q333", "q335", "q336", "q337", "q339", "q342", "q344", "q345", "q346", "q349", "q350", "q352", "q357", "q362", "q365", "q366", "q368", "q370", "q372", "q373", "q374", "q375", "q376", "q378", "q379", "q380", "q381", "q382", "q383", "q385", "q386", "q388", "q389", "q390", "q391", "q392", "q393", "q394", "q395", "q396", "q397", "q399", "q400", "q401", "q402", "q405", "q406", "q411", "q412", "q413", "q416", "q418", "q419", "q423", "q425", "q433", "q434", "q435", "q441", "q442", "q449", "q450", "q452", "q454", "q455", "q459", "q461", "q462", "q463", "q464", "q467", "q468", "q471", "q474", "q476", "q479", "q481", "q484", "q491", "q492", "q493", "q496", "q497", "q500", "q502", "q503", "q506", "q508", "q511", "q513", "q524", "q538", "q541", "q563", "q568", "q569", "q574", "q576", "q580", "q587", "q588", "q591", "q594", "q596", "q598", "q606", "q616", "q619", "q622", "q629", "q634", "q635", "q636", "q643", "q645", "q646", "q651", "q653", "q654", "q658", "q660", "q662", "q663", "q666", "q668", "q671", "q675", "q677", "q678", "q679", "q681", "q683", "q689", "q692", "q694", "q696", "q698", "q699", "q700", "q701", "q705", "q706"]
};
