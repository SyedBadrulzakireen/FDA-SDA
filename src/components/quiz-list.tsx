"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import type { Choice } from "@/lib/questions";
import type { ParsedQuestion } from "@/lib/parse-paper";
import { subjectById } from "@/lib/syllabus";

const letters: Choice[] = ["A", "B", "C", "D"];

export type QuizQuestion = ParsedQuestion | {
  id: string;
  subjectId: string;
  stem: string;
  options: Record<Choice, string>;
  answer: Choice | null;
  explanation: string;
};

export function QuizList({ items }: { items: QuizQuestion[] }) {
  const [picks, setPicks] = useState<Record<string, Choice>>({});

  const answered = items.filter((question) => picks[question.id]).length;
  const checked = items.filter((question) => picks[question.id] && question.answer);
  const correct = checked.filter((question) => picks[question.id] === question.answer).length;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {items.length === 0
          ? "No questions in this subject yet. Upload a PDF from Previous papers."
          : answered === 0
            ? `${items.length} questions. Tap a letter. A new quiz is a different set from this syllabus subject.`
            : `${correct} correct out of ${checked.length} checked. ${items.length - answered} still open.`}
      </p>
      {items.map((question, index) => (
        <QuestionCard
          key={question.id}
          index={index + 1}
          question={question}
          pick={picks[question.id]}
          onPick={(choice) =>
            setPicks((current) =>
              current[question.id] ? current : { ...current, [question.id]: choice },
            )
          }
        />
      ))}
    </div>
  );
}

function QuestionCard({
  index,
  question,
  pick,
  onPick,
}: {
  index: number;
  question: QuizQuestion;
  pick: Choice | undefined;
  onPick: (choice: Choice) => void;
}) {
  const subject = subjectById[question.subjectId];
  const checked = pick !== undefined;

  return (
    <article className="rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge variant="secondary">Paper {subject?.paper}</Badge>
        <span className="text-xs text-muted-foreground">{subject?.name}</span>
      </div>
      <h3 className="text-base font-semibold leading-snug">
        {index}. {question.stem}
      </h3>
      <div className="mt-3 grid gap-2">
        {letters.map((letter) => {
          const chosen = pick === letter;
          const right = question.answer === letter;
          let tone = "border-border bg-background hover:bg-muted";
          if (checked && question.answer && right) tone = "border-emerald-700 bg-emerald-50 text-emerald-950";
          else if (checked && question.answer && chosen) tone = "border-red-700 bg-red-50 text-red-950";
          else if (checked && chosen) tone = "border-emerald-900 bg-emerald-50/40";
          return (
            <button
              key={letter}
              type="button"
              disabled={checked}
              onClick={() => onPick(letter)}
              className={`flex items-start gap-3 rounded-xl border px-3 py-2 text-left text-sm transition disabled:cursor-default ${tone}`}
            >
              <span className="mt-0.5 font-semibold">{letter}</span>
              <span>{question.options[letter]}</span>
            </button>
          );
        })}
      </div>
      {checked ? (
        <p className="mt-3 text-sm leading-relaxed">
          <span className="font-semibold">
            {question.answer
              ? pick === question.answer
                ? "Correct. "
                : `Answer: ${question.answer}. `
              : "Not checked. "}
          </span>
          {question.explanation}
        </p>
      ) : null}
    </article>
  );
}
