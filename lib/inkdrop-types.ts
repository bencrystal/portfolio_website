// Shared between the drop page (client) and the converters (server): no
// server-only imports here.

// What the device files the item as: one library folder per kind.
export type Kind = "book" | "article" | "sheet" | "other";
export const KINDS: Kind[] = ["book", "article", "sheet", "other"];
export const KIND_LABELS: Record<Kind, string> = {
  book: "Book",
  article: "Article",
  sheet: "Sheet music",
  other: "Other",
};
export function isKind(v: unknown): v is Kind {
  return typeof v === "string" && (KINDS as string[]).includes(v);
}

// How a sheet music page is laid out on the 480x800 screen.
export type SheetFit = "page" | "halves" | "crop";
export const SHEET_FITS: SheetFit[] = ["page", "crop", "halves"];
export const SHEET_FIT_LABELS: Record<SheetFit, string> = {
  page: "Whole page",
  crop: "Trim margins",
  halves: "Sideways, 2 to 3 screens per page",
};
export function isSheetFit(v: unknown): v is SheetFit {
  return typeof v === "string" && (SHEET_FITS as string[]).includes(v);
}

// Uploads. Vercel rejects request bodies over ~4.5 MB before route code runs,
// so small files post straight to /api/inkdrop and larger ones go to the
// storage bucket through a signed URL first (see /api/inkdrop/upload).
export const UPLOAD_EXTS = ["epub", "md", "markdown", "txt", "html", "htm", "docx", "pdf"];
export const MAX_INLINE_UPLOAD_BYTES = 4 * 1024 * 1024;
// Under the storage plan's 50 MB per-file ceiling.
export const MAX_DIRECT_UPLOAD_BYTES = 45 * 1024 * 1024;
// Bucket folder a direct upload waits in until it is converted.
export const DIRECT_UPLOAD_DIR = "incoming";
