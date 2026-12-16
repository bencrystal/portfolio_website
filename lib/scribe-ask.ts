import Anthropic from "@anthropic-ai/sdk";
import { scribeDb } from "@/lib/scribe-db";
import { activeBuckets } from "@/lib/scribe-buckets";
import { PLANNER_TZ, SlotName, getWeek, isSlotName, isYmd, listGoals, todayIn } from "@/lib/planner";

// "Ask" on the Todos page: a short conversation over the live task pool.
// The model reads open tasks (Private buckets excluded), buckets, goals and
// this week's plan, answers in plain text, and may propose a few concrete
// actions. Nothing is written here; the page applies an action only when
// Ben taps it.

export type AskMessage = { role: "user" | "assistant"; content: string };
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
export type AskReply = { answer: string; actions: AskAction[]; mentions: AskMention[] };

const SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["answer", "mentions", "actions"],
  properties: {
    answer: {
      type: "string",
      description:
        "Plain text answer. Short paragraphs separated by blank lines; a line starting with '- ' is a bullet. No markdown headings or bold. Quote task text exactly as it appears in the data so it can be linked.",
    },
    mentions: {
      type: "array",
      items: { type: "string" },
      description: "ids of every task the answer names, so the page can link each one to its row",
    },
    // No maxItems: the structured-output schema rejects it; the cap of
    // six is enforced after parsing instead.
    actions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["kind", "label", "todo_id", "bucket_id", "day", "slot", "text"],
        properties: {
          kind: { type: "string", enum: ["complete", "move", "schedule", "add"] },
          label: { type: "string", description: "Button text, e.g. 'Mark \"buy stamps\" done' or 'Schedule \"call dentist\" for Tue morning'" },
          todo_id: { type: ["string", "null"], description: "complete, move, schedule: id of a task from the pool" },
          bucket_id: { type: ["string", "null"], description: "move: destination bucket; add: bucket for the new task (or null)" },
          day: { type: ["string", "null"], description: "schedule: YYYY-MM-DD within the week" },
          slot: { type: ["string", "null"], description: "schedule: 'morning' or 'afternoon'" },
          text: { type: ["string", "null"], description: "add: the new task text, written the way this person writes tasks" },
        },
      },
    },
  },
} as const;

const SYSTEM = `You are the task assistant for one person, answering questions about their own to-do list. You see their open tasks (each with an id and the list it lives in), their lists, their goals, this week's Morning/Afternoon plan, and the current local date and time.

Answer the question directly and briefly, in plain text. Name tasks by their exact text as written in the data (the page turns exact quotes into links), and list the id of every task you name in mentions. When asked what to do now or what matters most, reason from the task wording, how long it has waited, the goals, and the time of day; say why in a few words. Be honest when the list does not contain enough to answer.

Propose actions only when they clearly follow from the question or your answer: completing a task that sounds done, moving a misfiled task, putting a task into an empty plan slot, or adding a concrete step toward a goal that is missing. At most six, each with a short button label. Only ever use ids that appear in the data; never invent one. Do not propose actions the person did not ask for or imply.`;

type PoolRow = { id: string; text: string; bucket_id: string | null; created_at: string };

