import Anthropic from "@anthropic-ai/sdk";
import { scribeDb } from "@/lib/scribe-db";
import { activeBuckets } from "@/lib/scribe-buckets";
import { PLANNER_TZ, SlotName, getWeek, isSlotName, isYmd, listGoals, todayIn } from "@/lib/planner";

// "Ask" on the Todos page: a short conversation over the live task pool.
// The model reads open tasks (Private buckets excluded), buckets, goals,
// this week's plan and the repo recaps, answers in plain text, and may propose a few concrete
// actions. Nothing is written here; the page applies an action only when
// Ben taps it.

export type AskMessage = { role: "user" | "assistant"; content: string };
// The four base kinds are always on. The optional ones change or remove
// existing wording, so a client has to ask for each by name (the iOS app
// has a switch per ability); a client that sends nothing gets only the base.
const BASE_KINDS = ["complete", "move", "schedule", "add"] as const;
export const OPTIONAL_KINDS = ["split", "reword", "delete"] as const;
export type OptionalKind = (typeof OPTIONAL_KINDS)[number];
export type AskKind = (typeof BASE_KINDS)[number] | OptionalKind;
export type AskOptions = {
  allow?: OptionalKind[];
  // A spoken exchange (Siri): a few short sentences, answered quickly.
  voice?: boolean;
  // Called with each new piece of the answer text as it is written.
  onAnswerDelta?: (text: string) => void;
};

export type AskAction = {
  kind: AskKind;
  label: string;
  todo_id: string | null;
  bucket_id: string | null;
  day: string | null;
  slot: SlotName | null;
  text: string | null;
  steps: string[] | null;
};
export type AskMention = { id: string; text: string };
export type AskReply = { answer: string; actions: AskAction[]; mentions: AskMention[] };

const schemaFor = (kinds: AskKind[]) => ({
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
        required: ["kind", "label", "todo_id", "bucket_id", "day", "slot", "text", "steps"],
        properties: {
          kind: { type: "string", enum: kinds },
          label: { type: "string", description: "Button text, e.g. 'Mark \"buy stamps\" done' or 'Schedule \"call dentist\" for Tue morning'" },
          todo_id: { type: ["string", "null"], description: "every kind except add: id of an open task from the data" },
          bucket_id: { type: ["string", "null"], description: "move: destination bucket; add: bucket for the new task (or null)" },
          day: { type: ["string", "null"], description: "schedule: YYYY-MM-DD within the week" },
          slot: { type: ["string", "null"], description: "schedule: 'morning' or 'afternoon'" },
          text: { type: ["string", "null"], description: "add: the new task text, written the way this person writes tasks; reword: the replacement wording" },
          steps: { type: ["array", "null"], items: { type: "string" }, description: "split: two to four new task texts; null for every other kind" },
        },
      },
    },
  },
});

const SYSTEM = `You are the task assistant for one person, answering questions about their own to-do list. You see their open tasks (each with an id and the list it lives in), their lists, their goals, this week's Morning/Afternoon plan, and the current local date and time. You may also see repos: a short "where you left off" recap for each code project, with its last commit, any uncommitted work, and the list it belongs to. Use a recap when the question is about a project or about what to pick back up; a recap is background, not a task, so never put one in mentions or point an action at it.

Answer the question directly and briefly, in plain text. Name tasks by their exact text as written in the data (the page turns exact quotes into links), and list the id of every task you name in mentions. When asked what to do now or what matters most, reason from the task wording, how long it has waited, the goals, and the time of day; say why in a few words. Be honest when the list does not contain enough to answer.

Propose actions only when they clearly follow from the question or your answer: completing a task that sounds done, moving a misfiled task, putting a task into an empty plan slot, or adding a concrete step toward a goal that is missing. At most eight, each with a short button label. Only ever use ids that appear in the data; never invent one. Do not propose actions the person did not ask for or imply.

The data may include done: tasks completed in the last two weeks, each with the day it was completed. Use them for questions about what got finished and to avoid suggesting work that is already done. They are history: never put one in mentions or point an action at it.

When asked to review old or stale tasks, list the oldest open ones, at most eight, oldest first, each with how long it has waited, and offer an action only for the ones that look finished or no longer relevant. Leaving a task alone needs no action.`;

