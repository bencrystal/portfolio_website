// PDF pages -> XTC, the X4's native pre-rendered bitmap book format, for
// sheet music (notation, tabs, chord charts) that would be destroyed by the
// text extraction the other Inkdrop kinds go through. Each PDF page becomes
// one or more 480x800 1-bit screens.
//
// XTC layout (little-endian): 56-byte header, 192 bytes of metadata (title
// 128 + author 64, at 0x38), page table (16 bytes per page), then per page a
// 22-byte XTG header followed by 480x800 bits, row-major, MSB first, 1 = white.
import { createCanvas, loadImage, type Canvas } from "@napi-rs/canvas";
import type { SheetFit } from "./inkdrop-types";

export type { SheetFit };

export const SCREEN_W = 480;
export const SCREEN_H = 800;
const ROW_BYTES = SCREEN_W / 8;
const PAGE_BYTES = ROW_BYTES * SCREEN_H;
const HEADER_BYTES = 56;
const META_BYTES = 128 + 64;
const PAGE_HEADER_BYTES = 22;
// Luminance below this is ink. Lines in notation downscale to mid grays, so
// the cut sits above a plain 50% threshold.
const INK_THRESHOLD = 185;
// Rendering resolution of the PDF page before downscaling; ~2x the output so
// thin staff lines survive the resample.
const RENDER_WIDTH = 1200;
export const MAX_SHEET_PAGES = 60;
const MAX_PAGES = MAX_SHEET_PAGES;
// Overlap between the halves of a page so a staff on the seam shows whole on
// one of them (in landscape screen pixels).
const HALVES_OVERLAP = 48;

interface Gray {
  w: number;
  h: number;
  px: Uint8Array; // luminance 0..255
}

function toGray(canvas: Canvas): Gray {
  const ctx = canvas.getContext("2d");
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const px = new Uint8Array(width * height);
  for (let i = 0, j = 0; i < data.length; i += 4, j++) {
    // Alpha against white, then Rec. 601 luma.
    const a = data[i + 3] / 255;
    const r = data[i] * a + 255 * (1 - a);
    const g = data[i + 1] * a + 255 * (1 - a);
    const b = data[i + 2] * a + 255 * (1 - a);
    px[j] = (0.299 * r + 0.587 * g + 0.114 * b) | 0;
  }
  return { w: width, h: height, px };
}

