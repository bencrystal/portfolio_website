import JSZip from "jszip";
import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";
import { marked } from "marked";
import mammoth from "mammoth";
import { pdfToXtc, MAX_SHEET_PAGES } from "./inkdrop-xtc";
import { pdfStructure, type PdfChapter } from "./inkdrop-pdf-text";
import { type Kind, type SheetFit } from "./inkdrop-types";

export type { Kind };

export interface ConvertResult {
  title: string;
  data: Buffer;
  ext: "epub" | "xtc";
  pages?: number; // screens, for sheet music
  note?: string; // something the user should know about a conversion that worked
}

// A url input gains `html` once resolveInput() has fetched it and found a web
// page there; a link to a PDF or EPUB resolves to a file input instead.
export type ConvertInput =
  | { kind: "file"; name: string; buf: Buffer }
  | { kind: "url"; url: string; html?: string };

export function inputExt(input: ConvertInput): string {
  if (input.kind === "url") return "";
  return (input.name.match(/\.([^.]+)$/)?.[1] || "").toLowerCase();
}

// Default kind for a drop, going by its name alone: links are articles, EPUBs
// are books, PDFs are sheet music (the format scores, tabs and lead sheets
// arrive in), everything else is other. autoKind() below refines the PDF case
// by looking inside the file.
export function guessKind(input: ConvertInput): Kind {
  if (input.kind === "url") return "article";
  const ext = inputExt(input);
  if (ext === "epub") return "book";
  if (ext === "pdf") return "sheet";
  if (ext === "md" || ext === "markdown" || ext === "txt" || ext === "html" || ext === "htm") return "article";
  return "other";
}

// A PDF at or under this many pages that reads as prose is an article; longer
// is a book.
const ARTICLE_MAX_PAGES = 40;
const PROSE_SAMPLE_PAGES = 12;
// Prose runs in long lines with plenty of words per page. Scores, tabs and
// chord worksheets have either no text layer or short scattered labels (their
// median line is under ~32 characters), so line length is the main signal and
// the word count only rules out near-empty text layers.
const PROSE_MIN_LINE_CHARS = 40;
const PROSE_MIN_WORDS_PER_PAGE = 40;

// Samples pages spread across the whole PDF (front matter alone is too sparse
// to judge a book by) and says whether its text layer reads as prose.
export async function pdfProseCheck(buf: Buffer): Promise<{ prose: boolean; pages: number }> {
  const { PDFParse } = await import("pdf-parse");
  const parser = new PDFParse({ data: new Uint8Array(buf) });
  try {
    const total = (await parser.getText({ partial: [1], pageJoiner: "" })).total;
    const count = Math.min(total, PROSE_SAMPLE_PAGES);
    const sample = Array.from({ length: count }, (_, i) => 1 + Math.floor((i * total) / count));
    const { pages } = await parser.getText({ partial: sample, pageJoiner: "" });
    let words = 0;
    const lineLens: number[] = [];
    for (const page of pages) {
      words += (page.text.match(/[A-Za-zÀ-ɏ]{3,}/g) || []).length;
      for (const line of page.text.split("\n")) {
        const len = line.trim().length;
        if (len > 0) lineLens.push(len);
      }
    }
    lineLens.sort((a, b) => a - b);
    const medianLine = lineLens.length ? lineLens[lineLens.length >> 1] : 0;
    const prose = medianLine >= PROSE_MIN_LINE_CHARS && words / Math.max(1, pages.length) >= PROSE_MIN_WORDS_PER_PAGE;
    return { prose, pages: total };
  } finally {
    await parser.destroy();
  }
}

// The kind for a drop left on Auto. A PDF is sheet music unless it reads as
// prose: rendering a 159-page book as page images is unreadable on the device
// and far heavier than extracting its text.
export async function autoKind(input: ConvertInput): Promise<Kind> {
  const guess = guessKind(input);
  if (guess !== "sheet" || input.kind !== "file") return guess;
  try {
    const { prose, pages } = await pdfProseCheck(input.buf);
    if (!prose) return "sheet";
    return pages > ARTICLE_MAX_PAGES ? "book" : "article";
  } catch {
    // Unreadable here means the conversion reports the real error.
    return "sheet";
  }
}

