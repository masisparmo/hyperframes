#!/usr/bin/env node
// read-source.mjs: turn a person's source (Word, PowerPoint, Excel, CSV, text, subtitles, HTML, PDF, YouTube link)
// into Markdown with a locator on every part, so each claim in a video can be traced back. No npm dependencies.
//
//   node read-source.mjs <file|youtube-url> [-o out.md] [--max-rows 500] [--lang id] [--style] [--project .]
//
// Exit codes: 0 read; 1 failed (the message says why); 3 this script cannot read it here, the message says what to use.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, posix, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { inflateRawSync } from "node:zlib";
import { pathToFileURL } from "node:url";

const MAX_ENTRY = 200 * 1024 * 1024;
export const GEMINI_MODEL = "gemini-3.8-flash";

export class SourceError extends Error {
  constructor(message, code = 1) {
    super(message);
    this.code = code;
  }
}

// ── zip ──────────────────────────────────────────────────────────────────────
export function openZip(buf) {
  let end = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--)
    if (buf.readUInt32LE(i) === 0x06054b50) {
      end = i;
      break;
    }
  if (end < 0) throw new SourceError("The file is damaged or is not a real Office file.");
  const entries = new Map();
  let at = buf.readUInt32LE(end + 16);
  for (let n = buf.readUInt16LE(end + 10); n > 0; n--) {
    if (buf.readUInt32LE(at) !== 0x02014b50) throw new SourceError("The file is damaged.");
    const nameLen = buf.readUInt16LE(at + 28);
    entries.set(buf.toString("utf8", at + 46, at + 46 + nameLen), {
      method: buf.readUInt16LE(at + 10),
      size: buf.readUInt32LE(at + 20),
      offset: buf.readUInt32LE(at + 42),
    });
    at += 46 + nameLen + buf.readUInt16LE(at + 30) + buf.readUInt16LE(at + 32);
  }
  return {
    names: [...entries.keys()],
    text(name) {
      const e = entries.get(name);
      if (!e) return null;
      const start = e.offset + 30 + buf.readUInt16LE(e.offset + 26) + buf.readUInt16LE(e.offset + 28);
      const data = buf.subarray(start, start + e.size);
      if (e.method === 0) return data.toString("utf8");
      if (e.method !== 8) throw new SourceError("The file uses an unsupported compression.");
      return inflateRawSync(data, { maxOutputLength: MAX_ENTRY }).toString("utf8");
    },
  };
}

// ── xml: a small tree with namespace prefixes dropped ────────────────────────
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (all, e) => {
    if (e[0] !== "#") return ENTITIES[e.toLowerCase()] ?? all;
    const code = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1));
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
  });
const local = (n) => n.slice(n.indexOf(":") + 1);

