"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { StudyApp } from "@/components/study-app";

const storageKey = "kea-visitor";

type Visitor = { name: string; email: string };

function readVisitor(): Visitor | null {
  const raw = sessionStorage.getItem(storageKey);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Visitor;
    if (!parsed.name || !parsed.email.endsWith("@gmail.com")) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function VisitGate() {
  const [ready, setReady] = useState(false);
  const [visitor, setVisitor] = useState<Visitor | null>(null);

  useEffect(() => {
    setVisitor(readVisitor());
    setReady(true);
  }, []);

  function signOut() {
    sessionStorage.removeItem(storageKey);
    setVisitor(null);
  }

  if (!ready) {
    return <p className="px-4 py-10 text-sm text-stone-600">Opening the study desk…</p>;
  }

  if (!visitor) {
    return (
      <AskVisitor
        onSubmit={(next) => {
          sessionStorage.setItem(storageKey, JSON.stringify(next));
          setVisitor(next);
        }}
      />
    );
  }

  return <StudyApp visitor={visitor} onSignOut={signOut} />;
}

function AskVisitor({ onSubmit }: { onSubmit: (visitor: Visitor) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    if (trimmedName.length < 2) {
      setError("Enter the name you want on this visit.");
      return;
    }
    if (!trimmedEmail.endsWith("@gmail.com") || !trimmedEmail.includes("@")) {
      setError("Use a Gmail address, ending in @gmail.com.");
      return;
    }
    setError("");
    onSubmit({ name: trimmedName, email: trimmedEmail });
  }

  return (
    <main className="mx-auto flex min-h-full w-full max-w-md flex-col justify-center px-4 py-16">
      <p className="text-xs font-semibold tracking-[0.16em] text-emerald-800 uppercase">
        Karnataka Examination Authority
      </p>
      <h1 className="mt-2 font-serif text-3xl">Who is studying?</h1>
      <p className="mt-2 text-sm text-stone-600">
        Each new visit asks for your name and Gmail address before FDA or SDA opens.
      </p>
      <form className="mt-6 space-y-4" onSubmit={submit}>
        <label className="block text-sm font-medium">
          Name
          <input
            className="mt-1 w-full rounded-xl border bg-white px-3 py-2"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label className="block text-sm font-medium">
          Gmail address
          <input
            className="mt-1 w-full rounded-xl border bg-white px-3 py-2"
            autoComplete="email"
            inputMode="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <Button type="submit">Continue</Button>
      </form>
    </main>
  );
}
