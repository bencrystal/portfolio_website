import { NextRequest, NextResponse } from "next/server";
import { scribeDb, validListToken } from "@/lib/scribe-db";

export const runtime = "nodejs";
export const maxDuration = 60;

// GET /api/inkdrop/file/<id>?token= — proxies the file (EPUB, or XTC for
// sheet music) from Supabase Storage so the e-reader gets a plain 200 with
// Content-Length (no signed-URL hops).
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { data: item, error } = await scribeDb
    .from("inkdrop_items")
    .select("filename")
    .eq("id", params.id)
    .single();
  if (error || !item) return NextResponse.json({ error: "not found" }, { status: 404 });

  const { data: blob, error: dlErr } = await scribeDb.storage.from("inkdrop").download(item.filename);
  if (dlErr || !blob) return NextResponse.json({ error: "download failed" }, { status: 502 });

  const isXtc = /\.xtc$/i.test(item.filename);
  // Returned as a stream: the host caps buffered function responses at 4.5 MB
  // but not streamed ones, and a large book or a long score is bigger than
  // that. The reader copes with or without a Content-Length.
  return new Response(blob.stream(), {
    headers: {
      "Content-Type": isXtc ? "application/octet-stream" : "application/epub+zip",
      "Content-Length": String(blob.size),
      "Content-Disposition": `attachment; filename="${item.filename}"`,
    },
  });
}