export function parseXml(xml) {
  const root = { name: "", attrs: {}, kids: [] };
  const stack = [root];
  const re =
    /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<!(?:[^>])*>|<\/([^\s>]+)\s*>|<([^\s/>]+)((?:\s+[^\s=>]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g;
  for (const m of (xml ?? "").matchAll(re)) {
    const top = stack.at(-1);
    if (m[1] != null) top.kids.push(m[1]);
    else if (m[2]) {
      if (stack.length > 1) stack.pop();
    } else if (m[3]) {
      const attrs = {};
      for (const a of m[4].matchAll(/([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
        const v = decode(a[2] ?? a[3]);
        attrs[a[1]] = v;
        attrs[local(a[1])] ??= v;
      }
      const node = { name: local(m[3]), attrs, kids: [] };
      top.kids.push(node);
      if (!m[5]) stack.push(node);
    } else if (m[6] != null) top.kids.push(decode(m[6]));
  }
  return root;
}
const isNode = (k) => typeof k !== "string";
const child = (n, name) => n?.kids.find((k) => isNode(k) && k.name === name);
const children = (n, name) => (n?.kids ?? []).filter((k) => isNode(k) && k.name === name);
// `Fallback` repeats its sibling `Choice` for old readers.
function* walk(n) {
  for (const k of n?.kids ?? [])
    if (isNode(k) && k.name !== "Fallback") {
      yield k;
      yield* walk(k);
    }
}
const all = (n, name) => [...walk(n)].filter((k) => k.name === name);
const rawText = (n) => (n?.kids ?? []).map((k) => (isNode(k) ? rawText(k) : k)).join("");

function rels(zip, part) {
  const file = posix.join(posix.dirname(part), "_rels", `${posix.basename(part)}.rels`);
  return all(parseXml(zip.text(file)), "Relationship").map((r) => ({
    id: r.attrs.Id,
    type: (r.attrs.Type ?? "").split("/").at(-1),
    external: r.attrs.TargetMode === "External",
    target: r.attrs.Target?.startsWith("/")
      ? r.attrs.Target.slice(1)
      : posix.join(posix.dirname(part), r.attrs.Target ?? ""),
  }));
}
const cell = (s) =>
  String(s ?? "")
    .trim()
    .replace(/\s*\n\s*/g, " / ")
    .replace(/\|/g, "\\|");
const mdTable = (rows) => {
  const width = Math.max(0, ...rows.map((r) => r.length));
  const line = (r) => `| ${Array.from({ length: width }, (_, i) => cell(r[i])).join(" | ")} |`;
  return rows.length ? [line(rows[0]), `|${" - |".repeat(width)}`, ...rows.slice(1).map(line)].join("\n") : "";
};

// ── charts (PowerPoint, Word, Excel): the numbers Office saved with the picture ─
function chartText(zip, part) {
  const chart = parseXml(zip.text(part));
  const points = (n) =>
    all(n, "pt")
      .sort((a, b) => a.attrs.idx - b.attrs.idx)
      .map((p) => rawText(child(p, "v")));
  const series = all(chart, "ser").map((s) => ({
    name: points(child(s, "tx"))[0] ?? "",
    cats: points(child(s, "cat") ?? child(s, "xVal")),
    vals: points(child(s, "val") ?? child(s, "yVal")),
  }));
  if (!series.length) return "";
  const cats = series.find((s) => s.cats.length)?.cats ?? [];
  const rowCount = Math.max(...series.map((s) => s.vals.length));
  return mdTable([
    ["", ...series.map((s) => s.name)],
    ...Array.from({ length: rowCount }, (_, i) => [cats[i] ?? i + 1, ...series.map((s) => s.vals[i] ?? "")]),
  ]);
}

// ── Word ─────────────────────────────────────────────────────────────────────
export function readDocx(zip) {
  const main = "word/document.xml";
  const body = child(child(parseXml(zip.text(main)), "document"), "body");
  if (!body) throw new SourceError("No document text found in this Word file.");
  const levels = new Map();
  for (const s of all(parseXml(zip.text("word/styles.xml")), "style")) {
    const name = child(s, "name")?.attrs.val ?? "";
    const outline = child(child(s, "pPr"), "outlineLvl")?.attrs.val;
    const byName = /^heading (\d)$/i.exec(name)?.[1] ?? (/^title$/i.test(name) ? 1 : null);
    const level = byName ? Number(byName) : outline != null && Number(outline) < 9 ? Number(outline) + 1 : 0;
    if (level) levels.set(s.attrs.styleId, level);
  }
  const charts = new Map(rels(zip, main).filter((r) => r.type === "chart").map((r) => [r.id, r.target]));
  let images = 0;
  const runText = (n) => {
    let out = "";
    for (const k of n.kids) {
      if (!isNode(k) || ["Fallback", "del", "moveFrom", "instrText", "pPr", "rPr"].includes(k.name)) continue;
      if (k.name === "t") out += rawText(k);
      else if (k.name === "tab") out += "\t";
      else if (k.name === "br" || k.name === "cr") out += "\n";
      else if (k.name === "footnoteReference") out += `[^${k.attrs.id}]`;
      else if (k.name === "endnoteReference") out += `[^e${k.attrs.id}]`;
      else if (k.name === "p") out += `\n${runText(k)}`;
      else {
        if (k.name === "blip") images++;
        out += runText(k);
      }
    }
    return out;
  };
  const out = [];
  let para = 0;
  const block = (n) => {
    for (const k of n.kids) {
      if (!isNode(k)) continue;
      if (k.name === "p") {
        const t = runText(k).trim();
        for (const c of all(k, "chart")) {
          const table = charts.has(c.attrs.id) ? chartText(zip, charts.get(c.attrs.id)) : "";
          if (table) out.push(`Chart data:\n\n${table}`);
        }
        if (!t) continue;
        para++;
        const pPr = child(k, "pPr");
        const own = child(pPr, "outlineLvl")?.attrs.val;
        const level = levels.get(child(pPr, "pStyle")?.attrs.val) ?? (own != null && own < 9 ? Number(own) + 1 : 0);
        out.push(`[p${para}] ${level ? `${"#".repeat(Math.min(level + 1, 6))} ` : child(pPr, "numPr") ? "- " : ""}${t}`);
      } else if (k.name === "tbl") {
        const rows = children(k, "tr").map((r) =>
          children(r, "tc").map((c) => all(c, "p").map((p) => runText(p).trim()).filter(Boolean).join(" / ")),
        );
        out.push(`[table after p${para}]\n\n${mdTable(rows)}`);
      } else if (!["sectPr", "del", "moveFrom"].includes(k.name)) block(k);
    }
  };
  block(body);
  for (const [kind, tag, mark] of [["footnotes", "footnote", ""], ["endnotes", "endnote", "e"]])
    for (const f of all(parseXml(zip.text(`word/${kind}.xml`)), tag)) {
      const t = f.attrs.type ? "" : runText(f).trim();
      if (t) out.push(`[^${mark}${f.attrs.id}]: ${t}`);
    }
  const notes = ["Word files store no page numbers: cite the heading and the [p…] paragraph number."];
  if (images) notes.push(`${images} picture(s) are not read here; open the document to see them.`);
  return { body: out.join("\n\n"), notes };
}

// ── PowerPoint ───────────────────────────────────────────────────────────────
export function readPptx(zip) {
  const main = "ppt/presentation.xml";
  const targets = new Map(rels(zip, main).map((r) => [r.id, r.target]));
  const ids = children(child(child(parseXml(zip.text(main)), "presentation"), "sldIdLst"), "sldId");
  if (!ids.length) throw new SourceError("No slides found in this PowerPoint file.");
  const paras = (n) =>
    all(n, "p")
      .map((p) =>
        [...walk(p)]
          .map((k) => (k.name === "t" ? rawText(k) : k.name === "br" ? "\n" : ""))
          .join("")
          .trim(),
      )
      .filter(Boolean);
  const out = [];
  let pictures = 0;
  ids.forEach((s, i) => {
    const part = targets.get(s.attrs["r:id"]);
    const slide = child(parseXml(zip.text(part)), "sld");
    const links = rels(zip, part);
    const lines = [];
    let title = "";
    const shapes = (n) => {
      for (const k of n?.kids ?? []) {
        if (!isNode(k) || k.name === "Fallback") continue;
        if (k.name === "sp") {
          const type = all(child(k, "nvSpPr"), "ph")[0]?.attrs.type;
          const text = paras(child(k, "txBody"));
          if (["sldNum", "dt", "ftr"].includes(type)) continue;
          if (/title$/i.test(type ?? "") && !/^sub/i.test(type) && !title) title = text.join(" ");
          else lines.push(...text.map((t) => `- ${t}`));
        } else if (k.name === "tbl")
          lines.push(`\n${mdTable(children(k, "tr").map((r) => children(r, "tc").map((c) => paras(c).join(" / "))))}\n`);
        else if (k.name === "chart") {
          const link = links.find((r) => r.id === k.attrs.id);
          const table = link ? chartText(zip, link.target) : "";
          if (table) lines.push(`\nChart data:\n\n${table}\n`);
        } else {
          if (k.name === "pic") pictures++;
          shapes(k);
        }
      }
    };
    shapes(child(slide, "cSld"));
    for (const d of links.filter((r) => r.type === "diagramData"))
      lines.push(...paras(parseXml(zip.text(d.target))).map((t) => `- ${t}`));
    const notesPart = links.find((r) => r.type === "notesSlide")?.target;
    const notes = notesPart
      ? all(parseXml(zip.text(notesPart)), "sp")
          .filter((n) => all(child(n, "nvSpPr"), "ph")[0]?.attrs.type === "body")
          .flatMap((n) => paras(child(n, "txBody")))
      : [];
    const hidden = /^(0|false)$/.test(slide?.attrs.show ?? "") ? " (hidden slide)" : "";
    out.push(
      [`## Slide ${i + 1}${title ? `: ${title}` : ""}${hidden}`, lines.join("\n").trim() || "(no text)"]
        .concat(notes.length ? [`Speaker notes: ${notes.join("\n")}`] : [])
        .join("\n\n"),
    );
  });
  return {
    body: out.join("\n\n"),
    notes: pictures ? [`${pictures} picture(s) are not read here; look at the slides for what they show.`] : [],
  };
}

// ── Excel ────────────────────────────────────────────────────────────────────
const colNumber = (ref) => [.../^[A-Z]+/.exec(ref)[0]].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
const colName = (n) => (n > 26 ? colName(Math.floor((n - 1) / 26)) : "") + String.fromCharCode(65 + ((n - 1) % 26));
const round = (n) => Number(n.toPrecision(15));

function excelDate(serial, date1904) {
  const days = date1904 ? serial + 1462 : serial;
  if (days < 0 || days > 2958466) return String(serial);
  const iso = new Date(Math.round((days - (days < 60 ? 25568 : 25569)) * 86400) * 1000).toISOString();
  if (days < 1) return iso.slice(11, 19);
  return Number.isInteger(days) ? iso.slice(0, 10) : iso.slice(0, 19).replace("T", " ");
}

export function readXlsx(zip, { maxRows = 500 } = {}) {
  const main = "xl/workbook.xml";
  const book = child(parseXml(zip.text(main)), "workbook");
  const sheets = children(child(book, "sheets"), "sheet");
  if (!sheets.length) throw new SourceError("No sheets found in this Excel file.");
  const date1904 = /^(1|true)$/.test(child(book, "workbookPr")?.attrs.date1904 ?? "");
  const links = rels(zip, main);
  const targets = new Map(links.map((r) => [r.id, r.target]));
  const richText = (n) => [...walk({ kids: n.kids.filter((k) => k.name !== "rPh") })].filter((k) => k.name === "t").map(rawText).join("");
  const strings = children(child(parseXml(zip.text("xl/sharedStrings.xml")), "sst"), "si").map(richText);
  const styles = child(parseXml(zip.text("xl/styles.xml")), "styleSheet");
  const custom = new Map(children(child(styles, "numFmts"), "numFmt").map((f) => [f.attrs.numFmtId, f.attrs.formatCode]));
  const kinds = children(child(styles, "cellXfs"), "xf").map((x) => {
    const id = Number(x.attrs.numFmtId ?? 0);
    const code = (custom.get(String(id)) ?? "").replace(/"[^"]*"|\\.|\[[^\]]*\]/g, "");
    if ((id >= 14 && id <= 22) || (id >= 45 && id <= 47) || /[ymdhs]/i.test(code.replace(/general/gi, ""))) return "date";
    return id === 9 || id === 10 || code.includes("%") ? "percent" : "";
  });
  const notes = ["Cite a number as sheet name + cell, for example Penjualan!C5."];
  let missing = 0;
  const out = sheets.map((s) => {
    const part = targets.get(s.attrs["r:id"]);
    const heading = `## Sheet: ${s.attrs.name}${s.attrs.state && s.attrs.state !== "visible" ? " (hidden sheet)" : ""}`;
    const sheet = child(parseXml(zip.text(part)), "worksheet");
    if (!sheet) return `${heading}\n\n(not a data sheet)`;
    const rows = [];
    let last = 0;
    let total = 0;
    let first = Infinity;
    let rowNumber = 0;
    for (const r of children(child(sheet, "sheetData"), "row")) {
      rowNumber = Number(r.attrs.r ?? rowNumber + 1);
      const values = [];
      let col = 0;
      for (const c of children(r, "c")) {
        col = c.attrs.r ? colNumber(c.attrs.r) : col + 1;
        const v = child(c, "v");
        const type = c.attrs.t;
        let value = rawText(v);
        if (type === "s") value = strings[Number(value)] ?? "";
        else if (type === "inlineStr") value = richText(child(c, "is") ?? { kids: [] });
        else if (type === "b") value = value === "1" ? "TRUE" : "FALSE";
        else if ((!type || type === "n") && value !== "") {
          const n = Number(value);
          const kind = kinds[Number(c.attrs.s ?? 0)];
          value = kind === "date" ? excelDate(n, date1904) : kind === "percent" ? `${round(n * 100)}%` : String(round(n));
        }
        if (value === "" && type !== "str" && child(c, "f")) {
          value = "[formula, no saved value]";
          missing++;
        }
        if (value === "") continue;
        values[col] = value;
        last = Math.max(last, col);
        first = Math.min(first, col);
      }
      if (!values.length) continue;
      total++;
      if (rows.length < maxRows) rows.push([rowNumber, values]);
    }
    const parts = [heading];
    if (rows.length)
      parts.push(
        mdTable([
          ["row", ...Array.from({ length: last - first + 1 }, (_, i) => colName(first + i))],
          ...rows.map(([n, v]) => [n, ...v.slice(first)]),
        ]),
      );
    else parts.push("(empty)");
    if (total > rows.length)
      parts.push(`**Only the first ${rows.length} of ${total} filled rows are shown.** Rerun with --max-rows ${total} before quoting totals.`);
    const drawing = rels(zip, part).find((r) => r.type === "drawing")?.target;
    if (drawing)
      for (const c of rels(zip, drawing).filter((r) => r.type === "chart")) {
        const table = chartText(zip, c.target);
        if (table) parts.push(`Chart data:\n\n${table}`);
      }
    return parts.join("\n\n");
  });
  if (missing)
    notes.push(`${missing} formula cell(s) have no saved value: ask the person to open the file in Excel, save it and send it again. Never compute a guess silently.`);
  return { body: out.join("\n\n"), notes };
}

// ── text, subtitles, HTML ────────────────────────────────────────────────────
export function decodeText(buf) {
  if (buf[0] === 0xff && buf[1] === 0xfe) return buf.subarray(2).toString("utf16le");
  if (buf[0] === 0xfe && buf[1] === 0xff) return new TextDecoder("utf-16be").decode(buf);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buf);
  } catch {
    return new TextDecoder("windows-1252").decode(buf);
  }
}
const readText = (buf) => ({ body: decodeText(buf).replace(/\r\n?/g, "\n").trim(), notes: [] });

function readHtml(buf) {
  const text = decodeText(buf)
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|noscript|svg|template|nav|footer)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<h([1-6])\b[^>]*>/gi, (_, n) => `\n\n${"#".repeat(n)} `)
    .replace(/<li\b[^>]*>/gi, "\n- ")
    .replace(/<\/t[dh]\s*>/gi, " | ")
    .replace(/<(br|\/?(p|div|section|article|tr|table|ul|ol|blockquote|h[1-6]))\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  return { body: decode(text).replace(/[ \t]+/g, " ").replace(/ ?\n ?/g, "\n").replace(/\n{3,}/g, "\n\n").trim(), notes: [] };
}

// ── PDF ──────────────────────────────────────────────────────────────────────
function readPdf(path, run = spawnSync) {
  const r = run("pdftotext", ["-layout", "-enc", "UTF-8", path, "-"], { encoding: "utf8", maxBuffer: MAX_ENTRY });
  if (r.error)
    throw new SourceError(
      "pdftotext is not installed here. Read the PDF with your own file-reading tool, page range by page range, and cite page numbers.",
      3,
    );
  if (r.status !== 0)
    throw new SourceError(
      /password|encrypt/i.test(r.stderr ?? "")
        ? "The PDF is locked with a password. Ask the person for an unlocked copy."
        : `The PDF could not be read: ${(r.stderr ?? "").trim()}`,
    );
  const pages = r.stdout.replace(/\f$/, "").split("\f").map((p) => p.trimEnd());
  const empty = pages.flatMap((p, i) => (p.replace(/\s/g, "").length < 20 ? [i + 1] : []));
  if (empty.length === pages.length)
    throw new SourceError(
      "This PDF has no text layer (probably a scan). Look at its pages as images with your own file-reading tool, or use OCR.",
      3,
    );
  return {
    body: pages.map((p, i) => `## Page ${i + 1}\n\n${p.trim() ? p : "(no text)"}`).join("\n\n"),
    notes: empty.length ? [`Pages with little or no text, look at them as images: ${empty.join(", ")}.`] : [],
  };
}

// ── YouTube ──────────────────────────────────────────────────────────────────
export function youtubeId(input) {
  let url;
  try {
    url = new URL(input);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www|m|music)\./, "");
  const id =
    host === "youtu.be"
      ? url.pathname.split("/")[1]
      : host === "youtube.com"
        ? (url.searchParams.get("v") ?? /^\/(?:shorts|live|embed)\/([^/]+)/.exec(url.pathname)?.[1])
        : null;
  return /^[\w-]{11}$/.test(id ?? "") ? id : null;
}

// One text answer from Gemini. Errors never repeat the key.
export async function askGemini(input, { key, fetchImpl = fetch }) {
  let res;
  let raw;
  try {
    res = await fetchImpl("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      signal: AbortSignal.timeout(600_000),
      body: JSON.stringify({ model: GEMINI_MODEL, input, store: false }),
    });
    raw = await res.text();
  } catch (e) {
    throw new SourceError(
      `Gemini could not be reached (${e?.cause?.code ?? e.message}). In a cloud session the person may need to allow generativelanguage.googleapis.com.`,
      3,
    );
  }
  if (!res.ok)
    throw new SourceError(`Gemini refused (HTTP ${res.status}: ${raw.split(key).join("[redacted]").slice(0, 300)}).`, 3);
  const payload = JSON.parse(raw);
  const text = (payload.steps ?? [])
    .filter((s) => s.type === "model_output")
    .flatMap((s) => s.content ?? [])
    .filter((p) => p.type === "text")
    .map((p) => p.text)
    .join("")
    .trim();
  if (payload.status !== "completed" || !text) throw new SourceError("Gemini gave no complete answer.", 3);
  return text;
}

