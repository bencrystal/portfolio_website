"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import AskPanel from "./AskPanel";

type Todo = {
  id: string;
  created_at: string;
  text: string;
  done: boolean;
  bucket_id: string | null;
  position: number;
  all_position: number;
  deleted_at?: string | null;
  // Link to the Google Calendar event created for a calendar-bucket
  // capture; set server-side at capture time, never edited after.
  event_url?: string | null;
};
type Bucket = {
  id: string;
  name: string;
  position: number;
  // Side buckets (column is still `hidden`) are parked projects: their
  // tile moves into the collapsed "Side projects" row under the main grid
  // and the watch skips them. Their tasks are otherwise unaffected.
  hidden?: boolean;
  // Archived: done project. Only ever present on entries of the
  // `archived` list from the todos payload; never shown anywhere else.
  archived?: boolean;
  // Private buckets (column is still `quiet`) keep their tile but their
  // tasks never appear in the All view (list, count, or search) and stay
  // out of anything AI drafts from the pool: lyrics and personal notes.
  quiet?: boolean;
  color?: string | null;
  // Comma-separated routing keywords; null/empty means the bucket name
  // is the only alias. Matching happens server-side at capture time.
  aliases?: string | null;
};

// One row per git repo from the Mac scanner: a short "where you left off"
// recap that renders as a collapsible card at the top of its bucket.
type RepoNote = {
  repo: string;
  bucket_id: string | null;
  summary: string | null;
  last_commit: string | null;
  dirty: string | null;
  updated_at: string;
};

// Lifetime counts from GET todos?stats=1, deleted tasks included.
type StatCounts = { captured: number; completed: number; open: number; dropped: number };
type Stats = {
  overall: StatCounts & { completed_7d: number; completed_30d: number; since: string | null };
  buckets: (StatCounts & { bucket_id: string | null; name: string; archived: boolean })[];
};

const ALL = "all";
const UNSORTED = "unsorted";
// Sentinel value in the repo picker that creates a bucket named after the repo.
const NEW_BUCKET = "__new_bucket__";

// Mutations that fail because the network is down get queued here and
// replayed in order once the connection returns.
const QUEUE_KEY = "scribe-offline-queue";
type ScribePath = "todos" | "buckets" | "repos" | "planner" | "ask";
type QueuedCall = { path: ScribePath; method: string; body?: unknown; query?: string };

