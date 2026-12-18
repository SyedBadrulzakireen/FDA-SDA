import type { Choice } from "@/lib/questions";

export type PaperPost = "fda" | "sda";
export type PaperKind = "auto" | "gk" | "kannada" | "english" | "paper2";

export type ParsedQuestion = {
  id: string;
  number: number;
  subjectId: string;
  stem: string;
  options: Record<Choice, string>;
  answer: Choice | null;
  explanation: string;
};

const letters: Choice[] = ["A", "B", "C", "D"];

const fdaGk = {
  history: "p1-indian-history",
  karnataka: "p1-karnataka-history",
  geography: "p1-geography",
  environment: "p1-environment",
  science: "p1-general-science",
  polity: "p1-constitution",
  economy: "p1-economy",
  mental: "p1-mental-ability",
  current: "p1-current-affairs",
};

const sdaGk = {
  history: "sda-history",
  karnataka: "sda-history",
  geography: "sda-geography",
  environment: "sda-environment",
  science: "sda-science",
  polity: "sda-constitution",
  economy: "sda-economy",
  mental: "sda-mental",
  current: "sda-current-affairs",
};

type Section = "kannada" | "english" | "computer" | "gk";

function cleanPage(page: string): string {
  return page
    .split("\n")
    .filter((line) => {
      const text = line.trim();
      if (!text) return true;
      if (/^Page \d+ of \d+/i.test(text)) return false;
      if (/gurubhramma/i.test(text)) return false;
      if (/^KEA .+(Paper|Question)/i.test(text)) return false;
      return true;
    })
    .join("\n");
}

function sectionOf(page: string, current: Section): Section {
  for (const line of page.split("\n")) {
    const text = line.trim();
    if (!text || /^KEA /i.test(text) || /PAPER-2|Paper 2/i.test(text)) continue;
    if (/Part\s*[–-]\s*2/i.test(text)) return "english";
    if (/Part\s*[–-]\s*3|ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ/i.test(text)) return "computer";
    if (/Part\s*[–-]\s*1|ಭಾಗ\s*[–-]\s*1/i.test(text)) return "kannada";
    if (/General English|ಸಾಮಾನ್ಯ ಇಂಗ್ಲಿಷ್/i.test(text) && !/Kannada|ಕನ್ನಡ/i.test(text)) return "english";
    if (/General Kannada|ಸಾಮಾನ್ಯ ಕನ್ನಡ/i.test(text) && !/English|ಇಂಗ್ಲಿಷ್/i.test(text)) return "kannada";
    if (/^General Knowledge|^ಸಾಮಾನ್ಯ ಜ್ಞಾನ/i.test(text)) return "gk";
  }
  return current;
}

function sectionFor(kind: PaperKind, pageSection: Section, number: number): Section {
  if (kind === "gk") return "gk";
  if (kind === "kannada") return "kannada";
  if (kind === "english") return "english";
  if (kind === "paper2") {
    if (number <= 35) return "kannada";
    if (number <= 70) return "english";
    return "computer";
  }
  return pageSection;
}

function isAd(page: string): boolean {
  return /THE PAPER YOU ARE HOLDING|PRESS HERE, GET THE NOTES|ChatGPT temporary chat/i.test(page);
}

function letterFrom(raw: string): Choice | null {
  if (raw === "1" || raw === "A") return "A";
  if (raw === "2" || raw === "B") return "B";
  if (raw === "3" || raw === "C") return "C";
  if (raw === "4" || raw === "D") return "D";
  return null;
}

function splitChoices(block: string): { stem: string; options: Record<Choice, string> } | null {
  const marks = [...block.matchAll(/\(([1-4A-D])\)/g)].filter((mark) => letterFrom(mark[1] ?? ""));
  let best: RegExpMatchArray[] | null = null;
  for (let i = 0; i < marks.length; i += 1) {
    if (letterFrom(marks[i]?.[1] ?? "") !== "A") continue;
    const positions = [marks[i]!];
    let expect = 1;
    for (let j = i + 1; j < marks.length && expect < 4; j += 1) {
      if (letterFrom(marks[j]?.[1] ?? "") === letters[expect]) {
        positions.push(marks[j]!);
        expect += 1;
      }
    }
    if (positions.length === 4) best = positions;
  }
  if (!best || best[0].index === undefined) return null;
  const stem = block.slice(0, best[0].index).replace(/\s+/g, " ").trim();
  if (stem.length < 12) return null;
  const options = {} as Record<Choice, string>;
  for (let index = 0; index < 4; index += 1) {
    const mark = best[index]!;
    const start = (mark.index ?? 0) + mark[0].length;
    const end = index < 3 ? (best[index + 1]!.index ?? block.length) : block.length;
    const option = block.slice(start, end).replace(/\s+/g, " ").trim();
    if (!option || option.length > 400) return null;
    options[letters[index]!] = option;
  }
  return { stem, options };
}

function kannadaSubject(text: string): string {
  if (/ಸಂಧಿ|ಸಮಾಸ|sandhi|samasa/i.test(text)) return "p2-kannada-sandhi";
  if (/ಪರ್ಯಾಯ|ವಿರುದ್ಧ|ಸಮಾನಾರ್ಥ|synonym|antonym/i.test(text)) return "p2-kannada-vocabulary";
  if (/ಕುವೆಂಪು|ವಚನ|ಕವಿ|ಕೃತಿ|literature|poet/i.test(text)) return "p2-kannada-literature";
  if (/ಗಾದೆ|ಅರ್ಥ|passage|ಪದ್ಯ/i.test(text)) return "p2-kannada-comprehension";
  return "p2-kannada-grammar";
}

