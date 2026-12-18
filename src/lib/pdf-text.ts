import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const exec = promisify(execFile);

async function withPoppler(data: Uint8Array): Promise<string | null> {
  const dir = await mkdtemp(join(tmpdir(), "qp-"));
  const file = join(dir, "paper.pdf");
  try {
    await writeFile(file, data);
    const { stdout } = await exec("pdftotext", ["-layout", file, "-"], {
      maxBuffer: 24 * 1024 * 1024,
    });
    return stdout.trim().length > 200 ? stdout : null;
  } catch {
    return null;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

export async function pdfToText(data: Uint8Array): Promise<string> {
  const poppler = await withPoppler(data);
  if (poppler) return poppler;
  const { extractText, getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(data);
  const { text } = await extractText(pdf, { mergePages: false });
  const pages = Array.isArray(text) ? text : [String(text)];
  return pages.map((page) => String(page)).join("\f");
}