// Bounding box of ink, padded, in source pixels. Falls back to the full page
// when the page is blank.
function inkBox(g: Gray): { x: number; y: number; w: number; h: number } {
  let minX = g.w, minY = g.h, maxX = -1, maxY = -1;
  for (let y = 0; y < g.h; y++) {
    const row = y * g.w;
    for (let x = 0; x < g.w; x++) {
      if (g.px[row + x] < 200) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return { x: 0, y: 0, w: g.w, h: g.h };
  const pad = Math.round(g.w * 0.015);
  minX = Math.max(0, minX - pad);
  minY = Math.max(0, minY - pad);
  maxX = Math.min(g.w - 1, maxX + pad);
  maxY = Math.min(g.h - 1, maxY + pad);
  return { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
}

// Draws the source region scaled to dw x dh at (dx, dy) on a white canvas
// and returns the packed 1-bit 480x800 screen. With landscape=true the
// canvas is 800x480 and the result is rotated so the content reads correctly
// with the device turned a quarter turn clockwise (its left edge at the top).
function packScreen(
  src: Canvas,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  landscape = false
): Uint8Array {
  const cw = landscape ? SCREEN_H : SCREEN_W;
  const ch = landscape ? SCREEN_W : SCREEN_H;
  const out = createCanvas(cw, ch);
  const ctx = out.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, cw, ch);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, sx, sy, sw, sh, dx, dy, dw, dh);
  const g = toGray(out);
  const bits = new Uint8Array(PAGE_BYTES).fill(0xff);
  const ink = (px: number, py: number) => {
    bits[py * ROW_BYTES + (px >> 3)] &= ~(0x80 >> (px & 7));
  };
  for (let y = 0; y < ch; y++) {
    const row = y * cw;
    for (let x = 0; x < cw; x++) {
      if (g.px[row + x] >= INK_THRESHOLD) continue;
      // Landscape (vx, vy) lands at portrait (vy, 799 - vx): the viewer's top
      // left is the frame's bottom left corner once the device is turned.
      if (landscape) ink(y, SCREEN_H - 1 - x);
      else ink(x, y);
    }
  }
  return bits;
}

// One rendered PDF page -> screens for the chosen fit.
function screensForPage(src: Canvas, fit: SheetFit): Uint8Array[] {
  const g = toGray(src);
  const full = { x: 0, y: 0, w: g.w, h: g.h };
  const box = fit === "page" ? full : inkBox(g);

  if (fit === "halves") {
    // Portrait is always width-limited (a trimmed letter page is squatter
    // than the screen), so splitting a page gains nothing upright. Sideways,
    // the trimmed width spans the 800 px long edge and each half fills a
    // 480 px tall screen: staves come out about half again as large.
    const LW = SCREEN_H; // landscape width
    const LH = SCREEN_W; // landscape height
    const scale = LW / box.w;
    const totalH = Math.round(box.h * scale);
    if (totalH <= LH) {
      return [packScreen(src, box.x, box.y, box.w, box.h, 0, Math.floor((LH - totalH) / 2), LW, totalH, true)];
    }
    const step = LH - HALVES_OVERLAP;
    const count = Math.max(2, Math.ceil((totalH - HALVES_OVERLAP) / step));
    const screens: Uint8Array[] = [];
    for (let i = 0; i < count; i++) {
      let top = i * step;
      if (top + LH > totalH) top = totalH - LH;
      const sy = box.y + top / scale;
      screens.push(packScreen(src, box.x, sy, box.w, LH / scale, 0, 0, LW, LH, true));
    }
    return screens;
  }

  const scale = Math.min(SCREEN_W / box.w, SCREEN_H / box.h);
  const dw = Math.round(box.w * scale);
  const dh = Math.round(box.h * scale);
  return [packScreen(src, box.x, box.y, box.w, box.h, Math.floor((SCREEN_W - dw) / 2), Math.floor((SCREEN_H - dh) / 2), dw, dh)];
}

// Renders one page at a time and hands each to the caller before drawing the
// next, so memory stays flat however long the PDF is. Rendering every page up
// front put a 60-page drop at about 2 GB, the whole of the function's memory.
async function eachPdfPage(
  pdf: Buffer,
  onPage: (page: Canvas) => void
): Promise<{ total: number; rendered: number }> {
  // Lazy import: pdfjs-dist is fragile under serverless bundling.
  const { PDFParse } = await import("pdf-parse");
  const parser = new PDFParse({ data: new Uint8Array(pdf) });
  try {
    let total = 1; // corrected by the first page's result
    let rendered = 0;
    for (let n = 1; n <= Math.min(total, MAX_PAGES); n++) {
      const shots = await parser.getScreenshot({
        partial: [n],
        desiredWidth: RENDER_WIDTH,
        imageBuffer: true,
        imageDataUrl: false,
      });
      total = shots.total;
      const shot = shots.pages[0];
      if (!shot?.data) continue;
      const img = await loadImage(Buffer.from(shot.data));
      const c = createCanvas(img.width, img.height);
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, img.width, img.height);
      ctx.drawImage(img, 0, 0);
      onPage(c);
      rendered++;
    }
    return { total, rendered };
  } finally {
    await parser.destroy();
  }
}

function writeU16(b: Buffer, o: number, v: number) {
  b.writeUInt16LE(v & 0xffff, o);
}
function writeU32(b: Buffer, o: number, v: number) {
  b.writeUInt32LE(v >>> 0, o);
}
function writeU64(b: Buffer, o: number, v: number) {
  b.writeBigUInt64LE(BigInt(v), o);
}

