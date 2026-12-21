"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  KINDS,
  KIND_LABELS,
  SHEET_FITS,
  SHEET_FIT_LABELS,
  UPLOAD_EXTS,
  MAX_INLINE_UPLOAD_BYTES,
  MAX_DIRECT_UPLOAD_BYTES,
  type Kind,
  type SheetFit,
} from "@/lib/inkdrop-types";

interface Item {
  id: string;
  title: string;
  filename: string;
  size: number;
  status: string;
  created_at: string;
  kind: Kind;
  fit: SheetFit | null;
  pages: number | null;
  source_name: string | null;
}

const MAX_UPLOAD_MB = MAX_DIRECT_UPLOAD_BYTES / (1024 * 1024);
const ACCEPT = UPLOAD_EXTS.map((e) => `.${e}`).join(",");

type KindChoice = Kind | "auto";

function fmtSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

// When the platform kills the function (out of memory, timeout, oversized
// body) the reply is its own error page, not our JSON, so there is no message
// to show. Say what most likely happened and what to try instead.
function failureMessage(status: number, what: string): string {
  if (status === 413) return `${what} is too large for the server`;
  if (status === 504) return `${what} took too long to convert and timed out. If it is a long PDF, add it as Book or Article.`;
  if (status >= 500) {
    return `The server crashed converting ${what} (${status}), most likely out of memory. If it is a long PDF, add it as Book or Article.`;
  }
  return `failed (${status})`;
}

const selectCls =
  "rounded-md border border-neutral-700 bg-neutral-900 px-2 py-1 text-xs text-neutral-200 focus:outline-none";

