import { NextRequest, NextResponse } from "next/server";
import { scribeDb, validListToken } from "@/lib/scribe-db";
import { convert, resolveInput, sanitizeFilename, autoKind, contentTypeFor, inputExt, ConvertInput } from "@/lib/inkdrop-convert";
import { isKind, isSheetFit, DIRECT_UPLOAD_DIR, type Kind, type SheetFit } from "@/lib/inkdrop-types";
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

// Exactly the names /api/inkdrop/upload hands out, so this route can only be
// pointed at a waiting upload and never at a library file.
const UPLOAD_PATH = new RegExp(`^${DIRECT_UPLOAD_DIR}/\\d{13}-[a-z0-9]+\\.[a-z0-9]+$`);
// Originals above this are not kept: a few large PDFs would fill the storage
// plan, and all keeping one buys is changing its type later without a re-drop.
const MAX_KEPT_SOURCE_BYTES = 20 * 1024 * 1024;

function parseFit(v: unknown): SheetFit {
  return isSheetFit(v) ? v : "page";
}

// POST /api/inkdrop?token=
// multipart/form-data with "file" (+ optional "kind", "fit"), OR JSON
// {"url": "...", "kind"?: ...}, OR JSON {"upload": path, "name": ..., "kind"?,
// "fit"?} for a file already sent to storage via /api/inkdrop/upload. A link
// to a PDF or EPUB is treated as that file. kind "auto" or absent = decided from the input;
// a PDF is sheet music unless its text reads as prose (then article or book).
// The reply may carry a "note" about a conversion that worked with a caveat.
export async function POST(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let input: ConvertInput;
  let kindRaw: unknown;
  let fitRaw: unknown;
  // Storage path of a direct upload still waiting to be moved or removed.
  let uploadPath: string | null = null;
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
    const body = (await req.json().catch(() => null)) as
      | { url?: unknown; upload?: unknown; name?: unknown; kind?: unknown; fit?: unknown }
      | null;
    if (typeof body?.upload === "string") {
      if (!UPLOAD_PATH.test(body.upload)) {
        return NextResponse.json({ error: "invalid upload" }, { status: 400 });
      }
      const { data: blob, error: dlErr } = await scribeDb.storage.from(BUCKET).download(body.upload);
      if (dlErr || !blob) {
        return NextResponse.json({ error: "the uploaded file was not found; drop it again" }, { status: 400 });
      }
      uploadPath = body.upload;
      const name = typeof body.name === "string" && body.name ? body.name : body.upload.split("/").pop()!;
      input = { kind: "file", name, buf: Buffer.from(await blob.arrayBuffer()) };
      fitRaw = body.fit;
    } else if (typeof body?.url === "string" && /^https?:\/\//i.test(body.url)) {
      input = { kind: "url", url: body.url };
    } else {
      return NextResponse.json({ error: "missing or invalid url" }, { status: 400 });
    }
    kindRaw = body.kind;
  }
  const fit = parseFit(fitRaw);
  const store = scribeDb.storage.from(BUCKET);
  const discardUpload = async () => {
    if (uploadPath) await store.remove([uploadPath]);
    uploadPath = null;
  };

  let kind: Kind;
  let converted;
  try {
    // Fetch a link first: what it serves (page, PDF, EPUB) decides the rest.
    input = await resolveInput(input);
    kind = isKind(kindRaw) ? kindRaw : await autoKind(input);
    converted = await convert(input, kind, fit);
  } catch (e) {
    await discardUpload();
    return NextResponse.json({ error: `conversion failed: ${(e as Error).message}` }, { status: 422 });
  }
  const { title, data, ext, pages } = converted;
  let note = converted.note;

  const filename = await uniqueFilename(sanitizeFilename(title, ext));
  const { error: upErr } = await store.upload(filename, data, { contentType: contentTypeFor(ext) });
  if (upErr) {
    await discardUpload();
    return NextResponse.json({ error: upErr.message }, { status: 500 });
  }

  // Keep the original PDF so the kind or fit can be changed later without a
  // re-upload. Other sources are not kept; they re-convert the same way.
  let sourceName: string | null = null;
  if (input.kind === "file" && inputExt(input) === "pdf") {
    if (input.buf.length > MAX_KEPT_SOURCE_BYTES) {
      const kept = `The original PDF is over ${MAX_KEPT_SOURCE_BYTES / (1024 * 1024)} MB, so it was not kept: to change this item between sheet music and text later, drop the file again.`;
      note = note ? `${note} ${kept}` : kept;
    } else {
      sourceName = `src/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.pdf`;
      // A direct upload is already in the bucket: move it rather than send
      // the bytes a second time.
      const { error: srcErr } = uploadPath
        ? await store.move(uploadPath, sourceName)
        : await store.upload(sourceName, input.buf, { contentType: "application/pdf" });
      if (srcErr) sourceName = null;
      else uploadPath = null;
    }
  }
  await discardUpload();

  const { data: item, error: dbErr } = await scribeDb
    .from("inkdrop_items")
    .insert({ title, filename, size: data.length, kind, fit: kind === "sheet" ? fit : null, pages: pages ?? null, source_name: sourceName })
    .select(ITEM_COLUMNS)
    .single();
  if (dbErr) {
    await store.remove([filename, ...(sourceName ? [sourceName] : [])]);
    return NextResponse.json({ error: dbErr.message }, { status: 500 });
  }
  return NextResponse.json({ item, ...(note ? { note } : {}) });
}
