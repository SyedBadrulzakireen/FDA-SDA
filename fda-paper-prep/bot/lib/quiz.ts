import { randomBytes } from "node:crypto";
import { questionById, questions, type Choice, type Question } from "./questions";
import { subjectById, type PaperId, type Subject } from "./syllabus";

export type PublicQuestion = {
  questionId: string;
  stem: string;
  options: Question["options"];
};

export type StoredQuiz = {
  quizId: string;
  paper: PaperId;
  subjectId: string;
  questionIds: string[];
};

export type GradeItem = {
  questionId: string;
  stem: string;
  choice: Choice | null;
  correctChoice: Choice;
  right: boolean;
  explanation: string;
};

export type GradeResult = {
  ok: true;
  quizId: string;
  subjectId: string;
  subjectName: string;
  paper: PaperId;
  correct: number;
  total: number;
  items: GradeItem[];
};

export function questionsForSubject(subjectId: string): Question[] {
  return questions.filter((question) => question.subjectId === subjectId);
}

export function drawQuestions(subjectId: string, count: number): Question[] {
  const pool = questionsForSubject(subjectId);
  const copy = [...pool];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = randomBytes(1)[0]! % (index + 1);
    const current = copy[index]!;
    copy[index] = copy[swap]!;
    copy[swap] = current;
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export function toPublicQuestion(question: Question): PublicQuestion {
  return {
    questionId: question.id,
    stem: question.stem,
    options: question.options,
  };
}

export function newQuizId(): string {
  return `quiz_${randomBytes(4).toString("hex")}`;
}

export function isStoredQuiz(value: unknown): value is StoredQuiz {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  if (typeof record.quizId !== "string") return false;
  if (record.paper !== "1" && record.paper !== "2") return false;
  if (typeof record.subjectId !== "string") return false;
  if (!Array.isArray(record.questionIds)) return false;
  return record.questionIds.every((id) => typeof id === "string");
}

export function gradeStoredQuiz(
  stored: StoredQuiz,
  answers: { questionId: string; choice: Choice }[],
): GradeResult {
  const subject: Subject | undefined = subjectById[stored.subjectId];
  const chosen = new Map(answers.map((answer) => [answer.questionId, answer.choice]));
  const items: GradeItem[] = stored.questionIds.map((questionId) => {
    const question = questionById[questionId];
    const choice = chosen.get(questionId) ?? null;
    const correctChoice = question?.answer ?? "A";
    return {
      questionId,
      stem: question?.stem ?? "",
      choice,
      correctChoice,
      right: choice === correctChoice,
      explanation: question?.explanation ?? "This question is missing from the bank.",
    };
  });
  const correct = items.filter((item) => item.right).length;
  return {
    ok: true,
    quizId: stored.quizId,
    subjectId: stored.subjectId,
    subjectName: subject?.name ?? stored.subjectId,
    paper: stored.paper,
    correct,
    total: items.length,
    items,
  };
}

export function quizKey(sessionId: string, quizId: string): string {
  return `fda-quiz:${sessionId}:${quizId}`;
}