function readQueue(): QueuedCall[] {
  try {
    return JSON.parse(localStorage.getItem(QUEUE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

// "5m ago" style for the first week, then a plain date.
function fmtDate(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86_400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 7 * 86_400) return `${Math.floor(s / 86_400)}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

// Stable accent color per bucket, derived from its id with the same djb2
// hash as the iOS app so both agree without storing anything.
const BUCKET_PALETTE = ["#3b82f6", "#22c55e", "#f97316", "#ec4899", "#a855f7", "#14b8a6", "#6366f1", "#ef4444"];
function bucketColor(id: string) {
  let h = 5381;
  for (let i = 0; i < id.length; i++) h = ((h << 5) + h + id.charCodeAt(i)) >>> 0;
  return BUCKET_PALETTE[h % BUCKET_PALETTE.length];
}

export default function ListView({ token }: { token: string }) {
  const [todos, setTodos] = useState<Todo[] | null>(null);
  const [buckets, setBuckets] = useState<Bucket[]>([]);
  const [archivedBuckets, setArchivedBuckets] = useState<Bucket[]>([]);
  const [archivedOpen, setArchivedOpen] = useState(false);
  // Repo recaps; cards start collapsed, this tracks which are expanded.
  const [repos, setRepos] = useState<RepoNote[]>([]);
  const [repoOpen, setRepoOpen] = useState<Set<string>>(new Set());
  const [view, setView] = useState<string>(ALL); // ALL, UNSORTED, or bucket id
  const [newText, setNewText] = useState("");
  const [search, setSearch] = useState("");
  const [doneOpen, setDoneOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [deletedTodos, setDeletedTodos] = useState<Todo[] | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  // Settings: collapsed routing-word overview, which bucket's aliases are
  // being edited, which row's "..." menu is open, and bucket-row dragging.
  const [routingOpen, setRoutingOpen] = useState(false);
  const [editingAliasesId, setEditingAliasesId] = useState<string | null>(null);
  const [bucketMenuId, setBucketMenuId] = useState<string | null>(null);
  const bucketDragId = useRef<string | null>(null);
  const [bucketDragOver, setBucketDragOver] = useState<string | null>(null);
  // AI-suggested routing words for one bucket; null words = request in flight.
  const [suggest, setSuggest] = useState<{ bucketId: string; words: string[] | null } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [newBucketName, setNewBucketName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const dragId = useRef<string | null>(null);
  const [dragOverChip, setDragOverChip] = useState<string | null>(null);
  const knownIds = useRef<Set<string> | null>(null); // for spotting fresh captures
  const [flashIds, setFlashIds] = useState<Set<string>>(new Set());
  // Which row's copy or add-to-copy button just fired (for the checkmark).
  const [copied, setCopied] = useState<{ id: string; kind: "copy" | "add" } | null>(null);
  // What we last put on the clipboard; while set (30s window) every row
  // offers an add-to-copy button that appends its task on a new line.
  const [copyBuf, setCopyBuf] = useState<string | null>(null);
  const copyBufTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // One shared undo toast for both destructive-feeling actions: deleting
  // a task and checking it done (which whisks it out of the active list).
  const [lastUndo, setLastUndo] = useState<{
    todo: Todo;
    kind: "deleted" | "done" | "filed" | "routed";
    from?: string | null; // previous bucket, for undoing a drag filing
    toName?: string; // destination name for the toast label
    text?: string; // original capture text, for undoing keyword routing
  } | null>(null);
  const [undoVisible, setUndoVisible] = useState(false);
  // Remounts the countdown ring so its drain animation restarts.
  const [undoKey, setUndoKey] = useState(0);
  const undoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const undoClearTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [dragOverRow, setDragOverRow] = useState<string | null>(null);
  // Side projects sit in a collapsed row under the main grid. The row
  // opens on tap, and also for the duration of any drag so a side bucket
  // can still be a drop target without permanently taking up the screen.
  const [sideOpen, setSideOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  // The bucket named "side projects" doubles as the gateway tile: it files
  // tasks like any bucket, and selecting it (or holding a drag over it)
  // reveals the Side set. Without such a bucket a plain switch tile stands
  // in and sideOpen tracks its fold state instead.
  const sideBucket = buckets.find((b) => b.name.trim().toLowerCase() === "side projects") ?? null;
  const sideShown = sideBucket ? view === sideBucket.id : sideOpen;
  // While dragging, the grid shows ONE set of buckets at a time so it
  // stays short: main buckets with a "Side projects" strip beneath, or the
  // side buckets with a "Main projects" strip above. Holding the dragged
  // task over a strip for a second swaps sets.
  const [dragSide, setDragSide] = useState(false);
  const [hoverZone, setHoverZone] = useState<"side" | "main" | null>(null);
  useEffect(() => {
    if (!dragging || !hoverZone) return;
    const zone = hoverZone;
    const t = setTimeout(() => {
      setDragSide(zone === "side");
      setHoverZone(null);
    }, 1000);
    return () => clearTimeout(t);
  }, [dragging, hoverZone]);
  // Clears every piece of drag state. Dropping a task on a bucket tile
  // can unmount its row (it leaves the current view) before the browser
  // fires dragend on it, so the row's own onDragEnd is not enough: drop
  // handlers call this too, and a window listener backstops both.
  function endDrag() {
    dragId.current = null;
    setDragging(false);
    setDragSide(false);
    setHoverZone(null);
    setDragOverChip(null);
    setDragOverRow(null);
  }
  useEffect(() => {
    if (!dragging) return;
    const end = () => {
      dragId.current = null;
      setDragging(false);
      setDragSide(false);
      setHoverZone(null);
      setDragOverChip(null);
      setDragOverRow(null);
    };
    window.addEventListener("drop", end);
    window.addEventListener("dragend", end);
    return () => {
      window.removeEventListener("drop", end);
      window.removeEventListener("dragend", end);
    };
  }, [dragging]);
  // iOS Safari never fires HTML5 drag events, so touch dragging runs on
  // pointer events instead: the drag handle captures the pointer and
  // elementFromPoint hit-tests chips and rows under the finger.
  const [touchGhost, setTouchGhost] = useState<{ text: string; x: number; y: number } | null>(null);
  const rowRefs = useRef(new Map<string, HTMLDivElement>());
  const prevTops = useRef(new Map<string, number>());

  // FLIP: whenever rows land in new spots (reorder, bucket move, fresh
  // capture), slide them from where they were instead of snapping.
  useLayoutEffect(() => {
    const tops = new Map<string, number>();
    // Where each row currently sits in the slide animation, if one is in
    // flight. Measured positions include this transform, so it has to be
    // removed to get the layout position, and carried over so a re-render
    // mid-slide (touch moves re-render every frame) continues the slide
    // instead of snapping back to the start and replaying it.
    const inFlight = new Map<string, number>();
    rowRefs.current.forEach((el, id) => {
      if (!el.isConnected) {
        rowRefs.current.delete(id);
        return;
      }
      const t = getComputedStyle(el).transform;
      const ty = t && t !== "none" ? new DOMMatrixReadOnly(t).m42 : 0;
      inFlight.set(id, ty);
      // Document-relative, not viewport-relative: scrolling between
      // renders must not look like every row moved (it made the whole
      // list lurch vertically on the next interaction).
      tops.set(id, el.getBoundingClientRect().top + window.scrollY - ty);
    });
    tops.forEach((top, id) => {
      const prev = prevTops.current.get(id);
      const el = rowRefs.current.get(id);
      if (!el || prev === undefined || Math.abs(prev - top) < 1) return;
      el.style.transition = "none";
      el.style.transform = `translateY(${prev - top + (inFlight.get(id) ?? 0)}px)`;
      requestAnimationFrame(() => {
        el.style.transition = "transform 0.3s ease";
        el.style.transform = "";
        el.addEventListener(
          "transitionend",
          () => {
            // Hand transitions back to the classes (color fades).
            el.style.transition = "";
          },
          { once: true }
        );
      });
    });
    prevTops.current = tops;
  });

  const [offline, setOffline] = useState(false);
  const flushing = useRef(false);

  const call = useCallback(
    async (path: ScribePath, method: string, body?: unknown, query = ""): Promise<Response> => {
      try {
        const res = await fetch(`/api/scribe/${path}?token=${encodeURIComponent(token)}${query}`, {
          method,
          headers: body ? { "Content-Type": "application/json" } : undefined,
          body: body ? JSON.stringify(body) : undefined,
        });
        if (res.status === 401) setError("Invalid link.");
        return res;
      } catch {
        // Network down. Queue mutations for replay; the optimistic state
        // update the caller already made keeps the UI truthful meanwhile.
        setOffline(true);
        if (method !== "GET") {
          localStorage.setItem(QUEUE_KEY, JSON.stringify([...readQueue(), { path, method, body, query }]));
        }
        return new Response(null, { status: 503 });
      }
    },
    [token]
  );

  const flushQueue = useCallback(async () => {
    if (flushing.current) return;
    flushing.current = true;
    try {
      let q = readQueue();
      while (q.length) {
        const item = q[0];
        try {
          await fetch(`/api/scribe/${item.path}?token=${encodeURIComponent(token)}${item.query ?? ""}`, {
            method: item.method,
            headers: item.body ? { "Content-Type": "application/json" } : undefined,
            body: item.body ? JSON.stringify(item.body) : undefined,
          });
        } catch {
          return; // still offline; keep the rest queued
        }
        // Dequeue on any server response, even an error: replaying a bad
        // request forever would wedge the whole queue.
        q = q.slice(1);
        localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
      }
      setOffline(false);
    } finally {
      flushing.current = false;
    }
  }, [token]);

  const refresh = useCallback(async () => {
    const res = await call("todos", "GET");
    if (res.ok) {
      const data = await res.json();
      setTodos(data.todos);
      setBuckets(data.buckets ?? []);
      setArchivedBuckets(data.archived ?? []);
      setError(null);
      // Briefly highlight captures that just arrived from a recording.
      const idList = (data.todos as Todo[]).map((t) => t.id);
      const ids = new Set<string>(idList);
      if (knownIds.current) {
        const fresh = idList.filter((id) => !knownIds.current!.has(id));
        if (fresh.length) {
          setFlashIds((f) => {
            const next = new Set(Array.from(f));
            fresh.forEach((id) => next.add(id));
            return next;
          });
          setTimeout(() => {
            setFlashIds((f) => {
              const next = new Set(f);
              fresh.forEach((id) => next.delete(id));
              return next;
            });
          }, 2000);
        }
      }
      knownIds.current = ids;
    }
    // Repo recaps piggyback on the same refresh tick; a failure here
    // never blocks the todo list.
    const rres = await call("repos", "GET");
    if (rres.ok) {
      const rdata = await rres.json();
      setRepos(rdata.repos ?? []);
    }
  }, [call]);

  useEffect(() => {
    // Flush before every refresh so the server catches up on queued edits
    // before its state overwrites ours.
    const tick = async () => {
      await flushQueue();
      refresh();
    };
    tick();
    const t = setInterval(tick, 15000); // pick up captures from other devices
    window.addEventListener("online", tick);
    return () => {
      clearInterval(t);
      window.removeEventListener("online", tick);
    };
  }, [refresh, flushQueue]);

  // If the selected bucket is deleted, fall back to All. Moving a bucket
  // to Side keeps it selectable, so that alone does not reset the view.
  useEffect(() => {
    if (view !== ALL && view !== UNSORTED && !buckets.some((b) => b.id === view)) {
      setView(ALL);
    }
  }, [buckets, view]);

  // ---- todo actions ----

  // The toast fades out before it unmounts instead of vanishing.
  function showUndo(
    todo: Todo,
    kind: "deleted" | "done" | "filed" | "routed",
    extra?: { from: string | null; toName: string; text?: string }
  ) {
    if (undoTimer.current) clearTimeout(undoTimer.current);
    if (undoClearTimer.current) clearTimeout(undoClearTimer.current);
    setLastUndo({ todo, kind, ...extra });
    setUndoKey((k) => k + 1);
    setUndoVisible(true);
    undoTimer.current = setTimeout(() => setUndoVisible(false), 8000);
    undoClearTimer.current = setTimeout(() => setLastUndo(null), 8600);
  }

  async function toggle(todo: Todo) {
    setTodos((ts) => ts!.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t)));
    // Checking done removes the row from the active list immediately, so
    // give the same undo window a delete gets.
    if (!todo.done) showUndo(todo, "done");
    await call("todos", "PATCH", { id: todo.id, done: !todo.done });
  }

  async function remove(todo: Todo) {
    setTodos((ts) => ts!.filter((t) => t.id !== todo.id));
    // The delete is soft on the server, so restoring is just a PATCH away.
    showUndo(todo, "deleted");
    await call("todos", "DELETE", { id: todo.id });
  }

  async function undoLast() {
    const u = lastUndo;
    if (!u) return;
    if (undoTimer.current) clearTimeout(undoTimer.current);
    if (undoClearTimer.current) clearTimeout(undoClearTimer.current);
    setUndoVisible(false);
    setLastUndo(null);
    if (u.kind === "deleted") {
      await call("todos", "PATCH", { id: u.todo.id, restore: true });
      setTodos((ts) => (ts ? [...ts, u.todo] : ts));
    } else if (u.kind === "filed") {
      const back = u.from ?? null;
      setTodos((ts) => ts!.map((t) => (t.id === u.todo.id ? { ...t, bucket_id: back } : t)));
      await call("todos", "PATCH", { id: u.todo.id, bucket_id: back });
    } else if (u.kind === "routed") {
      // Undo keyword routing: back to Unsorted, with the original text
      // (a leading trigger word may have been stripped on the way in).
      const text = u.text ?? u.todo.text;
      setTodos((ts) => ts!.map((t) => (t.id === u.todo.id ? { ...t, bucket_id: null, text } : t)));
      await call("todos", "PATCH", { id: u.todo.id, bucket_id: null, text });
    } else {
      setTodos((ts) => ts!.map((t) => (t.id === u.todo.id ? { ...t, done: false } : t)));
      await call("todos", "PATCH", { id: u.todo.id, done: false });
    }
  }

  function setClipboard(text: string, id: string, kind: "copy" | "add") {
    navigator.clipboard.writeText(text);
    if (copyBufTimer.current) clearTimeout(copyBufTimer.current);
    setCopyBuf(text);
    copyBufTimer.current = setTimeout(() => setCopyBuf(null), 30000);
    setCopied({ id, kind });
    setTimeout(() => setCopied((c) => (c?.id === id && c.kind === kind ? null : c)), 1500);
  }

  function copyText(todo: Todo) {
    setClipboard(todo.text, todo.id, "copy");
  }

  // Appends this task to the last-copied text, one task per line. We track
  // the text ourselves since iOS will not let the page read the clipboard.
  function appendCopy(todo: Todo) {
    if (!copyBuf) return;
    setClipboard(`${copyBuf}\n${todo.text}`, todo.id, "add");
  }

  async function add() {
    const text = newText.trim();
    if (!text) return;
    setNewText("");
    const bucket_id = view === UNSORTED || view === ALL ? null : view;
    const res = await call("todos", "POST", { text, bucket_id });
    if (res.status === 503) {
      // Offline: show it locally now; the queued POST creates the real row
      // and the next successful refresh swaps this stand-in for it.
      const top = Math.max(0, ...todos!.map((t) => Math.max(t.position, t.all_position)));
      setTodos((ts) => [
        ...ts!,
        {
          id: `local-${Date.now()}`,
          created_at: new Date().toISOString(),
          text,
          done: false,
          bucket_id,
          position: top + 1,
          all_position: top + 1,
        },
      ]);
      return;
    }
    // Keyword routing happens server-side on unsorted adds; surface where
    // the capture landed with an undo, since a misfile into a quiet bucket
    // would otherwise vanish from All without a trace.
    if (res.ok && bucket_id === null) {
      const data = await res.json();
      const routed: Todo | undefined = data?.todo;
      if (routed?.bucket_id) {
        showUndo(routed, "routed", {
          from: null,
          toName: bucketName(routed.bucket_id) ?? "bucket",
          text,
        });
      }
    }
    refresh();
  }

  function startEdit(todo: Todo) {
    setEditingId(todo.id);
    setEditText(todo.text);
  }

  async function saveEdit() {
    const id = editingId;
    const text = editText.trim();
    setEditingId(null);
    if (!id || !text) return;
    setTodos((ts) => ts!.map((t) => (t.id === id ? { ...t, text } : t)));
    await call("todos", "PATCH", { id, text });
  }

  async function moveToBucket(id: string, bucketId: string | null) {
    // Only reached from drag drops, where a misdrop on the wrong chip is
    // the easiest mistake to make: give filing the same undo window.
    const todo = todos?.find((t) => t.id === id);
    if (todo && todo.bucket_id !== bucketId) {
      const toName = bucketId ? bucketName(bucketId) ?? "bucket" : "Unsorted";
      showUndo(todo, "filed", { from: todo.bucket_id, toName });
    }
    setTodos((ts) => ts!.map((t) => (t.id === id ? { ...t, bucket_id: bucketId } : t)));
    await call("todos", "PATCH", { id, bucket_id: bucketId });
  }

  // Drop dragged item onto target: place it just above target in the list.
  // The All view has its own ordering (all_position, seeded from recency)
  // that is independent of the per-bucket order.
  async function reorder(id: string, targetId: string) {
    if (!id || id === targetId || !todos) return;
    const field = view === ALL ? "all_position" : "position";
    const list = activeList();
    const targetIdx = list.findIndex((t) => t.id === targetId);
    if (targetIdx < 0) return;
    const above = list[targetIdx - 1];
    const target = list[targetIdx];
    const pos = above ? (above[field] + target[field]) / 2 : target[field] + 1;
    setTodos((ts) => ts!.map((t) => (t.id === id ? { ...t, [field]: pos } : t)));
    await call("todos", "PATCH", { id, [field]: pos });
  }

  // ---- touch drag (pointer events; HTML5 DnD does not fire on iOS) ----

  function dropTargetAt(x: number, y: number) {
    const el = document.elementFromPoint(x, y);
    const chipId = el?.closest<HTMLElement>("[data-chip-id]")?.dataset.chipId ?? null;
    const rowId = el?.closest<HTMLElement>("[data-row-id]")?.dataset.rowId ?? null;
    const zone = (el?.closest<HTMLElement>("[data-drop-zone]")?.dataset.dropZone ?? null) as
      | "side"
      | "main"
      | null;
    // The All chip is not a drop target (dropping there changes nothing).
    return { chipId: chipId === ALL ? null : chipId, rowId, zone };
  }

  function touchDragStart(e: React.PointerEvent, todo: Todo) {
    if (e.pointerType !== "touch") return; // mouse keeps the HTML5 path
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragId.current = todo.id;
    setDragging(true);
    setDragSide(sideShown);
    setTouchGhost({ text: todo.text, x: e.clientX, y: e.clientY });
  }

  function touchDragMove(e: React.PointerEvent) {
    if (!dragId.current || !touchGhost) return;
    setTouchGhost((g) => (g ? { ...g, x: e.clientX, y: e.clientY } : g));
    const { chipId, rowId, zone } = dropTargetAt(e.clientX, e.clientY);
    setDragOverChip(chipId);
    setDragOverRow(chipId ? null : rowId !== dragId.current ? rowId : null);
    setHoverZone(zone);
  }

  function touchDragEnd(e: React.PointerEvent) {
    const id = dragId.current;
    if (!id || !touchGhost) return;
    dragId.current = null;
    setDragging(false);
    setDragSide(false);
    setHoverZone(null);
    setTouchGhost(null);
    setDragOverChip(null);
    setDragOverRow(null);
    if (e.type === "pointercancel") return;
    const { chipId, rowId } = dropTargetAt(e.clientX, e.clientY);
    if (chipId) moveToBucket(id, chipId === UNSORTED ? null : chipId);
    else if (rowId && rowId !== id) reorder(id, rowId);
  }

  // ---- bucket actions ----

  async function addBucket() {
    const name = newBucketName.trim();
    if (!name) return;
    setNewBucketName("");
    await call("buckets", "POST", { name });
    refresh();
  }

  async function renameBucket(id: string, name: string) {
    if (!name.trim()) return;
    setBuckets((bs) => bs.map((b) => (b.id === id ? { ...b, name: name.trim() } : b)));
    await call("buckets", "PATCH", { id, name });
  }

  // Hidden buckets keep their items but disappear from the grid,
  // so dormant projects do not clutter the view.
  async function setBucketHidden(id: string, hidden: boolean) {
    setBuckets((bs) => bs.map((b) => (b.id === id ? { ...b, hidden } : b)));
    await call("buckets", "PATCH", { id, hidden });
  }

  async function setBucketQuiet(id: string, quiet: boolean) {
    setBuckets((bs) => bs.map((b) => (b.id === id ? { ...b, quiet } : b)));
    await call("buckets", "PATCH", { id, quiet });
  }

  // Routing keywords: a leading trigger or unique match anywhere in a new
  // capture files it into this bucket automatically.
  async function setBucketAliases(id: string, aliases: string) {
    const value = aliases.trim() || null;
    setBuckets((bs) => bs.map((b) => (b.id === id ? { ...b, aliases: value } : b)));
    await call("buckets", "PATCH", { id, aliases: value });
  }

  // null resets to the automatic hash-derived color.
  async function setBucketColor(id: string, color: string | null) {
    setBuckets((bs) => bs.map((b) => (b.id === id ? { ...b, color } : b)));
    await call("buckets", "PATCH", { id, color });
  }

  // Ask Haiku for routing words that point exclusively at this bucket;
  // each suggestion becomes a chip the user can tap to adopt.
  async function suggestWords(bucketId: string) {
    setSuggest({ bucketId, words: null });
    try {
      const res = await fetch(`/api/scribe/suggest-words?token=${encodeURIComponent(token)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bucketId }),
      });
      const data = res.ok ? await res.json() : { words: [] };
      setSuggest((s) => (s?.bucketId === bucketId ? { bucketId, words: data.words ?? [] } : s));
    } catch {
      setSuggest((s) => (s?.bucketId === bucketId ? { bucketId, words: [] } : s));
    }
  }

  // Adopting a suggestion keeps the existing words (including the implicit
  // bucket-name default) so nothing that routed before stops routing.
  function acceptWord(b: Bucket, w: string) {
    setBucketAliases(b.id, [...wordsOf(b), w].join(", "));
    setSuggest((s) => (s?.bucketId === b.id ? { ...s, words: (s.words ?? []).filter((x) => x !== w) } : s));
  }

  // Drag a settings row onto another to reorder the bucket grid.
  // Fractional positions mean no other rows need updating.
  // One-step reorder from the arrow buttons: works on touch, where the
  // HTML5 drag handle does nothing, and is more precise than dragging.
  async function moveBucket(id: string, dir: -1 | 1) {
    const idx = buckets.findIndex((b) => b.id === id);
    const swapIdx = idx + dir;
    if (idx < 0 || swapIdx < 0 || swapIdx >= buckets.length) return;
    const neighbor = buckets[swapIdx];
    const beyond = buckets[swapIdx + dir] as Bucket | undefined;
    // Land between the neighbor and whatever lies beyond it, or past the
    // neighbor when it is the first or last bucket.
    const position = beyond ? (neighbor.position + beyond.position) / 2 : neighbor.position + dir;
    setBuckets((bs) =>
      bs.map((b) => (b.id === id ? { ...b, position } : b)).sort((a, b) => a.position - b.position),
    );
    await call("buckets", "PATCH", { id, position });
  }

  async function reorderBucket(id: string, overId: string) {
    if (id === overId) return;
    const rest = buckets.filter((b) => b.id !== id);
    const idx = rest.findIndex((b) => b.id === overId);
    const moved = buckets.find((b) => b.id === id);
    if (idx < 0 || !moved) return;
    const prev = rest[idx - 1]?.position;
    const position = prev === undefined ? rest[idx].position - 1 : (prev + rest[idx].position) / 2;
    setBuckets([...rest.slice(0, idx), { ...moved, position }, ...rest.slice(idx)]);
    await call("buckets", "PATCH", { id, position });
  }

  // Archive: the bucket and its tasks leave every view and every client,
  // but nothing is lost. Reversible from the Archived section below.
  async function archiveBucket(id: string) {
    const bucket = buckets.find((b) => b.id === id);
    if (!bucket) return;
    setBucketMenuId(null);
    setBuckets((bs) => bs.filter((b) => b.id !== id));
    setArchivedBuckets((as) => [...as, { ...bucket, archived: true }]);
    setTodos((ts) => ts!.filter((t) => t.bucket_id !== id));
    if (view === id) setView(ALL);
    await call("buckets", "PATCH", { id, archived: true });
    refresh();
  }

  async function restoreBucket(id: string) {
    const bucket = archivedBuckets.find((b) => b.id === id);
    if (!bucket) return;
    setArchivedBuckets((as) => as.filter((b) => b.id !== id));
    setBuckets((bs) => [...bs, { ...bucket, archived: false }].sort((a, b) => a.position - b.position));
    await call("buckets", "PATCH", { id, archived: false });
    refresh();
  }

  // Deleting an archived bucket releases its items back to Unsorted.
  async function deleteArchivedBucket(id: string) {
    if (!confirm("Delete this archived bucket? Its items go back to Unsorted.")) return;
    setArchivedBuckets((as) => as.filter((b) => b.id !== id));
    await call("buckets", "DELETE", { id });
    refresh();
  }

  async function deleteBucket(id: string) {
    if (!confirm("Delete this bucket? Its items go back to Unsorted.")) return;
    setBuckets((bs) => bs.filter((b) => b.id !== id));
    setTodos((ts) => ts!.map((t) => (t.bucket_id === id ? { ...t, bucket_id: null } : t)));
    await call("buckets", "DELETE", { id });
  }

  // ---- recently deleted ----

  async function loadDeleted() {
    const res = await call("todos", "GET", undefined, "&deleted=1");
    if (res.ok) setDeletedTodos((await res.json()).todos);
  }

  async function loadStats() {
    const res = await call("todos", "GET", undefined, "&stats=1");
    if (res.ok) setStats(await res.json());
  }

  async function restore(id: string) {
    setDeletedTodos((ts) => (ts ? ts.filter((t) => t.id !== id) : ts));
    await call("todos", "PATCH", { id, restore: true });
    refresh();
  }

  // ---- derived lists ----

  // Jump to a task from the Ask panel: open the bucket it lives in (or
  // Unsorted), drop any search, light its row for a moment and scroll it
  // into view so it can be checked off right there.
  function locateTodo(id: string) {
    const todo = todos?.find((t) => t.id === id);
    if (!todo) {
      refresh();
      return;
    }
    setSearch("");
    setView(todo.bucket_id ?? UNSORTED);
    if (todo.done) setDoneOpen(true);
    setFlashIds((f) => {
      const next = new Set(Array.from(f));
      next.add(id);
      return next;
    });
    setTimeout(() => {
      setFlashIds((f) => {
        const next = new Set(f);
        next.delete(id);
        return next;
      });
    }, 2500);
    // The row may not exist until the view change renders.
    setTimeout(() => rowRefs.current.get(id)?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  }
  function isQuiet(bucketId: string | null) {
    return !!bucketId && !!buckets.find((b) => b.id === bucketId)?.quiet;
  }
  function inView(t: Todo) {
    // Quiet buckets are fully absent from All: no rows, no search hits.
    if (view === ALL) return !isQuiet(t.bucket_id);
    return view === UNSORTED ? t.bucket_id === null : t.bucket_id === view;
  }
  function matches(t: Todo) {
    return !search.trim() || t.text.toLowerCase().includes(search.trim().toLowerCase());
  }
  function byViewOrder(a: Todo, b: Todo) {
    return view === ALL ? b.all_position - a.all_position : b.position - a.position;
  }
  function activeList() {
    return (todos ?? []).filter((t) => !t.done && inView(t) && matches(t)).sort(byViewOrder);
  }
  function doneList() {
    return (todos ?? []).filter((t) => t.done && inView(t) && matches(t)).sort(byViewOrder);
  }
  function bucketName(id: string | null) {
    return id ? buckets.find((b) => b.id === id)?.name ?? null : null;
  }
  // Stored custom color wins; otherwise the stable hash-derived one.
  function colorOf(id: string) {
    return (buckets.find((b) => b.id === id) ?? archivedBuckets.find((b) => b.id === id))?.color || bucketColor(id);
  }
  // The routing keywords a bucket answers to; its name when none are set.
  function wordsOf(b: Bucket) {
    return (b.aliases ?? b.name)
      .split(",")
      .map((w) => w.trim().toLowerCase())
      .filter(Boolean);
  }
  // Words claimed by 2+ buckets never route (the capture stays Unsorted),
  // so the overview flags them.
  const wordClaims = new Map<string, number>();
  buckets.forEach((b) => wordsOf(b).forEach((w) => wordClaims.set(w, (wordClaims.get(w) ?? 0) + 1)));

  // ---- repo recaps ----

  function toggleRepo(name: string) {
    setRepoOpen((s) => {
      const next = new Set(s);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }

  // Assign (or unassign) a repo to a bucket; the server remembers, so the
  // scanner never asks again.
  async function assignRepo(repo: string, bucket_id: string | null) {
    setRepos((rs) => rs.map((r) => (r.repo === repo ? { ...r, bucket_id } : r)));
    await call("repos", "PATCH", { repo, bucket_id });
  }

  // Shortcut for the picker: a repo becomes its own bucket, named after
  // it and filed as Side so it does not crowd the main grid, then the
  // repo's recaps are assigned to it.
  async function bucketFromRepo(repo: string) {
    const res = await call("buckets", "POST", { name: repo, hidden: true });
    if (!res.ok) return;
    const data = (await res.json()) as { bucket?: Bucket };
    const bucket = data.bucket;
    if (!bucket) return;
    setBuckets((bs) => [...bs, bucket]);
    await assignRepo(repo, bucket.id);
    refresh();
  }

  // Drop a recap entirely (archived or irrelevant repo). It reappears as
  // unassigned if the scanner sees new activity there.
  async function dismissRepo(repo: string) {
    setRepos((rs) => rs.filter((r) => r.repo !== repo));
    await call("repos", "DELETE", { repo });
  }

  if (error) return <main className="p-10 text-neutral-200">{error}</main>;
  if (!todos) return <main className="p-10 text-neutral-200">Loading...</main>;

  const active = activeList();
  const done = doneList();

  // The tile that leads to the other bucket set. It sits in the grid like
  // a bucket: last slot for "Side projects", first slot for "Main
  // projects" (the back position). At rest the side tile folds the side
  // grid open and closed. During a drag, holding the task over the tile
  // for a second swaps sets; a fill sweeps across it as progress.
  const switchTile = (zone: "side" | "main") => {
    // The side tile is the real "side projects" bucket when one exists:
    // same color dot, count, selection, and drop filing as any chip.
    const bucket = zone === "side" ? sideBucket : null;
    const c = bucket ? colorOf(bucket.id) : null;
    const label = bucket ? bucket.name : zone === "side" ? "Side projects" : "Main projects";
    const count = bucket
      ? todos.filter((t) => !t.done && t.bucket_id === bucket.id).length
      : buckets.filter((b) => (zone === "side" ? b.hidden : !b.hidden)).length;
    const holding = dragging && hoverZone === zone;
    const over = !!bucket && dragOverChip === bucket.id;
    const selected = !!bucket && view === bucket.id;
    const open = zone === "side" && !dragging && sideShown;
    return (
      <button
        key={`switch-${zone}`}
        data-chip-id={bucket?.id}
        data-drop-zone={zone}
        onClick={() => {
          // A click cannot land mid-drag, so if drag state is still set
          // it is stale: clear it rather than ignoring the click.
          endDrag();
          if (zone === "main") {
            // Back out of the side set to the main grid.
            setSideOpen(false);
            if (buckets.some((b) => b.id === view && (b.hidden || b.id === sideBucket?.id))) setView(ALL);
          } else if (bucket) setView(bucket.id);
          else setSideOpen((o) => !o);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setHoverZone(zone);
          if (bucket) setDragOverChip(bucket.id);
        }}
        onDragLeave={() => {
          setHoverZone((z) => (z === zone ? null : z));
          if (bucket) setDragOverChip((x) => (x === bucket.id ? null : x));
        }}
        onDrop={(e) => {
          e.preventDefault();
          const id = dragId.current;
          endDrag();
          if (bucket && id) moveToBucket(id, bucket.id);
        }}
        className={`relative flex h-16 items-start overflow-hidden rounded-lg border-[1.5px] border-dashed p-3 text-left transition-all duration-150 ${
          holding || over ? "scale-105" : "hover:-translate-y-px"
        } ${
          c
            ? "text-neutral-200 hover:brightness-125"
            : holding
              ? "border-neutral-300 text-neutral-100"
              : open
                ? "border-neutral-500 text-neutral-300"
                : "border-neutral-700 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300"
        }`}
        style={
          c
            ? holding || over
              ? { borderColor: c, backgroundColor: `${c}59` }
              : selected
                ? { borderColor: c, backgroundColor: `${c}2e` }
                : { borderColor: `${c}99`, backgroundColor: "#171717" }
            : undefined
        }
        title={
          zone === "main"
            ? "Back to main projects"
            : bucket
              ? `${bucket.name}: tap to open, hold a dragged task here to show the side buckets`
              : sideShown
                ? "Collapse side projects"
                : "Show side projects"
        }
      >
        <span
          className="pointer-events-none absolute inset-y-0 left-0 bg-neutral-400/30"
          style={{ width: holding ? "100%" : "0%", transition: holding ? "width 1s linear" : "none" }}
        />
        <span className="relative line-clamp-2 pr-4 text-sm font-medium leading-tight">
          {zone === "main" ? "↑ " : ""}
          {label}
        </span>
        <span className="pointer-events-none absolute right-2 top-1.5 text-[10px] tabular-nums opacity-55">
          {dragging ? "hold" : count > 0 ? count : ""}
        </span>
      </button>
    );
  };

  // The All tile is not a drop target: dropping there would not change
  // which bucket an item belongs to. Bucket tiles highlight in their own
  // color when selected or when a dragged task hovers over them.
  const chip = (id: string, label: string, count: number) => {
    const c = id === ALL || id === UNSORTED ? null : colorOf(id);
    const over = dragOverChip === id;
    const selected = view === id;
    return (
      <button
        key={id}
        data-chip-id={id}
        onClick={() => setView(id)}
        onDragOver={
          id === ALL
            ? undefined
            : (e) => {
                e.preventDefault();
                setDragOverChip(id);
              }
        }
        onDragLeave={id === ALL ? undefined : () => setDragOverChip((c) => (c === id ? null : c))}
        onDrop={
          id === ALL
            ? undefined
            : (e) => {
                e.preventDefault();
                const dragged = dragId.current;
                endDrag();
                if (dragged) moveToBucket(dragged, id === UNSORTED ? null : id);
              }
        }
        // Fixed height so every tile is the same drop target. The bucket
        // color is the border; the name has the full width for two lines
        // and the count is a small corner number that costs no layout.
        className={`relative flex h-16 items-start rounded-lg border-[1.5px] p-3 text-left transition-all duration-150 ${
          over ? "scale-105" : "hover:-translate-y-px"
        } ${
          c
            ? "text-neutral-200 hover:brightness-125"
            : over
              ? "border-blue-400 bg-blue-950 text-blue-200"
              : selected
                ? "border-neutral-300 bg-neutral-200 text-neutral-900"
                : "border-neutral-700 bg-neutral-900 text-neutral-300 hover:border-neutral-500"
        }`}
        style={
          c
            ? over
              ? { borderColor: c, backgroundColor: `${c}59` }
              : selected
                ? { borderColor: c, backgroundColor: `${c}2e` }
                : { borderColor: `${c}8c`, backgroundColor: "#171717" }
            : undefined
        }
      >
        <span className="line-clamp-2 pr-4 text-sm font-medium leading-tight">{label}</span>
        <span className="pointer-events-none absolute right-2 top-1.5 text-[10px] tabular-nums opacity-55">
          {count > 0 ? count : ""}
        </span>
      </button>
    );
  };

  const row = (todo: Todo) => (
    // Wrapper owns the drop targeting so an animated gap can open above
    // the row, previewing where the dragged task would land.
    <div
      key={todo.id}
      data-row-id={todo.id}
      ref={(el) => {
        if (el) rowRefs.current.set(todo.id, el);
        else rowRefs.current.delete(todo.id);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        if (dragId.current && dragId.current !== todo.id) setDragOverRow(todo.id);
      }}
      onDragLeave={() => setDragOverRow((r) => (r === todo.id ? null : r))}
      onDrop={(e) => {
        e.preventDefault();
        const dragged = dragId.current;
        endDrag();
        if (dragged) reorder(dragged, todo.id);
      }}
    >
      <div
        className="pointer-events-none"
        style={{
          height: dragOverRow === todo.id && dragId.current !== todo.id ? 44 : 0,
          transition: "height 0.15s ease",
        }}
      />
      <div
        draggable
        onDragStart={() => {
          dragId.current = todo.id;
          setDragging(true);
          setDragSide(sideShown);
        }}
        onDragEnd={endDrag}
        className={`group relative flex items-center gap-3 border-b border-neutral-800 py-3 transition-colors duration-1000 ${
          copyBuf ? "pr-32" : "pr-20"
        }`}
      // Fresh captures glow briefly; in All, rows carry a whisper of their
      // bucket's color under everything else.
      style={
        flashIds.has(todo.id)
          ? { backgroundColor: "rgba(147, 197, 253, 0.15)" }
          : todo.bucket_id
            ? // Tinted in every view, not just All: inside a bucket the
              // wash of its color confirms which bucket is on screen.
              { backgroundColor: `${colorOf(todo.bucket_id)}1f` }
            : undefined
      }
    >
      {/* touch-none stops iOS from scrolling instead of dragging. The
          hitbox is much wider than the two glyphs (about a timestamp's
          worth) and stretches the full row height on wrapped tasks, but
          stops short of the checkbox so taps there stay taps. */}
      <span
        className="-my-3 -ml-3 -mr-3 flex cursor-grab touch-none select-none items-center self-stretch py-3 pl-3 pr-4 text-neutral-700"
        title="Drag to reorder or onto a bucket"
        onPointerDown={(e) => touchDragStart(e, todo)}
        onPointerMove={touchDragMove}
        onPointerUp={touchDragEnd}
        onPointerCancel={touchDragEnd}
      >
        ::
      </span>
      <input type="checkbox" checked={todo.done} onChange={() => toggle(todo)} className="h-4 w-4" />
      {editingId === todo.id ? (
        <input
          autoFocus
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={(e) => {
            if (e.key === "Enter") saveEdit();
            if (e.key === "Escape") setEditingId(null);
          }}
          className="flex-1 rounded border border-neutral-600 bg-neutral-900 px-2 py-1 text-neutral-100"
        />
      ) : (
        <span
          onClick={() => startEdit(todo)}
          className={`flex-1 cursor-text ${todo.done ? "text-neutral-600 line-through" : ""}`}
        >
          {todo.text}
        </span>
      )}
      {todo.event_url && (
        <a
          href={todo.event_url}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-sm leading-none text-neutral-500 hover:text-neutral-200"
          title="Open in Google Calendar"
          aria-label="Open in Google Calendar"
        >
          &#128197;
        </a>
      )}
      {/* On desktop the tag and date sit in fixed right-aligned columns so
          they line up down the list; on the phone they stay compact. */}
      {view === ALL && todo.bucket_id && bucketName(todo.bucket_id) && (
        <span className="flex shrink-0 justify-end sm:w-28">
          <span
            className="max-w-full truncate rounded px-1.5 py-0.5 text-xs"
            style={{ color: colorOf(todo.bucket_id), backgroundColor: `${colorOf(todo.bucket_id)}33` }}
          >
            {bucketName(todo.bucket_id)}
          </span>
        </span>
      )}
      <span className="shrink-0 text-xs text-neutral-600 sm:w-14 sm:text-right">{fmtDate(todo.created_at)}</span>
      {/* Bordered pills, vertically centered on the row (top-anchoring
          looked offset on tasks that wrap to multiple lines). Padded well
          past the glyphs so they are easy to hit on the phone. */}
      {copyBuf && (
        <button
          onClick={() => appendCopy(todo)}
          className="absolute right-20 top-1/2 -translate-y-1/2 rounded-md border border-neutral-700 bg-neutral-900 p-1.5 text-neutral-500 transition-opacity duration-150 hover:border-neutral-500 hover:text-neutral-200 sm:opacity-0 sm:group-hover:opacity-100"
          aria-label="Add to copied text"
          title="Add to copied text (new line)"
        >
          {copied?.id === todo.id && copied.kind === "add" ? "\u2713" : "+\u29c9"}
        </button>
      )}
      <button
        onClick={() => copyText(todo)}
        className="absolute right-10 top-1/2 -translate-y-1/2 rounded-md border border-neutral-700 bg-neutral-900 p-1.5 text-neutral-500 transition-opacity duration-150 hover:border-neutral-500 hover:text-neutral-200 sm:opacity-0 sm:group-hover:opacity-100"
        aria-label="Copy text"
        title="Copy text"
      >
        {copied?.id === todo.id && copied.kind === "copy" ? "\u2713" : "\u29c9"}
      </button>
      {/* Same horizontal spot on every row so repeated deletes do not
          require moving the pointer sideways. */}
      <button
        onClick={() => remove(todo)}
        className="absolute right-1 top-1/2 -translate-y-1/2 rounded-md border border-red-950 bg-neutral-900 p-1.5 text-red-800 transition-opacity duration-150 hover:border-red-700 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100"
        aria-label="Delete"
      >
        x
      </button>
      </div>
    </div>
  );

  // Collapsed: one line (repo name, dirty count, freshness). Expanded:
  // the Haiku bullets and last commit subject.
  const repoCard = (r: RepoNote) => {
    const open = repoOpen.has(r.repo);
    const c = r.bucket_id ? colorOf(r.bucket_id) : "#737373";
    return (
      <div
        key={r.repo}
        className="mb-1.5 rounded-md border border-neutral-800 bg-neutral-900/60 px-3 py-1.5 text-sm"
        style={{ borderLeft: `3px solid ${c}` }}
      >
        <div className="flex items-center gap-2">
          <button onClick={() => toggleRepo(r.repo)} className="flex min-w-0 flex-1 items-center gap-2 text-left">
            <span className="inline-block w-3 text-neutral-500">{open ? "\u25be" : "\u25b8"}</span>
            <span className="truncate font-medium text-neutral-300">{r.repo}</span>
            {r.dirty && <span className="shrink-0 rounded bg-amber-950/60 px-1.5 py-0.5 text-[11px] text-amber-500">{r.dirty}</span>}
          </button>
          {/* Repos parked in the side projects bucket can be split out
              into a side bucket of their own. */}
          {sideBucket && r.bucket_id === sideBucket.id && (
            <button
              onClick={() => bucketFromRepo(r.repo)}
              className="shrink-0 rounded border border-neutral-700 px-1.5 py-0.5 text-[11px] text-neutral-400 hover:border-neutral-500 hover:text-neutral-200"
              title={`Make a side bucket named "${r.repo}" and move this repo into it`}
            >
              + bucket
            </button>
          )}
          <span className="shrink-0 text-xs text-neutral-600">{fmtDate(r.updated_at)}</span>
        </div>
        {open && (
          <div className="mt-1 space-y-1 pl-5 text-xs text-neutral-400">
            {r.summary &&
              r.summary.split("\n").filter(Boolean).map((line, i) => <p key={i}>{line}</p>)}
            {r.last_commit && <p className="text-neutral-600">Last commit: {r.last_commit}</p>}
            {!r.summary && !r.last_commit && <p className="text-neutral-600">No details yet.</p>}
          </div>
        )}
      </div>
    );
  };

  // A bucket holding several repos (side projects collects every repo
  // without a bucket of its own) shows them as one wrapping line of
  // chips; tapping a chip opens that repo's full card underneath.
  const repoChip = (r: RepoNote) => {
    const open = repoOpen.has(r.repo);
    return (
      <button
        key={r.repo}
        onClick={() => toggleRepo(r.repo)}
        title={[r.dirty, `updated ${fmtDate(r.updated_at)}`].filter(Boolean).join(", ")}
        className={`flex max-w-[12rem] items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs transition-colors ${
          open
            ? "border-neutral-500 bg-neutral-800 text-neutral-200"
            : "border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:border-neutral-600 hover:text-neutral-200"
        }`}
      >
        <span className="truncate">{r.repo}</span>
        {r.dirty && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-label={r.dirty} />}
      </button>
    );
  };

  const bucketRepos = view !== ALL && view !== UNSORTED ? repos.filter((r) => r.bucket_id === view) : [];
  const unassignedRepos = repos.filter((r) => r.bucket_id === null);

  return (
    <main className="mx-auto min-h-screen max-w-3xl bg-neutral-950 px-5 py-6 text-neutral-100">
      {offline && (
        <p className="mb-2 rounded-md border border-amber-900 bg-amber-950/50 px-3 py-1.5 text-xs text-amber-400">
          Offline: changes are saved on this device and will sync when you reconnect.
        </p>
      )}
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Todos</h1>
        <div className="flex items-center gap-2">
          {process.env.NEXT_PUBLIC_PLANNER_ENABLED !== "0" && (
            <a
              href="/plan"
              className="rounded-md border border-neutral-700 px-3 py-1 text-sm text-neutral-400 hover:text-neutral-200"
            >
              Plan
            </a>
          )}
          {/* Ask the task agent. A word on desktop, a quiet mark on a phone. */}
          <button
            onClick={() => setAskOpen(true)}
            className="rounded-md border border-neutral-700 px-3 py-1 text-sm text-neutral-400 hover:text-neutral-200"
            title="Ask about your tasks"
          >
            <span className="hidden sm:inline">Ask</span>
            <span className="sm:hidden">✦</span>
          </button>
          <button
            onClick={() => {
              setSettingsOpen((o) => !o);
              if (!settingsOpen) {
                loadDeleted();
                loadStats();
              }
            }}
            className="rounded-md border border-neutral-700 px-3 py-1 text-sm text-neutral-400 hover:text-neutral-200"
          >
            {settingsOpen ? "Close" : "Settings"}
          </button>
        </div>
      </div>

      {settingsOpen ? (
        <section>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-neutral-500">Buckets</h2>

          <button
            onClick={() => setRoutingOpen((o) => !o)}
            className="mb-2 flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-300"
            title="Every keyword that files new captures into a bucket automatically"
          >
            <span className="inline-block w-3">{routingOpen ? "\u25be" : "\u25b8"}</span>
            Routing words
          </button>
          {routingOpen && (
            <div className="mb-4 flex flex-wrap gap-1.5">
              {buckets.flatMap((b) =>
                wordsOf(b).map((w) => {
                  const clash = (wordClaims.get(w) ?? 0) > 1;
                  return (
                    <button
                      key={`${b.id}:${w}`}
                      onClick={() => setEditingAliasesId(b.id)}
                      title={clash ? `"${w}" is claimed by more than one bucket, so it never routes` : b.name}
                      className={`rounded px-1.5 py-0.5 text-xs ${clash ? "ring-1 ring-amber-500" : ""}`}
                      style={{ color: colorOf(b.id), backgroundColor: `${colorOf(b.id)}33` }}
                    >
                      {w}
                    </button>
                  );
                }),
              )}
            </div>
          )}

          {buckets.map((b, i) => (
            <div
              key={b.id}
              onDragOver={(e) => {
                if (bucketDragId.current) {
                  e.preventDefault();
                  setBucketDragOver(b.id);
                }
              }}
              onDragLeave={() => setBucketDragOver((x) => (x === b.id ? null : x))}
              onDrop={() => {
                if (bucketDragId.current) reorderBucket(bucketDragId.current, b.id);
                bucketDragId.current = null;
                setBucketDragOver(null);
              }}
              className={`border-b py-2 transition-[border-color,box-shadow] ${
                bucketDragOver === b.id ? "border-neutral-300 shadow-[0_-2px_0_0_theme(colors.neutral.300)]" : "border-neutral-800"
              }`}
            >
              <div className="flex items-center gap-2">
              {/* Reorder controls: arrows for one-step moves (the only way
                  on touch), and a wide drag handle for longer hops. */}
              <div className="flex shrink-0 flex-col">
                <button
                  onClick={() => moveBucket(b.id, -1)}
                  disabled={i === 0}
                  className="px-1 text-[10px] leading-3 text-neutral-500 hover:text-neutral-200 disabled:opacity-20 disabled:hover:text-neutral-500"
                  title="Move up"
                  aria-label="Move bucket up"
                >
                  &#9650;
                </button>
                <button
                  onClick={() => moveBucket(b.id, 1)}
                  disabled={i === buckets.length - 1}
                  className="px-1 text-[10px] leading-3 text-neutral-500 hover:text-neutral-200 disabled:opacity-20 disabled:hover:text-neutral-500"
                  title="Move down"
                  aria-label="Move bucket down"
                >
                  &#9660;
                </button>
              </div>
              <span
                draggable
                onDragStart={(e) => {
                  bucketDragId.current = b.id;
                  e.dataTransfer.effectAllowed = "move";
                }}
                onDragEnd={() => {
                  bucketDragId.current = null;
                  setBucketDragOver(null);
                }}
                className="-my-2 flex cursor-grab select-none items-center self-stretch px-2 text-base text-neutral-600 hover:text-neutral-300"
                title="Drag onto another bucket to place this one above it"
              >
                &#8942;&#8942;
              </span>
              <input
                type="color"
                value={colorOf(b.id)}
                // Update locally while the picker drags, save when it closes.
                onChange={(e) => setBuckets((bs) => bs.map((x) => (x.id === b.id ? { ...x, color: e.target.value } : x)))}
                onBlur={(e) => call("buckets", "PATCH", { id: b.id, color: e.target.value })}
                className="h-6 w-6 shrink-0 cursor-pointer rounded border-none bg-transparent"
                title="Bucket color"
              />
              {b.color && (
                <button
                  onClick={() => setBucketColor(b.id, null)}
                  className="text-xs text-neutral-600 hover:text-neutral-400"
                  title="Reset to automatic color"
                >
                  Auto
                </button>
              )}
              <input
                defaultValue={b.name}
                onBlur={(e) => e.target.value !== b.name && renameBucket(b.id, e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
                className={`min-w-0 flex-1 rounded border border-transparent bg-transparent px-2 py-1 hover:border-neutral-700 focus:border-neutral-600 focus:bg-neutral-900 ${
                  b.hidden ? "text-neutral-600" : ""
                }`}
              />
              <button
                onClick={() => {
                  // Leaving Private re-exposes the tasks to All, search, the
                  // planner, and anything AI drafts from the pool.
                  if (
                    b.quiet &&
                    !window.confirm(`Make "${b.name}" searchable again? Its tasks will show in All, search, the planner, and AI drafts.`)
                  ) {
                    return;
                  }
                  setBucketQuiet(b.id, !b.quiet);
                }}
                title={
                  b.quiet
                    ? "Private: tasks stay out of the All view, search, and AI planning. Tap to make them searchable."
                    : "Searchable: tasks appear in the All view, search, and AI planning. Tap to make them private."
                }
                className={`shrink-0 rounded-full border px-2 py-0.5 text-xs ${
                  b.quiet ? "border-purple-900 text-purple-400 hover:text-purple-300" : "border-neutral-600 text-neutral-300"
                }`}
              >
                {b.quiet ? "Private" : "Searchable"}
              </button>
              <button
                onClick={() => setBucketHidden(b.id, !b.hidden)}
                title={
                  b.hidden
                    ? "Side project: tile lives in the collapsed Side projects row. Tap to move it back to the main grid."
                    : "Main project: tile shows on the main grid. Tap to park it under Side projects."
                }
                className={`shrink-0 rounded-full border px-2 py-0.5 text-xs ${
                  b.hidden ? "border-neutral-800 text-neutral-500 hover:text-neutral-300" : "border-neutral-600 text-neutral-300"
                }`}
              >
                {b.hidden ? "Side" : "Main"}
              </button>
              <button
                onClick={() => setBucketMenuId((x) => (x === b.id ? null : b.id))}
                className="shrink-0 rounded px-1 text-neutral-500 hover:text-neutral-300"
                title="More"
              >
                ...
              </button>
              </div>
              {bucketMenuId === b.id && (
                <div className="mt-1 flex items-center gap-4 pl-6 text-xs">
                  <button
                    onClick={() => {
                      setEditingAliasesId(b.id);
                      setBucketMenuId(null);
                    }}
                    className="text-neutral-500 hover:text-neutral-300"
                  >
                    Edit routing words
                  </button>
                  <button
                    onClick={() => {
                      suggestWords(b.id);
                      setBucketMenuId(null);
                    }}
                    className="text-neutral-500 hover:text-neutral-300"
                    title="Ask AI for extra words that only ever mean this bucket"
                  >
                    Suggest words
                  </button>
                  <button
                    onClick={() => archiveBucket(b.id)}
                    className="text-neutral-500 hover:text-neutral-300"
                    title="Done project: keep its tasks but take the bucket out of every list, grid, and AI pool. Restore any time from Archived below."
                  >
                    Archive
                  </button>
                  <button onClick={() => deleteBucket(b.id)} className="text-red-900 hover:text-red-600">
                    Delete
                  </button>
                </div>
              )}
              {suggest?.bucketId === b.id && (
                <div className="mt-1 flex flex-wrap items-center gap-1 pl-6">
                  {suggest.words === null ? (
                    <span className="text-[11px] text-neutral-600">Thinking of words...</span>
                  ) : suggest.words.length === 0 ? (
                    <span className="text-[11px] text-neutral-600">No new words to suggest.</span>
                  ) : (
                    suggest.words.map((w) => (
                      <button
                        key={w}
                        onClick={() => acceptWord(b, w)}
                        title="Tap to add this routing word"
                        className="rounded border border-dashed px-1.5 py-0.5 text-[11px]"
                        style={{ color: colorOf(b.id), borderColor: `${colorOf(b.id)}66` }}
                      >
                        + {w}
                      </button>
                    ))
                  )}
                  <button
                    onClick={() => setSuggest(null)}
                    className="px-1 text-[11px] text-neutral-600 hover:text-neutral-400"
                  >
                    Dismiss
                  </button>
                </div>
              )}
              {editingAliasesId === b.id ? (
                <input
                  autoFocus
                  defaultValue={b.aliases ?? ""}
                  placeholder={`Routing words (default: ${b.name.toLowerCase()})`}
                  title="Comma-separated keywords. Say one as the first word (or uniquely anywhere) and the capture files here automatically."
                  onBlur={(e) => {
                    if ((e.target.value.trim() || null) !== (b.aliases ?? null)) setBucketAliases(b.id, e.target.value);
                    setEditingAliasesId(null);
                  }}
                  onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
                  className="mt-1 w-full rounded border border-neutral-600 bg-neutral-900 px-2 py-0.5 text-xs text-neutral-400 placeholder:text-neutral-600"
                />
              ) : b.aliases ? (
                // Condensed preview: only buckets with custom words show a
                // chip line; defaulted buckets stay a single row.
                <div className="mt-1 flex cursor-text flex-wrap gap-1 pl-6" onClick={() => setEditingAliasesId(b.id)}>
                  {wordsOf(b).map((w) => (
                    <span
                      key={w}
                      className={`rounded px-1.5 py-0.5 text-[11px] ${
                        (wordClaims.get(w) ?? 0) > 1 ? "ring-1 ring-amber-500" : ""
                      }`}
                      style={{ color: colorOf(b.id), backgroundColor: `${colorOf(b.id)}26` }}
                    >
                      {w}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <div className="mt-2 flex gap-2">
            <input
              value={newBucketName}
              onChange={(e) => setNewBucketName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addBucket()}
              placeholder="New bucket"
              className="flex-1 rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 placeholder:text-neutral-500"
            />
            <button onClick={addBucket} className="rounded-md bg-neutral-700 px-4 py-2 hover:bg-neutral-600">
              Add
            </button>
          </div>

          {archivedBuckets.length > 0 && (
            <>
              <button
                onClick={() => setArchivedOpen((o) => !o)}
                className="mb-2 mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-neutral-500 hover:text-neutral-300"
              >
                <span className="inline-block w-3 text-xs">{archivedOpen ? "\u25be" : "\u25b8"}</span>
                Archived
                <span className="font-normal normal-case tracking-normal text-neutral-600">{archivedBuckets.length}</span>
              </button>
              {archivedOpen && (
                <>
                  <p className="mb-2 text-xs text-neutral-600">
                    Done projects. Their tasks are kept but shown nowhere until restored.
                  </p>
                  {archivedBuckets.map((b) => (
                    <div key={b.id} className="flex items-center gap-3 border-b border-neutral-800 py-2">
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: colorOf(b.id) }} />
                      <span className="flex-1 truncate text-neutral-400">{b.name}</span>
                      <button onClick={() => restoreBucket(b.id)} className="text-sm text-blue-500 hover:text-blue-300">
                        Restore
                      </button>
                      <button onClick={() => deleteArchivedBucket(b.id)} className="text-xs text-red-900 hover:text-red-600">
                        Delete
                      </button>
                    </div>
                  ))}
                </>
              )}
            </>
          )}

          <h2 className="mb-2 mt-8 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Recently deleted
          </h2>
          <p className="mb-2 text-xs text-neutral-600">
            Restorable for 30 days. After that they leave this list but still count in Stats.
          </p>
          {deletedTodos === null && <p className="text-neutral-500">Loading...</p>}
          {deletedTodos?.length === 0 && <p className="text-neutral-500">Nothing here.</p>}
          {deletedTodos?.map((t) => (
            <div key={t.id} className="flex items-center gap-3 border-b border-neutral-800 py-2">
              <span className="flex-1 text-neutral-400">{t.text}</span>
              <span className="text-xs text-neutral-600">{t.deleted_at ? fmtDate(t.deleted_at) : ""}</span>
              <button onClick={() => restore(t.id)} className="text-sm text-blue-500 hover:text-blue-300">
                Restore
              </button>
            </div>
          ))}

          <h2 className="mb-2 mt-8 text-sm font-semibold uppercase tracking-wide text-neutral-500">Stats</h2>
          {stats === null ? (
            <p className="text-neutral-500">Loading...</p>
          ) : (
            <>
              <p className="mb-3 text-sm text-neutral-400">
                <span className="text-neutral-100">{stats.overall.completed}</span> completed of{" "}
                <span className="text-neutral-100">{stats.overall.captured}</span> captured
                {stats.overall.since &&
                  ` since ${new Date(stats.overall.since).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`}
                . {stats.overall.completed_7d} in the last 7 days, {stats.overall.completed_30d} in the last 30.
              </p>
              <table className="w-full text-sm tabular-nums">
                <thead>
                  <tr className="text-xs text-neutral-600">
                    <th className="py-1 text-left font-normal">Project</th>
                    <th className="py-1 text-right font-normal">Done</th>
                    <th className="py-1 text-right font-normal">Open</th>
                    <th className="py-1 text-right font-normal" title="Deleted without being completed">
                      Dropped
                    </th>
                    <th className="py-1 text-right font-normal">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.buckets.map((b) => (
                    <tr key={b.bucket_id ?? UNSORTED} className="border-t border-neutral-800">
                      <td className="py-1.5">
                        <span className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: b.bucket_id ? colorOf(b.bucket_id) : "#737373" }}
                          />
                          <span className={`truncate ${b.archived ? "text-neutral-500" : "text-neutral-300"}`}>
                            {b.name}
                            {b.archived && " (archived)"}
                          </span>
                        </span>
                      </td>
                      <td className="py-1.5 text-right text-neutral-100">{b.completed}</td>
                      <td className="py-1.5 text-right text-neutral-400">{b.open}</td>
                      <td className="py-1.5 text-right text-neutral-600">{b.dropped}</td>
                      <td className="py-1.5 text-right text-neutral-400">{b.captured}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-neutral-600 font-medium">
                    <td className="py-1.5 text-neutral-300">Overall</td>
                    <td className="py-1.5 text-right text-neutral-100">{stats.overall.completed}</td>
                    <td className="py-1.5 text-right text-neutral-400">{stats.overall.open}</td>
                    <td className="py-1.5 text-right text-neutral-600">{stats.overall.dropped}</td>
                    <td className="py-1.5 text-right text-neutral-400">{stats.overall.captured}</td>
                  </tr>
                </tbody>
              </table>
            </>
          )}
        </section>
      ) : (
        <>
          {/* While dragging, only one set of buckets is on screen (see
              dragSide). At rest, the main grid shows and the side row
              folds open on tap. */}
          {dragging && dragSide ? (
            <div className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
              {switchTile("main")}
              {buckets
                .filter((b) => b.hidden && b.id !== sideBucket?.id)
                .map((b) =>
                  chip(b.id, b.name, todos.filter((t) => !t.done && t.bucket_id === b.id).length)
                )}
            </div>
          ) : (
            <>
              <div className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                {chip(ALL, "All", todos.filter((t) => !t.done && !isQuiet(t.bucket_id)).length)}
                {chip(UNSORTED, "Unsorted", todos.filter((t) => !t.done && t.bucket_id === null).length)}
                {buckets
                  .filter((b) => !b.hidden && b.id !== sideBucket?.id)
                  .map((b) =>
                    chip(b.id, b.name, todos.filter((t) => !t.done && t.bucket_id === b.id).length)
                  )}
                {/* The gateway tile is always in the main set, even if the
                    bucket itself was flipped to Side. */}
                {(sideBucket || buckets.some((b) => b.hidden)) && switchTile("side")}
              </div>
              {sideShown && !dragging && buckets.some((b) => b.hidden && b.id !== sideBucket?.id) && (
                <div className="mb-3 grid grid-cols-3 gap-2 border-t border-neutral-800 pt-3 opacity-80 sm:grid-cols-4 md:grid-cols-5">
                  {buckets
                    .filter((b) => b.hidden && b.id !== sideBucket?.id)
                    .map((b) =>
                      chip(b.id, b.name, todos.filter((t) => !t.done && t.bucket_id === b.id).length)
                    )}
                </div>
              )}
            </>
          )}

          <div className="mb-3 flex gap-2">
            <input
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
              placeholder={view === UNSORTED || view === ALL ? "Add an item" : "Add to this bucket"}
              className="flex-1 rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 outline-none transition-colors duration-150 placeholder:text-neutral-500 focus:border-neutral-400"
            />
            <button onClick={add} className="rounded-md bg-neutral-700 px-4 py-2 hover:bg-neutral-600">
              Add
            </button>
          </div>

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="mb-4 w-full rounded-md border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-sm outline-none transition-colors duration-150 placeholder:text-neutral-600 focus:border-neutral-500"
          />

          {/* Where you left off: recaps for repos filed into this bucket. */}
          {bucketRepos.length > 2 ? (
            <div className="mb-3">
              <div className="mb-1.5 flex flex-wrap gap-1.5">{bucketRepos.map(repoChip)}</div>
              {bucketRepos.filter((r) => repoOpen.has(r.repo)).map(repoCard)}
            </div>
          ) : (
            bucketRepos.length > 0 && <div className="mb-3">{bucketRepos.map(repoCard)}</div>
          )}

          {/* New repos the scanner could not confidently match wait here
              for a one-time bucket assignment. */}
          {view === ALL && unassignedRepos.length > 0 && (
            <div className="mb-3">
              {unassignedRepos.map((r) => (
                <div
                  key={r.repo}
                  className="mb-1.5 flex items-center gap-2 rounded-md border border-dashed border-neutral-700 px-3 py-1.5 text-sm"
                >
                  <span className="truncate text-neutral-300">{r.repo}</span>
                  {r.dirty && <span className="shrink-0 text-[11px] text-amber-600">{r.dirty}</span>}
                  <select
                    defaultValue=""
                    onChange={(e) => {
                      if (e.target.value === NEW_BUCKET) bucketFromRepo(r.repo);
                      else if (e.target.value) assignRepo(r.repo, e.target.value);
                    }}
                    className="ml-auto shrink-0 rounded border border-neutral-700 bg-neutral-900 px-1.5 py-0.5 text-xs text-neutral-400"
                    title="File this repo's recaps into a bucket"
                  >
                    <option value="" disabled>
                      Pick bucket
                    </option>
                    <option value={NEW_BUCKET}>+ New side bucket &quot;{r.repo}&quot;</option>
                    {buckets
                      .filter((b) => !b.hidden)
                      .map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name}
                        </option>
                      ))}
                    {buckets.some((b) => b.hidden) && (
                      <optgroup label="Side projects">
                        {buckets
                          .filter((b) => b.hidden)
                          .map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.name}
                            </option>
                          ))}
                      </optgroup>
                    )}
                  </select>
                  <button
                    onClick={() => dismissRepo(r.repo)}
                    className="shrink-0 px-1 text-xs text-neutral-600 hover:text-neutral-400"
                    title="Hide this repo (comes back if it changes again)"
                  >
                    x
                  </button>
                </div>
              ))}
            </div>
          )}

          {active.length === 0 && done.length === 0 && (
            <p className="text-neutral-500">
              {search.trim() ? "No matches." : "Nothing yet. Hold the button and talk."}
            </p>
          )}
          {active.map(row)}

          {done.length > 0 && (
            <div className="mt-6">
              <button
                onClick={() => setDoneOpen((o) => !o)}
                className="mb-1 text-sm font-semibold uppercase tracking-wide text-neutral-500 hover:text-neutral-300"
              >
                {doneOpen ? "v" : ">"} Done ({done.length})
              </button>
              {doneOpen && done.map(row)}
            </div>
          )}
        </>
      )}

      {touchGhost &&
        (() => {
          // Hovering a bucket tints the ghost that bucket's color as a
          // preview of where the drop will file it, like the iOS app.
          const tint =
            dragOverChip && dragOverChip !== UNSORTED
              ? colorOf(dragOverChip)
              : dragOverChip === UNSORTED
                ? "#9ca3af"
                : null;
          return (
            <div
              className="pointer-events-none fixed z-20 max-w-[70vw] truncate rounded-md border bg-neutral-800 px-3 py-1.5 text-sm text-neutral-200 shadow-xl transition-colors duration-150"
              // Held above the finger so it stays visible while dragging;
              // a slight lift and tilt sell that the card left the list.
              style={{
                left: touchGhost.x,
                top: touchGhost.y - 48,
                transform: "translateX(-50%) rotate(1.5deg) scale(1.03)",
                borderColor: tint ?? "#525252",
                backgroundImage: tint ? `linear-gradient(${tint}40, ${tint}40)` : undefined,
              }}
            >
              {touchGhost.text}
            </div>
          );
        })()}

      <AskPanel open={askOpen} onClose={() => setAskOpen(false)} call={call} onApplied={refresh} onLocate={locateTodo} />

      {lastUndo && (
        <div
          className={`fixed left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 rounded-md border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm shadow-lg transition-opacity duration-500 ${undoVisible ? "opacity-100" : "opacity-0"}`}
          // Lifted well clear of the mobile browser toolbar; bottom-6 hid
          // it behind Safari's bottom bar on the phone.
          style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 4.5rem)" }}
        >
          {/* The undo window drains as a ring around the toast itself,
              matching the iOS app. Keyed so the animation restarts. */}
          <svg key={undoKey} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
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
              style={{
                width: "calc(100% - 2px)",
                height: "calc(100% - 2px)",
                animation: "undo-drain 8s linear forwards",
              }}
            />
          </svg>
          <style>{`@keyframes undo-drain { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 100; } }`}</style>
          <span className="text-neutral-300">
            {lastUndo.kind === "deleted"
              ? "Deleted"
              : lastUndo.kind === "done"
                ? "Marked done"
                : lastUndo.kind === "routed"
                  ? `Auto-filed to ${lastUndo.toName}`
                  : `Filed to ${lastUndo.toName}`}
          </span>
          <button onClick={undoLast} className="font-medium text-blue-400 hover:text-blue-200">
            Undo
          </button>
        </div>
      )}
    </main>
  );
}
