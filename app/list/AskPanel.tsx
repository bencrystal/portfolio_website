"use client";

import { useEffect, useRef, useState } from "react";

// The Ask panel: a side drawer on desktop, full screen on a phone. It holds a
// short conversation with the task agent and renders any proposed actions
// as buttons; nothing changes until one is tapped.

type SlotName = "morning" | "afternoon";
export type AskAction = {
  kind: "complete" | "move" | "schedule" | "add";
  label: string;
  todo_id: string | null;
  bucket_id: string | null;
  day: string | null;
  slot: SlotName | null;
  text: string | null;
};
type Turn = { role: "user" | "assistant"; content: string; actions?: AskAction[]; applied?: Set<number>; error?: boolean };

type Props = {
  open: boolean;
  onClose: () => void;
  // The list's fetch helper: path, method, body.
  call: (path: "todos" | "planner" | "ask", method: string, body?: unknown) => Promise<Response>;
  // Called after an action is applied so the list reloads.
  onApplied: () => void;
};

const STARTERS = [
  "What errands can I do right now?",
  "What should I prioritize today?",
  "What has been sitting the longest?",
  "What needs attention this week?",
];

export default function AskPanel({ open, onClose, call, onApplied }: Props) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [applying, setApplying] = useState<string | null>(null); // "turnIndex/actionIndex"
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns, busy]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    setInput("");
    const history = [...turns, { role: "user" as const, content }];
    setTurns(history);
    setBusy(true);
    try {
      const res = await call("ask", "POST", {
        messages: history.map((t) => ({ role: t.role, content: t.content })),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setTurns((ts) => [...ts, { role: "assistant", content: data.error ?? "Something went wrong.", error: true }]);
      } else {
        setTurns((ts) => [...ts, { role: "assistant", content: data.answer || "(no answer)", actions: data.actions ?? [], applied: new Set() }]);
      }
    } catch {
      setTurns((ts) => [...ts, { role: "assistant", content: "Could not reach the server.", error: true }]);
    } finally {
      setBusy(false);
    }
  }

  async function apply(ti: number, ai: number, a: AskAction) {
    const key = `${ti}/${ai}`;
    setApplying(key);
    let res: Response;
    switch (a.kind) {
      case "complete":
        res = await call("todos", "PATCH", { id: a.todo_id, done: true });
        break;
      case "move":
        res = await call("todos", "PATCH", { id: a.todo_id, bucket_id: a.bucket_id });
        break;
      case "schedule":
        res = await call("planner", "PUT", { day: a.day, slot: a.slot, todo_id: a.todo_id });
        break;
      case "add": {
        res = await call("todos", "POST", { text: a.text, bucket_id: a.bucket_id });
        if (res.ok && a.day && a.slot) {
          const created = (await res.json().catch(() => ({}))) as { todo?: { id: string } };
          if (created.todo?.id) await call("planner", "PUT", { day: a.day, slot: a.slot, todo_id: created.todo.id });
        }
        break;
      }
    }
    setApplying(null);
    if (res.ok) {
      setTurns((ts) =>
        ts.map((t, i) => {
          if (i !== ti) return t;
          const applied = new Set(t.applied);
          applied.add(ai);
          return { ...t, applied };
        })
      );
      onApplied();
    }
  }

  // Plain text with "- " bullets, as the agent is asked to write.
  const renderAnswer = (text: string) => {
    const blocks = text.split(/\n{2,}/);
    return blocks.map((block, i) => {
      const lines = block.split("\n");
      if (lines.every((l) => /^\s*-\s+/.test(l))) {
        return (
          <ul key={i} className="my-1 list-disc space-y-0.5 pl-4">
            {lines.map((l, j) => (
              <li key={j}>{l.replace(/^\s*-\s+/, "")}</li>
            ))}
          </ul>
        );
      }
      return (
        <p key={i} className="my-1">
          {lines.map((l, j) => (
            <span key={j}>
              {j > 0 && <br />}
              {l}
            </span>
          ))}
        </p>
      );
    });
  };

  return (
    <>
      {/* Desktop: a soft scrim so the list reads as behind the panel. */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 hidden bg-black/30 transition-opacity duration-300 sm:block ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        aria-hidden={!open}
        className={`fixed inset-0 z-40 flex flex-col border-neutral-800 bg-neutral-950 text-neutral-100 shadow-2xl transition-transform duration-300 ease-out sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[420px] sm:border-l ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center gap-2 border-b border-neutral-800 px-4 py-3">
          <span className="text-sm font-semibold">Ask</span>
          <span className="text-xs text-neutral-500">about your tasks</span>
          {turns.length > 0 && (
            <button onClick={() => setTurns([])} className="ml-auto text-xs text-neutral-500 transition-colors hover:text-neutral-300">
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className={`${turns.length > 0 ? "" : "ml-auto"} rounded px-2 py-0.5 text-neutral-500 transition-colors hover:text-neutral-200`}
            aria-label="Close"
          >
            x
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-3 text-sm">
          {turns.length === 0 && (
            <div className="mt-2 space-y-2">
              <p className="text-xs text-neutral-500">
                Reads your open tasks, lists, goals and this week&apos;s plan. Private lists stay out. It can suggest changes, which only
                happen when you tap them.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-neutral-800 px-2.5 py-1 text-xs text-neutral-400 transition-colors hover:border-neutral-600 hover:text-neutral-200"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {turns.map((t, ti) => (
            <div key={ti} className={`my-2 animate-appear ${t.role === "user" ? "flex justify-end" : ""}`}>
              {t.role === "user" ? (
                <div className="max-w-[85%] rounded-xl rounded-br-sm bg-neutral-800 px-3 py-2 text-neutral-100">{t.content}</div>
              ) : (
                <div className={`max-w-full ${t.error ? "text-red-300" : "text-neutral-200"}`}>
                  {renderAnswer(t.content)}
                  {t.actions && t.actions.length > 0 && (
                    <div className="mt-2 flex flex-col gap-1.5">
                      {t.actions.map((a, ai) => {
                        const done = t.applied?.has(ai);
                        const key = `${ti}/${ai}`;
                        return (
                          <button
                            key={ai}
                            disabled={done || applying !== null}
                            onClick={() => apply(ti, ai, a)}
                            className={`flex items-center gap-2 rounded-md border px-3 py-1.5 text-left text-xs transition-colors ${
                              done
                                ? "border-neutral-800 text-neutral-500"
                                : "border-neutral-700 text-neutral-200 hover:border-neutral-500 hover:bg-neutral-900"
                            } disabled:cursor-default`}
                          >
                            <span className="shrink-0 text-neutral-500">{done ? "✓" : applying === key ? "…" : "+"}</span>
                            <span className="flex-1">{a.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
          {busy && (
            <div className="my-2 flex items-center gap-1.5 text-neutral-500 animate-appear">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-500 [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-500 [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-500" />
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="border-t border-neutral-800 p-3"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 0.75rem)" }}
        >
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="Ask about your tasks"
              className="max-h-32 min-h-[2.5rem] flex-1 resize-none rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm outline-none transition-colors placeholder:text-neutral-500 focus:border-neutral-400"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="rounded-md bg-neutral-700 px-3 py-2 text-sm text-neutral-100 transition-colors hover:bg-neutral-600 disabled:opacity-40"
            >
              Send
            </button>
          </div>
        </form>
      </aside>
    </>
  );
}
