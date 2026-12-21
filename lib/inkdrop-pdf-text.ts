// PDF text layer -> chapters of real paragraphs, for the text kinds (book,
// article). pdf-parse's getText() returns bare lines: every paragraph break,
// font size and page position is gone, so a page can only become one run-on
// paragraph and a book one endless chapter. This reads pdf.js's positioned
// text items instead (through the document pdf-parse already loaded, so the
// serverless bundling is unchanged) and rebuilds the structure from layout:
// paragraphs from line spacing, first-line indents and short last lines,
// headings from font size, chapters from headings.

export interface PdfBlock {
  type: "h" | "p";
  text: string;
  major?: boolean; // heading well above body size (part or chapter title)
}

export interface PdfChapter {
  title: string | null; // null: text before the first heading
  blocks: PdfBlock[];
}

export interface PdfStructure {
  chapters: PdfChapter[];
  pages: number;
}

// The slice of pdf.js this module touches.
interface PdfTextItem {
  str?: string;
  transform: number[];
  width: number;
  hasEOL?: boolean;
}
interface PdfPage {
  getViewport(o: { scale: number }): { height: number; convertToViewportPoint(x: number, y: number): number[] };
  getTextContent(): Promise<{ items: PdfTextItem[] }>;
  cleanup(): void;
}
interface PdfDoc {
  numPages: number;
  getPage(n: number): Promise<PdfPage>;
}

interface Line {
  page: number;
  pageH: number;
  x: number;
  right: number;
  y: number; // baseline, from the top of the page
  size: number; // of most of its characters, so a raised initial does not make a heading
  text: string;
  sizes?: Map<number, number>; // characters per font size, while the line is being built
}

// A heading is set at least this much larger than the body text.
const HEADING_SIZE = 1.15;
const MAJOR_HEADING_SIZE = 1.45;
const HEADING_MAX_CHARS = 150;
const HEADING_MAX_LINES = 4;
// Past this many chapters the headings are probably misdetected body text.
const MAX_CHAPTERS = 300;
const TITLE_MAX_CHARS = 120;
// Headers and footers live in this top and bottom share of the page.
const MARGIN_ZONE = 0.08;
const SENTENCE_END = /[.?!:;…]["'”’)\]]*$/;
const RULE_LINE = /^[\s_\-–—=*·•.~]{3,}$/;
const PAGE_NUMBER = /^(page\s*)?(\d{1,4}|[ivxlc]{1,7})(\s*(of|\/)\s*\d{1,4})?$/i;

function quantile(sorted: number[], q: number): number {
  if (sorted.length === 0) return 0;
  return sorted[Math.min(sorted.length - 1, Math.max(0, Math.floor(q * (sorted.length - 1))))];
}

function clean(text: string): string {
  // Control characters are not legal in XML 1.0 and the device parser is strict.
  return text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g, "").replace(/\s+/g, " ").trim();
}

function pageLines(items: PdfTextItem[], page: PdfPage, pageNo: number): Line[] {
  const vp = page.getViewport({ scale: 1 });
  const lines: Line[] = [];
  let cur: Line | null = null;
  for (const it of items) {
    if (typeof it.str !== "string") continue;
    const [x, y] = vp.convertToViewportPoint(it.transform[4], it.transform[5]);
    const size = Math.hypot(it.transform[2], it.transform[3]);
    const blank = it.str.trim() === "";
    // Footnote markers: small raised digits inside a line. Dropped, since the
    // notes they point at do not survive as links anyway.
    const marker: boolean =
      !!cur && size < 0.75 * cur.size && /^\d{1,3}\s*$/.test(it.str) && Math.abs(cur.y - y) < cur.size;
    // The smaller size sets the tolerance, so a drop cap does not swallow the
    // line of body text beside it.
    if (cur && !blank && !marker && Math.abs(cur.y - y) > 0.5 * Math.min(cur.size, size)) {
      lines.push(cur);
      cur = null;
    }
    if (!blank) {
      if (!marker) {
        if (!cur) cur = { page: pageNo, pageH: vp.height, x, right: x + it.width, y, size, text: "" };
        cur.text += it.str;
        cur.x = Math.min(cur.x, x);
        cur.right = Math.max(cur.right, x + it.width);
        cur.sizes ??= new Map();
        cur.sizes.set(size, (cur.sizes.get(size) ?? 0) + it.str.trim().length);
        cur.size = Array.from(cur.sizes.entries()).sort((a, b) => b[1] - a[1] || b[0] - a[0])[0][0];
      }
    } else if (cur) {
      cur.text += " ";
    }
    if (it.hasEOL && cur) {
      lines.push(cur);
      cur = null;
    }
  }
  if (cur) lines.push(cur);
  for (const l of lines) {
    l.text = clean(l.text);
    delete l.sizes;
  }
  return lines.filter((l) => l.text !== "" && !RULE_LINE.test(l.text));
}

