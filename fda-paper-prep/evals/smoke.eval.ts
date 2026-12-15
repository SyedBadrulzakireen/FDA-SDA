import { defineEval } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "A Paper 1 constitution quiz is drawn from the bank and is not graded yet.",
  async test(t) {
    await t.send(
      'Give me a 2-question quiz for subjectId "p1-constitution". Do not grade it.',
    );
    t.succeeded();
    t.calledTool("draw_quiz");
    t.notCalledTool("grade_quiz");
  },
});
