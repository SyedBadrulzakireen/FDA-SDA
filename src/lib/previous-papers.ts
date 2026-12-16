export type PastPaper = {
  post: "fda" | "sda" | "both";
  year: number;
  held: string;
  paper: string;
  href: string;
};

const file = (name: string) => `https://gurubhramma.me/papers/files/${name}.pdf`;

export const pastPapers: PastPaper[] = [
  {
    post: "sda",
    year: 2026,
    held: "27 Oct 2026",
    paper: "Paper 2, Kannada, English, and computers (rest of Karnataka)",
    href: file("kea-sda-paper-2-kec-nhk-27-10-2026"),
  },
  {
    post: "sda",
    year: 2026,
    held: "22 Feb 2026",
    paper: "Paper 1, General Knowledge (Kalyana Karnataka)",
    href: file("group-c-gk-paper-1-hk-22-02-2026"),
  },
  {
    post: "sda",
    year: 2026,
    held: "22 Feb 2026",
    paper: "Paper 2, Kannada, English, and computers (Kalyana Karnataka)",
    href: file("kea-group-c-paper-2-kec-hk-22-02-2026"),
  },
  {
    post: "sda",
    year: 2026,
    held: "25 Jan 2026",
    paper: "Paper 1, General Knowledge (rest of Karnataka)",
    href: file("gk-paper-1-nhk-25-01-2026"),
  },
  {
    post: "sda",
    year: 2026,
    held: "25 Jan 2026",
    paper: "Paper 2, Kannada, English, and computers (rest of Karnataka)",
    href: file("kea-paper-2-kec-nhk-25-01-2026"),
  },
  {
    post: "fda",
    year: 2026,
    held: "11 Jan 2026",
    paper: "Paper 1, General Knowledge (rest of Karnataka)",
    href: file("gk-paper-1-nhk-11-01-2026"),
  },
  {
    post: "fda",
    year: 2026,
    held: "11 Jan 2026",
    paper: "Paper 2, Kannada, English, and computers (rest of Karnataka)",
    href: file("kea-group-c-paper-2-kec-nhk-11-01-2026"),
  },
  {
    post: "fda",
    year: 2025,
    held: "21 Dec 2025",
    paper: "Paper 1, General Knowledge (Kalyana Karnataka)",
    href: file("gk-paper-1-hk-21-12-2025"),
  },
  {
    post: "fda",
    year: 2025,
    held: "21 Dec 2025",
    paper: "Paper 2, Kannada, English, and computers (Kalyana Karnataka)",
    href: file("kea-paper-2-kec-hk-21-12-2025"),
  },
  {
    post: "fda",
    year: 2023,
    held: "28 Oct 2023",
    paper: "Paper 1, General Knowledge",
    href: file("kpsc-fda-gk-paper-1-28-10-2023"),
  },
  {
    post: "fda",
    year: 2023,
    held: "28 Oct 2023",
    paper: "Paper 2, Kannada, English, and computers",
    href: file("kpsc-fda-paper-2-28-10-2023"),
  },
  {
    post: "sda",
    year: 2023,
    held: "29 Oct 2023",
    paper: "Paper 1, General Knowledge",
    href: file("kpsc-sda-jr-asst-gk-paper-1-29-10-2023"),
  },
  {
    post: "sda",
    year: 2023,
    held: "29 Oct 2023",
    paper: "Paper 2, Kannada, English, and computers",
    href: file("kpsc-sda-jr-asst-paper-2-29-10-2023"),
  },
  {
    post: "sda",
    year: 2021,
    held: "19 Sep 2021",
    paper: "General Knowledge",
    href: file("kpsc-sda-gk-19-09-2021"),
  },
  {
    post: "sda",
    year: 2021,
    held: "19 Sep 2021",
    paper: "General English",
    href: file("kpsc-sda-general-english-19-09-2021"),
  },
  {
    post: "fda",
    year: 2021,
    held: "28 Feb 2021",
    paper: "General Knowledge",
    href: file("kpsc-fda-gk-28-02-2021"),
  },
  {
    post: "fda",
    year: 2021,
    held: "28 Feb 2021",
    paper: "General English",
    href: file("kpsc-fda-general-english-28-02-2021"),
  },
  {
    post: "fda",
    year: 2021,
    held: "28 Feb 2021",
    paper: "General Kannada",
    href: file("kpsc-fda-general-kannada-28-02-2021"),
  },
  {
    post: "both",
    year: 2019,
    held: "2019",
    paper: "General Knowledge",
    href: file("kpsc-fda-sda-gk-2019"),
  },
  {
    post: "sda",
    year: 2019,
    held: "2019",
    paper: "General English",
    href: file("kpsc-sda-general-english-2019"),
  },
  {
    post: "fda",
    year: 2018,
    held: "2018",
    paper: "General English",
    href: file("kpsc-fda-general-english-2018"),
  },
  {
    post: "fda",
    year: 2011,
    held: "2011",
    paper: "General Knowledge",
    href: file("kpsc-fda-gk-2011"),
  },
  {
    post: "fda",
    year: 2011,
    held: "2011",
    paper: "General Kannada",
    href: file("kpsc-fda-general-kannada-2011"),
  },
];

export const pastPaperNote =
  "Each link opens the question-paper PDF for that sitting. KPSC’s old file page now redirects and no longer serves these files, so the PDFs open from a public copy of the same papers.";
