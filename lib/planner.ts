import Anthropic from "@anthropic-ai/sdk";
import { scribeDb } from "@/lib/scribe-db";
import { activeBuckets } from "@/lib/scribe-buckets";

// Weekly planner: a rolling window of days, each with a Morning and an
// Afternoon slot. A slot links a Scribe todo or holds one line of free text.
// Everything lives in planner_* tables (see sql/planner.sql); todos and
// buckets are read but never altered except for completing a linked todo.

export const PLANNER_TZ = process.env.PLANNER_TZ ?? "America/New_York";
export const PLANNER_DAYS = 7;
export type SlotName = "morning" | "afternoon";
export const SLOT_NAMES: readonly SlotName[] = ["morning", "afternoon"];
export function isSlotName(v: unknown): v is SlotName {
  return v === "morning" || v === "afternoon";
}

type SlotRow = {
  id: string;
  day: string;
  slot: SlotName;
  todo_id: string | null;
  text: string | null;
  done: boolean;
  source: string;
  updated_at: string;
};
type TodoLite = { id: string; text: string; done: boolean; deleted_at: string | null };

export type PlannerSlot = { id: string; text: string; done: boolean; todo_id: string | null; source: string };
export type PlannerDay = {
  date: string;
  weekday: string;
  label: string;
  morning: PlannerSlot | null;
  afternoon: PlannerSlot | null;
};

// ---- dates (all YYYY-MM-DD strings, computed in the planner timezone) ----

export function todayIn(tz = PLANNER_TZ, at = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(at);
}

export function isYmd(v: unknown): v is string {
  return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);
}

