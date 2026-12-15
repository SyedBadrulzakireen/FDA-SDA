import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import { gradeStoredQuiz, isStoredQuiz, quizKey } from "../lib/quiz";

export default defineTool({
  description:
    "Score a quiz created by draw_quiz. Pass the same quizId and the candidate's letter choices. Use the returned explanations. Do not invent a different answer key.",
  inputSchema: z.object({
    quizId: z.string(),
    answers: z.array(
      z.object({
        questionId: z.string(),
        choice: z.enum(["A", "B", "C", "D"]),
      }),
    ),
  }),
  effect: "read",
  async execute({ quizId, answers }, ctx) {
    const stored = await ctx.host.kv.get(quizKey(ctx.session.id, quizId));
    if (!isStoredQuiz(stored) || stored.quizId !== quizId) {
      return {
        ok: false as const,
        error: "No quiz with that quizId exists in this chat. Draw a quiz first, then grade that quizId.",
      };
    }
    return gradeStoredQuiz(stored, answers);
  },
});