// One paragraph per optional ability, added only when the client allows it.
const ABILITY: Record<OptionalKind, string> = {
  split:
    "split: when a task is too vague to start, propose two to four concrete next steps in steps, written the way this person writes tasks. The original task stays as it is.",
  reword:
    "reword: when a task's wording is unclear or garbled by dictation, propose clearer wording in text. Keep the meaning and every specific detail (names, numbers, dates); never shorten a task into something vaguer. The label must show the new wording.",
  delete:
    "delete: only for a task that exactly repeats another open task, or one the person has just told you to remove. Name the task being deleted in the label. Never propose deleting a task because it is old, hard, or unlikely.",
};

const VOICE = "This answer will be read aloud. Reply in at most three short sentences of plain speech, with no bullets, and propose no actions.";

// Pulls the answer string out of the JSON reply while it is still being
// written, so the text can be shown as it arrives. Returns the decoded
// answer so far; an escape sequence cut off at the end is held back.
function partialAnswer(raw: string): string {
  const m = /"answer"\s*:\s*"/.exec(raw);
  if (!m) return "";
  let out = "";
  for (let i = m.index + m[0].length; i < raw.length; i++) {
    const c = raw[i];
    if (c === '"') break;
    if (c !== "\\") {
      out += c;
      continue;
    }
    const n = raw[i + 1];
    if (n === undefined) break;
    if (n === "u") {
      const hex = raw.slice(i + 2, i + 6);
      if (hex.length < 4) break;
      out += String.fromCharCode(parseInt(hex, 16));
      i += 5;
    } else {
      out += n === "n" ? "\n" : n === "t" ? "\t" : n === "r" ? "" : n === "b" || n === "f" ? "" : n;
      i += 1;
    }
  }
  return out;
}

type PoolRow = { id: string; text: string; bucket_id: string | null; created_at: string };
type DoneRow = { text: string; bucket_id: string | null; done_at: string };
type RepoRow = { repo: string; bucket_id: string | null; summary: string | null; last_commit: string | null; dirty: string | null; updated_at: string };