function utcDate(ymd: string): Date {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function addDays(ymd: string, n: number): string {
  const t = utcDate(ymd);
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
}

export function weekdayOf(ymd: string): string {
  return utcDate(ymd).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
}

// "Mon Nov 30": short enough for the e-ink header row.
export function labelOf(ymd: string): string {
  return utcDate(ymd)
    .toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" })
    .replace(",", "");
}

// Minutes the planner timezone is ahead of UTC right now (negative in the
// Americas). The device adds this to its UTC clock to find the local date.
export function utcOffsetMinutes(tz = PLANNER_TZ, at = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(at);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const wall = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return Math.round((wall - at.getTime()) / 60000);
}

// ---- reading the week ----

async function todosById(ids: string[]): Promise<Map<string, TodoLite>> {
  const map = new Map<string, TodoLite>();
  if (ids.length === 0) return map;
  const { data, error } = await scribeDb.from("todos").select("id, text, done, deleted_at").in("id", ids);
  if (error) throw new Error(error.message);
  for (const t of data ?? []) map.set(t.id, t as TodoLite);
  return map;
}

async function liveSlots(start: string, end: string): Promise<{ rows: SlotRow[]; todos: Map<string, TodoLite> }> {
  const { data, error } = await scribeDb.from("planner_slots").select("*").gte("day", start).lte("day", end);
  if (error) throw new Error(error.message);
  const rows = (data ?? []) as SlotRow[];
  const todos = await todosById(rows.flatMap((r) => (r.todo_id ? [r.todo_id] : [])));
  // A slot whose todo was deleted (soft or hard) leaves the planner lazily.
  const stale = rows.filter((r) => r.todo_id && (!todos.has(r.todo_id) || todos.get(r.todo_id)!.deleted_at));
  if (stale.length) {
    await scribeDb
      .from("planner_slots")
      .delete()
      .in(
        "id",
        stale.map((r) => r.id)
      );
  }
  const staleIds = new Set(stale.map((r) => r.id));
  return { rows: rows.filter((r) => !staleIds.has(r.id)), todos };
}

function toSlot(r: SlotRow, todos: Map<string, TodoLite>): PlannerSlot {
  const t = r.todo_id ? todos.get(r.todo_id) : undefined;
  return {
    id: r.id,
    text: t ? t.text : r.text ?? "",
    done: t ? t.done : r.done,
    todo_id: r.todo_id,
    source: r.source,
  };
}

export async function getWeek(start: string, days = PLANNER_DAYS): Promise<PlannerDay[]> {
  const { rows, todos } = await liveSlots(start, addDays(start, days - 1));
  const out: PlannerDay[] = [];
  for (let i = 0; i < days; i++) {
    const date = addDays(start, i);
    const day: PlannerDay = { date, weekday: weekdayOf(date), label: labelOf(date), morning: null, afternoon: null };
    for (const r of rows) {
      if (r.day === date && isSlotName(r.slot)) day[r.slot] = toSlot(r, todos);
    }
    out.push(day);
  }
  return out;
}

// ---- writing slots ----

export async function setSlot(
  day: string,
  slot: SlotName,
  value: { todo_id?: string | null; text?: string | null },
  source: "manual" | "ai" | "carry" = "manual"
): Promise<SlotRow> {
  const todoId = value.todo_id ?? null;
  const text = todoId ? null : (value.text ?? "").trim() || null;
  if (!todoId && !text) throw new Error("slot needs a todo_id or text");
  // One task lives in one slot: drop any other slot that links the same todo.
  if (todoId) await scribeDb.from("planner_slots").delete().eq("todo_id", todoId);
  const { data, error } = await scribeDb
    .from("planner_slots")
    .upsert(
      { day, slot, todo_id: todoId, text, done: false, source, updated_at: new Date().toISOString() },
      { onConflict: "day,slot" }
    )
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data as SlotRow;
}

// Drag a filled slot onto another slot. Empty target: the row moves.
// Filled target: the two rows trade places. Done the long way (delete,
// then insert) because the (day, slot) unique key forbids the midpoint.
export async function moveSlot(id: string, day: string, slot: SlotName): Promise<void> {
  const { data: src, error } = await scribeDb.from("planner_slots").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  if (!src) throw new Error("slot not found");
  const a = src as SlotRow;
  if (a.day === day && a.slot === slot) return;
  const { data: dst, error: e2 } = await scribeDb
    .from("planner_slots")
    .select("*")
    .eq("day", day)
    .eq("slot", slot)
    .maybeSingle();
  if (e2) throw new Error(e2.message);
  const b = dst as SlotRow | null;
  const now = new Date().toISOString();
  const ids = b ? [a.id, b.id] : [a.id];
  const { error: e3 } = await scribeDb.from("planner_slots").delete().in("id", ids);
  if (e3) throw new Error(e3.message);
  const rows = [
    { id: a.id, day, slot, todo_id: a.todo_id, text: a.text, done: a.done, source: a.source, updated_at: now },
    ...(b
      ? [{ id: b.id, day: a.day, slot: a.slot, todo_id: b.todo_id, text: b.text, done: b.done, source: b.source, updated_at: now }]
      : []),
  ];
  const { error: e4 } = await scribeDb.from("planner_slots").insert(rows);
  if (e4) throw new Error(e4.message);
}

export async function clearSlot(id: string): Promise<void> {
  const { error } = await scribeDb.from("planner_slots").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

// Checking a slot off completes the linked todo too, so every surface agrees.
export async function setSlotDone(id: string, done: boolean): Promise<void> {
  const { data, error } = await scribeDb
    .from("planner_slots")
    .update({ done, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  const row = data as SlotRow;
  if (row.todo_id) {
    const { error: e2 } = await scribeDb.from("todos").update({ done }).eq("id", row.todo_id);
    if (e2) throw new Error(e2.message);
  }
}

// Nightly: whatever was not finished on fromDay moves into toDay's empty
// slots, same slot first. Deterministic, no AI. Returns how many moved.
export async function carryForward(fromDay: string, toDay: string): Promise<number> {
  const { rows, todos } = await liveSlots(fromDay, toDay);
  const isDone = (r: SlotRow) => (r.todo_id ? todos.get(r.todo_id)?.done ?? false : r.done);
  const unfinished = rows.filter((r) => r.day === fromDay && !isDone(r));
  const taken = new Set(rows.filter((r) => r.day === toDay).map((r) => r.slot));
  let moved = 0;
  for (const r of unfinished) {
    const order: SlotName[] = r.slot === "morning" ? ["morning", "afternoon"] : ["afternoon", "morning"];
    const target = order.find((s) => !taken.has(s));
    if (!target) break;
    const { error } = await scribeDb
      .from("planner_slots")
      .update({ day: toDay, slot: target, source: "carry", updated_at: new Date().toISOString() })
      .eq("id", r.id);
    if (error) throw new Error(error.message);
    taken.add(target);
    moved++;
  }
  return moved;
}

// ---- goals ----

export type Goal = { id: string; text: string; bucket_id: string | null; position: number; archived_at: string | null };

export async function listGoals(includeArchived = false): Promise<Goal[]> {
  let q = scribeDb.from("planner_goals").select("*").order("position", { ascending: true });
  if (!includeArchived) q = q.is("archived_at", null);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return (data ?? []) as Goal[];
}

// ---- AI draft ----

export type DraftSlot = { day: string; slot: SlotName; todo_id: string; reason: string };
export type DraftSuggestion = {
  text: string;
  reason: string;
  goal_id: string | null;
  day: string | null;
  slot: SlotName | null;
};
export type DraftPayload = {
  start: string;
  days: number;
  slots: DraftSlot[];
  suggestions: DraftSuggestion[];
  model: string;
  pool_size: number;
};
export type DraftRow = { id: string; created_at: string; start_day: string; payload: DraftPayload; status: string };

export async function latestPendingDraft(): Promise<DraftRow | null> {
  const { data, error } = await scribeDb
    .from("planner_drafts")
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: false })
    .limit(1);
  if (error) throw new Error(error.message);
  return (data?.[0] as DraftRow | undefined) ?? null;
}

const DRAFT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["slots", "suggestions"],
  properties: {
    slots: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["day", "slot", "todo_id", "reason"],
        properties: {
          day: { type: "string", description: "YYYY-MM-DD, one of the empty slots' days" },
          slot: { type: "string", enum: ["morning", "afternoon"] },
          todo_id: { type: "string", description: "id of a task from the pool" },
          reason: { type: "string" },
        },
      },
    },
    suggestions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["text", "reason", "goal_id", "day", "slot"],
        properties: {
          text: { type: "string" },
          reason: { type: "string" },
          goal_id: { type: ["string", "null"] },
          day: { type: ["string", "null"] },
          slot: { type: ["string", "null"] },
        },
      },
    },
  },
} as const;