export function contentTypeFor(ext: string): string {
  return ext === "xtc" ? "application/octet-stream" : "application/epub+zip";
}

// SD-safe ASCII filename with the given extension. De-duping against
// existing names is the caller's job (DB unique constraint backs it up).
export function sanitizeFilename(title: string, ext: "epub" | "xtc" = "epub"): string {
  const base = title
    .normalize("NFKD")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/[^A-Za-z0-9._ -]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60)
    .trim();
  return `${base || `inkdrop-${Date.now()}`}.${ext}`;
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Sanitize arbitrary HTML into well-formed XHTML body markup that
// CrossPoint's expat parser (XML_GE=0, strict XML) will accept.
// Images are stripped: remote/data URIs cannot resolve on the offline device.
function toXhtmlBody(html: string): string {
  const dom = new JSDOM(`<!DOCTYPE html><html><body>${html}</body></html>`);
  const { document } = dom.window;
  document
    .querySelectorAll("script, style, iframe, form, noscript, video, audio, canvas, svg, img, picture, source, button, input, link, meta")
    .forEach((el) => el.remove());
  // Strip all attributes except a small allowlist; on-device CSS is minimal
  // and stray attributes (event handlers, data-*) are dead weight.
  const keep = new Set(["href", "id", "colspan", "rowspan"]);
  document.body.querySelectorAll("*").forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      if (!keep.has(attr.name)) el.removeAttribute(attr.name);
    }
  });
  const serializer = new dom.window.XMLSerializer();
  let out = "";
  document.body.childNodes.forEach((node) => {
    out += serializer.serializeToString(node);
  });
  // XMLSerializer stamps the XHTML namespace on each top-level element;
  // harmless but noisy. The root <html> already declares it.
  return out.replace(/ xmlns="http:\/\/www\.w3\.org\/1999\/xhtml"/g, "");
}

export interface EpubChapter {
  title: string; // table of contents entry
  body: string; // well-formed XHTML body markup
}

// Minimal EPUB2: mimetype (stored, first), container.xml, OPF, NCX, one XHTML
// file per chapter. Boring on purpose; the target parser is an ESP32.
export async function buildEpub(title: string, chapters: EpubChapter[]): Promise<Buffer> {
  if (chapters.length === 0) throw new Error("nothing to put in the EPUB");
  const safeTitle = escapeXml(title);
  const ids = chapters.map((_, i) => `chapter${i + 1}`);
  const zip = new JSZip();
  zip.file("mimetype", "application/epub+zip", { compression: "STORE" });
  zip.file(
    "META-INF/container.xml",
    `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`
  );
  const uid = `inkdrop-${Date.now()}`;
  zip.file(
    "OEBPS/content.opf",
    `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="uid" version="2.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>${safeTitle}</dc:title>
    <dc:language>en</dc:language>
    <dc:creator>Inkdrop</dc:creator>
    <dc:identifier id="uid">${uid}</dc:identifier>
  </metadata>
  <manifest>
    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
${ids.map((id) => `    <item id="${id}" href="${id}.xhtml" media-type="application/xhtml+xml"/>`).join("\n")}
    <item id="css" href="style.css" media-type="text/css"/>
  </manifest>
  <spine toc="ncx">
${ids.map((id) => `    <itemref idref="${id}"/>`).join("\n")}
  </spine>
</package>`
  );
  zip.file(
    "OEBPS/toc.ncx",
    `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head><meta name="dtb:uid" content="${uid}"/></head>
  <docTitle><text>${safeTitle}</text></docTitle>
  <navMap>
${chapters
  .map(
    (ch, i) => `    <navPoint id="np${i + 1}" playOrder="${i + 1}">
      <navLabel><text>${escapeXml(ch.title)}</text></navLabel>
      <content src="${ids[i]}.xhtml"/>
    </navPoint>`
  )
  .join("\n")}
  </navMap>
</ncx>`
  );
  zip.file("OEBPS/style.css", "body { margin: 0; }\n");
  chapters.forEach((ch, i) => {
    zip.file(
      `OEBPS/${ids[i]}.xhtml`,
      `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <title>${escapeXml(ch.title)}</title>
  <link rel="stylesheet" type="text/css" href="style.css"/>
</head>
<body>
${ch.body}
</body>
</html>`
    );
  });
  return zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });
}

