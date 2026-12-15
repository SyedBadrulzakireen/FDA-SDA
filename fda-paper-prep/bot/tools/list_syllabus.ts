import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";
import { papers, patternNote, subjects } from "../lib/syllabus";

export default defineTool({
  description:
    "List the KEA FDA syllabus in two parts: Paper 1 and Paper 2. Use this for any syllabus request. Pass paper 1 or 2 to return one part, or omit it to return both.",
  inputSchema: z.object({
    paper: z.enum(["1", "2"]).optional(),
  }),
  effect: "read",
  async execute({ paper }) {
    const selected = paper ? papers.filter((item) => item.id === paper) : papers;
    return {
      exam: "KEA First Division Assistant (FDA)",
      subjectCount: paper ? selected[0]!.subjects.length : subjects.length,
      patternNote,
      parts: selected.map((item) => ({
        paper: item.id,
        title: item.title,
        marks: item.marks,
        duration: item.duration,
        subjects: item.subjects.map((subject) => ({
          number: subject.number,
          subjectId: subject.id,
          name: subject.name,
          topics: subject.topics,
        })),
      })),
    };
  },
});
