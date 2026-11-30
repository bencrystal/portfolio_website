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