export function buildXtc(screens: Uint8Array[], title: string, author = "Inkdrop"): Buffer {
  const pageCount = screens.length;
  if (pageCount === 0) throw new Error("no pages to write");
  if (pageCount > 0xffff) throw new Error("too many pages");
  const tableOffset = HEADER_BYTES + META_BYTES;
  const dataOffset = tableOffset + pageCount * 16;
  const pageStride = PAGE_HEADER_BYTES + PAGE_BYTES;
  const out = Buffer.alloc(dataOffset + pageCount * pageStride);

  writeU32(out, 0x00, 0x00435458); // "XTC\0"
  out[0x04] = 1; // version 1.0
  out[0x05] = 0;
  writeU16(out, 0x06, pageCount);
  out[0x08] = 0; // read direction
  out[0x09] = 1; // has metadata
  out[0x0a] = 0; // thumbnails
  out[0x0b] = 0; // chapters
  writeU32(out, 0x0c, 1); // current page (1-based)
  writeU64(out, 0x10, HEADER_BYTES); // metadata offset
  writeU64(out, 0x18, tableOffset);
  writeU64(out, 0x20, dataOffset);
  writeU64(out, 0x28, 0); // thumbs
  writeU32(out, 0x30, 0); // chapter offset
  writeU32(out, 0x34, 0);

  // Null-terminated UTF-8, truncated on a byte boundary the device's fixed
  // buffers accept (127 + NUL, 63 + NUL).
  Buffer.from(title, "utf8").subarray(0, 127).copy(out, HEADER_BYTES);
  Buffer.from(author, "utf8").subarray(0, 63).copy(out, HEADER_BYTES + 128);

  for (let i = 0; i < pageCount; i++) {
    const off = dataOffset + i * pageStride;
    const t = tableOffset + i * 16;
    writeU64(out, t, off);
    writeU32(out, t + 8, pageStride);
    writeU16(out, t + 12, SCREEN_W);
    writeU16(out, t + 14, SCREEN_H);

    writeU32(out, off, 0x00475458); // "XTG\0"
    writeU16(out, off + 4, SCREEN_W);
    writeU16(out, off + 6, SCREEN_H);
    out[off + 8] = 0; // monochrome
    out[off + 9] = 0; // uncompressed
    writeU32(out, off + 10, PAGE_BYTES);
    writeU64(out, off + 14, 0); // md5 unused
    out.set(screens[i], off + PAGE_HEADER_BYTES);
  }
  return out;
}

export interface XtcResult {
  xtc: Buffer;
  pages: number; // screens written
  pdfPages: number; // pages in the PDF
  renderedPages: number; // PDF pages that made it in (capped at MAX_SHEET_PAGES)
}

export async function pdfToXtc(pdf: Buffer, title: string, fit: SheetFit): Promise<XtcResult> {
  const screens: Uint8Array[] = [];
  const { total, rendered } = await eachPdfPage(pdf, (page) => {
    screens.push(...screensForPage(page, fit));
  });
  if (screens.length === 0) throw new Error("PDF has no renderable pages");
  return { xtc: buildXtc(screens, title), pages: screens.length, pdfPages: total, renderedPages: rendered };
}

// Decodes one screen of an XTC file to a PNG, for the web preview.
export function xtcPageToPng(xtc: Buffer, pageIndex: number): { png: Buffer; pageCount: number } {
  if (xtc.length < HEADER_BYTES || xtc.readUInt32LE(0) !== 0x00435458) throw new Error("not a 1-bit XTC file");
  const pageCount = xtc.readUInt16LE(0x06);
  const tableOffset = Number(xtc.readBigUInt64LE(0x18));
  if (pageIndex < 0 || pageIndex >= pageCount) throw new Error("page out of range");
  const t = tableOffset + pageIndex * 16;
  const off = Number(xtc.readBigUInt64LE(t));
  const w = xtc.readUInt16LE(t + 12);
  const h = xtc.readUInt16LE(t + 14);
  const rowBytes = (w + 7) >> 3;
  const bits = xtc.subarray(off + PAGE_HEADER_BYTES, off + PAGE_HEADER_BYTES + rowBytes * h);
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const white = (bits[y * rowBytes + (x >> 3)] >> (7 - (x & 7))) & 1;
      const v = white ? 255 : 0;
      const i = (y * w + x) * 4;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { png: canvas.toBuffer("image/png"), pageCount };
}
