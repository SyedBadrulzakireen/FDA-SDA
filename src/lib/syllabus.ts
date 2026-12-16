export type PaperId = "1" | "2";

export type Subject = {
  id: string;
  number: number;
  paper: PaperId;
  name: string;
  topics: string[];
};

export type Paper = {
  id: PaperId;
  title: string;
  marks: number;
  duration: string;
  subjects: Subject[];
};

const paper1Subjects: Subject[] = [
  {
    id: "p1-current-affairs",
    number: 1,
    paper: "1",
    name: "Current affairs",
    topics: [
      "National institutions and schemes that stay in the news",
      "Karnataka in national science and administration",
      "Constitutional bodies that conduct public business",
    ],
  },
  {
    id: "p1-general-science",
    number: 2,
    paper: "1",
    name: "General science",
    topics: [
      "Human body and nutrition",
      "Everyday physics and chemistry",
      "Plants and life processes",
    ],
  },
  {
    id: "p1-geography",
    number: 3,
    paper: "1",
    name: "Geography of India and Karnataka",
    topics: [
      "Rivers, waterfalls, and peaks of Karnataka",
      "Western Ghats and the coast",
      "State capital and physical setting",
    ],
  },
  {
    id: "p1-social-science",
    number: 4,
    paper: "1",
    name: "Social science",
    topics: [
      "Democracy and the duties of a citizen",
      "Directive Principles and the Preamble",
      "How government is studied",
    ],
  },
  {
    id: "p1-indian-history",
    number: 5,
    paper: "1",
    name: "History of India",
    topics: [
      "Freedom struggle",
      "1857",
      "How the Constitution came into force",
    ],
  },
  {
    id: "p1-karnataka-history",
    number: 6,
    paper: "1",
    name: "History of Karnataka and its society",
    topics: [
      "Kadamba, Hoysala, and Vijayanagara",
      "Mysore under Tipu Sultan",
      "Unification and Rajyotsava",
    ],
  },
  {
    id: "p1-constitution",
    number: 7,
    paper: "1",
    name: "Indian Constitution and public administration",
    topics: [
      "Fundamental Rights",
      "Panchayats",
      "Governor and constitutional remedies",
    ],
  },
  {
    id: "p1-economy",
    number: 8,
    paper: "1",
    name: "Karnataka economy, land reforms, and rural development",
    topics: [
      "Land reforms",
      "Irrigation and the Kaveri belt",
      "Panchayat Raj and rural finance",
    ],
  },
  {
    id: "p1-environment",
    number: 9,
    paper: "1",
    name: "Environment and development in Karnataka",
    topics: [
      "Western Ghats",
      "Tiger reserves and national parks",
      "Rivers and water sharing",
    ],
  },
  {
    id: "p1-mental-ability",
    number: 10,
    paper: "1",
    name: "Mental ability",
    topics: [
      "Number series",
      "Coding and direction",
      "Percentages and odd one out",
    ],
  },
];

const paper2Subjects: Subject[] = [
  {
    id: "p2-kannada-grammar",
    number: 11,
    paper: "2",
    name: "Kannada alphabet and grammar",
    topics: ["Swaragalu", "Gender, number, and tense", "Nouns and verbs"],
  },
  {
    id: "p2-kannada-sandhi",
    number: 12,
    paper: "2",
    name: "Kannada sandhi and samasa",
    topics: ["Guna and savarnadeergha sandhi", "Dwandwa and karmadharaya", "Bahuvrihi"],
  },
  {
    id: "p2-kannada-vocabulary",
    number: 13,
    paper: "2",
    name: "Kannada vocabulary",
    topics: ["Synonyms and antonyms", "Tatsama words", "Everyday word meanings"],
  },
  {
    id: "p2-kannada-comprehension",
    number: 14,
    paper: "2",
    name: "Kannada sentences and comprehension",
    topics: ["Complete sentences", "Kartri prayoga", "Short passages and proverbs"],
  },
  {
    id: "p2-kannada-literature",
    number: 15,
    paper: "2",
    name: "Kannada literature",
    topics: ["Kuvempu and the state song", "Ratnatraya", "Vachana literature"],
  },
  {
    id: "p2-english-grammar",
    number: 16,
    paper: "2",
    name: "English grammar",
    topics: ["Articles", "Agreement", "Voice, speech, and modals"],
  },
  {
    id: "p2-english-vocabulary",
    number: 17,
    paper: "2",
    name: "English vocabulary",
    topics: ["Synonyms and antonyms", "One-word substitutes", "Idioms"],
  },
  {
    id: "p2-english-comprehension",
    number: 18,
    paper: "2",
    name: "English sentences and comprehension",
    topics: ["Error spotting", "Fill in the blanks", "Short passages"],
  },
  {
    id: "p2-computer-basics",
    number: 19,
    paper: "2",
    name: "Computer fundamentals, operating systems, and office software",
    topics: ["CPU and memory", "Bits and bytes", "Spreadsheets and shortcuts"],
  },
  {
    id: "p2-internet-security",
    number: 20,
    paper: "2",
    name: "Internet, e-governance, and cybersecurity",
    topics: ["HTTP and HTTPS", "Email", "Phishing, LAN, and OTP"],
  },
];