const ASK_TRANSCRIPT =
  "Ask the person for the transcript (on YouTube: the description, then Show transcript) or a subtitle file. Do not guess what the video says.";

const CONTENT_PROMPT = (lang) =>
  `Take research notes on this video in the language "${lang}". Report only what is said or shown; never fill gaps from general knowledge. Write in your own words, not as a transcript. Use these headings: Main point; Outline (each item starts with its [MM:SS] time); Facts, numbers and names (each with its [MM:SS] time, and whether it was said or shown on screen); Short quotes (at most 3, each under 15 words, with time and speaker); Unclear or unverifiable parts. If you cannot access the video, reply with exactly NO_ACCESS.`;
const STYLE_PROMPT = (lang) =>
  `Describe how this video is made, in the language "${lang}", so its style can guide a film on another topic. Do not describe or retell its topic. Use these headings, with [MM:SS] examples: Opening 3 seconds; Pace (estimated seconds per shot, where it speeds up); Transitions; Colours and light; Type (size, weight, position); How titles and captions enter and leave; Framing and camera moves; Graphics and materials; Music, effects and voice delivery; What makes the style recognisable (3 to 5 points). Mark every number as an estimate. Ignore watermarks and platform buttons. If you cannot access the video, reply with exactly NO_ACCESS.`;