// Page numbers and running heads: lines in the top or bottom margin that are
// a bare page number or that repeat (digits aside) across pages.
function dropMarginLines(lines: Line[]): Line[] {
  const inMargin = (l: Line) => l.y < l.pageH * MARGIN_ZONE || l.y > l.pageH * (1 - MARGIN_ZONE);
  const key = (l: Line) => l.text.toLowerCase().replace(/\d+/g, "").replace(/\s+/g, " ").trim();
  const seen = new Map<string, number>();
  for (const l of lines) if (inMargin(l)) seen.set(key(l), (seen.get(key(l)) ?? 0) + 1);
  return lines.filter((l) => !(inMargin(l) && (PAGE_NUMBER.test(l.text) || (seen.get(key(l)) ?? 0) >= 3)));
}

function joinLines(lines: Line[]): string {
  let out = "";
  for (const l of lines) {
    if (out === "") {
      out = l.text;
    } else if (/[A-Za-zÀ-ɏ]-$/.test(out)) {
      // A word broken across lines. Rejoin it without the hyphen unless it
      // is visibly a compound ("back-to-" + "back", or a capital follows).
      const lastWord = out.slice(out.lastIndexOf(" ") + 1, -1);
      const compound = lastWord.includes("-") || !/^[a-zß-ÿ]/.test(l.text);
      out = (compound ? out : out.slice(0, -1)) + l.text;
    } else {
      out += " " + l.text;
    }
  }
  return out;
}

