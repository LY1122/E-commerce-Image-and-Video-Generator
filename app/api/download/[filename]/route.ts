import { NextRequest } from "next/server";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const PUBLIC_ROOT = path.join(process.cwd(), "public");

export async function GET(
  req: NextRequest,
  { params }: { params: { filename: string } },
) {
  const url = new URL(req.url);
  const relPathParam = url.searchParams.get("path") || "";

  const rel = safeNormalize(relPathParam);
  if (!rel) {
    return new Response("Bad path", { status: 400 });
  }

  const absPath = path.join(PUBLIC_ROOT, rel);

  if (!absPath.startsWith(PUBLIC_ROOT)) {
    return new Response("Forbidden", { status: 403 });
  }

  try {
    const s = await stat(absPath);
    if (!s.isFile()) {
      return new Response("Not a file", { status: 404 });
    }
  } catch {
    return new Response("Not found", { status: 404 });
  }

  const data = await readFile(absPath);
  const safeName = params.filename.replace(/[^\w.\-]/g, "_") || "video.mp4";
  const mime = guessMime(absPath);

  // Build a fresh ArrayBuffer view to satisfy Response typing across Node versions.
  const ab = new ArrayBuffer(data.byteLength);
  new Uint8Array(ab).set(data);
  return new Response(ab, {
    headers: {
      "Content-Type": mime,
      "Content-Disposition": `attachment; filename="${safeName}"`,
      "Cache-Control": "no-store",
    },
  });
}

function safeNormalize(p: string): string | null {
  if (!p) return null;
  const clean = p.replace(/^\/+/, "");
  if (clean.includes("..")) return null;
  if (!clean.startsWith("demo-assets/")) return null;
  return clean;
}

function guessMime(p: string): string {
  const ext = path.extname(p).toLowerCase();
  return (
    {
      ".mp4": "video/mp4",
      ".webm": "video/webm",
      ".mov": "video/quicktime",
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".webp": "image/webp",
    }[ext] ?? "application/octet-stream"
  );
}
