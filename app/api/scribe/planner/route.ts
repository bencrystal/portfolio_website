import { NextRequest, NextResponse } from "next/server";
import { validListToken } from "@/lib/scribe-db";
import {
  PLANNER_DAYS,
  PLANNER_TZ,
  clearSlot,
  getWeek,
  isSlotName,
  isYmd,
  moveSlot,
  setSlot,
  setSlotDone,
  todayIn,
  utcOffsetMinutes,
} from "@/lib/planner";

export const dynamic = "force-dynamic";

function unauthorized() {
  return NextResponse.json({ error: "unauthorized" }, { status: 401 });
}
function failed(e: unknown) {
  return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
}

// All methods require ?token=<LIST_TOKEN>. The X4 and the web page share this route.

// GET ?from=YYYY-MM-DD (default today) &days=7
//   -> { today, tz, utc_offset_minutes, now, days: [{ date, weekday, label, morning, afternoon }] }
export async function GET(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const today = todayIn();
  const fromParam = req.nextUrl.searchParams.get("from");
  const from = isYmd(fromParam) ? fromParam : today;
  const days = Math.min(14, Math.max(1, Number(req.nextUrl.searchParams.get("days") ?? PLANNER_DAYS) || PLANNER_DAYS));
  try {
    const week = await getWeek(from, days);
    return NextResponse.json({
      today,
      tz: PLANNER_TZ,
      utc_offset_minutes: utcOffsetMinutes(),
      now: Math.floor(Date.now() / 1000),
      days: week,
    });
  } catch (e) {
    return failed(e);
  }
}

// PUT { day, slot, todo_id? | text? } -> { slot }   (fills or replaces a slot)
export async function PUT(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { day, slot, todo_id, text } = await req.json();
  if (!isYmd(day) || !isSlotName(slot)) return NextResponse.json({ error: "bad day or slot" }, { status: 400 });
  try {
    const row = await setSlot(day, slot, { todo_id, text }, "manual");
    return NextResponse.json({ slot: row });
  } catch (e) {
    return failed(e);
  }
}

// POST { action: "move", id, day, slot } -> { ok }
//   Moves a filled slot; if the target is filled the two swap.
export async function POST(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { action, id, day, slot } = await req.json();
  if (action !== "move") return NextResponse.json({ error: "bad action" }, { status: 400 });
  if (!id || !isYmd(day) || !isSlotName(slot)) return NextResponse.json({ error: "bad id, day or slot" }, { status: 400 });
  try {
    await moveSlot(id, day, slot);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return failed(e);
  }
}

// PATCH { id, done } -> { ok }   (completes the linked todo too)
export async function PATCH(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { id, done } = await req.json();
  if (!id || typeof done !== "boolean") return NextResponse.json({ error: "missing id or done" }, { status: 400 });
  try {
    await setSlotDone(id, done);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return failed(e);
  }
}

// DELETE { id } -> { ok }   (empties the slot; the todo itself is untouched)
export async function DELETE(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) return unauthorized();
  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "missing id" }, { status: 400 });
  try {
    await clearSlot(id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return failed(e);
  }
}
