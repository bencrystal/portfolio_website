import { NextRequest, NextResponse } from "next/server";
import { validListToken } from "@/lib/scribe-db";
import { createDraft, todayIn } from "@/lib/planner";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Weekly (vercel.json, Sunday morning): draft the next 7 days so the
// planning page opens pre-filled. Nothing is applied without approval.
export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  const viaCron = !!process.env.CRON_SECRET && auth === `Bearer ${process.env.CRON_SECRET}`;
  if (!viaCron && !validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const draft = await createDraft(todayIn());
    return NextResponse.json({ ok: true, id: draft.id, slots: draft.payload.slots.length });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
  }
}
