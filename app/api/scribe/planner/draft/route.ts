import { NextRequest, NextResponse } from "next/server";
import { validListToken } from "@/lib/scribe-db";
import { applyDraft, createDraft, discardDraft, isYmd, latestPendingDraft, todayIn } from "@/lib/planner";

export const dynamic = "force-dynamic";
// Opus drafting a week can take a while; keep the function alive for it.
export const maxDuration = 60;

function unauthorized() {
  return NextResponse.json({ error: "unauthorized" }, { status: 401 });
}
function failed(e: unknown) {
  return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
}

// The approval gate. A draft never touches planner_slots until PATCH apply.

// GET -> { draft | null }   (latest pending draft)
export async function GET(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  try {
    return NextResponse.json({ draft: await latestPendingDraft() });
  } catch (e) {
    return failed(e);
  }
}

// POST { start? } -> { draft }   (asks the model for a new draft, replaces any pending one)
export async function POST(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const body = await req.json().catch(() => ({}));
  const start = isYmd(body?.start) ? body.start : todayIn();
  try {
    return NextResponse.json({ draft: await createDraft(start) });
  } catch (e) {
    return failed(e);
  }
}

// PATCH { id, action: "apply", slots, accepted } | { id, action: "discard" } -> { ok }
export async function PATCH(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { id, action, slots, accepted } = await req.json();
  if (!id) return NextResponse.json({ error: "missing id" }, { status: 400 });
  try {
    if (action === "apply") {
      await applyDraft(id, Array.isArray(slots) ? slots : [], Array.isArray(accepted) ? accepted : []);
    } else if (action === "discard") {
      await discardDraft(id);
    } else {
      return NextResponse.json({ error: "bad action" }, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    return failed(e);
  }
}
