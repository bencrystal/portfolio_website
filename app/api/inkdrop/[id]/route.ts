import { NextRequest, NextResponse } from "next/server";
import { scribeDb, validListToken } from "@/lib/scribe-db";
import { convert, convertSheet, contentTypeFor, sanitizeFilename } from "@/lib/inkdrop-convert";
import { isKind, isSheetFit, type SheetFit } from "@/lib/inkdrop-types";
import { INKDROP_BUCKET as BUCKET, ITEM_COLUMNS, uniqueFilename } from "@/lib/inkdrop-db";

export const runtime = "nodejs";
export const maxDuration = 60;

async function loadItem(id: string) {
  const { data, error } = await scribeDb.from("inkdrop_items").select(ITEM_COLUMNS).eq("id", id).single();
  return error || !data ? null : data;
}

// PATCH /api/inkdrop/<id>?token=  {kind?, fit?}
// A kind change alone re-labels the item (the device files future downloads
// by it; an already-downloaded copy stays where it is). Anything that changes
// the rendering (sheet fit, or switching to/from sheet) re-converts from the
// kept PDF and replaces the file; the device re-downloads it because the size
// changed.
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const item = await loadItem(params.id);
  if (!item) return NextResponse.json({ error: "not found" }, { status: 404 });

  const body = (await req.json().catch(() => null)) as { kind?: unknown; fit?: unknown } | null;
  const kind = isKind(body?.kind) ? body!.kind : item.kind;
  const fit: SheetFit = isSheetFit(body?.fit) ? body!.fit : ((item.fit as SheetFit | null) ?? "page");

  const wasSheet = item.kind === "sheet";
  const isSheet = kind === "sheet";
  const needsRender = isSheet !== wasSheet || (isSheet && fit !== (item.fit ?? "page"));

  if (!needsRender) {
    const { data, error } = await scribeDb
      .from("inkdrop_items")
      .update({ kind })
      .eq("id", params.id)
      .select(ITEM_COLUMNS)
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ item: data });
  }

  if (!item.source_name) {
    return NextResponse.json({ error: "the original PDF was not kept for this item; drop it again" }, { status: 409 });
  }
  const { data: src, error: srcErr } = await scribeDb.storage.from(BUCKET).download(item.source_name);
  if (srcErr || !src) return NextResponse.json({ error: "could not load the original PDF" }, { status: 502 });
  const pdf = Buffer.from(await src.arrayBuffer());

  let converted;
  try {
    converted = isSheet
      ? await convertSheet(pdf, item.title.replace(/^\[PDF\] /, ""), fit)
      : await convert({ kind: "file", name: `${item.title}.pdf`, buf: pdf }, kind);
  } catch (e) {
    return NextResponse.json({ error: `conversion failed: ${(e as Error).message}` }, { status: 422 });
  }

  const stem = item.filename.replace(/\.[^.]+$/, "");
  const filename = await uniqueFilename(sanitizeFilename(stem, converted.ext), params.id);
  if (filename !== item.filename) await scribeDb.storage.from(BUCKET).remove([item.filename]);
  const { error: upErr } = await scribeDb.storage
    .from(BUCKET)
    .upload(filename, converted.data, { contentType: contentTypeFor(converted.ext), upsert: true });
  if (upErr) return NextResponse.json({ error: upErr.message }, { status: 500 });

  const { data, error } = await scribeDb
    .from("inkdrop_items")
    .update({
      kind,
      fit: isSheet ? fit : null,
      filename,
      size: converted.data.length,
      pages: converted.pages ?? null,
      title: converted.title,
    })
    .eq("id", params.id)
    .select(ITEM_COLUMNS)
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ item: data, ...(converted.note ? { note: converted.note } : {}) });
}

// DELETE /api/inkdrop/<id>?token=
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const item = await loadItem(params.id);
  if (!item) return NextResponse.json({ error: "not found" }, { status: 404 });

  await scribeDb.storage.from(BUCKET).remove([item.filename, ...(item.source_name ? [item.source_name] : [])]);
  const { error: delErr } = await scribeDb.from("inkdrop_items").delete().eq("id", params.id);
  if (delErr) return NextResponse.json({ error: delErr.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
