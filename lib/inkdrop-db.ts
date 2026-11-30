import { scribeDb } from "./scribe-db";

export const INKDROP_BUCKET = "inkdrop";
export const ITEM_COLUMNS = "id, title, filename, size, status, created_at, kind, fit, pages, source_name";

// First free filename for the desired one, ignoring the row being renamed.
export async function uniqueFilename(desired: string, exceptId?: string): Promise<string> {
  const { data } = await scribeDb.from("inkdrop_items").select("id, filename");
  const taken = new Set((data ?? []).filter((r) => r.id !== exceptId).map((r) => r.filename));
  if (!taken.has(desired)) return desired;
  const m = desired.match(/^(.*)\.([^.]+)$/);
  const stem = m ? m[1] : desired;
  const ext = m ? m[2] : "epub";
  for (let i = 2; ; i++) {
    const candidate = `${stem}-${i}.${ext}`;
    if (!taken.has(candidate)) return candidate;
  }
}