export async function askAgent(messages: AskMessage[]): Promise<AskReply> {
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY not configured");
  const today = todayIn();
  const [buckets, goals, week, poolRes] = await Promise.all([
    activeBuckets(),
    listGoals(),
    getWeek(today),
    scribeDb
      .from("todos")
      .select("id, text, bucket_id, created_at")
      .eq("done", false)
      .is("deleted_at", null)
      .order("position", { ascending: false })
      .limit(300),
  ]);
  if (poolRes.error) throw new Error(poolRes.error.message);

  // Private buckets never reach the model: not their tasks, not their names.
  const quiet = new Set(buckets.filter((b) => b.quiet).map((b) => b.id));
  const visible = buckets.filter((b) => !b.quiet);
  const bucketName = new Map(visible.map((b) => [b.id, b.name]));
  const pool = ((poolRes.data ?? []) as PoolRow[]).filter((t) => !t.bucket_id || !quiet.has(t.bucket_id));
  const scheduled = new Map<string, string>();
  for (const d of week) for (const s of ["morning", "afternoon"] as const) if (d[s]?.todo_id) scheduled.set(d[s]!.todo_id!, `${d.date} ${s}`);

  const now = new Intl.DateTimeFormat("en-US", {
    timeZone: PLANNER_TZ,
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());

  const context = {
    now,
    today,
    lists: visible.map((b) => ({ id: b.id, name: b.name, side_project: b.hidden })),
    goals: goals.map((g) => ({ id: g.id, text: g.text, list: g.bucket_id ? bucketName.get(g.bucket_id) ?? null : null })),
    week: week.map((d) => ({
      day: d.date,
      weekday: d.weekday,
      morning: d.morning ? { text: d.morning.text, done: d.morning.done } : null,
      afternoon: d.afternoon ? { text: d.afternoon.text, done: d.afternoon.done } : null,
    })),
    tasks: pool.map((t) => ({
      id: t.id,
      text: t.text,
      list: t.bucket_id ? bucketName.get(t.bucket_id) ?? null : null,
      added: String(t.created_at).slice(0, 10),
      planned: scheduled.get(t.id) ?? null,
    })),
  };

  const client = new Anthropic();
  const response = await client.messages.create({
    model: "claude-sonnet-5-5",
    max_tokens: 2000,
    system: [
      { type: "text", text: SYSTEM },
      { type: "text", text: `Data:\n${JSON.stringify(context)}` },
    ],
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
    output_config: { format: { type: "json_schema", schema: SCHEMA } },
  });
  if (response.stop_reason === "refusal") throw new Error("the model declined to answer");
  const raw = response.content.find((b) => b.type === "text")?.text ?? "{}";
  const parsed = JSON.parse(raw) as { answer?: unknown; mentions?: unknown[]; actions?: unknown[] };
  const answer = typeof parsed.answer === "string" ? parsed.answer.trim() : "";

  // Only actions that point at real things survive.
  const poolIds = new Set(pool.map((t) => t.id));
  const bucketIds = new Set(visible.map((b) => b.id));
  const windowDays = new Set(week.map((d) => d.date));
  const actions: AskAction[] = [];
  for (const a of parsed.actions ?? []) {
    const o = a as Partial<AskAction>;
    const label = typeof o.label === "string" ? o.label.trim() : "";
    if (!label) continue;
    const todo = typeof o.todo_id === "string" && poolIds.has(o.todo_id) ? o.todo_id : null;
    const bucket = typeof o.bucket_id === "string" && bucketIds.has(o.bucket_id) ? o.bucket_id : null;
    const day = isYmd(o.day) && windowDays.has(o.day) ? o.day : null;
    const slot = isSlotName(o.slot) ? o.slot : null;
    const text = typeof o.text === "string" ? o.text.trim() : "";
    switch (o.kind) {
      case "complete":
        if (todo) actions.push({ kind: "complete", label, todo_id: todo, bucket_id: null, day: null, slot: null, text: null });
        break;
      case "move":
        if (todo && (bucket || o.bucket_id === null)) {
          actions.push({ kind: "move", label, todo_id: todo, bucket_id: bucket, day: null, slot: null, text: null });
        }
        break;
      case "schedule":
        if (todo && day && slot) actions.push({ kind: "schedule", label, todo_id: todo, bucket_id: null, day, slot, text: null });
        break;
      case "add":
        if (text) actions.push({ kind: "add", label, todo_id: null, bucket_id: bucket, day, slot, text });
        break;
    }
    if (actions.length >= 6) break;
  }

  // Tasks the answer talks about, so the page can jump to their rows: the
  // ids the model listed, plus any task whose text is quoted verbatim in
  // case it forgot one. Very short texts are skipped as too easy to match
  // by accident inside other words.
  const poolById = new Map(pool.map((t) => [t.id, t]));
  const mentioned = new Set<string>();
  for (const id of parsed.mentions ?? []) if (typeof id === "string" && poolById.has(id)) mentioned.add(id);
  for (const a of actions) if (a.todo_id) mentioned.add(a.todo_id);
  const lower = answer.toLowerCase();
  for (const t of pool) {
    if (mentioned.has(t.id) || t.text.trim().length < 6) continue;
    if (lower.includes(t.text.trim().toLowerCase())) mentioned.add(t.id);
  }
  const mentions: AskMention[] = Array.from(mentioned).map((id) => ({ id, text: poolById.get(id)!.text }));

  return { answer, actions, mentions };
}
