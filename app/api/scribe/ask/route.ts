import { NextRequest, NextResponse } from "next/server";
import { validListToken } from "@/lib/scribe-db";
import { AskMessage, askAgent } from "@/lib/scribe-ask";

export const dynamic = "force-dynamic";
// Reasoning over a few hundred tasks takes a moment; keep the function alive.
export const maxDuration = 60;

// POST { messages: [{ role, content }] } -> { answer, actions }
// Same token as every other Scribe route: only the list's owner can ask.
export async function POST(req: NextRequest) {
  if (!validListToken(req.nextUrl.searchParams.get("token"))) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => ({}));
  const raw = Array.isArray(body?.messages) ? body.messages : [];
  const messages: AskMessage[] = [];
  for (const m of raw.slice(-20)) {
    if ((m?.role === "user" || m?.role === "assistant") && typeof m.content === "string" && m.content.trim()) {
      messages.push({ role: m.role, content: m.content.trim().slice(0, 4000) });
    }
  }
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "missing question" }, { status: 400 });
  }
  try {
    return NextResponse.json(await askAgent(messages));
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
  }
}