export default function InkdropView({ token }: { token: string }) {
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [url, setUrl] = useState("");
  const [dragging, setDragging] = useState(false);
  const [nextKind, setNextKind] = useState<KindChoice>("auto");
  const [nextFit, setNextFit] = useState<SheetFit>("page");
  const fileInput = useRef<HTMLInputElement>(null);

  const api = useCallback(
    (path: string) => `/api/inkdrop${path}${path.includes("?") ? "&" : "?"}token=${encodeURIComponent(token)}`,
    [token]
  );

  const refresh = useCallback(async () => {
    const res = await fetch(api(""));
    if (res.ok) {
      const { items } = await res.json();
      setItems(items);
    }
  }, [api]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function handleResponse(res: Response, what: string) {
    const body = await res.json().catch(() => null);
    if (res.ok) {
      setError(null);
      setNote(body?.note ?? null);
      await refresh();
    } else {
      setNote(null);
      setError(body?.error || failureMessage(res.status, what));
    }
  }

  // Small files post straight to the API. Larger ones would be rejected by
  // the host before our code runs, so they go to storage through a one-time
  // signed URL and the API converts them from there.
  async function sendFile(file: File): Promise<void> {
    const kind = nextKind !== "auto" ? nextKind : undefined;
    const converting = nextKind === "sheet" ? `Rendering ${file.name}...` : `Converting ${file.name}...`;
    if (file.size <= MAX_INLINE_UPLOAD_BYTES) {
      setBusy(converting);
      const form = new FormData();
      form.append("file", file);
      if (kind) form.append("kind", kind);
      form.append("fit", nextFit);
      return handleResponse(await fetch(api(""), { method: "POST", body: form }), file.name);
    }

    setBusy(`Uploading ${file.name} (${fmtSize(file.size)})...`);
    const ticket = await fetch(api("/upload"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: file.name, size: file.size }),
    });
    if (!ticket.ok) return handleResponse(ticket, file.name);
    const { path, url } = (await ticket.json()) as { path: string; url: string };
    // Same request the storage client makes for a signed upload.
    const body = new FormData();
    body.append("cacheControl", "3600");
    body.append("", file);
    const put = await fetch(url, { method: "PUT", headers: { "x-upsert": "false" }, body });
    if (!put.ok) {
      const reply = await put.json().catch(() => null);
      setNote(null);
      setError(`upload failed for ${file.name}: ${reply?.message || reply?.error || put.status}`);
      return;
    }

    setBusy(converting);
    return handleResponse(
      await fetch(api(""), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ upload: path, name: file.name, fit: nextFit, ...(kind ? { kind } : {}) }),
      }),
      file.name
    );
  }

  async function uploadFiles(files: FileList | File[]) {
    for (const file of Array.from(files)) {
      if (file.size > MAX_DIRECT_UPLOAD_BYTES) {
        setNote(null);
        setError(`${file.name} is over the ${MAX_UPLOAD_MB} MB upload limit`);
        continue;
      }
      try {
        await sendFile(file);
      } catch {
        setNote(null);
        setError(`upload failed: ${file.name}`);
      }
    }
    setBusy(null);
  }

  async function submitUrl() {
    const u = url.trim();
    if (!u) return;
    setBusy("Fetching link...");
    try {
      await handleResponse(
        await fetch(api(""), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: u, ...(nextKind !== "auto" ? { kind: nextKind } : {}) }),
        }),
        "that link"
      );
      setUrl("");
    } catch {
      setError("could not reach server");
    }
    setBusy(null);
  }

  async function remove(id: string) {
    await handleResponse(await fetch(api(`/${id}`), { method: "DELETE" }), "that item");
  }

  async function patch(item: Item, body: { kind?: Kind; fit?: SheetFit }) {
    const rerender = body.fit !== undefined || body.kind === "sheet" || (body.kind && item.kind === "sheet");
    setBusy(rerender ? `Re-rendering ${item.title}...` : `Updating ${item.title}...`);
    try {
      await handleResponse(
        await fetch(api(`/${item.id}`), {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }),
        item.title
      );
    } catch {
      setError("could not reach server");
    }
    setBusy(null);
  }

  const showNextFit = nextKind === "sheet" || nextKind === "auto";

  return (
    <main className="mx-auto min-h-screen max-w-xl bg-neutral-950 px-5 py-10 text-neutral-100">
      <h1 className="mb-1 text-xl font-semibold">Inkdrop</h1>
      <p className="mb-6 text-sm text-neutral-400">
        Drop a file or paste a link to an article, PDF or EPUB. It syncs to your reader within 6 hours, or on the
        next Sync now, and is filed by type: Books, Articles, Sheet Music, Other.
      </p>

      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-neutral-400">
        <span>Add as</span>
        <select value={nextKind} onChange={(e) => setNextKind(e.target.value as KindChoice)} className={selectCls}>
          <option value="auto">Auto (link = article, epub = book, pdf = sheet music, or book/article if it is text)</option>
          {KINDS.map((k) => (
            <option key={k} value={k}>
              {KIND_LABELS[k]}
            </option>
          ))}
        </select>
        {showNextFit && (
          <>
            <span>sheet music layout</span>
            <select value={nextFit} onChange={(e) => setNextFit(e.target.value as SheetFit)} className={selectCls}>
              {SHEET_FITS.map((f) => (
                <option key={f} value={f}>
                  {SHEET_FIT_LABELS[f]}
                </option>
              ))}
            </select>
          </>
        )}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (e.dataTransfer.files.length) uploadFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInput.current?.click()}
        className={`mb-4 cursor-pointer rounded-lg border-2 border-dashed px-6 py-10 text-center text-sm transition-colors ${
          dragging ? "border-neutral-300 bg-neutral-900 text-neutral-200" : "border-neutral-700 text-neutral-400 hover:border-neutral-500"
        }`}
      >
        Drop files here or click to choose
        <div className="mt-1 text-xs text-neutral-500">epub, md, txt, html, docx, pdf (max {MAX_UPLOAD_MB} MB)</div>
        <input
          ref={fileInput}
          type="file"
          multiple
          accept={ACCEPT}
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) uploadFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      <div className="mb-6 flex gap-2">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submitUrl()}
          placeholder="https://article-or-pdf-link..."
          className="flex-1 rounded-md border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm placeholder:text-neutral-500"
        />
        <button
          onClick={submitUrl}
          disabled={!!busy}
          className="rounded-md bg-neutral-700 px-4 py-2 text-sm hover:bg-neutral-600 disabled:opacity-50"
        >
          Add
        </button>
      </div>

      {busy && <p className="mb-4 text-sm text-neutral-400">{busy}</p>}
      {error && <p className="mb-4 text-sm text-red-400">{error}</p>}
      {note && <p className="mb-4 text-sm text-amber-300">{note}</p>}

      <ul className="space-y-2">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} api={api} busy={!!busy} onPatch={patch} onRemove={remove} />
        ))}
        {items.length === 0 && !busy && (
          <li className="py-8 text-center text-sm text-neutral-500">Nothing here yet</li>
        )}
      </ul>
    </main>
  );
}

