import type { ParsedQuestion } from "@/lib/parse-paper";

const storageKey = "kea-uploaded-quizzes";
const maxQuestions = 800;

export function readUploaded(): ParsedQuestion[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(storageKey);
    const parsed = raw ? (JSON.parse(raw) as ParsedQuestion[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function rememberUploaded(incoming: ParsedQuestion[]): ParsedQuestion[] {
  const byId = new Map<string, ParsedQuestion>();
  for (const question of [...readUploaded(), ...incoming]) byId.set(question.id, question);
  const merged = [...byId.values()].slice(-maxQuestions);
  window.localStorage.setItem(storageKey, JSON.stringify(merged));
  return merged;
}
