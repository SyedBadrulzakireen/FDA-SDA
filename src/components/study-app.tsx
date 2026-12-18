"use client";

import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PaperUpload, quizFromListedPdf } from "@/components/paper-upload";
import { QuizList } from "@/components/quiz-list";
import { drawQuiz } from "@/lib/draw-quiz";
import type { ParsedQuestion } from "@/lib/parse-paper";
import { patternNote, patternRows, sdaDays, studyDayNumber, studyDays, type StudyDay } from "@/lib/plan";
import { pastPaperNote, pastPapers } from "@/lib/previous-papers";
import paperBank from "@/lib/paper-bank.json";
import { questions } from "@/lib/questions";
import { papers, sdaPapers, type Paper } from "@/lib/syllabus";
import { readUploaded, rememberUploaded } from "@/lib/uploaded-quizzes";

type View = "today" | "plan" | "pattern" | "papers" | "syllabus" | "quiz";
type Post = "fda" | "sda";

const posts: Record<Post, { label: string; full: string; level: string; days: StudyDay[]; papers: Paper[] }> = {
  fda: {
    label: "FDA",
    full: "First Division Assistant",
    level: "Degree level. Paper 1 has 10 study subjects.",
    days: studyDays,
    papers,
  },
  sda: {
    label: "SDA",
    full: "Second Division Assistant",
    level: "PUC level. Paper 1 follows the recent papers, including science and arithmetic.",
    days: sdaDays,
    papers: sdaPapers,
  },
};

const dayOneLesson = [
  {
    heading: "Vowels",
    body: "The standard Kannada varnamale has 13 swaragalu and 34 vyanjanagalu. The vowels are ಅ ಆ ಇ ಈ ಉ ಊ ಋ ಎ ಏ ಐ ಒ ಓ ಔ. ಅ is a vowel. ಕ, ಗ, and ತ are consonants.",
  },
  {
    heading: "Number",
    body: "Add ಗಳು to make many nouns plural. ಮರ means tree. ಮರಗಳು means trees.",
  },
  {
    heading: "Gender",
    body: "ಪುಲ್ಲಿಂಗ is masculine, as in ಅವನು. ಸ್ತ್ರೀಲಿಂಗ is feminine, as in ಅವಳು. ನಪುಂಸಕಲಿಂಗ is neuter. ಮಗು and ಮರ are neuter.",
  },
  {
    heading: "Tense",
    body: "ವರ್ತಮಾನ, present: ಅವನು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾನೆ. ಭೂತ, past: ಅವನು ಶಾಲೆಗೆ ಹೋದನು. ಭವಿಷ್ಯತ್, future: ಅವನು ಶಾಲೆಗೆ ಹೋಗುವನು. ಹೋದನು is past.",
  },
];

