import { NextRequest, NextResponse } from "next/server";
import { scribeDb, validListToken } from "@/lib/scribe-db";
import { xtcPageToPng } from "@/lib/inkdrop-xtc";

export const runtime = "nodejs";
export const maxDuration = 30;

// GET /api/inkdrop/preview/<id>?token=&page=N -> PNG of one rendered sheet
// music screen (0-based page), exactly the pixels the device will show.
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const page = Math.max(0, parseInt(req.nextUrl.searchParams.get("page") || "0", 10) || 0);
  const { data: item, error } = await scribeDb
    .from("inkdrop_items")
    .select("filename, size")
    .eq("id", params.id)
    .single();
  if (error || !item) return NextResponse.json({ error: "not found" }, { status: 404 });
  if (!/\.xtc$/i.test(item.filename)) return NextResponse.json({ error: "no preview for this kind" }, { status: 404 });

  const { data: blob, error: dlErr } = await scribeDb.storage.from("inkdrop").download(item.filename);
  if (dlErr || !blob) return NextResponse.json({ error: "download failed" }, { status: 502 });
  try {
    const { png, pageCount } = xtcPageToPng(Buffer.from(await blob.arrayBuffer()), page);
    return new Response(png, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "private, max-age=300",
        "X-Page-Count": String(pageCount),
      },
    });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