function englishSubject(text: string): string {
  if (/synonym|antonym|idiom|one[- ]word|phrase/i.test(text)) return "p2-english-vocabulary";
  if (/passage|comprehension|blank|reorder|sequence of the following/i.test(text)) {
    return "p2-english-comprehension";
  }
  return "p2-english-grammar";
}

function computerSubject(text: string): string {
  if (/internet|https?|e-?mail|phishing|browser|wi-?fi|otp|network|cyber|url/i.test(text)) {
    return "p2-internet-security";
  }
  return "p2-computer-basics";
}

function gkSubject(text: string, post: PaperPost): string {
  const ids = post === "fda" ? fdaGk : sdaGk;
  if (/hoysala|vijayanagara|kadamba|tipu|rajyotsava|ಹೊಯ್ಸಳ|ವಿಜಯನಗರ|ಟಿಪ್ಪು|ಕದಂಬ/i.test(text)) {
    return ids.karnataka;
  }
  if (/freedom|quit india|1857|1855|santhal|revolt|uprising|gandhi|ಸ್ವಾತಂತ್ರ್ಯ|ಗಾಂಧಿ/i.test(text)) return ids.history;
  if (/river|ghat|waterfall|district|ನದಿ|ಪಶ್ಚಿಮ ಘಟ್ಟ|ಜಲಪಾತ/i.test(text)) return ids.geography;
  if (/forest|wildlife|national park|tiger|ಅರಣ್ಯ|ವನ್ಯಜೀವಿ/i.test(text)) return ids.environment;
  if (/constitution|fundamental right|governor|article|lok sabha|parliament|ಸಂವಿಧಾನ|ರಾಜ್ಯಪಾಲ/i.test(text)) return ids.polity;
  if (/panchayat|nabard|land reform|economy|gst|liberalisation|jansunwai|ಪಂಚಾಯತ|ಆರ್ಥಿಕ/i.test(text)) return ids.economy;
  if (/percent|series|coding|which number|ಶೇಕಡಾ|ಸರಣಿ/i.test(text)) return ids.mental;
  if (/vitamin|atom|planet|blood|cell|physics|chemistry|ಜೀವಕೋಶ|ರಕ್ತ/i.test(text)) return ids.science;
  return ids.current;
}

function subjectFor(section: Section, text: string, post: PaperPost): string {
  if (section === "kannada") return kannadaSubject(text);
  if (section === "english") return englishSubject(text);
  if (section === "computer") return computerSubject(text);
  return gkSubject(text, post);
}

function score(text: string, section: Section): number {
  const kannada = (text.match(/[\u0C80-\u0CFF]/g) ?? []).length;
  const latin = (text.match(/[A-Za-z]/g) ?? []).length;
  return section === "kannada" ? kannada * 2 + latin : latin * 2 + kannada;
}

export function parseKeyText(text: string): Map<number, Choice> {
  const keys = new Map<number, Choice>();
  for (const match of text.matchAll(/(?:^|\n)\s*(\d{1,3})\s*[\.\)\-:]\s*([1-4A-D])\b/g)) {
    const number = Number(match[1]);
    const letter = letterFrom(match[2] ?? "");
    if (number > 0 && number <= 200 && letter) keys.set(number, letter);
  }
  return keys.size >= 5 ? keys : new Map();
}

export function parsePaperText(
  text: string,
  post: PaperPost,
  sourceId: string,
  kind: PaperKind = "auto",
  label = "the question paper",
): ParsedQuestion[] {
  const byNumber = new Map<string, ParsedQuestion & { rank: number }>();
  let section: Section = kind === "english" ? "english" : kind === "kannada" ? "kannada" : "gk";
  let series = 0;
  let lastNumber = 0;
  const pages = text.split("\f");
  for (const rawPage of pages) {
    if (isAd(rawPage)) continue;
    section = sectionOf(rawPage, section);
    const page = cleanPage(rawPage);
    const starts = [...page.matchAll(/(?:^|\n)\s*[:.|)\]]?\s*(\d{1,3})\.\s+/g)];
    for (let index = 0; index < starts.length; index += 1) {
      const start = starts[index]!;
      const number = Number(start[1]);
      if (number < 1 || number > 200 || start.index === undefined) continue;
      const from = start.index + start[0].length;
      const to = index + 1 < starts.length ? starts[index + 1]!.index! : page.length;
      const parsed = splitChoices(page.slice(from, to));
      if (!parsed) continue;
      if (/version code|omr answer|instructions for candidates|space for rough work/i.test(parsed.stem)) continue;
      if (kind !== "paper2" && lastNumber > 30 && number < lastNumber - 20) series += 1;
      lastNumber = number;
      const asked = sectionFor(kind, section, number);
      const body = `${parsed.stem} ${Object.values(parsed.options).join(" ")}`;
      const subjectId = subjectFor(asked, body, post);
      const rank = score(`${parsed.stem} ${parsed.options.A}`, asked);
      const key = `${series}-${number}`;
      const current = byNumber.get(key);
      if (current && current.rank >= rank) continue;
      byNumber.set(key, {
        id: `${sourceId}-${key}`,
        number,
        subjectId,
        stem: parsed.stem,
        options: parsed.options,
        answer: null,
        explanation: `From ${label}. This file has no answer key, so the choice is not marked.`,
        rank,
      });
    }
  }

  return [...byNumber.values()]
    .sort((a, b) => a.number - b.number)
    .map(({ rank: _rank, ...question }) => question);
}

export function applyKey(questions: ParsedQuestion[], keys: Map<number, Choice>): ParsedQuestion[] {
  if (keys.size === 0) return questions;
  return questions.map((question) => {
    const answer = keys.get(question.number);
    if (!answer) return question;
    return {
      ...question,
      answer,
      explanation: "Answer from the key uploaded with this paper.",
    };
  });
}