function ItemRow({
  item,
  api,
  busy,
  onPatch,
  onRemove,
}: {
  item: Item;
  api: (path: string) => string;
  busy: boolean;
  onPatch: (item: Item, body: { kind?: Kind; fit?: SheetFit }) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
}) {
  const [page, setPage] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const isSheet = item.kind === "sheet" && /\.xtc$/i.test(item.filename);
  const pageCount = item.pages ?? 1;
  // The PDF is kept only for PDF drops; without it a sheet/fit change has
  // nothing to re-render from.
  const canRerender = !!item.source_name;

  useEffect(() => {
    setPage(0);
  }, [item.filename, item.size]);

  return (
    <li className="rounded-md border border-neutral-800 bg-neutral-900 px-3 py-2">
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <div className="truncate text-sm">{item.title}</div>
          <div className="text-xs text-neutral-500">
            {fmtSize(item.size)} · {new Date(item.created_at).toLocaleDateString()}
            {isSheet && ` · ${pageCount} screen${pageCount === 1 ? "" : "s"}`}
          </div>
        </div>
        <button
          onClick={() => onRemove(item.id)}
          className="ml-3 shrink-0 rounded px-2 py-1 text-xs text-neutral-400 hover:bg-neutral-800 hover:text-red-400"
        >
          Delete
        </button>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-400">
        <select
          value={item.kind}
          disabled={busy}
          onChange={(e) => onPatch(item, { kind: e.target.value as Kind })}
          className={selectCls}
          title={canRerender ? "Change the type (a PDF re-renders)" : "Change the folder it files into on the next sync"}
        >
          {KINDS.map((k) => (
            <option key={k} value={k} disabled={k === "sheet" && !canRerender && item.kind !== "sheet"}>
              {KIND_LABELS[k]}
            </option>
          ))}
        </select>
        {isSheet && (
          <>
            <select
              value={item.fit ?? "page"}
              disabled={busy || !canRerender}
              onChange={(e) => onPatch(item, { fit: e.target.value as SheetFit })}
              className={selectCls}
            >
              {SHEET_FITS.map((f) => (
                <option key={f} value={f}>
                  {SHEET_FIT_LABELS[f]}
                </option>
              ))}
            </select>
            <button
              onClick={() => setShowPreview((v) => !v)}
              className="rounded px-2 py-1 text-xs text-neutral-300 hover:bg-neutral-800"
            >
              {showPreview ? "Hide preview" : "Preview"}
            </button>
          </>
        )}
      </div>

      {isSheet && showPreview && (
        <div className="mt-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={api(`/preview/${item.id}?page=${page}&v=${item.size}`)}
            alt={`${item.title} screen ${page + 1}`}
            width={240}
            height={400}
            className="rounded border border-neutral-700 bg-white"
          />
          <div className="mt-2 flex items-center gap-3 text-xs text-neutral-400">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="rounded px-2 py-1 hover:bg-neutral-800 disabled:opacity-40"
            >
              Prev
            </button>
            <span>
              {page + 1} / {pageCount}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
              disabled={page >= pageCount - 1}
              className="rounded px-2 py-1 hover:bg-neutral-800 disabled:opacity-40"
            >
              Next
            </button>
            <span className="text-neutral-500">Shown exactly as the reader draws it.</span>
          </div>
        </div>
      )}
    </li>
  );
}