export async function readYoutube(id, { lang = "id", style = false, key, fetchImpl = fetch } = {}) {
  const url = `https://www.youtube.com/watch?v=${id}`;
  let about = null;
  try {
    const r = await fetchImpl(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`, {
      signal: AbortSignal.timeout(15_000),
    });
    if (r.ok) about = await r.json();
  } catch {
    // The title is a nicety: the video can still be read without it.
  }
  if (!key) throw new SourceError(`Reading a YouTube link needs GEMINI_API_KEY (project .env or environment). ${ASK_TRANSCRIPT}`, 3);
  let body;
  try {
    body = await askGemini(
      [
        {
          type: "text",
          text: (style ? STYLE_PROMPT : CONTENT_PROMPT)(lang),
        },
        { type: "video", uri: url },
      ],
      { key, fetchImpl },
    );
  } catch (e) {
    throw new SourceError(`${e.message} Only public videos work. ${ASK_TRANSCRIPT}`, 3);
  }
  if (/^NO_ACCESS\b/.test(body))
    throw new SourceError(`Gemini could not read this video. ${ASK_TRANSCRIPT}`, 3);
  return {
    title: about?.title,
    body: `${about ? `Video: ${about.title}\nChannel: ${about.author_name}\n` : ""}Link: ${url}\n\n${body}`,
    notes: style
      ? ["Gemini's description of the style: every number is an estimate. Mark it dugaan in STYLE.md."]
      : ["These are AI notes on the video, not a transcript: check every number, name and quote you use at its time in the video."],
  };
}

// ── entry ────────────────────────────────────────────────────────────────────
const OLE = Buffer.from([0xd0, 0xcf, 0x11, 0xe0]);

export function readFile(path, options = {}) {
  const ext = extname(path).toLowerCase();
  if (ext === ".pdf") return readPdf(path);
  const buf = readFileSync(path);
  if (buf.subarray(0, 4).equals(OLE))
    throw new SourceError(
      /^\.(doc|xls|ppt)$/.test(ext)
        ? `Old ${ext} format. Ask the person to save it as ${ext}x, or convert it with LibreOffice (soffice --headless --convert-to ${ext.slice(1)}x).`
        : "This Office file is locked with a password. Ask the person for an unlocked copy.",
    );
  if (/^\.(docx|docm|dotx)$/.test(ext)) return readDocx(openZip(buf));
  if (/^\.(pptx|pptm|ppsx|potx)$/.test(ext)) return readPptx(openZip(buf));
  if (/^\.(xlsx|xlsm|xltx)$/.test(ext)) return readXlsx(openZip(buf), options);
  if (/^\.html?$/.test(ext)) return readHtml(buf);
  if (/^\.(txt|md|markdown|csv|tsv|srt|vtt|json|rst|log)$/.test(ext)) return readText(buf);
  if (/^\.(mp4|mov|m4v|webm|mkv|mp3|wav|m4a)$/.test(ext))
    throw new SourceError("This is a video or sound file: use scripts/study-video.mjs (references/video-reference.md).", 3);
  throw new SourceError(
    `No reader for "${ext || "a file without an extension"}". Read it with your own tools, or ask the person for a PDF, Word, PowerPoint, Excel, text or Markdown version.`,
    3,
  );
}

export async function geminiKey(project, use = "the video link goes to that key's Gemini account") {
  try {
    // media-use owns the .env rules: which keys a project file may set, and whose account they use.
    const { loadEnvFromDir, noteProjectProviderKey } = await import("../../media-use/audio/scripts/lib/heygen.mjs");
    loadEnvFromDir(project);
    const name = process.env.GEMINI_API_KEY ? "GEMINI_API_KEY" : "GOOGLE_API_KEY";
    if (process.env[name]) noteProjectProviderKey(name, use);
  } catch {
    // /hyperframes installed without /media-use: the environment only.
  }
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || null;
}

async function main(argv) {
  const opts = { "-o": null, "--max-rows": "500", "--lang": "id", "--project": "." };
  const style = argv.includes("--style");
  argv = argv.filter((a) => a !== "--style");
  const pos = [];
  for (let i = 0; i < argv.length; i++)
    if (argv[i] in opts) opts[argv[i]] = argv[++i];
    else pos.push(argv[i]);
  if (pos.length !== 1)
    throw new SourceError("usage: read-source.mjs <file|youtube-url> [-o out.md] [--max-rows 500] [--lang id] [--style] [--project .]");
  const [input] = pos;
  const id = youtubeId(input);
  let result;
  if (id) result = await readYoutube(id, { lang: opts["--lang"], style, key: await geminiKey(opts["--project"]) });
  else if (/^https?:\/\/([\w-]+\.)*(tiktok|instagram|facebook)\.com\//i.test(input))
    throw new SourceError(
      "Reels and TikTok links cannot be read. Ask the person to save the video with the app's own Share menu (when its owner allows it) and attach the file; see references/video-reference.md.",
      3,
    );
  else if (/^https?:\/\//i.test(input))
    throw new SourceError("For a web article, use your own web-reading tool; see references/sources.md.", 3);
  else {
    if (!existsSync(input)) throw new SourceError(`File not found: ${input}`);
    result = readFile(input, { maxRows: Math.max(1, Number(opts["--max-rows"]) || 500) });
  }
  if (!result.body.trim()) throw new SourceError("The source holds no readable text. Look at it as images instead.", 3);
  const title = result.title ?? (id ? input : basename(input));
  const md = [`# Source: ${title}`, ...result.notes.map((n) => `> ${n}`), result.body].join("\n\n") + "\n";
  if (!opts["-o"]) return void process.stdout.write(md);
  const out = resolve(opts["-o"]);
  if (out === resolve(input)) throw new SourceError("The output would overwrite the source; choose another name.");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, md);
  console.log(`read ${title} → ${opts["-o"]} (${md.split(/\s+/).length} words)`);
  for (const n of result.notes) console.log(`note: ${n}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  main(process.argv.slice(2)).catch((e) => {
    console.error(e instanceof SourceError ? e.message : `Could not read the source: ${e.message}`);
    process.exitCode = e instanceof SourceError ? e.code : 1;
  });
