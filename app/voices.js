/*
  Genio — voices.js
  -----------------
  Which country's voice reads each person's quotes (the "Listen" button).
  The voices themselves are the phone's own text-to-speech voices: free, no audio files here.
  They are NOT the person's real voice, and the screen says so.

  To add a person: put the English author name (same as in quotes.js) under a voice code.
  Not listed = only the English voice is offered. Left out on purpose:
  scriptures, prophets and companions, because a machine should not put on
  an accent for them or recite the Qur'an.
*/
window.GENIO_VOICES = (function () {
  const groups = {
    "en-US": ["Richard Feynman", "Muhammad Ali", "Michael Jordan", "Steve Jobs", "Warren Buffett", "Abraham Lincoln", "Martin Luther King Jr.", "Helen Keller", "Thomas Edison", "Benjamin Franklin", "Ralph Waldo Emerson", "Carl Sagan", "Neil Armstrong", "Bill Gates", "Jeff Bezos", "Billie Jean King", "John Wooden", "Kobe Bryant", "Serena Williams", "Michael Phelps", "Mike Tyson", "Bobby Fischer", "Babe Ruth", "Walt Disney", "Steven Spielberg", "Martin Scorsese", "Casey Neistat", "MrBeast (Jimmy Donaldson)", "Mark Rober", "Oprah Winfrey", "Levy Rozman (GothamChess)", "Mark Twain", "Grace Hopper", "Henry Ford", "Mark Zuckerberg", "Maya Angelou", "Neil deGrasse Tyson", "Ernest Hemingway", "Toni Morrison", "Franklin D. Roosevelt", "John F. Kennedy", "Jesse Owens", "Simone Biles", "Stan Lee", "Fred Rogers", "Denzel Washington", "Yogi Berra", "Groucho Marx", "Katherine Johnson", "Henry David Thoreau", "Walt Whitman", "Emily Dickinson", "Robert Frost", "Eleanor Roosevelt", "Wilma Rudolph", "Tom Hanks", "Isaac Asimov"],
    "en-GB": ["Isaac Newton", "William Shakespeare", "Francis Bacon", "Charles Darwin", "Queen Elizabeth I", "Stephen Hawking", "Ada Lovelace", "Alan Turing", "Jane Goodall", "Douglas Adams", "Michael Faraday", "Rosalind Franklin", "Charles Dickens", "Lewis Carroll", "Winston Churchill", "J. K. Rowling", "Richard Branson", "Charlie Chaplin", "George Orwell", "J. R. R. Tolkien"],
    "en-IN": ["A. P. J. Abdul Kalam", "Mahatma Gandhi", "Sachin Tendulkar", "Emperor Ashoka", "Tipu Sultan", "Satya Nadella"],
    "hi-IN": ["Kabir"],
    "bn-IN": ["Rabindranath Tagore", "Swami Vivekananda", "Netaji Subhas Chandra Bose"],
    "bn-BD": ["Kazi Nazrul Islam", "Jibanananda Das", "Sukanta Bhattacharya", "Lalon Shah", "Muhammad Yunus"],
    "ur-PK": ["Malala Yousafzai"],
    "en-ZA": ["Nelson Mandela", "Elon Musk"],
    "en-NG": ["Chinua Achebe"],
    "en-KE": ["John S. Mbiti", "Wangari Maathai"],
    "en-GH": ["Kofi Annan"],
    "en-CA": ["Wayne Gretzky", "James Cameron", "Jim Carrey"],
    "en-JM": ["Usain Bolt"],
    "en-IE": ["Oscar Wilde"],
    "de-DE": ["Albert Einstein", "Johann Wolfgang von Goethe", "Friedrich Nietzsche", "Max Planck"],
    "de-AT": ["Arnold Schwarzenegger", "Viktor Frankl"],
    "de-CH": ["Roger Federer"],
    "fr-FR": ["René Descartes", "Louis Pasteur", "Antoine de Saint-Exupéry", "Coco Chanel", "Albert Camus", "Napoleon Bonaparte", "Savielly Tartakower"],
    "it-IT": ["Leonardo da Vinci", "Michelangelo", "Galileo Galilei", "Julius Caesar", "Marcus Aurelius", "Seneca", "Cicero", "Horace", "Virgil", "Ovid"],
    "el-GR": ["Alexander the Great", "Socrates", "Plato", "Aristotle", "Hippocrates", "Epicurus", "Epictetus", "Archimedes", "Heraclitus"],
    "ru-RU": ["Leo Tolstoy", "Fyodor Dostoevsky"],
    "pl-PL": ["Marie Curie"],
    "hr-HR": ["Nikola Tesla"],
    "nl-NL": ["Anne Frank"],
    "cs-CZ": ["Franz Kafka"],
    "da-DK": ["Niels Bohr"],
    "nb-NO": ["Magnus Carlsen"],
    "lv-LV": ["Mikhail Tal"],
    "tr-TR": ["Mustafa Kemal Atatürk"],
    "pt-PT": ["Cristiano Ronaldo"],
    "pt-BR": ["Paulo Coelho", "Pelé", "Ayrton Senna"],
    "es-AR": ["Lionel Messi"],
    "ar-SA": ["Ibn al-Haytham", "Ibn Battuta", "Kahlil Gibran"],
    "fa-IR": ["Rumi", "Saadi Shirazi", "Omar Khayyam"],
    "zh-CN": ["Sun Tzu", "Confucius", "Lao Tzu", "Jack Ma", "Lu Xun"],
    "zh-HK": ["Bruce Lee"],
    "zh-TW": ["Jensen Huang"],
    "ja-JP": ["Miyamoto Musashi", "Japanese proverb", "Matsuo Basho", "Akira Kurosawa", "Haruki Murakami", "Soichiro Honda"],
    "ko-KR": ["Bong Joon-ho"]
  };
  const names = {
    "en-US": { en: "American voice", bn: "আমেরিকান কণ্ঠ" }, "en-GB": { en: "British voice", bn: "ব্রিটিশ কণ্ঠ" },
    "en-IN": { en: "Indian voice", bn: "ভারতীয় কণ্ঠ" }, "hi-IN": { en: "Hindi voice", bn: "হিন্দি কণ্ঠ" },
    "bn-IN": { en: "Bangla voice", bn: "বাংলা কণ্ঠ" }, "bn-BD": { en: "Bangla voice", bn: "বাংলা কণ্ঠ" },
    "ur-PK": { en: "Pakistani (Urdu) voice", bn: "পাকিস্তানি (উর্দু) কণ্ঠ" }, "en-ZA": { en: "South African voice", bn: "দক্ষিণ আফ্রিকান কণ্ঠ" },
    "en-NG": { en: "Nigerian voice", bn: "নাইজেরিয়ান কণ্ঠ" }, "en-KE": { en: "Kenyan voice", bn: "কেনিয়ান কণ্ঠ" },
    "en-GH": { en: "Ghanaian voice", bn: "ঘানার কণ্ঠ" }, "en-CA": { en: "Canadian voice", bn: "কানাডিয়ান কণ্ঠ" },
    "en-JM": { en: "Jamaican voice", bn: "জ্যামাইকান কণ্ঠ" }, "en-IE": { en: "Irish voice", bn: "আইরিশ কণ্ঠ" },
    "de": { en: "German voice", bn: "জার্মান কণ্ঠ" }, "fr": { en: "French voice", bn: "ফরাসি কণ্ঠ" },
    "it": { en: "Italian voice", bn: "ইতালীয় কণ্ঠ" }, "el": { en: "Greek voice", bn: "গ্রিক কণ্ঠ" },
    "ru": { en: "Russian voice", bn: "রুশ কণ্ঠ" }, "pl": { en: "Polish voice", bn: "পোলিশ কণ্ঠ" },
    "hr": { en: "Croatian voice", bn: "ক্রোয়েশীয় কণ্ঠ" }, "nl": { en: "Dutch voice", bn: "ডাচ কণ্ঠ" },
    "cs": { en: "Czech voice", bn: "চেক কণ্ঠ" }, "da": { en: "Danish voice", bn: "ড্যানিশ কণ্ঠ" },
    "nb": { en: "Norwegian voice", bn: "নরওয়েজীয় কণ্ঠ" }, "lv": { en: "Latvian voice", bn: "লাটভীয় কণ্ঠ" },
    "tr": { en: "Turkish voice", bn: "তুর্কি কণ্ঠ" }, "pt": { en: "Portuguese voice", bn: "পর্তুগিজ কণ্ঠ" },
    "es": { en: "Spanish voice", bn: "স্প্যানিশ কণ্ঠ" }, "ar": { en: "Arabic voice", bn: "আরবি কণ্ঠ" },
    "fa": { en: "Persian voice", bn: "ফারসি কণ্ঠ" }, "zh": { en: "Chinese voice", bn: "চীনা কণ্ঠ" },
    "ja": { en: "Japanese voice", bn: "জাপানি কণ্ঠ" }, "ko": { en: "Korean voice", bn: "কোরিয়ান কণ্ঠ" }
  };
  const byAuthor = {};
  Object.keys(groups).forEach(function (code) { groups[code].forEach(function (a) { byAuthor[a] = code; }); });
  return { byAuthor: byAuthor, names: names };
})();