export function structureLines(input: Line[], pages: number): PdfStructure {
  let lines = dropMarginLines(input);
  if (lines.length === 0) return { chapters: [], pages };

  // Body size: the size most of the characters are set in.
  const bySize = new Map<number, number>();
  for (const l of lines) {
    const k = Math.round(l.size * 2) / 2;
    bySize.set(k, (bySize.get(k) ?? 0) + l.text.length);
  }
  const bodySize = Array.from(bySize.entries()).sort((a, b) => b[1] - a[1])[0][0];
  const isBody = (l: Line) => Math.abs(l.size - bodySize) <= 0.08 * bodySize;
  const isHeadingSize = (l: Line) => l.size >= HEADING_SIZE * bodySize;

  // A drop cap is its own oversized one-letter line; put it back on its word.
  const merged: Line[] = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const next = lines[i + 1];
    if (l.text.length === 1 && l.size > 1.5 * bodySize && next && next.page === l.page) {
      lines[i + 1] = { ...next, text: l.text + next.text };
      continue;
    }
    merged.push(l);
  }
  lines = merged;

  const body = lines.filter(isBody);
  // Line spacing: the low end of the gaps between consecutive body lines
  // (the high end is paragraph spacing).
  const gaps: number[] = [];
  for (let i = 1; i < lines.length; i++) {
    const a = lines[i - 1];
    const b = lines[i];
    const gap = b.y - a.y;
    if (a.page === b.page && isBody(a) && isBody(b) && gap > 0.8 * bodySize && gap < 3 * bodySize) gaps.push(gap);
  }
  gaps.sort((a, b) => a - b);
  const leading = gaps.length ? quantile(gaps, 0.3) : 1.25 * bodySize;

  const rights = body.map((l) => l.right).sort((a, b) => a - b);
  const lefts = body.map((l) => l.x).sort((a, b) => a - b);
  const docRight = quantile(rights, 0.9);
  const docLeft = quantile(lefts, 0.1);
  const colWidth = Math.max(1, docRight - docLeft);
  // Right edge of the text block, per page where the page has enough lines
  // to show one.
  const pageRight = new Map<number, number>();
  const pageCount = new Map<number, number>();
  const pageBottom = new Map<number, number>();
  for (const l of lines) {
    pageBottom.set(l.page, Math.max(pageBottom.get(l.page) ?? 0, l.y));
    if (!isBody(l)) continue;
    pageRight.set(l.page, Math.max(pageRight.get(l.page) ?? 0, l.right));
    pageCount.set(l.page, (pageCount.get(l.page) ?? 0) + 1);
  }
  const rightEdge = (p: number) => ((pageCount.get(p) ?? 0) >= 6 ? Math.max(pageRight.get(p)!, docRight) : docRight);
  // How far down a full page runs, to tell a page that ended early.
  const fullBottom = quantile(Array.from(pageBottom.values()).sort((a, b) => a - b), 0.8);

  // True when the first word of b would have fit after a: the line was ended
  // on purpose, which is what the last line of a paragraph looks like.
  const endedEarly = (a: Line, b: Line): boolean => {
    if (!isBody(a)) return false;
    const slack = rightEdge(a.page) - a.right;
    const firstWord = b.text.split(" ")[0];
    const wordWidth = ((b.right - b.x) * firstWord.length) / Math.max(1, b.text.length);
    const space = 0.25 * a.size;
    // Widths are estimated from character counts, so ask for clear room.
    if (slack >= Math.max(0.25 * colWidth, 1.5 * wordWidth + space)) return true;
    return SENTENCE_END.test(a.text) && slack >= 1.3 * wordWidth + space + 0.04 * colWidth;
  };

  interface Para {
    lines: Line[];
    contLeft: number; // left edge of the lines after the first
  }
  const paras: Para[] = [];
  let cur: Para | null = null;
  for (const b of lines) {
    const a: Line | null = cur ? cur.lines[cur.lines.length - 1] : null;
    let brk = !a || !cur;
    if (a && cur) {
      const sizeChange = Math.abs(a.size - b.size) > 0.12 * Math.max(a.size, b.size);
      if (sizeChange) {
        brk = true;
      } else if (a.page !== b.page) {
        // Across a page turn there is no spacing to read. Carry the paragraph
        // over unless the old page clearly finished one.
        const pageEndedEarly = a.y < fullBottom - 3 * leading;
        const indented = SENTENCE_END.test(a.text) && b.x > docLeft + 0.8 * b.size && a.x <= docLeft + 0.8 * a.size;
        brk = isHeadingSize(b) || pageEndedEarly || indented || endedEarly(a, b);
      } else {
        const gap = b.y - a.y;
        const scale = Math.max(a.size, b.size) / bodySize;
        if (gap < -leading) brk = true; // jumped back up: a new column or region
        else if (gap > 1.45 * leading * scale) brk = true; // paragraph spacing
        else if (isHeadingSize(a)) brk = false; // a heading wrapped over lines
        else if (cur.lines.length >= 2 && b.x > cur.contLeft + 0.8 * b.size) brk = true; // first-line indent
        else brk = endedEarly(a, b);
      }
    }
    if (brk) {
      cur = { lines: [b], contLeft: Infinity };
      paras.push(cur);
    } else {
      cur!.lines.push(b);
      cur!.contLeft = Math.min(cur!.contLeft, b.x);
    }
  }

  const blocks: PdfBlock[] = paras.map((p) => {
    const text = joinLines(p.lines);
    const size = Math.max(...p.lines.map((l) => l.size));
    const heading =
      size >= HEADING_SIZE * bodySize && text.length <= HEADING_MAX_CHARS && p.lines.length <= HEADING_MAX_LINES && /[A-Za-zÀ-ɏ]{2}/.test(text);
    return heading ? { type: "h", text, major: size >= MAJOR_HEADING_SIZE * bodySize } : { type: "p", text };
  });

  const split = (splitsAt: (b: PdfBlock) => boolean): PdfChapter[] => {
    const chapters: PdfChapter[] = [];
    let ch: PdfChapter | null = null;
    for (const b of blocks) {
      const fresh = !!ch && ch.blocks.every((x) => x.type === "h"); // only headings so far
      if (!ch || (splitsAt(b) && !fresh)) {
        ch = { title: b.type === "h" ? b.text : null, blocks: [b] };
        chapters.push(ch);
      } else {
        // A heading right under a heading ("Chapter 2" then its name) titles
        // the same chapter. Only the first few: a contents page is a long
        // run of headings and must not become one endless title.
        const joined = `${ch.title}: ${b.text}`;
        if (b.type === "h" && fresh && splitsAt(b) && ch.blocks.length < 3 && joined.length <= TITLE_MAX_CHARS) ch.title = joined;
        ch.blocks.push(b);
      }
    }
    return chapters;
  };

  let chapters = split((b) => b.type === "h");
  if (chapters.length > MAX_CHAPTERS) chapters = split((b) => b.type === "h" && !!b.major);
  if (chapters.length > MAX_CHAPTERS) chapters = [{ title: null, blocks }];
  return { chapters, pages };
}

export async function pdfStructure(buf: Buffer): Promise<PdfStructure> {
  // Lazy import: pdfjs-dist is fragile under serverless bundling.
  const { PDFParse } = await import("pdf-parse");
  const parser = new PDFParse({ data: new Uint8Array(buf) });
  try {
    // load() is how pdf-parse itself reaches the pdf.js document; it is not
    // in its public types.
    const load = (parser as unknown as { load?: () => Promise<PdfDoc> }).load;
    if (typeof load !== "function") throw new Error("pdf-parse no longer exposes its document");
    const doc = await load.call(parser);
    const lines: Line[] = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const { items } = await page.getTextContent();
      lines.push(...pageLines(items, page, n));
      page.cleanup();
    }
    return structureLines(lines, doc.numPages);
  } finally {
    await parser.destroy();
  }
}
