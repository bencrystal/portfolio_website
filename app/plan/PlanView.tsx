"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// bencrystal.me/plan: a rolling week of Morning and Afternoon slots fed from
// the Scribe pool. On desktop the pool sits beside the week and tasks drag
// straight into slots (a filled slot dragged onto another swaps them). On a
// phone, tapping an empty slot opens a picker. Every change shows at once
// and rolls back only if the server refuses it; most changes offer Undo.
// An AI draft previews in place and is only written when applied.

type SlotName = "morning" | "afternoon";
const SLOTS: SlotName[] = ["morning", "afternoon"];
const SLOT_LABEL: Record<SlotName, string> = { morning: "Morning", afternoon: "Afternoon" };

type Slot = { id: string; text: string; done: boolean; todo_id: string | null; source: string };
type Day = { date: string; weekday: string; label: string; morning: Slot | null; afternoon: Slot | null };
type Todo = { id: string; text: string; done: boolean; bucket_id: string | null; position: number };
type Bucket = { id: string; name: string; hidden?: boolean; quiet?: boolean; color?: string | null };
type Goal = { id: string; text: string; bucket_id: string | null; position: number };
type DraftSlot = { day: string; slot: SlotName; todo_id: string; reason: string };
type DraftSuggestion = { text: string; reason: string; goal_id: string | null; day: string | null; slot: SlotName | null };
type Draft = {
  id: string;
  created_at: string;
  payload: { start: string; days: number; slots: DraftSlot[]; suggestions: DraftSuggestion[]; pool_size: number };
};
type SlotValue = { todo_id?: string; text?: string };
type Toast = { key: number; message: string; undo?: () => void | Promise<void>; tone: "info" | "error" };

const PALETTE = ["#3b82f6", "#22c55e", "#f97316", "#ec4899", "#a855f7", "#14b8a6", "#6366f1", "#ef4444"];
function legacyColor(id: string) {
  let h = 5381;
  for (let i = 0; i < id.length; i++) h = ((h << 5) + h + id.charCodeAt(i)) >>> 0;
  return PALETTE[h % PALETTE.length];
}

let tmpCounter = 0;
const tmpId = () => `tmp-${Date.now()}-${tmpCounter++}`;