const DRAFT_SYSTEM = `You plan one person's work week from their own task list.

Each day has two focus slots, morning and afternoon, and a slot holds exactly one task. You receive their goals, their open tasks (the pool, each with an id and the list it lives in), what is already scheduled, and which slots are still empty.

Fill empty slots only with tasks from the pool, by todo_id. Favor tasks that move the stated goals forward, respect anything that reads as time-sensitive, and spread the week across goals rather than stacking one. Leaving a slot empty is fine, especially on weekends or when nothing in the pool is worth a focus slot. Never invent an id.

Separately, suggest up to four concrete missing steps toward the goals that are not already in the pool. Each suggestion is a single actionable task written the way this person writes their own tasks, with the goal it serves and, when it clearly belongs on a particular day, a day and slot. Reasons are one short sentence.`;

export async function createDraft(start: string, days = PLANNER_DAYS): Promise<DraftRow> {
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY not configured");
  const [goals, buckets, week] = await Promise.all([listGoals(), activeBuckets(), getWeek(start, days)]);
  const bucketName = new Map(buckets.map((b) => [b.id, b.name]));
  // Private buckets never feed anything AI drafts from the pool.
  const quiet = new Set(buckets.filter((b) => b.quiet).map((b) => b.id));
  const archived = new Set<string>(); // activeBuckets() already excludes archived
  const { data: poolRows, error } = await scribeDb
    .from("todos")
    .select("id, text, bucket_id, created_at")
    .eq("done", false)
    .is("deleted_at", null)
    .order("position", { ascending: false })
    .limit(200);
  if (error) throw new Error(error.message);
  const scheduled = new Set(week.flatMap((d) => [d.morning?.todo_id, d.afternoon?.todo_id]).filter(Boolean));
  const pool = (poolRows ?? []).filter(
    (t) => !scheduled.has(t.id) && !(t.bucket_id && (quiet.has(t.bucket_id) || archived.has(t.bucket_id)))
  );

  const empty: { day: string; slot: SlotName }[] = [];
  for (const d of week) for (const s of SLOT_NAMES) if (!d[s]) empty.push({ day: d.date, slot: s });

  const input = {
    today: todayIn(),
    window: week.map((d) => ({
      day: d.date,
      weekday: d.weekday,
      morning: d.morning ? { text: d.morning.text, done: d.morning.done } : null,
      afternoon: d.afternoon ? { text: d.afternoon.text, done: d.afternoon.done } : null,
    })),
    empty_slots: empty,
    goals: goals.map((g) => ({ id: g.id, text: g.text, list: g.bucket_id ? bucketName.get(g.bucket_id) ?? null : null })),
    pool: pool.map((t) => ({
      id: t.id,
      text: t.text,
      list: t.bucket_id ? bucketName.get(t.bucket_id) ?? null : null,
      added: String(t.created_at).slice(0, 10),
    })),
  };

  const model = "claude-opus-5-5";
  let slots: DraftSlot[] = [];
  let suggestions: DraftSuggestion[] = [];
  if (empty.length > 0 || goals.length > 0) {
    const client = new Anthropic();
    const response = await client.beta.messages.create({
      model,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium", format: { type: "json_schema", schema: DRAFT_SCHEMA } },
      system: DRAFT_SYSTEM,
      messages: [{ role: "user", content: JSON.stringify(input) }],
    });
    if (response.stop_reason === "refusal") throw new Error("draft refused by the model");
    const raw = response.content.find((b) => b.type === "text")?.text ?? "{}";
    const parsed = JSON.parse(raw) as { slots?: unknown[]; suggestions?: unknown[] };

    const poolIds = new Set(pool.map((t) => t.id));
    const emptyKeys = new Set(empty.map((e) => `${e.day}/${e.slot}`));
    const usedKeys = new Set<string>();
    const usedTodos = new Set<string>();
    for (const s of parsed.slots ?? []) {
      const o = s as Partial<DraftSlot>;
      if (!isYmd(o.day) || !isSlotName(o.slot) || typeof o.todo_id !== "string") continue;
      const key = `${o.day}/${o.slot}`;
      if (!emptyKeys.has(key) || usedKeys.has(key) || !poolIds.has(o.todo_id) || usedTodos.has(o.todo_id)) continue;
      usedKeys.add(key);
      usedTodos.add(o.todo_id);
      slots.push({ day: o.day, slot: o.slot, todo_id: o.todo_id, reason: String(o.reason ?? "") });
    }
    const goalIds = new Set(goals.map((g) => g.id));
    const windowDays = new Set(week.map((d) => d.date));
    for (const s of parsed.suggestions ?? []) {
      const o = s as Partial<DraftSuggestion>;
      const text = typeof o.text === "string" ? o.text.trim() : "";
      if (!text) continue;
      suggestions.push({
        text,
        reason: String(o.reason ?? ""),
        goal_id: typeof o.goal_id === "string" && goalIds.has(o.goal_id) ? o.goal_id : null,
        day: isYmd(o.day) && windowDays.has(o.day) ? o.day : null,
        slot: isSlotName(o.slot) ? o.slot : null,
      });
      if (suggestions.length >= 4) break;
    }
  }

  // Only one pending draft at a time: a new one supersedes the old.
  await scribeDb
    .from("planner_drafts")
    .update({ status: "discarded", resolved_at: new Date().toISOString() })
    .eq("status", "pending");
  const payload: DraftPayload = { start, days, slots, suggestions, model, pool_size: pool.length };
  const { data, error: e2 } = await scribeDb
    .from("planner_drafts")
    .insert({ start_day: start, payload, status: "pending" })
    .select()
    .single();
  if (e2) throw new Error(e2.message);
  return data as DraftRow;
}