// One chapter from arbitrary HTML.
export async function htmlToEpub(title: string, bodyHtml: string): Promise<Buffer> {
  let body = toXhtmlBody(bodyHtml);
  // Avoid a doubled heading when the content already opens with one.
  if (!/^\s*<h1[\s>]/.test(body)) {
    body = `<h1>${escapeXml(title)}</h1>\n${body}`;
  }
  return buildEpub(title, [{ title, body }]);
}

function textToHtml(text: string): string {
  return text
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeXml(p).replace(/\r?\n/g, " ")}</p>`)
    .join("\n");
}

function titleFromName(name: string): string {
  return name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "Untitled";
}

const BROWSER_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
// Largest thing a link may point at, and how long it may take to arrive.
const MAX_REMOTE_BYTES = 40 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 30_000;

function remoteFileName(url: string, disposition: string | null, ext: "pdf" | "epub"): string {
  const named = disposition?.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i)?.[1];
  let name = "";
  try {
    name = decodeURIComponent(named || new URL(url).pathname.split("/").filter(Boolean).pop() || "");
  } catch {
    name = named || "";
  }
  name = name.replace(/[\\/]/g, " ").trim() || new URL(url).hostname;
  return new RegExp(`\\.${ext}$`, "i").test(name) ? name : `${name}.${ext}`;
}

// Fetches a link once and says what is there. A PDF or EPUB comes back as a
// file input, so it converts, auto-detects and keeps its source exactly like
// a dropped file; a web page comes back with its HTML attached.
export async function resolveInput(input: ConvertInput): Promise<ConvertInput> {
  if (input.kind !== "url" || input.html !== undefined) return input;
  const res = await fetch(input.url, {
    headers: { "User-Agent": BROWSER_UA },
    redirect: "follow",
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`fetch failed: ${res.status}`);
  const tooLarge = () => new Error(`that link is over the ${MAX_REMOTE_BYTES / (1024 * 1024)} MB limit`);
  if (Number(res.headers.get("content-length") || 0) > MAX_REMOTE_BYTES) throw tooLarge();
  // Read with a cap: Content-Length is optional and not to be trusted.
  const chunks: Uint8Array[] = [];
  let size = 0;
  if (res.body) {
    const reader = res.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > MAX_REMOTE_BYTES) {
        await reader.cancel();
        throw tooLarge();
      }
      chunks.push(value);
    }
  }
  const buf = Buffer.concat(chunks);
  const finalUrl = res.url || input.url;
  const type = (res.headers.get("content-type") || "").toLowerCase();
  const isPdf = buf.subarray(0, 1024).includes("%PDF-");
  const isZip = buf.length > 4 && buf.readUInt32BE(0) === 0x504b0304;
  const isEpub = isZip && (type.includes("epub") || /\.epub$/i.test(new URL(finalUrl).pathname));
  if (isPdf || isEpub) {
    const name = remoteFileName(finalUrl, res.headers.get("content-disposition"), isPdf ? "pdf" : "epub");
    return { kind: "file", name, buf };
  }
  return { kind: "url", url: input.url, html: buf.toString("utf8") };
}

async function convertUrl(url: string, html: string): Promise<ConvertResult> {
  const dom = new JSDOM(html, { url });
  const article = new Readability(dom.window.document).parse();
  if (!article || !article.content) throw new Error("could not extract article");
  const title = article.title?.trim() || new URL(url).hostname;
  return { title, data: await htmlToEpub(title, article.content), ext: "epub" };
}

// A chapter of rebuilt PDF text as XHTML. The headings that open a chapter
// are its title; any further down are subheadings.
function pdfChapterBody(ch: PdfChapter, bookTitle: string | null): string {
  const out: string[] = [];
  if (bookTitle) out.push(`<h1>${escapeXml(bookTitle)}</h1>`);
  let opening = true;
  for (const b of ch.blocks) {
    if (b.type === "h") {
      out.push(opening ? `<h2>${escapeXml(b.text)}</h2>` : `<h3>${escapeXml(b.text)}</h3>`);
    } else {
      opening = false;
      out.push(`<p>${escapeXml(b.text)}</p>`);
    }
  }
  return out.join("\n");
}

// PDF text layer -> EPUB chapters. The layout-aware pass gives paragraphs and
// chapters; if it cannot run, fall back to pdf-parse's flat text, where each
// page is one paragraph.
async function pdfToChapters(buf: Buffer, title: string): Promise<EpubChapter[]> {
  const noText = () => new Error("no extractable text in PDF (a scan has none; try Sheet music)");
  let chapters: PdfChapter[] | null = null;
  try {
    chapters = (await pdfStructure(buf)).chapters.filter((c) => c.blocks.length > 0);
  } catch {
    chapters = null;
  }
  if (chapters) {
    if (chapters.length === 0) throw noText();
    return chapters.map((ch, i) => ({
      title: ch.title ?? title,
      // The book title heads the first chapter unless that chapter is itself
      // the title page.
      body: pdfChapterBody(ch, i === 0 && ch.title === null ? title : null),
    }));
  }
  // Lazy import: pdfjs-dist is fragile under serverless bundling; keep it
  // out of the route's module graph so it can only fail PDF conversions.
  const { PDFParse } = await import("pdf-parse");
  const parser = new PDFParse({ data: new Uint8Array(buf) });
  // No page joiner: its default stamps a "-- 5 of 159 --" line after every
  // page, which is noise in a reflowed book.
  const { pages } = await parser.getText({ pageJoiner: "" });
  await parser.destroy();
  const text = pages
    .map((p) => p.text.trim())
    .filter(Boolean)
    .join("\n\n");
  if (!text) throw noText();
  return [{ title, body: `<h1>${escapeXml(title)}</h1>\n${textToHtml(text)}` }];
}

// Sheet music keeps the page images: PDF only, rendered to XTC screens.
export async function convertSheet(pdf: Buffer, title: string, fit: SheetFit): Promise<ConvertResult> {
  const { xtc, pages, pdfPages, renderedPages } = await pdfToXtc(pdf, title, fit);
  const note =
    pdfPages > renderedPages
      ? `Sheet music holds ${MAX_SHEET_PAGES} pages, so only the first ${renderedPages} of ${pdfPages} pages of "${title}" were kept. If it is a text document, change its type to Book or Article.`
      : undefined;
  return { title, data: xtc, ext: "xtc", pages, note };
}

export async function convert(input: ConvertInput, kind: Kind = "article", fit: SheetFit = "page"): Promise<ConvertResult> {
  // A no-op when the caller already resolved it.
  input = await resolveInput(input);
  if (kind === "sheet") {
    if (input.kind !== "file" || inputExt(input) !== "pdf") throw new Error("sheet music needs a PDF");
    return convertSheet(input.buf, titleFromName(input.name), fit);
  }
  if (input.kind === "url") return convertUrl(input.url, input.html ?? "");

  const { name, buf } = input;
  const ext = inputExt(input);
  const title = titleFromName(name);

  switch (ext) {
    case "epub": {
      if (buf.length < 4 || buf.readUInt32BE(0) !== 0x504b0304) {
        throw new Error("not a valid EPUB (zip signature missing)");
      }
      return { title, data: buf, ext: "epub" };
    }
    case "md":
    case "markdown": {
      const html = await marked.parse(buf.toString("utf8"));
      return { title, data: await htmlToEpub(title, html), ext: "epub" };
    }
    case "txt":
      return { title, data: await htmlToEpub(title, textToHtml(buf.toString("utf8"))), ext: "epub" };
    case "html":
    case "htm": {
      // Readability strips nav/boilerplate; fall back to raw body.
      const dom = new JSDOM(buf.toString("utf8"));
      const article = new Readability(dom.window.document).parse();
      const content = article?.content || dom.window.document.body.innerHTML;
      const t = article?.title?.trim() || title;
      return { title: t, data: await htmlToEpub(t, content), ext: "epub" };
    }
    case "docx": {
      const { value } = await mammoth.convertToHtml({ buffer: buf });
      return { title, data: await htmlToEpub(title, value), ext: "epub" };
    }
    case "pdf": {
      const t = `[PDF] ${title}`;
      return { title: t, data: await buildEpub(t, await pdfToChapters(buf, t)), ext: "epub" };
    }
    default:
      throw new Error(`unsupported file type: .${ext || "?"}`);
  }
}
