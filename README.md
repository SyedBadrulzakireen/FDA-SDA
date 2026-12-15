# KEA FDA quiz coach

A quiz agent for the Karnataka Examination Authority First Division Assistant (FDA) exam. The syllabus is split into two papers, with 10 subjects in each paper.

Paper 1 is General Knowledge. Paper 2 is General Kannada, General English, and computer knowledge. The agent draws multiple-choice questions from a fixed bank and scores them after you answer. It does not write its own questions.

## Run the checks

```bash
cd fda-paper-prep
npx @grok/agent-sdk validate --dir .
npx @grok/agent-sdk info --dir . --json
npm run check
```

## Chat with it locally

```bash
cd fda-paper-prep
npx @grok/agent-sdk dev
```

Open the playground URL the command prints. Ask for the syllabus, then ask for a quiz on one subject.

Ask for a quiz in words such as: "Quiz me on Paper 1, Indian Constitution, 5 questions." Send your choices as A, B, C, or D. The coach then calls the grader and explains each item.

A local model turn needs a Cursor login. `validate` and direct tool calls do not.