export default function PlanView({ token }: { token: string }) {
  const [days, setDays] = useState<Day[] | null>(null);
  const [today, setToday] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [buckets, setBuckets] = useState<Bucket[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [draftSlots, setDraftSlots] = useState<DraftSlot[]>([]);
  const [accepted, setAccepted] = useState<Set<number>>(new Set());
  const [fatal, setFatal] = useState<string | null>(null);
  const [drafting, setDrafting] = useState(false);
  const [applying, setApplying] = useState(false);
  const [picker, setPicker] = useState<{ day: string; slot: SlotName } | null>(null);
  const [query, setQuery] = useState("");
  const [poolQuery, setPoolQuery] = useState("");
  const [poolBucket, setPoolBucket] = useState<string>("all");
  const [goalsOpen, setGoalsOpen] = useState(false);
  const [suggestionsOpen, setSuggestionsOpen] = useState(true);
  const [newGoal, setNewGoal] = useState("");
  // Drag state: what is being dragged and which slot it is over.
  const [dragPayload, setDragPayload] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<string | null>(null); // "day/slot"
  const [toast, setToast] = useState<Toast | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  // The latest week state, for undo closures and optimistic edits.
  const daysRef = useRef<Day[] | null>(null);
  daysRef.current = days;

  const q = `?token=${encodeURIComponent(token)}`;
  const api = useCallback(
    async (path: string, method = "GET", body?: unknown) => {
      const res = await fetch(`/api/scribe${path}${q}`, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      if (res.status === 401) setFatal("Invalid token.");
      return res;
    },
    [q]
  );

  const loadWeek = useCallback(async () => {
    const res = await api("/planner");
    if (!res.ok) return;
    const data = await res.json();
    setDays(data.days);
    setToday(data.today);
  }, [api]);

  const loadPool = useCallback(async () => {
    const res = await api("/todos");
    if (!res.ok) return;
    const data = await res.json();
    setTodos((data.todos as Todo[]).filter((t) => !t.done));
    setBuckets(data.buckets);
  }, [api]);

  const loadGoals = useCallback(async () => {
    const res = await api("/planner/goals");
    if (res.ok) setGoals((await res.json()).goals);
  }, [api]);

  const loadDraft = useCallback(async () => {
    const res = await api("/planner/draft");
    if (!res.ok) return;
    const d = (await res.json()).draft as Draft | null;
    setDraft(d);
    setDraftSlots(d?.payload.slots ?? []);
    setAccepted(new Set());
  }, [api]);

  useEffect(() => {
    Promise.all([loadWeek(), loadPool(), loadGoals(), loadDraft()]).catch(() => setFatal("Could not load."));
  }, [loadWeek, loadPool, loadGoals, loadDraft]);

  // ---- toast ----

  function showToast(message: string, undo?: Toast["undo"], tone: Toast["tone"] = "info") {
    toastTimers.current.forEach(clearTimeout);
    const key = Date.now();
    setToast({ key, message, undo, tone });
    setToastVisible(true);
    toastTimers.current = [
      setTimeout(() => setToastVisible(false), 8000),
      setTimeout(() => setToast((t) => (t?.key === key ? null : t)), 8600),
    ];
  }
  function dismissToast() {
    toastTimers.current.forEach(clearTimeout);
    setToastVisible(false);
    toastTimers.current = [setTimeout(() => setToast(null), 600)];
  }

  // ---- lookups ----

  const bucketName = useMemo(() => new Map(buckets.map((b) => [b.id, b.name])), [buckets]);
  const bucketColor = useCallback(
    (id: string | null) => {
      if (!id) return "#737373";
      const b = buckets.find((x) => x.id === id);
      return b?.color ?? legacyColor(id);
    },
    [buckets]
  );
  const todoById = useMemo(() => new Map(todos.map((t) => [t.id, t])), [todos]);
  const scheduledIds = useMemo(() => {
    const s = new Set<string>();
    for (const d of days ?? []) for (const n of SLOTS) if (d[n]?.todo_id) s.add(d[n]!.todo_id!);
    return s;
  }, [days]);
  const dayLabel = (date: string) => days?.find((d) => d.date === date)?.label ?? date;
  const slotLabel = (date: string, slot: SlotName) => `${dayLabel(date)} ${SLOT_LABEL[slot].toLowerCase()}`;

  // Pure helpers over the week array.
  function withSlot(ds: Day[], day: string, slot: SlotName, value: Slot | null): Day[] {
    return ds.map((d) => (d.date === day ? { ...d, [slot]: value } : d));
  }
  function findSlot(ds: Day[], id: string): { day: string; slot: SlotName; value: Slot } | null {
    for (const d of ds) for (const n of SLOTS) if (d[n]?.id === id) return { day: d.date, slot: n, value: d[n]! };
    return null;
  }
  function valueOf(s: Slot): SlotValue {
    return s.todo_id ? { todo_id: s.todo_id } : { text: s.text };
  }

  // ---- slot mutations: apply locally first, then save, roll back on failure ----

  async function assign(day: string, slot: SlotName, value: SlotValue, opts: { undo?: boolean; source?: string } = {}) {
    setPicker(null);
    setQuery("");
    const before = daysRef.current;
    if (!before) return;
    const previous = before.find((d) => d.date === day)?.[slot] ?? null;
    const text = value.todo_id ? todoById.get(value.todo_id)?.text ?? "" : value.text ?? "";
    const optimistic: Slot = { id: tmpId(), text, done: false, todo_id: value.todo_id ?? null, source: opts.source ?? "manual" };
    // A task lives in one slot: moving it in from elsewhere empties the old one.
    let next = before;
    if (value.todo_id) {
      for (const d of next) for (const n of SLOTS) if (d[n]?.todo_id === value.todo_id) next = withSlot(next, d.date, n, null);
    }
    setDays(withSlot(next, day, slot, optimistic));

    const res = await api("/planner", "PUT", { day, slot, ...value });
    if (!res.ok) {
      setDays(before);
      showToast("Could not save that slot.", undefined, "error");
      return;
    }
    const row = (await res.json()).slot as { id: string } | undefined;
    if (row?.id) {
      setDays((ds) => (ds ? ds.map((d) => (d.date === day && d[slot]?.id === optimistic.id ? { ...d, [slot]: { ...d[slot]!, id: row.id } } : d)) : ds));
    }
    if (opts.undo !== false) {
      const label = previous ? `Replaced in ${slotLabel(day, slot)}` : `Added to ${slotLabel(day, slot)}`;
      showToast(label, async () => {
        if (previous) await assign(day, slot, valueOf(previous), { undo: false });
        else {
          const now = daysRef.current && findSlot(daysRef.current, row?.id ?? optimistic.id);
          if (now) await clear(now.value, { undo: false });
        }
      });
    }
  }

  async function clear(s: Slot, opts: { undo?: boolean } = {}) {
    const before = daysRef.current;
    if (!before) return;
    const where = findSlot(before, s.id);
    if (!where) return;
    setDays(withSlot(before, where.day, where.slot, null));
    const res = await api("/planner", "DELETE", { id: s.id });
    if (!res.ok) {
      setDays(before);
      showToast("Could not clear that slot.", undefined, "error");
      return;
    }
    if (opts.undo !== false) {
      showToast(`Cleared ${slotLabel(where.day, where.slot)}`, () => assign(where.day, where.slot, valueOf(s), { undo: false }));
    }
  }

  async function toggle(s: Slot, opts: { undo?: boolean } = {}) {
    const done = !s.done;
    const before = daysRef.current;
    if (!before) return;
    setDays(before.map((d) => ({
      ...d,
      morning: d.morning?.id === s.id ? { ...d.morning, done } : d.morning,
      afternoon: d.afternoon?.id === s.id ? { ...d.afternoon, done } : d.afternoon,
    })));
    const res = await api("/planner", "PATCH", { id: s.id, done });
    if (!res.ok) {
      setDays(before);
      showToast("Could not update.", undefined, "error");
      return;
    }
    if (s.todo_id) loadPool();
    if (done && opts.undo !== false) showToast("Marked done", () => toggle({ ...s, done: true }, { undo: false }));
  }

  // A filled slot dragged onto another slot: move, or swap when occupied.
  async function move(id: string, day: string, slot: SlotName, opts: { undo?: boolean } = {}) {
    const before = daysRef.current;
    if (!before) return;
    const src = findSlot(before, id);
    if (!src || (src.day === day && src.slot === slot)) return;
    const target = before.find((d) => d.date === day)?.[slot] ?? null;
    let next = withSlot(before, src.day, src.slot, target);
    next = withSlot(next, day, slot, src.value);
    setDays(next);
    const res = await api("/planner", "POST", { action: "move", id, day, slot });
    if (!res.ok) {
      setDays(before);
      showToast("Could not move that slot.", undefined, "error");
      return;
    }
    if (opts.undo !== false) {
      showToast(target ? `Swapped with ${slotLabel(day, slot)}` : `Moved to ${slotLabel(day, slot)}`, () =>
        move(id, src.day, src.slot, { undo: false })
      );
    }
  }

  // Drag payloads: "todo:<id>" from the pool, "slot:<id>" from a filled slot.
  function onDrop(day: string, slot: SlotName, payload: string) {
    setDragOver(null);
    setDragPayload(null);
    if (payload.startsWith("todo:")) return assign(day, slot, { todo_id: payload.slice(5) });
    if (payload.startsWith("slot:")) return move(payload.slice(5), day, slot);
  }

  // ---- draft ----

  async function makeDraft() {
    setDrafting(true);
    const res = await api("/planner/draft", "POST", {});
    setDrafting(false);
    if (!res.ok) {
      const e = await res.json().catch(() => ({}));
      showToast(e.error ?? "Draft failed.", undefined, "error");
      return;
    }
    await loadDraft();
    setSuggestionsOpen(true);
  }

  async function applyDraft() {
    if (!draft) return;
    setApplying(true);
    const acc = draft.payload.suggestions.filter((_, i) => accepted.has(i));
    const res = await api("/planner/draft", "PATCH", { id: draft.id, action: "apply", slots: draftSlots, accepted: acc });
    setApplying(false);
    if (!res.ok) {
      showToast("Apply failed.", undefined, "error");
      return;
    }
    await Promise.all([loadWeek(), loadPool(), loadDraft()]);
    showToast(`Applied ${draftSlots.length} slot${draftSlots.length === 1 ? "" : "s"}${acc.length ? ` and ${acc.length} suggestion${acc.length === 1 ? "" : "s"}` : ""}`);
  }

  async function discardDraft() {
    if (!draft) return;
    const d = draft;
    setDraft(null);
    setDraftSlots([]);
    await api("/planner/draft", "PATCH", { id: d.id, action: "discard" });
    await loadDraft();
  }

  // One proposal taken on its own: it is written now and leaves the draft.
  async function acceptOne(p: DraftSlot) {
    setDraftSlots((ds) => ds.filter((x) => x !== p));
    await assign(p.day, p.slot, { todo_id: p.todo_id }, { source: "ai" });
  }

  const draftFor = (day: string, slot: SlotName) => draftSlots.find((s) => s.day === day && s.slot === slot);

  // ---- goals ----

  async function addGoal() {
    const text = newGoal.trim();
    if (!text) return;
    setNewGoal("");
    await api("/planner/goals", "POST", { text });
    await loadGoals();
  }
  async function patchGoal(id: string, fields: Partial<Goal>) {
    setGoals((gs) => gs.map((g) => (g.id === id ? { ...g, ...fields } : g)));
    await api("/planner/goals", "PATCH", { id, ...fields });
  }
  async function deleteGoal(id: string) {
    const g = goals.find((x) => x.id === id);
    setGoals((gs) => gs.filter((x) => x.id !== id));
    await api("/planner/goals", "DELETE", { id });
    if (g) showToast("Goal removed", async () => {
      await api("/planner/goals", "POST", { text: g.text, bucket_id: g.bucket_id });
      await loadGoals();
    });
  }

  // ---- pool filtering ----

  // Private buckets stay out of the planner entirely: no chip, no tasks.
  const quietIds = useMemo(() => new Set(buckets.filter((b) => b.quiet).map((b) => b.id)), [buckets]);
  const visibleBuckets = buckets.filter((b) => !b.hidden && !b.quiet);
  const basePool = todos
    .filter((t) => !scheduledIds.has(t.id))
    .filter((t) => !t.bucket_id || !quietIds.has(t.bucket_id))
    .filter((t) => (poolBucket === "all" ? true : poolBucket === "none" ? !t.bucket_id : t.bucket_id === poolBucket));
  const pool = basePool.filter((t) => (poolQuery ? t.text.toLowerCase().includes(poolQuery.toLowerCase()) : true));
  const pickerPool = basePool.filter((t) => (query ? t.text.toLowerCase().includes(query.toLowerCase()) : true));

  if (fatal) {
    return (
      <main className="mx-auto max-w-3xl bg-neutral-950 px-5 py-10 text-neutral-100">
        <p className="text-red-400">{fatal}</p>
      </main>
    );
  }

  const draggingSlot = dragPayload?.startsWith("slot:") ?? false;

  // ---- render pieces ----

  const slotCell = (d: Day, n: SlotName) => {
    const s = d[n];
    const key = `${d.date}/${n}`;
    const proposed = !s ? draftFor(d.date, n) : undefined;
    const proposedTodo = proposed ? todoById.get(proposed.todo_id) : undefined;
    const over = dragOver === key && dragPayload !== `slot:${s?.id}`;
    const pulsing = drafting && !s;
    return (
      <div
        key={n}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragOver(key);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = "move";
          if (dragOver !== key) setDragOver(key);
        }}
        onDragLeave={(e) => {
          if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) {
            setDragOver((k) => (k === key ? null : k));
          }
        }}
        onDrop={(e) => {
          e.preventDefault();
          onDrop(d.date, n, e.dataTransfer.getData("text/plain"));
        }}
        className={`flex min-h-[2.75rem] items-center gap-2 rounded-md px-2 py-1 transition-all duration-150 ${
          over
            ? draggingSlot && s
              ? "bg-neutral-800 ring-1 ring-neutral-400"
              : "bg-neutral-800/80 ring-1 ring-neutral-300"
            : s
              ? "bg-neutral-900"
              : pulsing
                ? "animate-pulse border border-dashed border-amber-700/70"
                : proposed
                  ? "border border-dashed border-amber-700/60 bg-amber-950/20"
                  : "border border-dashed border-neutral-800 hover:border-neutral-700"
        }`}
      >
        <span className="w-16 shrink-0 text-xs text-neutral-500">{SLOT_LABEL[n]}</span>
        {s ? (
          <div key={s.id} className="flex min-w-0 flex-1 items-center gap-2 animate-appear">
            <input type="checkbox" checked={s.done} onChange={() => toggle(s)} className="shrink-0 cursor-pointer" />
            <span
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", `slot:${s.id}`);
                e.dataTransfer.effectAllowed = "move";
                setDragPayload(`slot:${s.id}`);
              }}
              onDragEnd={() => {
                setDragPayload(null);
                setDragOver(null);
              }}
              className={`min-w-0 flex-1 cursor-grab truncate text-sm transition-opacity duration-300 active:cursor-grabbing ${
                s.done ? "line-through text-neutral-500" : ""
              }`}
              title={s.text}
            >
              {s.text}
              {s.source === "carry" && <span className="ml-1 text-xs text-neutral-500">(carried)</span>}
            </span>
            <button
              onClick={() => clear(s)}
              className="shrink-0 px-1 text-neutral-600 transition-colors hover:text-neutral-300"
              aria-label="Clear slot"
              title="Clear slot"
            >
              x
            </button>
          </div>
        ) : proposed ? (
          <div className="flex min-w-0 flex-1 items-center gap-2 animate-appear">
            <span className="min-w-0 flex-1 truncate text-sm text-amber-200/90" title={proposed.reason}>
              {proposedTodo?.text ?? "(task no longer open)"}
            </span>
            {proposedTodo && (
              <button
                onClick={() => acceptOne(proposed)}
                className="shrink-0 rounded px-1.5 text-xs text-amber-300 transition-colors hover:bg-amber-900/40"
                title="Take just this one"
              >
                ✓
              </button>
            )}
            <button
              onClick={() => setDraftSlots((ds) => ds.filter((x) => x !== proposed))}
              className="shrink-0 px-1 text-neutral-600 transition-colors hover:text-neutral-300"
              aria-label="Remove from draft"
              title="Leave this slot empty"
            >
              x
            </button>
          </div>
        ) : pulsing ? (
          <span className="flex-1 text-sm text-amber-700/70">thinking...</span>
        ) : (
          <button
            onClick={() => {
              setPicker({ day: d.date, slot: n });
              setQuery("");
            }}
            className="flex-1 text-left text-sm text-neutral-600 transition-colors hover:text-neutral-300"
          >
            + add
          </button>
        )}
      </div>
    );
  };

  const skeleton = (
    <ol className="space-y-2" aria-busy>
      {Array.from({ length: 7 }).map((_, i) => (
        <li key={i} className="rounded-lg border border-neutral-800 p-2">
          <div className="mb-2 h-3 w-24 animate-pulse rounded bg-neutral-800" />
          <div className="grid gap-1 sm:grid-cols-2">
            <div className="h-11 animate-pulse rounded-md bg-neutral-900" />
            <div className="h-11 animate-pulse rounded-md bg-neutral-900" />
          </div>
        </li>
      ))}
    </ol>
  );

  return (
    <main className="mx-auto min-h-screen max-w-6xl bg-neutral-950 px-5 py-6 text-neutral-100">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Plan</h1>
        <div className="flex items-center gap-2 text-sm">
          <a href="/list" className="rounded-md border border-neutral-700 px-3 py-1 text-neutral-400 transition-colors hover:text-neutral-200">
            Todos
          </a>
          <button
            onClick={() => setGoalsOpen((o) => !o)}
            className={`rounded-md border px-3 py-1 transition-colors ${
              goalsOpen ? "border-neutral-500 text-neutral-200" : "border-neutral-700 text-neutral-400 hover:text-neutral-200"
            }`}
          >
            Goals ({goals.length})
          </button>
          {!draft && (
            <button
              onClick={makeDraft}
              disabled={drafting}
              className="rounded-md bg-neutral-700 px-3 py-1 text-neutral-100 transition-colors hover:bg-neutral-600 disabled:opacity-50"
            >
              {drafting ? "Drafting..." : "Draft week"}
            </button>
          )}
        </div>
      </div>

      {goalsOpen && (
        <section className="mb-5 rounded-lg border border-neutral-800 p-3 animate-appear">
          <p className="mb-2 text-xs uppercase tracking-wide text-neutral-500">Goals the week should move toward</p>
          <ul className="space-y-2">
            {goals.map((g) => (
              <li key={g.id} className="flex items-center gap-2">
                <input
                  defaultValue={g.text}
                  onBlur={(e) => e.target.value.trim() && e.target.value !== g.text && patchGoal(g.id, { text: e.target.value })}
                  className="flex-1 rounded-md border border-neutral-800 bg-neutral-900 px-2 py-1 text-sm"
                />
                <select
                  value={g.bucket_id ?? ""}
                  onChange={(e) => patchGoal(g.id, { bucket_id: e.target.value || null })}
                  className="rounded-md border border-neutral-800 bg-neutral-900 px-2 py-1 text-xs text-neutral-300"
                >
                  <option value="">No list</option>
                  {visibleBuckets.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
                <button onClick={() => deleteGoal(g.id)} className="px-1 text-neutral-500 transition-colors hover:text-red-400" aria-label="Delete goal">
                  x
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex gap-2">
            <input
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addGoal()}
              placeholder="New goal"
              className="flex-1 rounded-md border border-neutral-800 bg-neutral-900 px-2 py-1 text-sm placeholder:text-neutral-600"
            />
            <button onClick={addGoal} className="rounded-md bg-neutral-800 px-3 py-1 text-sm transition-colors hover:bg-neutral-700">
              Add
            </button>
          </div>
        </section>
      )}

      {/* Draft bar: stays in view while the proposals below are reviewed. */}
      {draft && (
        <section className="sticky top-2 z-10 mb-4 rounded-lg border border-amber-900/60 bg-neutral-950/95 p-3 shadow-lg backdrop-blur animate-appear">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-amber-300">
              {draftSlots.length} slot{draftSlots.length === 1 ? "" : "s"} proposed
              <span className="text-neutral-500"> from {draft.payload.pool_size} open tasks</span>
            </span>
            <span className="hidden text-neutral-600 sm:inline">· dashed slots are the proposal, ✓ takes one, x drops it</span>
            <div className="ml-auto flex items-center gap-2">
              {draft.payload.suggestions.length > 0 && (
                <button
                  onClick={() => setSuggestionsOpen((o) => !o)}
                  className="rounded-md border border-neutral-700 px-2 py-1 text-xs text-neutral-400 transition-colors hover:text-neutral-200"
                >
                  {draft.payload.suggestions.length} suggestion{draft.payload.suggestions.length === 1 ? "" : "s"}
                  {accepted.size > 0 ? ` (${accepted.size} picked)` : ""}
                </button>
              )}
              <button
                onClick={applyDraft}
                disabled={applying || (draftSlots.length === 0 && accepted.size === 0)}
                className="rounded-md bg-amber-700 px-3 py-1 text-neutral-50 transition-colors hover:bg-amber-600 disabled:opacity-50"
              >
                {applying ? "Applying..." : `Apply ${draftSlots.length}${accepted.size > 0 ? ` + ${accepted.size}` : ""}`}
              </button>
              <button onClick={discardDraft} className="rounded-md border border-neutral-700 px-3 py-1 text-neutral-400 transition-colors hover:text-neutral-200">
                Discard
              </button>
              <button onClick={makeDraft} disabled={drafting} className="px-1 text-xs text-neutral-500 transition-colors hover:text-neutral-300">
                {drafting ? "..." : "Redraft"}
              </button>
            </div>
          </div>
          {suggestionsOpen && draft.payload.suggestions.length > 0 && (
            <div className="mt-3 border-t border-neutral-800 pt-3">
              <p className="mb-1 text-xs uppercase tracking-wide text-amber-500/80">Suggested missing steps (not in your list)</p>
              <ul className="space-y-1">
                {draft.payload.suggestions.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={accepted.has(i)}
                      onChange={(e) => {
                        const next = new Set(accepted);
                        if (e.target.checked) next.add(i);
                        else next.delete(i);
                        setAccepted(next);
                      }}
                      className="mt-1 cursor-pointer"
                    />
                    <div className="min-w-0">
                      <p>
                        {s.text}
                        {s.day && s.slot && <span className="ml-2 text-xs text-neutral-500">{slotLabel(s.day, s.slot)}</span>}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {s.reason}
                        {s.goal_id && goals.find((g) => g.id === s.goal_id) && <> (for: {goals.find((g) => g.id === s.goal_id)!.text})</>}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-6">
        {/* Week */}
        {!days ? (
          skeleton
        ) : (
          <ol className="space-y-2">
            {days.map((d) => {
              const isToday = d.date === today;
              return (
                <li
                  key={d.date}
                  className={`rounded-lg border p-2 transition-colors ${isToday ? "border-neutral-500" : "border-neutral-800"}`}
                >
                  <p className={`mb-1 text-xs uppercase tracking-wide ${isToday ? "text-neutral-200" : "text-neutral-500"}`}>
                    {isToday ? "Today, " : ""}
                    {d.label}
                  </p>
                  <div className="grid gap-1 sm:grid-cols-2">{SLOTS.map((n) => slotCell(d, n))}</div>
                </li>
              );
            })}
          </ol>
        )}

        {/* Pool: drag source on desktop, pinned beside the week. */}
        <aside className="mt-6 lg:sticky lg:top-6 lg:mt-0 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto lg:pr-1">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-xs uppercase tracking-wide text-neutral-500">Pool</span>
            <span className="text-xs text-neutral-600">{basePool.length}</span>
            <input
              value={poolQuery}
              onChange={(e) => setPoolQuery(e.target.value)}
              placeholder="Filter"
              className="ml-auto w-28 rounded-md border border-neutral-800 bg-neutral-900 px-2 py-0.5 text-xs placeholder:text-neutral-600 focus:border-neutral-600 focus:outline-none"
            />
          </div>
          <div className="mb-2 flex flex-wrap items-center gap-1 text-xs">
            {[{ id: "all", name: "All" }, ...visibleBuckets, { id: "none", name: "Unsorted" }].map((b) => (
              <button
                key={b.id}
                onClick={() => setPoolBucket(b.id)}
                className={`rounded-full border px-2 py-0.5 transition-colors ${
                  poolBucket === b.id ? "border-neutral-400 text-neutral-100" : "border-neutral-800 text-neutral-500 hover:text-neutral-300"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
          <ul className="space-y-1">
            {pool.slice(0, 120).map((t) => (
              <li
                key={t.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", `todo:${t.id}`);
                  e.dataTransfer.effectAllowed = "move";
                  setDragPayload(`todo:${t.id}`);
                }}
                onDragEnd={() => {
                  setDragPayload(null);
                  setDragOver(null);
                }}
                className={`flex cursor-grab items-center gap-2 rounded-md border bg-neutral-950 px-2 py-1.5 text-sm transition-all duration-150 active:cursor-grabbing ${
                  dragPayload === `todo:${t.id}` ? "border-neutral-600 opacity-50" : "border-neutral-900 hover:border-neutral-700"
                }`}
              >
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: bucketColor(t.bucket_id) }} />
                <span className="min-w-0 flex-1 truncate" title={t.text}>
                  {t.text}
                </span>
                <span className="shrink-0 text-xs text-neutral-600">{t.bucket_id ? bucketName.get(t.bucket_id) : ""}</span>
              </li>
            ))}
            {pool.length === 0 && <li className="text-sm text-neutral-600">{poolQuery ? "No matches." : "Nothing unscheduled."}</li>}
          </ul>
        </aside>
      </div>

      {/* Picker (tap flow) */}
      {picker && (
        <div
          className="fixed inset-0 z-20 flex items-end justify-center bg-black/60 animate-appear sm:items-center"
          onClick={() => setPicker(null)}
        >
          <div
            className="max-h-[80vh] w-full max-w-md overflow-y-auto rounded-t-xl bg-neutral-900 p-4 sm:rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-2 text-xs uppercase tracking-wide text-neutral-500">{slotLabel(picker.day, picker.slot)}</p>
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && query.trim() && assign(picker.day, picker.slot, { text: query })}
              placeholder="Search tasks, or type a one-off"
              className="mb-2 w-full rounded-md border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm placeholder:text-neutral-600"
            />
            {query.trim() && (
              <button
                onClick={() => assign(picker.day, picker.slot, { text: query })}
                className="mb-2 w-full rounded-md border border-neutral-700 px-3 py-2 text-left text-sm text-neutral-300 transition-colors hover:border-neutral-500"
              >
                Add one-off: {query.trim()}
              </button>
            )}
            <ul className="space-y-1">
              {pickerPool.slice(0, 60).map((t) => (
                <li key={t.id}>
                  <button
                    onClick={() => assign(picker.day, picker.slot, { todo_id: t.id })}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-neutral-800"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: bucketColor(t.bucket_id) }} />
                    <span className="flex-1">{t.text}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Toast with optional Undo; the ring drains over the undo window. */}
      {toast && (
        <div
          className={`fixed left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-md border px-4 py-2 text-sm shadow-lg transition-opacity duration-500 ${
            toastVisible ? "opacity-100" : "opacity-0"
          } ${toast.tone === "error" ? "border-red-900 bg-red-950/90 text-red-200" : "border-neutral-700 bg-neutral-900 text-neutral-300"}`}
          style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 1.5rem)" }}
        >
          {toast.undo && (
            <svg key={toast.key} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
              <rect
                x="1"
                y="1"
                rx="6"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={100}
                style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)", animation: "plan-undo-drain 8s linear forwards" }}
              />
            </svg>
          )}
          <style>{`@keyframes plan-undo-drain { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 100; } }`}</style>
          <span>{toast.message}</span>
          {toast.undo && (
            <button
              onClick={() => {
                const u = toast.undo!;
                dismissToast();
                u();
              }}
              className="font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              Undo
            </button>
          )}
          <button onClick={dismissToast} className="text-neutral-600 transition-colors hover:text-neutral-400" aria-label="Dismiss">
            x
          </button>
        </div>
      )}
    </main>
  );
}