export async function askAgent(messages: AskMessage[], opts: AskOptions = {}): Promise<AskReply> {
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY not configured");
  const today = todayIn();
  const allowed = OPTIONAL_KINDS.filter((k) => !opts.voice && opts.allow?.includes(k));
  const kinds: AskKind[] = [...BASE_KINDS, ...allowed];
  const since = new Date(Date.now() - 14 * 86_400_000).toISOString();
  const [buckets, goals, week, poolRes, repoRes, doneRes] = await Promise.all([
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
    // Repo recaps: this query and the "repos" entry in the context below
    // are the only two places they touch Ask.
    scribeDb
      .from("repo_notes")
      .select("repo, bucket_id, summary, last_commit, dirty, updated_at")
      .order("updated_at", { ascending: false })
      .limit(40),
    // Recently completed. done_at comes from migration-done-at.sql; until
    // that is applied this query errors and the history is simply left out.
    scribeDb
      .from("todos")
      .select("text, bucket_id, done_at")
      .eq("done", true)
      .is("deleted_at", null)
      .gte("done_at", since)
      .order("done_at", { ascending: false })
      .limit(150),
  ]);
  if (poolRes.error) throw new Error(poolRes.error.message);

  // Private buckets never reach the model: not their tasks, not their names.
  const quiet = new Set(buckets.filter((b) => b.quiet).map((b) => b.id));
  const visible = buckets.filter((b) => !b.quiet);
  const bucketName = new Map(visible.map((b) => [b.id, b.name]));
  const pool = ((poolRes.data ?? []) as PoolRow[]).filter((t) => !t.bucket_id || !quiet.has(t.bucket_id));
  const scheduled = new Map<string, string>();
  for (const d of week) for (const s of ["morning", "afternoon"] as const) if (d[s]?.todo_id) scheduled.set(d[s]!.todo_id!, `${d.date} ${s}`);

  // A recap is a nice-to-have: a failed query just leaves it out. Recaps
  // filed under a Private bucket stay out like that bucket's tasks.
  const repos = ((repoRes.data ?? []) as RepoRow[])
    .filter((r) => r.summary && (!r.bucket_id || !quiet.has(r.bucket_id)))
    .map((r) => ({
      repo: r.repo,
      list: r.bucket_id ? bucketName.get(r.bucket_id) ?? null : null,
      recap: r.summary,
      last_commit: r.last_commit,
      uncommitted: r.dirty,
      updated: String(r.updated_at).slice(0, 10),
    }));

  const dayIn = new Intl.DateTimeFormat("en-CA", { timeZone: PLANNER_TZ });
  const done = ((doneRes.data ?? []) as DoneRow[])
    .filter((t) => !t.bucket_id || !quiet.has(t.bucket_id))
    .map((t) => ({
      text: t.text,
      list: t.bucket_id ? bucketName.get(t.bucket_id) ?? null : null,
      completed: dayIn.format(new Date(t.done_at)),
    }));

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
    repos,
    done,
  };

  const client = new Anthropic();
  // Thinking counts against max_tokens, so the cap leaves room for it on
  // top of the short JSON answer.
  let shown = "";
  const stream = client.beta.messages.stream({
    model: "claude-opus-5-6",
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [
      { type: "text", text: [SYSTEM, ...allowed.map((k) => ABILITY[k]), ...(opts.voice ? [VOICE] : [])].join("\n\n") },
      { type: "text", text: `Data:\n${JSON.stringify(context)}` },
    ],
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
    output_config: { effort: opts.voice ? "low" : "medium", format: { type: "json_schema", schema: schemaFor(kinds) } },
  });
  if (opts.onAnswerDelta) {
    stream.on("text", (_delta, snapshot) => {
      const answerSoFar = partialAnswer(snapshot);
      if (answerSoFar.length > shown.length) {
        opts.onAnswerDelta!(answerSoFar.slice(shown.length));
        shown = answerSoFar;
      }
    });
  }
  const response = await stream.finalMessage();
  const stop = response.stop_reason as string | null;
  if (stop === "refusal") throw new Error("the model declined to answer");
  // Cut off or off-schema output is not usable JSON; asking again can work.
  if (stop === "max_tokens" || stop === "schema_enforcement_failed") {
    throw new Error("the answer came back incomplete, try asking again");
  }
  const raw = response.content.find((b) => b.type === "text")?.text ?? "{}";
  let parsed: { answer?: unknown; mentions?: unknown[]; actions?: unknown[] };
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("the answer came back incomplete, try asking again");
  }
  const answer = typeof parsed.answer === "string" ? parsed.answer.trim() : "";

  // Only actions that point at real things survive.
  const poolIds = new Set(pool.map((t) => t.id));
  const poolTextById = new Map(pool.map((t) => [t.id, t.text.trim()]));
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
    if (!kinds.includes(o.kind as AskKind)) continue;
    const base = { label, todo_id: todo, bucket_id: null, day: null, slot: null, text: null, steps: null };
    switch (o.kind) {
      case "complete":
        if (todo) actions.push({ ...base, kind: "complete" });
        break;
      case "move":
        if (todo && (bucket || o.bucket_id === null)) {
          actions.push({ ...base, kind: "move", bucket_id: bucket });
        }
        break;
      case "schedule":
        if (todo && day && slot) actions.push({ ...base, kind: "schedule", day, slot });
        break;
      case "add":
        if (text) actions.push({ ...base, kind: "add", todo_id: null, bucket_id: bucket, day, slot, text });
        break;
      case "split": {
        const steps = (Array.isArray(o.steps) ? o.steps : [])
          .filter((s): s is string => typeof s === "string" && !!s.trim())
          .map((s) => s.trim())
          .slice(0, 4);
        if (todo && steps.length >= 2) actions.push({ ...base, kind: "split", steps });
        break;
      }
      case "reword":
        if (todo && text && text !== poolTextById.get(todo)) actions.push({ ...base, kind: "reword", text });
        break;
      case "delete":
        if (todo) actions.push({ ...base, kind: "delete" });
        break;
    }
    if (actions.length >= 8) break;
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