export function StudyApp({
  visitor,
  onSignOut,
}: {
  visitor: { name: string; email: string };
  onSignOut: () => void;
}) {
  const [post, setPost] = useState<Post>("fda");
  const active = posts[post];
  const [todayNumber, setTodayNumber] = useState(1);
  useEffect(() => {
    setTodayNumber(studyDayNumber(new Date()));
  }, []);
  const today = active.days[todayNumber - 1]!;
  const [view, setView] = useState<View>("today");
  const [quizSubjects, setQuizSubjects] = useState<string[]>(studyDays[0]!.subjectIds);
  const [quizSeed, setQuizSeed] = useState(1);
  const [uploaded, setUploaded] = useState<ParsedQuestion[]>([]);
  const [paperNote, setPaperNote] = useState("");
  const [readingHref, setReadingHref] = useState("");
  useEffect(() => {
    setQuizSubjects(active.days[todayNumber - 1]!.subjectIds);
  }, [todayNumber, post, active.days]);
  useEffect(() => {
    setUploaded(readUploaded());
  }, []);

  function addQuestions(incoming: ParsedQuestion[], note: string) {
    const merged = rememberUploaded(incoming);
    setUploaded(merged);
    const counts = new Map<string, number>();
    for (const question of incoming) counts.set(question.subjectId, (counts.get(question.subjectId) ?? 0) + 1);
    const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    if (top) setQuizSubjects([top]);
    setQuizSeed(Date.now());
    setPaperNote(note);
    setView("quiz");
  }

  async function quizFromPaper(href: string) {
    setReadingHref(href);
    setPaperNote("Reading that paper…");
    try {
      const result = await quizFromListedPdf(href, post);
      addQuestions(result.questions, result.note);
    } catch (error) {
      setPaperNote(error instanceof Error ? error.message : "The PDF could not be read.");
    } finally {
      setReadingHref("");
    }
  }

  const syllabusSubjects = active.papers.flatMap((paper) => paper.subjects);
  const quizItems = useMemo(() => {
    const pool = [
      ...questions.filter((question) => quizSubjects.includes(question.subjectId)),
      ...paperBank.filter((question) => quizSubjects.includes(question.subjectId)),
      ...uploaded.filter((question) => quizSubjects.includes(question.subjectId)),
    ];
    return drawQuiz(pool, 5, quizSeed);
  }, [quizSubjects, uploaded, quizSeed]);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-6 sm:py-10">
      <header className="mb-6">
        <p className="text-xs font-semibold tracking-[0.16em] text-emerald-800 uppercase">Karnataka Examination Authority</p>
        <div className="mt-3 flex gap-2">
          {(Object.keys(posts) as Post[]).map((id) => (
            <Button key={id} variant={post === id ? "default" : "outline"} onClick={() => setPost(id)}>
              {posts[id].label}
            </Button>
          ))}
        </div>
        <h1 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">{active.full}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Signed in as {visitor.name} ({visitor.email}). Separate {active.label} section. {active.level} Today is day {today.day}, {today.date}: {today.title}.
        </p>
        <Button className="mt-3" size="sm" variant="outline" onClick={onSignOut}>
          Sign out
        </Button>
      </header>

      <nav className="mb-6 flex flex-wrap gap-2">
        {(
          [
            ["today", "Today"],
            ["pattern", "Paper pattern"],
            ["papers", "Previous papers"],
            ["plan", "18-day plan"],
            ["syllabus", "Syllabus"],
            ["quiz", "Quiz"],
          ] as const
        ).map(([id, label]) => (
          <Button
            key={id}
            variant={view === id ? "default" : "outline"}
            size="sm"
            onClick={() => setView(id)}
          >
            {label}
          </Button>
        ))}
      </nav>

      {view === "today" ? (
        <section className="space-y-4">
          <div className="rounded-2xl border bg-emerald-950 px-5 py-5 text-emerald-50">
            <p className="text-xs tracking-wide uppercase">Day {today.day}</p>
            <h2 className="mt-1 text-2xl font-semibold">{today.title}</h2>
            <p className="mt-2 text-sm text-emerald-100">Finish this: {today.finish}</p>
          </div>
          {today.day === 1
            ? dayOneLesson.map((block) => (
                <article key={block.heading} className="rounded-2xl border bg-card p-4">
                  <h3 className="font-semibold">{block.heading}</h3>
                  <p className="mt-1 text-sm leading-relaxed">{block.body}</p>
                </article>
              ))
            : null}
          <Button
            variant="outline"
            onClick={() => {
              setQuizSubjects(today.subjectIds);
              setQuizSeed(Date.now());
              setView("quiz");
            }}
          >
            New quiz for today
          </Button>
        </section>
      ) : null}

      {view === "pattern" ? (
        <section className="space-y-3">
          <p className="text-sm leading-relaxed text-muted-foreground">{patternNote}</p>
          {patternRows.map((row) => (
            <article key={`${row.paper}-${row.subject}`} className="rounded-2xl border bg-card p-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">Paper {row.paper}</Badge>
                <h2 className="font-semibold">{row.subject}</h2>
                <span className="text-sm text-emerald-800">{row.share}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{row.note}</p>
            </article>
          ))}
        </section>
      ) : null}

      {view === "plan" ? (
        <ol className="space-y-3">
          {active.days.map((item) => (
            <li
              key={item.day}
              className={`rounded-2xl border p-4 ${item.day === today.day ? "border-emerald-700 bg-emerald-50" : "bg-card"}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">
                  Day {item.day} · {item.date}
                </span>
                <Badge variant="secondary">Paper {item.paper === "both" ? "1 and 2" : item.paper}</Badge>
                {item.day === today.day ? <Badge>Today</Badge> : null}
              </div>
              <p className="mt-1 text-sm font-medium">{item.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.finish}</p>
              <Button
                className="mt-3"
                size="sm"
                variant="outline"
                onClick={() => {
                  setQuizSubjects(item.subjectIds);
                  setQuizSeed(Date.now());
                  setView("quiz");
                }}
              >
                Quiz this day
              </Button>
            </li>
          ))}
        </ol>
      ) : null}

      {view === "papers" ? (
        <section className="space-y-4">
          <PaperUpload post={post} onAdded={addQuestions} />
          {paperNote ? <p className="text-sm text-muted-foreground">{paperNote}</p> : null}
          <p className="text-sm leading-relaxed text-muted-foreground">{pastPaperNote}</p>
          {[...new Set(pastPapers.filter((item) => item.post === post || item.post === "both").map((item) => item.year))].map(
            (year) => (
              <div key={year}>
                <h2 className="text-xl font-semibold">{year}</h2>
                <ul className="mt-2 space-y-2">
                  {pastPapers
                    .filter((item) => item.year === year && (item.post === post || item.post === "both"))
                    .map((item) => (
                      <li key={item.href} className="rounded-2xl border bg-card p-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="secondary">{item.held}</Badge>
                          {item.post === "both" ? <Badge variant="outline">FDA and SDA</Badge> : null}
                        </div>
                        <p className="mt-2 text-sm font-medium">{item.paper}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            className="inline-flex h-8 items-center rounded-lg border bg-background px-3 text-sm font-medium hover:bg-muted"
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Open PDF
                          </a>
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={readingHref === item.href}
                            onClick={() => quizFromPaper(item.href)}
                          >
                            {readingHref === item.href ? "Reading…" : "Make a quiz"}
                          </Button>
                        </div>
                      </li>
                    ))}
                </ul>
              </div>
            ),
          )}
        </section>
      ) : null}

      {view === "syllabus" ? (
        <div className="space-y-6">
          {active.papers.map((paper) => (
            <section key={paper.id}>
              <h2 className="text-xl font-semibold">
                Paper {paper.id} — {paper.title}
              </h2>
              <p className="text-sm text-muted-foreground">
                {paper.marks} marks · {paper.duration}
              </p>
              <ol className="mt-3 space-y-2">
                {paper.subjects.map((subject) => (
                  <li key={subject.id} className="rounded-xl border bg-card px-3 py-2">
                    <p className="text-sm font-medium">
                      {subject.number}. {subject.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{subject.topics.join(" · ")}</p>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      ) : null}

      {view === "quiz" ? (
        <section className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {syllabusSubjects.map((subject) => (
              <Button
                key={subject.id}
                size="sm"
                variant={quizSubjects.length === 1 && quizSubjects[0] === subject.id ? "default" : "outline"}
                onClick={() => {
                  setQuizSubjects([subject.id]);
                  setQuizSeed(Date.now());
                }}
              >
                {subject.name}
              </Button>
            ))}
          </div>
          <Button size="sm" onClick={() => setQuizSeed(Date.now())}>
            New quiz
          </Button>
          {paperNote ? <p className="text-sm text-muted-foreground">{paperNote}</p> : null}
          <QuizList key={`${quizSeed}-${quizSubjects.join("-")}`} items={quizItems} />
        </section>
      ) : null}
    </div>
  );
}
