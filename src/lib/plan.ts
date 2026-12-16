export type StudyDay = {
  day: number;
  date: string;
  paper: "1" | "2" | "both";
  title: string;
  subjectIds: string[];
  finish: string;
};

export const studyDays: StudyDay[] = [
  {
    day: 1,
    date: "16 Dec",
    paper: "2",
    title: "Kannada alphabet and grammar",
    subjectIds: ["p2-kannada-grammar"],
    finish: "13 vowels, the plural ಮರಗಳು, the gender of ಮಗು, and the past tense ಹೋದನು.",
  },
  {
    day: 2,
    date: "17 Dec",
    paper: "2",
    title: "Kannada sandhi and samasa",
    subjectIds: ["p2-kannada-sandhi"],
    finish: "ರಾಮೇಶ, ದೇವಾಲಯ, ಅಣ್ಣತಮ್ಮ, ದಶಕಂಠ, and ನೀಲಿಕಮಲ.",
  },
  {
    day: 3,
    date: "18 Dec",
    paper: "2",
    title: "Kannada vocabulary",
    subjectIds: ["p2-kannada-vocabulary"],
    finish: "Tatsama words, synonyms, and the antonyms of ದೊಡ್ಡ and ಹಗಲು.",
  },
  {
    day: 4,
    date: "19 Dec",
    paper: "2",
    title: "Kannada sentences and comprehension",
    subjectIds: ["p2-kannada-comprehension"],
    finish: "Past tense, ಕರ್ತರಿ, a complete sentence, a ಗಾದೆ, and one short passage.",
  },
  {
    day: 5,
    date: "20 Dec",
    paper: "2",
    title: "Kannada literature",
    subjectIds: ["p2-kannada-literature"],
    finish: "Kuvempu, the state song, ಶ್ರೀ ರಾಮಾಯಣ ದರ್ಶನಂ, ರತ್ನತ್ರಯ, and vachanas.",
  },
  {
    day: 6,
    date: "21 Dec",
    paper: "2",
    title: "All 25 Kannada questions",
    subjectIds: [
      "p2-kannada-grammar",
      "p2-kannada-sandhi",
      "p2-kannada-vocabulary",
      "p2-kannada-comprehension",
      "p2-kannada-literature",
    ],
    finish: "Redo subjects 11 to 15. Keep only the misses.",
  },
  {
    day: 7,
    date: "22 Dec",
    paper: "2",
    title: "English grammar",
    subjectIds: ["p2-english-grammar"],
    finish: "Articles, agreement, passive voice, indirect speech, and modals.",
  },
  {
    day: 8,
    date: "23 Dec",
    paper: "2",
    title: "English vocabulary and sentences",
    subjectIds: ["p2-english-vocabulary", "p2-english-comprehension"],
    finish: "Synonyms, idioms, error spotting, and one short passage.",
  },
  {
    day: 9,
    date: "24 Dec",
    paper: "2",
    title: "Computers, then all of Paper 2",
    subjectIds: ["p2-computer-basics", "p2-internet-security"],
    finish: "ALU, RAM, the byte, SUM, Ctrl+C, HTTPS, phishing, BCC, and OTP.",
  },
  {
    day: 10,
    date: "25 Dec",
    paper: "1",
    title: "Current affairs and mental ability",
    subjectIds: ["p1-current-affairs", "p1-mental-ability"],
    finish: "NITI Aayog, GST, the Election Commission, ISRO, series, coding, and percentages.",
  },
  {
    day: 11,
    date: "26 Dec",
    paper: "1",
    title: "General science",
    subjectIds: ["p1-general-science"],
    finish: "Blood, vitamins, boiling point, pH, and photosynthesis.",
  },
  {
    day: 12,
    date: "27 Dec",
    paper: "1",
    title: "Geography of India and Karnataka",
    subjectIds: ["p1-geography"],
    finish: "Kaveri, Mullayanagiri, Jog Falls, the Western Ghats, and Bengaluru.",
  },
  {
    day: 13,
    date: "28 Dec",
    paper: "1",
    title: "History of India",
    subjectIds: ["p1-indian-history"],
    finish: "1857, the Dandi March, Quit India, 26 January 1950, and the first President.",
  },
  {
    day: 14,
    date: "29 Dec",
    paper: "1",
    title: "History of Karnataka",
    subjectIds: ["p1-karnataka-history"],
    finish: "Kadambas, Hoysalas, Vijayanagara, Tipu Sultan, and Rajyotsava.",
  },
  {
    day: 15,
    date: "30 Dec",
    paper: "1",
    title: "Social science and the Constitution",
    subjectIds: ["p1-social-science", "p1-constitution"],
    finish: "Preamble, Fundamental Rights, Article 32, Article 21, duties, and the Governor.",
  },
  {
    day: 16,
    date: "31 Dec",
    paper: "1",
    title: "Economy, environment, and all of Paper 1",
    subjectIds: ["p1-economy", "p1-environment"],
    finish: "Land reforms, KRS, panchayat tiers, NABARD, Bandipur, Nagarahole, and the Cauvery.",
  },
  {
    day: 17,
    date: "1 Jan",
    paper: "2",
    title: "Paper 2 at exam pace",
    subjectIds: [
      "p2-kannada-grammar",
      "p2-kannada-sandhi",
      "p2-kannada-vocabulary",
      "p2-kannada-comprehension",
      "p2-kannada-literature",
      "p2-english-grammar",
      "p2-english-vocabulary",
      "p2-english-comprehension",
      "p2-computer-basics",
      "p2-internet-security",
    ],
    finish: "50 questions. Kannada first, then English, then computers. Check each answer at once.",
  },
  {
    day: 18,
    date: "2 Jan",
    paper: "1",
    title: "Paper 1 at exam pace",
    subjectIds: [
      "p1-current-affairs",
      "p1-general-science",
      "p1-geography",
      "p1-social-science",
      "p1-indian-history",
      "p1-karnataka-history",
      "p1-constitution",
      "p1-economy",
      "p1-environment",
      "p1-mental-ability",
    ],
    finish: "50 questions. Check each answer at once, then reread the misses.",
  },
];

export function studyDayNumber(now: Date): number {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const start = Date.parse("2026-12-16T00:00:00Z");
  const current = Date.parse(`${today}T00:00:00Z`);
  const diff = Math.round((current - start) / 86_400_000);
  return Math.min(18, Math.max(1, diff + 1));
}
