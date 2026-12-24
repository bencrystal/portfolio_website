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
export type AskMention = { id: string; text: string };
type Turn = {
  role: "user" | "assistant";
  content: string;
  actions?: AskAction[];
  mentions?: AskMention[];
  applied?: Set<number>;
  error?: boolean;
};

type Props = {
  open: boolean;
  onClose: () => void;
  // The list's fetch helper: path, method, body.
  call: (path: "todos" | "planner" | "ask", method: string, body?: unknown) => Promise<Response>;
  // Called after an action is applied so the list reloads.
  onApplied: () => void;
  // Jump the list to a task's row (its bucket view, scrolled and lit) so
  // it can be checked off right there.
  onLocate: (id: string) => void;
};

// Splits a line around every mention of a task's text (longest first so a
// task whose name contains another's is matched whole) and returns the
// mention's id for each matching piece.
function splitMentions(line: string, mentions: AskMention[]): { text: string; id: string | null }[] {
  const usable = mentions.filter((m) => m.text.trim().length > 0).sort((a, b) => b.text.length - a.text.length);
  if (usable.length === 0 || !line) return [{ text: line, id: null }];
  const escaped = usable.map((m) => m.text.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp("(" + escaped.join("|") + ")", "gi");
  const byLower = new Map(usable.map((m) => [m.text.trim().toLowerCase(), m.id]));
  return line
    .split(re)
    .filter((piece) => piece.length > 0)
    .map((piece) => ({ text: piece, id: byLower.get(piece.toLowerCase()) ?? null }));
}

const STARTERS = [
  "What errands can I do right now?",
  "What should I prioritize today?",
  "What has been sitting the longest?",
  "What needs attention this week?",
];

export default function AskPanel({ open, onClose, call, onApplied, onLocate }: Props) {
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
        stream: true,
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        setTurns((ts) => [...ts, { role: "assistant", content: data.error ?? "Something went wrong.", error: true }]);
        return;
      }
      // The answer arrives as one JSON object per line: pieces of text
      // while it is written, then the finished reply with its actions.
      const at = history.length; // index of the assistant turn being written
      const setLive = (turn: Turn) => setTurns((ts) => [...ts.slice(0, at), turn]);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let live = "";
      let finished = false;
      for (;;) {
        const { value, done } = await reader.read();
        buffer += decoder.decode(value ?? new Uint8Array(), { stream: !done });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const ev = JSON.parse(line);
          if (ev.type === "delta") {
            live += ev.text;
            setLive({ role: "assistant", content: live });
          } else if (ev.type === "done") {
            finished = true;
            setLive({
              role: "assistant",
              content: ev.answer || "(no answer)",
              actions: ev.actions ?? [],
              mentions: ev.mentions ?? [],
              applied: new Set(),
            });
          } else if (ev.type === "error") {
            finished = true;
            setLive({ role: "assistant", content: ev.error ?? "Something went wrong.", error: true });
          }
        }
        if (done) break;
      }
      if (!finished) setLive({ role: "assistant", content: "The answer was cut off. Try asking again.", error: true });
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

  function locate(id: string) {
    onLocate(id);
    // On a phone the panel covers the whole list, so it steps aside; on
    // desktop the list is beside it and the conversation stays put.
    if (typeof window !== "undefined" && !window.matchMedia("(min-width: 640px)").matches) onClose();
  }

  // Plain text with "- " bullets, as the agent is asked to write. Any task
  // quoted by name becomes a link to its row in the list.
  const renderLine = (line: string, mentions: AskMention[]) =>
    splitMentions(line, mentions).map((piece, k) =>
      piece.id ? (
        <button
          key={k}
          type="button"
          onClick={() => locate(piece.id!)}
          title="Show in list"
          className="rounded-sm text-left underline decoration-neutral-500 decoration-dotted underline-offset-[3px] transition-colors hover:bg-neutral-800 hover:text-white"
        >
          {piece.text}
        </button>
      ) : (
        <span key={k}>{piece.text}</span>
      )
    );
  const renderAnswer = (text: string, mentions: AskMention[] = []) => {
    const blocks = text.split(/\n{2,}/);
    return blocks.map((block, i) => {
      const lines = block.split("\n");
      if (lines.every((l) => /^\s*-\s+/.test(l))) {
        return (
          <ul key={i} className="my-1 list-disc space-y-0.5 pl-4">
            {lines.map((l, j) => (
              <li key={j}>{renderLine(l.replace(/^\s*-\s+/, ""), mentions)}</li>
            ))}
          </ul>
        );
      }
      return (
        <p key={i} className="my-1">
          {lines.map((l, j) => (
            <span key={j}>
              {j > 0 && <br />}
              {renderLine(l, mentions)}
            </span>
          ))}
        </p>
      );
    });
  };
  // Tasks the answer refers to without quoting them word for word still
  // get a way in: a small row of chips under the answer.
  const unlinked = (t: Turn) => {
    const lower = t.content.toLowerCase();
    return (t.mentions ?? []).filter((m) => !lower.includes(m.text.trim().toLowerCase()));
  };

  return (
    <>
      {/* No scrim: the panel stays open while the list is used beside it,
          and closes only from its own x, Escape, or a page reload. */}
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
                  {renderAnswer(t.content, t.mentions)}
                  {unlinked(t).length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {unlinked(t).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => locate(m.id)}
                          title="Show in list"
                          className="max-w-full truncate rounded-full border border-neutral-800 px-2 py-0.5 text-[11px] text-neutral-400 transition-colors hover:border-neutral-600 hover:text-neutral-200"
                        >
                          {m.text}
                        </button>
                      ))}
                    </div>
                  )}
                  {t.actions && t.actions.length > 0 && (
                    <div className="mt-2 flex flex-col gap-1.5">
                      {t.actions.map((a, ai) => {
                        const done = t.applied?.has(ai);
                        const key = `${ti}/${ai}`;
                        return (
                          <div key={ai} className="flex items-stretch gap-1">
                            <button
                              disabled={done || applying !== null}
                              onClick={() => apply(ti, ai, a)}
                              className={`flex flex-1 items-center gap-2 rounded-md border px-3 py-1.5 text-left text-xs transition-colors ${
                                done
                                  ? "border-neutral-800 text-neutral-500"
                                  : "border-neutral-700 text-neutral-200 hover:border-neutral-500 hover:bg-neutral-900"
                              } disabled:cursor-default`}
                            >
                              <span className="shrink-0 text-neutral-500">{done ? "✓" : applying === key ? "…" : "+"}</span>
                              <span className="flex-1">{a.label}</span>
                            </button>
                            {a.todo_id && (
                              <button
                                type="button"
                                onClick={() => locate(a.todo_id!)}
                                title="Show in list"
                                aria-label="Show in list"
                                className="shrink-0 rounded-md border border-neutral-800 px-2 text-xs text-neutral-500 transition-colors hover:border-neutral-600 hover:text-neutral-200"
                              >
                                ⌕
                              </button>
                            )}
                          </div>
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
