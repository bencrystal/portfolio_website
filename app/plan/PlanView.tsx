"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

// bencrystal.me/plan: a rolling week of Morning and Afternoon slots fed from
// the Scribe pool. Drag a task onto a slot on desktop, or tap a slot to pick
// one on a phone. An AI draft, when one is pending, previews in place and is
// only written when Apply is pressed.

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

const PALETTE = ["#3b82f6", "#22c55e", "#f97316", "#ec4899", "#a855f7", "#14b8a6", "#6366f1", "#ef4444"];
function legacyColor(id: string) {
  let h = 5381;
  for (let i = 0; i < id.length; i++) h = ((h << 5) + h + id.charCodeAt(i)) >>> 0;
  return PALETTE[h % PALETTE.length];
}

export default function PlanView({ token }: { token: string }) {
  const [days, setDays] = useState<Day[] | null>(null);
  const [today, setToday] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [buckets, setBuckets] = useState<Bucket[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [draftSlots, setDraftSlots] = useState<DraftSlot[]>([]);
  const [accepted, setAccepted] = useState<Set<number>>(new Set());
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [picker, setPicker] = useState<{ day: string; slot: SlotName } | null>(null);
  const [query, setQuery] = useState("");
  const [poolBucket, setPoolBucket] = useState<string>("all");
  const [goalsOpen, setGoalsOpen] = useState(false);
  const [newGoal, setNewGoal] = useState("");

  const q = `?token=${encodeURIComponent(token)}`;
  const api = useCallback(
    async (path: string, method = "GET", body?: unknown) => {
      const res = await fetch(`/api/scribe${path}${q}`, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      if (res.status === 401) setError("Invalid token.");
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
    Promise.all([loadWeek(), loadPool(), loadGoals(), loadDraft()]).catch(() => setError("Could not load."));
  }, [loadWeek, loadPool, loadGoals, loadDraft]);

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

  // ---- slot mutations (optimistic where cheap, reload where not) ----

  async function assign(day: string, slot: SlotName, value: { todo_id?: string; text?: string }) {
    setPicker(null);
    setQuery("");
    const res = await api("/planner", "PUT", { day, slot, ...value });
    if (!res.ok) setError("Could not save slot.");
    await loadWeek();
  }

  async function clear(id: string) {
    setDays((ds) =>
      ds?.map((d) => ({
        ...d,
        morning: d.morning?.id === id ? null : d.morning,
        afternoon: d.afternoon?.id === id ? null : d.afternoon,
      })) ?? null
    );
    const res = await api("/planner", "DELETE", { id });
    if (!res.ok) {
      setError("Could not clear slot.");
      await loadWeek();
    }
  }

  async function toggle(s: Slot) {
    const done = !s.done;
    setDays((ds) =>
      ds?.map((d) => ({
        ...d,
        morning: d.morning?.id === s.id ? { ...d.morning, done } : d.morning,
        afternoon: d.afternoon?.id === s.id ? { ...d.afternoon, done } : d.afternoon,
      })) ?? null
    );
    const res = await api("/planner", "PATCH", { id: s.id, done });
    if (!res.ok) {
      setError("Could not update.");
      await loadWeek();
    } else if (s.todo_id) {
      await loadPool();
    }
  }

  // Drag payloads: "todo:<id>" from the pool, "slot:<id>" from a filled slot.
  async function onDrop(day: string, slot: SlotName, payload: string) {
    if (payload.startsWith("todo:")) return assign(day, slot, { todo_id: payload.slice(5) });
    if (payload.startsWith("slot:")) {
      const id = payload.slice(5);
      const src = (days ?? []).flatMap((d) => SLOTS.map((n) => d[n])).find((s) => s?.id === id);
      if (!src) return;
      if (src.todo_id) await assign(day, slot, { todo_id: src.todo_id });
      else {
        await api("/planner", "DELETE", { id });
        await assign(day, slot, { text: src.text });
      }
    }
  }

  // ---- draft ----

  async function makeDraft() {
    setBusy("Drafting the week...");
    const res = await api("/planner/draft", "POST", {});
    setBusy(null);
    if (!res.ok) {
      const e = await res.json().catch(() => ({}));
      setError(e.error ?? "Draft failed.");
      return;
    }
    await loadDraft();
  }

  async function applyDraft() {
    if (!draft) return;
    setBusy("Applying...");
    const acc = draft.payload.suggestions.filter((_, i) => accepted.has(i));
    const res = await api("/planner/draft", "PATCH", { id: draft.id, action: "apply", slots: draftSlots, accepted: acc });
    setBusy(null);
    if (!res.ok) setError("Apply failed.");
    await Promise.all([loadWeek(), loadPool(), loadDraft()]);
  }

  async function discardDraft() {
    if (!draft) return;
    await api("/planner/draft", "PATCH", { id: draft.id, action: "discard" });
    await loadDraft();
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
    setGoals((gs) => gs.filter((g) => g.id !== id));
    await api("/planner/goals", "DELETE", { id });
  }

  // ---- pool filtering ----

  // Private buckets stay out of the planner entirely: no chip, no tasks.
  const quietIds = useMemo(() => new Set(buckets.filter((b) => b.quiet).map((b) => b.id)), [buckets]);
  const visibleBuckets = buckets.filter((b) => !b.hidden && !b.quiet);
  const pool = todos
    .filter((t) => !scheduledIds.has(t.id))
    .filter((t) => !t.bucket_id || !quietIds.has(t.bucket_id))
    .filter((t) => (poolBucket === "all" ? true : poolBucket === "none" ? !t.bucket_id : t.bucket_id === poolBucket))
    .filter((t) => (query && picker ? t.text.toLowerCase().includes(query.toLowerCase()) : true));

  if (error) {
    return (
      <main className="mx-auto max-w-3xl bg-neutral-950 px-5 py-10 text-neutral-100">
        <p className="text-red-400">{error}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl bg-neutral-950 px-5 py-6 text-neutral-100">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Plan</h1>
        <div className="flex items-center gap-2 text-sm">
          <a href="/list" className="rounded-md border border-neutral-700 px-3 py-1 text-neutral-400 hover:text-neutral-200">
            Todos
          </a>
          <button
            onClick={() => setGoalsOpen((o) => !o)}
            className="rounded-md border border-neutral-700 px-3 py-1 text-neutral-400 hover:text-neutral-200"
          >
            Goals ({goals.length})
          </button>
          {!draft && (
            <button
              onClick={makeDraft}
              disabled={!!busy}
              className="rounded-md bg-neutral-700 px-3 py-1 text-neutral-100 hover:bg-neutral-600 disabled:opacity-50"
            >
              Draft week
            </button>
          )}
        </div>
      </div>

      {busy && <p className="mb-3 text-sm text-neutral-400">{busy}</p>}

      {goalsOpen && (
        <section className="mb-5 rounded-lg border border-neutral-800 p-3">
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
                <button onClick={() => deleteGoal(g.id)} className="px-1 text-neutral-500 hover:text-red-400" aria-label="Delete goal">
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
            <button onClick={addGoal} className="rounded-md bg-neutral-800 px-3 py-1 text-sm hover:bg-neutral-700">
              Add
            </button>
          </div>
        </section>
      )}

      {draft && (
        <section className="mb-5 rounded-lg border border-amber-900/60 bg-amber-950/20 p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm text-amber-300">
              Draft ready: {draftSlots.length} slot{draftSlots.length === 1 ? "" : "s"} proposed from {draft.payload.pool_size} open
              tasks. Dashed items below are the proposal; remove any you do not want, then apply.
            </p>
          </div>
          {draft.payload.suggestions.length > 0 && (
            <div className="mb-3">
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
                      className="mt-1"
                    />
                    <div>
                      <p>
                        {s.text}
                        {s.day && s.slot && (
                          <span className="ml-2 text-xs text-neutral-500">
                            {s.day.slice(5)} {SLOT_LABEL[s.slot].toLowerCase()}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {s.reason}
                        {s.goal_id && goals.find((g) => g.id === s.goal_id) && (
                          <> (for: {goals.find((g) => g.id === s.goal_id)!.text})</>
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex gap-2">
            <button
              onClick={applyDraft}
              disabled={!!busy}
              className="rounded-md bg-amber-700 px-3 py-1 text-sm text-neutral-50 hover:bg-amber-600 disabled:opacity-50"
            >
              Apply {draftSlots.length} slot{draftSlots.length === 1 ? "" : "s"}
              {accepted.size > 0 ? ` and ${accepted.size} suggestion${accepted.size === 1 ? "" : "s"}` : ""}
            </button>
            <button onClick={discardDraft} className="rounded-md border border-neutral-700 px-3 py-1 text-sm text-neutral-400">
              Discard
            </button>
            <button onClick={makeDraft} disabled={!!busy} className="px-2 text-sm text-neutral-500 hover:text-neutral-300">
              Redraft
            </button>
          </div>
        </section>
      )}

      {/* Week */}
      {!days ? (
        <p className="text-neutral-400">Loading...</p>
      ) : (
        <ol className="space-y-2">
          {days.map((d) => {
            const isToday = d.date === today;
            return (
              <li key={d.date} className={`rounded-lg border p-2 ${isToday ? "border-neutral-500" : "border-neutral-800"}`}>
                <p className={`mb-1 text-xs uppercase tracking-wide ${isToday ? "text-neutral-200" : "text-neutral-500"}`}>
                  {isToday ? "Today, " : ""}
                  {d.label}
                </p>
                <div className="grid gap-1 sm:grid-cols-2">
                  {SLOTS.map((n) => {
                    const s = d[n];
                    const proposed = !s ? draftFor(d.date, n) : undefined;
                    const proposedTodo = proposed ? todoById.get(proposed.todo_id) : undefined;
                    return (
                      <div
                        key={n}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          onDrop(d.date, n, e.dataTransfer.getData("text/plain"));
                        }}
                        className={`flex min-h-[2.5rem] items-center gap-2 rounded-md px-2 py-1 ${
                          s ? "bg-neutral-900" : "border border-dashed border-neutral-800"
                        }`}
                      >
                        <span className="w-16 shrink-0 text-xs text-neutral-500">{SLOT_LABEL[n]}</span>
                        {s ? (
                          <>
                            <input type="checkbox" checked={s.done} onChange={() => toggle(s)} />
                            <span
                              draggable
                              onDragStart={(e) => e.dataTransfer.setData("text/plain", `slot:${s.id}`)}
                              className={`flex-1 cursor-grab text-sm ${s.done ? "line-through text-neutral-500" : ""}`}
                            >
                              {s.text}
                              {s.source === "carry" && <span className="ml-1 text-xs text-neutral-500">(carried)</span>}
                            </span>
                            <button onClick={() => clear(s.id)} className="px-1 text-neutral-600 hover:text-neutral-300" aria-label="Clear slot">
                              x
                            </button>
                          </>
                        ) : proposed ? (
                          <>
                            <span className="flex-1 text-sm text-amber-200/90" title={proposed.reason}>
                              {proposedTodo?.text ?? "(task no longer open)"}
                            </span>
                            <button
                              onClick={() => setDraftSlots((ds) => ds.filter((x) => x !== proposed))}
                              className="px-1 text-neutral-600 hover:text-neutral-300"
                              aria-label="Remove from draft"
                            >
                              x
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => {
                              setPicker({ day: d.date, slot: n });
                              setQuery("");
                            }}
                            className="flex-1 text-left text-sm text-neutral-600 hover:text-neutral-300"
                          >
                            + add
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {/* Picker (tap flow) */}
      {picker && (
        <div className="fixed inset-0 z-20 flex items-end justify-center bg-black/60 sm:items-center" onClick={() => setPicker(null)}>
          <div
            className="max-h-[80vh] w-full max-w-md overflow-y-auto rounded-t-xl bg-neutral-900 p-4 sm:rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-2 text-xs uppercase tracking-wide text-neutral-500">
              {days?.find((d) => d.date === picker.day)?.label} {SLOT_LABEL[picker.slot].toLowerCase()}
            </p>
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
                className="mb-2 w-full rounded-md border border-neutral-700 px-3 py-2 text-left text-sm text-neutral-300"
              >
                Add one-off: {query.trim()}
              </button>
            )}
            <ul className="space-y-1">
              {pool.slice(0, 60).map((t) => (
                <li key={t.id}>
                  <button
                    onClick={() => assign(picker.day, picker.slot, { todo_id: t.id })}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-neutral-800"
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

      {/* Pool (drag source on desktop) */}
      <section className="mt-6">
        <div className="mb-2 flex flex-wrap items-center gap-1 text-xs">
          <span className="mr-1 uppercase tracking-wide text-neutral-500">Pool</span>
          {[{ id: "all", name: "All" }, ...visibleBuckets, { id: "none", name: "Unsorted" }].map((b) => (
            <button
              key={b.id}
              onClick={() => setPoolBucket(b.id)}
              className={`rounded-full border px-2 py-0.5 ${
                poolBucket === b.id ? "border-neutral-400 text-neutral-100" : "border-neutral-800 text-neutral-500"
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
              onDragStart={(e) => e.dataTransfer.setData("text/plain", `todo:${t.id}`)}
              className="flex cursor-grab items-center gap-2 rounded-md border border-neutral-900 bg-neutral-950 px-2 py-1.5 text-sm hover:border-neutral-700"
            >
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: bucketColor(t.bucket_id) }} />
              <span className="flex-1">{t.text}</span>
              <span className="text-xs text-neutral-600">{t.bucket_id ? bucketName.get(t.bucket_id) : ""}</span>
            </li>
          ))}
          {pool.length === 0 && <li className="text-sm text-neutral-600">Nothing unscheduled.</li>}
        </ul>
      </section>
    </main>
  );
}
