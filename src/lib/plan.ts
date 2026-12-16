export type StudyDay = {
  day: number;
  date: string;
  paper: "1" | "2" | "both";
  title: string;
  subjectIds: string[];
  finish: string;
};

const paper2Days = [
  {
    day: 1,
    date: "16 Dec",
    paper: "2" as const,
    title: "Kannada grammar",
    finish: "Grammar is the largest Paper 2 topic: about 18 of every 100 Paper 2 questions. Vowels, ಮರಗಳು, ಮಗು, and ಹೋದನು.",
  },
  {
    day: 2,
    date: "17 Dec",
    paper: "2" as const,
    title: "Kannada sandhi and samasa",
    finish: "ರಾಮೇಶ, ದೇವಾಲಯ, ಅಣ್ಣತಮ್ಮ, ದಶಕಂಠ, and ನೀಲಿಕಮಲ. Sandhi sits inside the grammar block.",
  },
  {
    day: 3,
    date: "18 Dec",
    paper: "2" as const,
    title: "Kannada vocabulary and literature",
    finish: "Vocabulary is about 12 questions. Writers and the state song are about 5, and they appear every paper.",
  },
  {
    day: 4,
    date: "19 Dec",
    paper: "2" as const,
    title: "English grammar",
    finish: "English grammar is about 14 questions: articles, agreement, voice, and speech.",
  },
  {
    day: 5,
    date: "20 Dec",
    paper: "2" as const,
    title: "English sentences",
    finish: "Error spotting and sentence order are about 5 questions, on top of the grammar.",
  },
  {
    day: 6,
    date: "21 Dec",
    paper: "2" as const,
    title: "English vocabulary",
    finish: "Synonyms, antonyms, and idioms are about 12 questions.",
  },
  {
    day: 7,
    date: "22 Dec",
    paper: "2" as const,
    title: "Computer fundamentals",
    finish: "Fundamentals are about 10 questions and office software about 7. ALU, RAM, the byte, and SUM.",
  },
  {
    day: 8,
    date: "23 Dec",
    paper: "2" as const,
    title: "Internet and security",
    finish: "Internet, networks, and security are about 9 questions. HTTPS, phishing, BCC, and OTP.",
  },
  {
    day: 9,
    date: "24 Dec",
    paper: "2" as const,
    title: "Paper 2 in exam shape",
    finish: "One sitting in the usual split: 35 Kannada, 35 English, 30 computers.",
  },
];

export const studyDays: StudyDay[] = [
  { ...paper2Days[0], subjectIds: ["p2-kannada-grammar"] },
  { ...paper2Days[1], subjectIds: ["p2-kannada-sandhi"] },
  { ...paper2Days[2], subjectIds: ["p2-kannada-vocabulary", "p2-kannada-literature"] },
  { ...paper2Days[3], subjectIds: ["p2-english-grammar"] },
  { ...paper2Days[4], subjectIds: ["p2-english-comprehension"] },
  { ...paper2Days[5], subjectIds: ["p2-english-vocabulary"] },
  { ...paper2Days[6], subjectIds: ["p2-computer-basics"] },
  { ...paper2Days[7], subjectIds: ["p2-internet-security"] },
  {
    ...paper2Days[8],
    subjectIds: [
      "p2-kannada-grammar",
      "p2-kannada-sandhi",
      "p2-kannada-vocabulary",
      "p2-kannada-literature",
      "p2-english-grammar",
      "p2-english-vocabulary",
      "p2-english-comprehension",
      "p2-computer-basics",
      "p2-internet-security",
    ],
  },
  {
    day: 10,
    date: "25 Dec",
    paper: "1",
    title: "Karnataka history",
    subjectIds: ["p1-karnataka-history"],
    finish: "Karnataka history was in all 7 papers. Dynasties, Tipu, and Rajyotsava.",
  },
  {
    day: 11,
    date: "26 Dec",
    paper: "1",
    title: "Freedom struggle",
    subjectIds: ["p1-indian-history"],
    finish: "Modern India was also in all 7 papers. 1857, Dandi, Quit India, and 1950.",
  },
  {
    day: 12,
    date: "27 Dec",
    paper: "1",
    title: "Karnataka geography",
    subjectIds: ["p1-geography"],
    finish: "Geography and environment together are about 16 questions. Rivers, peaks, and the Ghats.",
  },
  {
    day: 13,
    date: "28 Dec",
    paper: "1",
    title: "Environment",
    subjectIds: ["p1-environment"],
    finish: "Environment was in all 7 papers. Bandipur, Nagarahole, and the Cauvery.",
  },
  {
    day: 14,
    date: "29 Dec",
    paper: "1",
    title: "Physics, chemistry, and biology",
    subjectIds: ["p1-general-science"],
    finish: "Each of physics, chemistry, and biology was in all 7 papers. Together they are about 15 questions.",
  },
  {
    day: 15,
    date: "30 Dec",
    paper: "1",
    title: "Current affairs",
    subjectIds: ["p1-current-affairs"],
    finish: "About 13 questions. National and international items both showed up in every paper.",
  },
  {
    day: 16,
    date: "31 Dec",
    paper: "1",
    title: "Constitution and administration",
    subjectIds: ["p1-constitution", "p1-social-science"],
    finish: "Polity is about 13 questions. Rights, Article 32, duties, and the Governor.",
  },
  {
    day: 17,
    date: "1 Jan",
    paper: "1",
    title: "Economy and rural development",
    subjectIds: ["p1-economy"],
    finish: "About 13 questions. Land reforms, KRS, panchayat tiers, and NABARD.",
  },
  {
    day: 18,
    date: "2 Jan",
    paper: "1",
    title: "Arithmetic and reasoning",
    subjectIds: ["p1-mental-ability"],
    finish: "Arithmetic was the single most repeated topic, in all 7 papers. Then series, coding, and direction.",
  },
];

