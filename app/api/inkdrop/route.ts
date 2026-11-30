import { NextRequest, NextResponse } from "next/server";
import { scribeDb, validListToken } from "@/lib/scribe-db";
import { convert, sanitizeFilename, guessKind, contentTypeFor, inputExt, ConvertInput } from "@/lib/inkdrop-convert";
import { isKind, isSheetFit, type Kind, type SheetFit } from "@/lib/inkdrop-types";
import { INKDROP_BUCKET as BUCKET, ITEM_COLUMNS, uniqueFilename } from "@/lib/inkdrop-db";

export const runtime = "nodejs";
export const maxDuration = 60;

// GET /api/inkdrop?token= -> flat item list; consumed by the e-reader's
// background sync, so keep it small and stable. `kind` picks the folder the
// device files the item into.
export async function GET(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { data, error } = await scribeDb
    .from("inkdrop_items")
    .select(ITEM_COLUMNS)
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ items: data });
}

function parseFit(v: unknown): SheetFit {
  return isSheetFit(v) ? v : "page";
}

// POST /api/inkdrop?token=
// multipart/form-data with "file" (+ optional "kind", "fit"), OR JSON
// {"url": "...", "kind"?: ...}. kind "auto" or absent = guess from the input.
export async function POST(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let input: ConvertInput;
  let kindRaw: unknown;
  let fitRaw: unknown;
  const contentType = req.headers.get("content-type") || "";
  if (contentType.includes("multipart/form-data")) {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "missing file" }, { status: 400 });
    }
    input = { kind: "file", name: file.name, buf: Buffer.from(await file.arrayBuffer()) };
    kindRaw = form.get("kind");
    fitRaw = form.get("fit");
  } else {
    const body = (await req.json().catch(() => null)) as { url?: string; kind?: string } | null;
    if (!body?.url || !/^https?:\/\//i.test(body.url)) {
      return NextResponse.json({ error: "missing or invalid url" }, { status: 400 });
    }
    input = { kind: "url", url: body.url };
    kindRaw = body.kind;
  }
  const kind: Kind = isKind(kindRaw) ? kindRaw : guessKind(input);
  const fit = parseFit(fitRaw);

  let converted;
  try {
    converted = await convert(input, kind, fit);
  } catch (e) {
    return NextResponse.json({ error: `conversion failed: ${(e as Error).message}` }, { status: 422 });
  }
  const { title, data, ext, pages } = converted;

  const filename = await uniqueFilename(sanitizeFilename(title, ext));
  const { error: upErr } = await scribeDb.storage.from(BUCKET).upload(filename, data, { contentType: contentTypeFor(ext) });
  if (upErr) return NextResponse.json({ error: upErr.message }, { status: 500 });

  // Keep the original PDF so the kind or fit can be changed later without a
  // re-upload. Other sources are not kept; they re-convert the same way.
  let sourceName: string | null = null;
  if (input.kind === "file" && inputExt(input) === "pdf") {
    sourceName = `src/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.pdf`;
    const { error: srcErr } = await scribeDb.storage
      .from(BUCKET)
      .upload(sourceName, input.buf, { contentType: "application/pdf" });
    if (srcErr) sourceName = null;
  }

  const { data: item, error: dbErr } = await scribeDb
    .from("inkdrop_items")
    .insert({ title, filename, size: data.length, kind, fit: kind === "sheet" ? fit : null, pages: pages ?? null, source_name: sourceName })
    .select(ITEM_COLUMNS)
    .single();
  if (dbErr) {
    await scribeDb.storage.from(BUCKET).remove([filename, ...(sourceName ? [sourceName] : [])]);
    return NextResponse.json({ error: dbErr.message }, { status: 500 });
  }
  return NextResponse.json({ item });
}
