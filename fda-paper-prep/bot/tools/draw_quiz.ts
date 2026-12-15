import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import { drawQuestions, newQuizId, quizKey, toPublicQuestion, type StoredQuiz } from "../lib/quiz";
import { subjectById } from "../lib/syllabus";

const inputSchema = z.object({
  subjectId: z.string(),
  count: z.number().int().min(1).max(10).optional(),
});

export default defineTool({
  description:
    "Draw a KEA FDA quiz for one syllabus subject. Returns questions and options only. The answer key stays on the server until grade_quiz. Call this before showing any quiz.",
  inputSchema,
  effect: "write",
  dryRunResult: ({ subjectId, count }) => ({
    ok: true as const,
    quizId: "dry-run",
    paper: "1" as const,
    subjectId,
    subjectName: subjectId,
    asked: count ?? 5,
    available: 0,
    questions: [],
  }),
  async execute({ subjectId, count }, ctx) {
    const subject = subjectById[subjectId];
    if (!subject) {
      return {
        ok: false as const,
        error: `Unknown subjectId ${subjectId}. Call list_syllabus and use a subjectId from that list.`,
      };
    }
    const asked = count ?? 5;
    const drawn = drawQuestions(subject.id, asked);
    const quizId = newQuizId();
    const stored: StoredQuiz = {
      quizId,
      paper: subject.paper,
      subjectId: subject.id,
      questionIds: drawn.map((question) => question.id),
    };
    await ctx.host.kv.put(quizKey(ctx.session.id, quizId), stored);
    return {
      ok: true as const,
      quizId,
      paper: subject.paper,
      subjectId: subject.id,
      subjectName: subject.name,
      asked,
      available: drawn.length,
      questions: drawn.map(toPublicQuestion),
    };
  },
});