export const sdaDays: StudyDay[] = [
  { ...paper2Days[0], subjectIds: ["p2-kannada-grammar"] },
  { ...paper2Days[1], subjectIds: ["p2-kannada-sandhi"] },
  { ...paper2Days[2], subjectIds: ["p2-kannada-vocabulary", "p2-kannada-literature"] },
  { ...paper2Days[3], subjectIds: ["p2-english-grammar"] },
  { ...paper2Days[4], subjectIds: ["p2-english-comprehension"] },
  { ...paper2Days[5], subjectIds: ["p2-english-vocabulary"] },
  { ...paper2Days[6], subjectIds: ["p2-computer-basics"] },
  { ...paper2Days[7], subjectIds: ["p2-internet-security"] },
  {
    ...paper2Days[8],
    subjectIds: [
      "p2-kannada-grammar",
      "p2-kannada-sandhi",
      "p2-kannada-vocabulary",
      "p2-kannada-literature",
      "p2-english-grammar",
      "p2-english-vocabulary",
      "p2-english-comprehension",
      "p2-computer-basics",
      "p2-internet-security",
    ],
  },
  {
    day: 10,
    date: "25 Dec",
    paper: "1",
    title: "Karnataka history",
    subjectIds: ["sda-history"],
    finish: "SDA papers also carried Karnataka history in this block. Dynasties, Tipu, and Rajyotsava.",
  },
  {
    day: 11,
    date: "26 Dec",
    paper: "1",
    title: "Freedom struggle",
    subjectIds: ["sda-history"],
    finish: "Quit India, 1857, and 26 January 1950 sit in the same history block.",
  },
  {
    day: 12,
    date: "27 Dec",
    paper: "1",
    title: "Karnataka geography",
    subjectIds: ["sda-geography"],
    finish: "Rivers, peaks, and the Western Ghats.",
  },
  {
    day: 13,
    date: "28 Dec",
    paper: "1",
    title: "Environment",
    subjectIds: ["sda-environment"],
    finish: "Environment was in every counted paper, including SDA papers.",
  },
  {
    day: 14,
    date: "29 Dec",
    paper: "1",
    title: "General science",
    subjectIds: ["sda-science"],
    finish: "Recent SDA papers still asked science, about 15 questions in the combined count.",
  },
  {
    day: 15,
    date: "30 Dec",
    paper: "1",
    title: "Current affairs",
    subjectIds: ["sda-current-affairs"],
    finish: "About 13 questions, national and international.",
  },
  {
    day: 16,
    date: "31 Dec",
    paper: "1",
    title: "Constitution and local administration",
    subjectIds: ["sda-constitution", "sda-administration"],
    finish: "Polity is about 13 questions. Rights, the Governor, and the three panchayat tiers.",
  },
  {
    day: 17,
    date: "1 Jan",
    paper: "1",
    title: "Economy and rural development",
    subjectIds: ["sda-economy", "sda-everyday"],
    finish: "Economy is about 13 questions. Everyday observation stays in this SDA day.",
  },
  {
    day: 18,
    date: "2 Jan",
    paper: "1",
    title: "Arithmetic and reasoning",
    subjectIds: ["sda-mental"],
    finish: "Arithmetic was in all 7 papers, including the SDA ones in that count.",
  },
];

export const patternRows = [
  { paper: "1", subject: "History and culture", share: "18%", note: "About 18 questions. Karnataka history and the freedom struggle were in all 7 papers." },
  { paper: "1", subject: "Geography and environment", share: "16%", note: "About 16 questions. Environment itself was in all 7 papers." },
  { paper: "1", subject: "Science", share: "15%", note: "Physics, chemistry, and biology were each in all 7 papers." },
  { paper: "1", subject: "Current affairs", share: "13%", note: "National and international items were both in all 7 papers." },
  { paper: "1", subject: "Economy and rural development", share: "13%", note: "About 13 questions, including panchayats and schemes." },
  { paper: "1", subject: "Constitution and polity", share: "13%", note: "About 13 questions." },
  { paper: "1", subject: "Mental ability", share: "12%", note: "Arithmetic alone was the most repeated single topic, in all 7 papers." },
  { paper: "2", subject: "English", share: "35", note: "Fixed near 35 questions. Grammar first, then vocabulary." },
  { paper: "2", subject: "Kannada", share: "35", note: "Fixed near 35 questions. Grammar is the single largest topic in either paper." },
  { paper: "2", subject: "Computers", share: "30", note: "Fixed near 30 questions. Fundamentals, then internet, then office software." },
];

export const patternNote =
  "Counted from 7 KEA General Knowledge papers and 7 language-and-computer papers set between 2023 and 2026. A later paper can shift. The notification is still the rule. A wrong answer costs a quarter mark, and a blank also costs a quarter mark unless the fifth circle is shaded.";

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