export const papers: Paper[] = [
  {
    id: "1",
    title: "General Knowledge",
    marks: 100,
    duration: "2 hours",
    subjects: paper1Subjects,
  },
  {
    id: "2",
    title: "General Kannada, General English, and Computer Knowledge",
    marks: 100,
    duration: "2 hours",
    subjects: paper2Subjects,
  },
];

const sdaPaper1Subjects: Subject[] = [
  {
    id: "sda-current-affairs",
    number: 1,
    paper: "1",
    name: "Current affairs and general knowledge",
    topics: ["National institutions", "Karnataka in the news", "Schemes a citizen meets"],
  },
  {
    id: "sda-everyday",
    number: 2,
    paper: "1",
    name: "Everyday observation",
    topics: ["Safe habits", "Water and waste", "Weather warnings and directions"],
  },
  {
    id: "sda-constitution",
    number: 3,
    paper: "1",
    name: "Indian Constitution in outline",
    topics: ["Rights and duties", "The President and the Governor", "Panchayats at school level"],
  },
  {
    id: "sda-history",
    number: 4,
    paper: "1",
    name: "History of India, especially Karnataka",
    topics: ["Freedom struggle", "Kadamba, Hoysala, and Vijayanagara", "Tipu Sultan and Rajyotsava"],
  },
  {
    id: "sda-geography",
    number: 5,
    paper: "1",
    name: "Geography of India with reference to Karnataka",
    topics: ["Rivers and peaks of Karnataka", "Western Ghats", "Bengaluru"],
  },
  {
    id: "sda-administration",
    number: 6,
    paper: "1",
    name: "State and local administration",
    topics: ["Chief Minister and Governor", "Deputy Commissioner", "Gram, taluk, and zilla panchayats"],
  },
  {
    id: "sda-economy",
    number: 7,
    paper: "1",
    name: "Karnataka economy, rural development, and Panchayat Raj",
    topics: ["Rural cooperatives", "Three panchayat tiers", "Irrigation and rural finance"],
  },
  {
    id: "sda-environment",
    number: 8,
    paper: "1",
    name: "Environment and development in Karnataka",
    topics: ["Western Ghats", "Forests and wildlife", "Water and conservation"],
  },
  {
    id: "sda-science",
    number: 9,
    paper: "1",
    name: "General science",
    topics: ["Physics, chemistry, and biology", "Asked in recent SDA papers", "Everyday science"],
  },
  {
    id: "sda-mental",
    number: 10,
    paper: "1",
    name: "Arithmetic and reasoning",
    topics: ["Arithmetic in every recent paper", "Series and coding", "Percentages"],
  },
];

export const sdaPapers: Paper[] = [
  {
    id: "1",
    title: "General Knowledge",
    marks: 100,
    duration: "2 hours",
    subjects: sdaPaper1Subjects,
  },
  {
    id: "2",
    title: "General Kannada, General English, and Computer Knowledge",
    marks: 100,
    duration: "2 hours",
    subjects: paper2Subjects.map((subject, index) => ({
      ...subject,
      number: index + 11,
    })),
  },
];

export const subjects: Subject[] = papers.flatMap((paper) => paper.subjects);

export const sdaSubjects: Subject[] = sdaPapers.flatMap((paper) => paper.subjects);

export const subjectById: Record<string, Subject> = Object.fromEntries(
  [...subjects, ...sdaPaper1Subjects].map((subject) => [subject.id, subject]),
);

export const patternNote =
  "KEA's current notification fixes the question count and negative marks. Published FDA patterns use 100 marks and 2 hours for each competitive paper. A separate Kannada language test, where it applies, is qualifying and is not one of these two papers.";
