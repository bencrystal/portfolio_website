import { NextRequest, NextResponse } from "next/server";
import { scribeDb, validListToken } from "@/lib/scribe-db";
import { listGoals } from "@/lib/planner";

export const dynamic = "force-dynamic";

function unauthorized() {
  return NextResponse.json({ error: "unauthorized" }, { status: 401 });
}

// A short list of what the week should move toward. The AI draft reads it;
// a goal's bucket (optional) is where accepted suggestions get filed.

// GET -> { goals }
export async function GET(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  try {
    return NextResponse.json({ goals: await listGoals() });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
  }
}

// POST { text, bucket_id? } -> { goal }
export async function POST(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { text, bucket_id } = await req.json();
  if (!text?.trim()) return NextResponse.json({ error: "missing text" }, { status: 400 });
  const { data, error } = await scribeDb
    .from("planner_goals")
    .insert({ text: text.trim(), bucket_id: bucket_id ?? null, position: Date.now() / 1000 })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ goal: data });
}

// PATCH { id, text?, bucket_id?, position?, archived? } -> { goal }
export async function PATCH(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { id, ...fields } = await req.json();
  const updates: Record<string, unknown> = {};
  if (typeof fields.text === "string" && fields.text.trim()) updates.text = fields.text.trim();
  if ("bucket_id" in fields) updates.bucket_id = fields.bucket_id ?? null;
  if (typeof fields.position === "number") updates.position = fields.position;
  if (typeof fields.archived === "boolean") updates.archived_at = fields.archived ? new Date().toISOString() : null;
  if (!id || Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "missing id or fields" }, { status: 400 });
  }
  const { data, error } = await scribeDb.from("planner_goals").update(updates).eq("id", id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ goal: data });
}

// DELETE { id } -> { ok }
export async function DELETE(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "missing id" }, { status: 400 });
  const { error } = await scribeDb.from("planner_goals").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
