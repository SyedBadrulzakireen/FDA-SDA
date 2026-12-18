"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import type { ParsedQuestion, PaperPost } from "@/lib/parse-paper";

export function PaperUpload({
  post,
  onAdded,
}: {
  post: PaperPost;
  onAdded: (questions: ParsedQuestion[], note: string) => void;
}) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get("file");
    if (!(file instanceof File) || file.size === 0) {
      setMessage("Choose the question-paper PDF first.");
      return;
    }
    form.set("post", post);
    form.set("source", `upload-${Date.now().toString(36)}`);
    setPending(true);
    setMessage("Reading the PDF…");
    try {
      const response = await fetch("/api/parse-paper", { method: "POST", body: form });
      const body = (await response.json()) as { ok: boolean; error?: string; questions?: ParsedQuestion[]; note?: string };
      if (!body.ok || !body.questions) {
        setMessage(body.error || "The PDF could not be read.");
        return;
      }
      setMessage(body.note || "");
      onAdded(body.questions, body.note || "");
      event.currentTarget.reset();
    } catch {
      setMessage("The PDF could not be read. Try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="rounded-2xl border bg-card p-4" onSubmit={onSubmit}>
      <h2 className="font-semibold">Upload a question paper</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Add your PDF. Questions are sorted into the syllabus, and each New quiz draws a fresh set. Add the key PDF too if you want the instant check.
      </p>
      <label className="mt-3 block text-sm font-medium" htmlFor="paper-file">
        Question paper
      </label>
      <input id="paper-file" name="file" type="file" accept="application/pdf,.pdf" className="mt-1 block w-full text-sm" />
      <label className="mt-3 block text-sm font-medium" htmlFor="key-file">
        Answer key, if you have it
      </label>
      <input id="key-file" name="key" type="file" accept="application/pdf,.pdf" className="mt-1 block w-full text-sm" />
      <Button className="mt-3" type="submit" disabled={pending}>
        {pending ? "Reading…" : "Add to quizzes"}
      </Button>
      {message ? <p className="mt-2 text-sm text-muted-foreground">{message}</p> : null}
    </form>
  );
}

export async function quizFromListedPdf(url: string, post: PaperPost): Promise<{ questions: ParsedQuestion[]; note: string }> {
  const form = new FormData();
  form.set("url", url);
  form.set("post", post);
  form.set("source", url.split("/").pop()?.replace(/\.pdf$/, "") || "paper");
  const response = await fetch("/api/parse-paper", { method: "POST", body: form });
  const body = (await response.json()) as { ok: boolean; error?: string; questions?: ParsedQuestion[]; note?: string };
  if (!body.ok || !body.questions) throw new Error(body.error || "The PDF could not be read.");
  return { questions: body.questions, note: body.note || "" };
}
