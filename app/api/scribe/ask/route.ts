import { NextRequest, NextResponse } from "next/server";
import { validListToken } from "@/lib/scribe-db";
import { AskMessage, OPTIONAL_KINDS, OptionalKind, askAgent } from "@/lib/scribe-ask";

export const dynamic = "force-dynamic";
// Reasoning over a few hundred tasks takes a moment; keep the function alive.
export const maxDuration = 60;

// POST { messages: [{ role, content }], allow?, voice?, stream? } -> { answer, actions, mentions }
// allow: optional abilities the client has switched on ("split", "reword",
// "delete"); voice: a short spoken-style answer for Siri.
// stream: true answers as newline-delimited JSON instead: any number of
// { type: "delta", text } lines while the answer is written, then one
// { type: "done", answer, actions, mentions } or { type: "error", error }.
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
  const allow = (Array.isArray(body?.allow) ? body.allow : []).filter((k: unknown): k is OptionalKind =>
    (OPTIONAL_KINDS as readonly unknown[]).includes(k)
  );
  const voice = body?.voice === true;

  if (body?.stream === true) {
    const enc = new TextEncoder();
    const lines = new ReadableStream<Uint8Array>({
      async start(controller) {
        const send = (o: unknown) => controller.enqueue(enc.encode(JSON.stringify(o) + "\n"));
        try {
          const reply = await askAgent(messages, { allow, voice, onAnswerDelta: (text) => send({ type: "delta", text }) });
          send({ type: "done", ...reply });
        } catch (e) {
          send({ type: "error", error: e instanceof Error ? e.message : String(e) });
        }
        controller.close();
      },
    });
    return new Response(lines, {
      headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" },
    });
  }

  try {
    return NextResponse.json(await askAgent(messages, { allow, voice }));
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 });
  }
}
