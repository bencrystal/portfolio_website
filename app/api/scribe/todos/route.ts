import { NextRequest, NextResponse } from "next/server";
import { scribeDb, validListToken } from "@/lib/scribe-db";
import { routeCapture } from "@/lib/scribe-routing";
import { activeBuckets, allBuckets, publicBucket } from "@/lib/scribe-buckets";
import { maybeCreateCalendarEvent, scheduleFallback } from "@/lib/scribe-calendar";

function unauthorized() {
  return NextResponse.json({ error: "unauthorized" }, { status: 401 });
}

// New items get position = seconds since epoch, so higher position = newer.
// Reordering assigns fractional positions between neighbors.
function nowPosition() {
  return Date.now() / 1000;
}

// All methods require ?token=<LIST_TOKEN>

// Lifetime counts for the Settings stats table. Reads every row ever
// captured, deleted ones included, a page at a time (PostgREST caps a
// single response at 1000 rows).
async function stats() {
  type Row = { bucket_id: string | null; done: boolean; deleted_at: string | null; created_at: string; done_at?: string | null };
  const rows: Row[] = [];
  for (let from = 0; ; from += 1000) {
    // * rather than naming done_at, so a database that has not run the
    // done_at migration still answers (the 7 and 30 day counts read 0).
    const { data, error } = await scribeDb
      .from("todos")
      .select("*")
      .order("created_at", { ascending: true })
      .order("id", { ascending: true })
      .range(from, from + 999);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    rows.push(...(data as Row[]));
    if (data.length < 1000) break;
  }
  const bucketsRes = await allBuckets();
  if (bucketsRes.error || !bucketsRes.data) {
    return NextResponse.json({ error: bucketsRes.error?.message ?? "buckets failed" }, { status: 500 });
  }

  const blank = () => ({ captured: 0, completed: 0, open: 0, dropped: 0 });
  const overall = { ...blank(), completed_7d: 0, completed_30d: 0, since: rows[0]?.created_at ?? null };
  const per = new Map<string | null, ReturnType<typeof blank>>();
  const known = new Set(bucketsRes.data.map((b) => b.id));
  const now = Date.now();
  for (const r of rows) {
    // Tasks whose bucket was deleted count with Unsorted.
    const key = r.bucket_id && known.has(r.bucket_id) ? r.bucket_id : null;
    const s = per.get(key) ?? blank();
    per.set(key, s);
    // Completed wins over deleted: a task checked off and later cleared
    // out still counts as done. Dropped = deleted without being done.
    const kind = r.done ? "completed" : r.deleted_at ? "dropped" : "open";
    for (const t of [s, overall]) {
      t.captured++;
      t[kind]++;
    }
    if (r.done && r.done_at) {
      const age = now - new Date(r.done_at).getTime();
      if (age <= 7 * 86_400_000) overall.completed_7d++;
      if (age <= 30 * 86_400_000) overall.completed_30d++;
    }
  }
  const buckets = [
    ...bucketsRes.data.map((b) => ({ bucket_id: b.id as string | null, name: b.name, archived: b.archived })),
    { bucket_id: null, name: "Unsorted", archived: false },
  ]
    .map((b) => ({ ...b, ...(per.get(b.bucket_id) ?? blank()) }))
    .filter((b) => b.captured > 0)
    .sort((a, b) => b.completed - a.completed || b.captured - a.captured);
  return NextResponse.json({ overall, buckets });
}

// GET            -> { todos, buckets } (non-deleted todos)
// GET ?deleted=1 -> { todos } (deleted in the last 30 days, newest first)
// GET ?stats=1   -> { overall, buckets } (lifetime counts)
export async function GET(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();

  if (req.nextUrl.searchParams.get("stats") === "1") return stats();

  if (req.nextUrl.searchParams.get("deleted") === "1") {
    // Deleted tasks are never purged. After 30 days they stop being
    // listed (and so restorable) anywhere, but the rows stay for stats.
    const cutoff = new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString();
    const { data, error } = await scribeDb
      .from("todos")
      .select("id, created_at, text, done, bucket_id, event_url, position, deleted_at")
      .not("deleted_at", "is", null)
      .gte("deleted_at", cutoff)
      .order("deleted_at", { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ todos: data });
  }

  const [todosRes, bucketsRes] = await Promise.all([
    scribeDb
      .from("todos")
      .select("id, created_at, text, done, bucket_id, event_url, position, all_position")
      .is("deleted_at", null)
      .order("position", { ascending: false }),
    allBuckets(),
  ]);
  if (todosRes.error) return NextResponse.json({ error: todosRes.error.message }, { status: 500 });
  if (bucketsRes.error || !bucketsRes.data) {
    return NextResponse.json({ error: bucketsRes.error?.message ?? "buckets failed" }, { status: 500 });
  }
  // Archived buckets and their todos leave the payload entirely, so the
  // iOS app, watch, widgets, and X4 drop them with no changes of their
  // own. The web Settings panel gets the archived list for restoring.
  const archived = bucketsRes.data.filter((b) => b.archived);
  const archivedIds = new Set(archived.map((b) => b.id));
  const todos = todosRes.data.filter((t) => !t.bucket_id || !archivedIds.has(t.bucket_id));
  return NextResponse.json({
    todos,
    buckets: bucketsRes.data.filter((b) => !b.archived).map(publicBucket),
    archived: archived.map(publicBucket),
  });
}

export async function POST(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { text, bucket_id } = await req.json();
  if (!text?.trim()) return NextResponse.json({ error: "missing text" }, { status: 400 });
  // Unsorted adds (voice or typed, any client) run through keyword routing;
  // adds made from inside a bucket keep their explicit bucket.
  let finalText = text.trim();
  let finalBucket: string | null = bucket_id ?? null;
  const routable = await activeBuckets();
  if (!finalBucket) {
    ({ text: finalText, bucketId: finalBucket } = routeCapture(finalText, routable ?? []));
    // Still unsorted but carrying a clock time: file it as an event.
    finalBucket = scheduleFallback(finalText, finalBucket, routable ?? []);
  }
  // Anything landing in the calendar bucket (routed or added there
  // directly) also becomes a Google Calendar event the todo links to.
  const eventUrl = await maybeCreateCalendarEvent(finalText, finalBucket, routable ?? []);
  const { data, error } = await scribeDb
    .from("todos")
    .insert({ text: finalText, bucket_id: finalBucket, event_url: eventUrl, position: nowPosition(), all_position: nowPosition() })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ todo: data });
}

// PATCH { id, done? , text?, bucket_id? (uuid or null), position?, restore? }
export async function PATCH(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { id, ...fields } = await req.json();
  const updates: Record<string, unknown> = {};
  if (typeof fields.done === "boolean") updates.done = fields.done;
  if (typeof fields.text === "string" && fields.text.trim()) updates.text = fields.text.trim();
  if ("bucket_id" in fields) updates.bucket_id = fields.bucket_id ?? null;
  if (typeof fields.position === "number") updates.position = fields.position;
  if (typeof fields.all_position === "number") updates.all_position = fields.all_position;
  if (fields.restore === true) updates.deleted_at = null;
  if (!id || Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "missing id or fields" }, { status: 400 });
  }
  const { data, error } = await scribeDb.from("todos").update(updates).eq("id", id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ todo: data });
}

// DELETE is a soft delete: restorable for 30 days via PATCH restore, then
// archived (kept for stats, listed nowhere).
export async function DELETE(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "missing id" }, { status: 400 });
  const { error } = await scribeDb
    .from("todos")
    .update({ deleted_at: new Date().toISOString() })
    .eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
