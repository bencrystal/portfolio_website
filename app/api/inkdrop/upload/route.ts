import { NextRequest, NextResponse } from "next/server";
import { scribeDb, validListToken } from "@/lib/scribe-db";
import { INKDROP_BUCKET as BUCKET } from "@/lib/inkdrop-db";
import { DIRECT_UPLOAD_DIR, MAX_DIRECT_UPLOAD_BYTES, UPLOAD_EXTS } from "@/lib/inkdrop-types";

export const runtime = "nodejs";

// An upload nobody came back to convert is dead after this long.
const STALE_MS = 6 * 60 * 60 * 1000;

// Uploads are named <ms timestamp>-<random>.<ext>; anything in the folder
// older than STALE_MS was abandoned mid-drop. Best effort: storage is the
// only thing at stake, so a failure here never blocks a new upload.
async function sweepAbandoned() {
  try {
    const { data } = await scribeDb.storage.from(BUCKET).list(DIRECT_UPLOAD_DIR, { limit: 100 });
    const cutoff = Date.now() - STALE_MS;
    const stale = (data ?? [])
      .filter((f) => {
        const ts = Number(f.name.match(/^(\d{13})-/)?.[1]);
        return Number.isFinite(ts) && ts < cutoff;
      })
      .map((f) => `${DIRECT_UPLOAD_DIR}/${f.name}`);
    if (stale.length) await scribeDb.storage.from(BUCKET).remove(stale);
  } catch {
    // ignore
  }
}

// POST /api/inkdrop/upload?token=  {"name": "...", "size": bytes}
// Vercel rejects request bodies over ~4.5 MB before route code runs, so a
// larger file cannot be posted to /api/inkdrop. The browser asks here for a
// one-time signed URL, sends the file straight to the storage bucket, then
// posts {"upload": path, "name": ...} to /api/inkdrop to convert it.
export async function POST(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const body = (await req.json().catch(() => null)) as { name?: unknown; size?: unknown } | null;
  const name = typeof body?.name === "string" ? body.name : "";
  const size = typeof body?.size === "number" ? body.size : 0;
  const ext = (name.match(/\.([^.]+)$/)?.[1] || "").toLowerCase();
  if (!UPLOAD_EXTS.includes(ext)) {
    return NextResponse.json({ error: `unsupported file type: .${ext || "?"}` }, { status: 400 });
  }
  if (size > MAX_DIRECT_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: `${name} is over the ${MAX_DIRECT_UPLOAD_BYTES / (1024 * 1024)} MB upload limit` },
      { status: 413 }
    );
  }

  await sweepAbandoned();

  const path = `${DIRECT_UPLOAD_DIR}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`;
  const { data, error } = await scribeDb.storage.from(BUCKET).createSignedUploadUrl(path);
  if (error || !data) {
    return NextResponse.json({ error: error?.message || "could not start the upload" }, { status: 500 });
  }
  return NextResponse.json({ path, url: data.signedUrl });
}
