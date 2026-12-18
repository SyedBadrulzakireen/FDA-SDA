import { applyKey, parseKeyText, parsePaperText, type PaperPost } from "@/lib/parse-paper";
import { pdfToText } from "@/lib/pdf-text";

const allowedPdf = /^https:\/\/gurubhramma\.me\/papers\/files\/[a-z0-9-]+\.pdf$/;
const maxBytes = 25 * 1024 * 1024;

function blocked(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  return Boolean(site && site !== "same-origin" && site !== "none");
}

async function bytesFrom(file: File): Promise<Uint8Array> {
  if (file.size > maxBytes) throw new Error("That PDF is over 25 MB.");
  return new Uint8Array(await file.arrayBuffer());
}

export async function POST(request: Request) {
  if (blocked(request)) {
    return Response.json({ ok: false, error: "This upload has to come from the study page." }, { status: 403 });
  }

  const form = await request.formData();
  const post = form.get("post") === "sda" ? "sda" : "fda";
  const source = String(form.get("source") || "upload").replace(/[^a-z0-9-]/gi, "").slice(0, 40) || "upload";
  let paper: Uint8Array;
  const file = form.get("file");
  const url = String(form.get("url") || "");
  try {
    if (file instanceof File && file.size > 0) {
      paper = await bytesFrom(file);
    } else if (allowedPdf.test(url)) {
      const response = await fetch(url);
      if (!response.ok) throw new Error("The question paper could not be downloaded.");
      const buffer = new Uint8Array(await response.arrayBuffer());
      if (buffer.byteLength > maxBytes) throw new Error("That PDF is over 25 MB.");
      paper = buffer;
    } else {
      return Response.json(
        { ok: false, error: "Choose a PDF, or use one of the papers already listed." },
        { status: 400 },
      );
    }
    const text = await pdfToText(paper);
    let questions = parsePaperText(text, post as PaperPost, source);
    const keyFile = form.get("key");
    if (keyFile instanceof File && keyFile.size > 0) {
      const keyText = await pdfToText(await bytesFrom(keyFile));
      questions = applyKey(questions, parseKeyText(keyText));
    }
    if (questions.length === 0) {
      return Response.json({
        ok: false,
        error:
          "No four-option questions were found. The PDF needs selectable text, with choices marked (1) (2) (3) (4) or (A) (B) (C) (D).",
      });
    }
    const keyed = questions.filter((question) => question.answer).length;
    return Response.json({
      ok: true,
      questions,
      keyed,
      note:
        keyed > 0
          ? `${questions.length} questions added. ${keyed} have an answer from the key.`
          : `${questions.length} questions added under the syllabus. Upload the key PDF when you have it, and the next quiz will check those answers.`,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The PDF could not be read.";
    return Response.json({ ok: false, error: message }, { status: 400 });
  }
}
