import { NextRequest, NextResponse } from "next/server";
import { validListToken } from "@/lib/scribe-db";
import { addDays, carryForward, todayIn } from "@/lib/planner";

export const dynamic = "force-dynamic";

// Nightly (vercel.json): yesterday's unfinished slots roll into today's
// empty ones. Vercel calls with Authorization: Bearer <CRON_SECRET>; the
// list token also works for a manual run.
export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization");
  const viaCron = !!process.env.CRON_SECRET && auth === `Bearer ${process.env.CRON_SECRET}`;
  if (!viaCron && !validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const today = todayIn();
  try {
    const moved = await carryForward(addDays(today, -1), today);
    return NextResponse.json({ ok: true, today, moved });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
  }
}