export type AcceptedSuggestion = { text: string; goal_id: string | null; day: string | null; slot: SlotName | null };

// The approval step. `slots` is the draft's slot list after the person's
// edits; `accepted` suggestions become real todos (filed in the goal's
// bucket when it has one) and land in their slot if one was given.
export async function applyDraft(id: string, slots: DraftSlot[], accepted: AcceptedSuggestion[]): Promise<void> {
  const goals = await listGoals(true);
  const goalBucket = new Map(goals.map((g) => [g.id, g.bucket_id]));
  for (const s of slots) {
    if (!isYmd(s.day) || !isSlotName(s.slot) || typeof s.todo_id !== "string") continue;
    await setSlot(s.day, s.slot, { todo_id: s.todo_id }, "ai");
  }
  for (const a of accepted) {
    const text = (a.text ?? "").trim();
    if (!text) continue;
    const now = Date.now() / 1000;
    const { data, error } = await scribeDb
      .from("todos")
      .insert({
        text,
        bucket_id: a.goal_id ? goalBucket.get(a.goal_id) ?? null : null,
        position: now,
        all_position: now,
      })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    if (isYmd(a.day) && isSlotName(a.slot)) {
      const { data: existing } = await scribeDb
        .from("planner_slots")
        .select("id")
        .eq("day", a.day)
        .eq("slot", a.slot)
        .maybeSingle();
      if (!existing) await setSlot(a.day, a.slot, { todo_id: data.id }, "ai");
    }
  }
  await scribeDb
    .from("planner_drafts")
    .update({ status: "applied", resolved_at: new Date().toISOString() })
    .eq("id", id);
}

export async function discardDraft(id: string): Promise<void> {
  const { error } = await scribeDb
    .from("planner_drafts")
    .update({ status: "discarded", resolved_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error(error.message);
}
