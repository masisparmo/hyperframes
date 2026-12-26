#!/usr/bin/env node
// checkpoint.mjs: where a video project stands, so another chat, account or AI app can go on from there.
//
//   node checkpoint.mjs save --stage naskah --status selesai --next "Buat VO" [--set "Pembicara=Sulafat"]… [--zip] [--project .]
//       writes CEKPOIN.md: stages, decisions, next step, and the planning files themselves. --zip also packs the project.
//   node checkpoint.mjs read [--project .]        what is done, what changed since, what comes next
//   node checkpoint.mjs restore <CEKPOIN.md> [--project .]   writes the planning files back from a CEKPOIN.md alone
//   node checkpoint.mjs voice [--project .]       audio_request.json → a request that voices only the scenes still missing
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { deflateRawSync, crc32 } from "node:zlib";

export const STAGES = {
  tujuan: "Tujuan dan durasi",
  sumber: "Sumber",
  konsep: "Konsep dan style",
  naskah: "Naskah dan konsep VO",
  desain: "Desain",
  vo: "VO",
  adegan: "Adegan dan animasi",
  preview: "Preview",
  render: "Render MP4",
};
export const STATUSES = { selesai: "✅ selesai", tunggu: "⏸️ menunggu persetujuan Anda", jalan: "🔄 sedang dikerjakan", lewat: "➖ dilewati" };
const DOCS = ["SOURCE.md", "STORYLINES.md", "SCRIPT.md", "STYLE.md", "SPEC.md", "audio_request.json", "REVIEW.md"];
const FILE = "CEKPOIN.md";
const SECRET = /AIza[\w-]{30,}|AQ\.[\w-]{30,}|sk-[\w-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/;
const sha = (data) => createHash("sha256").update(data).digest("hex").slice(0, 16);
const plainFile = (path) => lstatSync(path, { throwIfNoEntry: false })?.isFile() ?? false;

function walk(project, rel = "", skip = () => false) {
  const out = [];
  for (const e of readdirSync(join(project, rel), { withFileTypes: true })) {
    const path = rel ? `${rel}/${e.name}` : e.name;
    if (skip(path, e.name)) continue;
    if (e.isDirectory()) out.push(...walk(project, path, skip));
    else if (e.isFile()) out.push(path); // links are left out: they can lead outside the project
  }
  return out.sort();
}

function tracked(project) {
  const files = [...DOCS, "audio_meta.json", "index.html"].filter((f) => plainFile(join(project, f)));
  for (const dir of ["compositions", "assets/voice"])
    if (lstatSync(join(project, dir), { throwIfNoEntry: false })?.isDirectory()) files.push(...walk(project, dir));
  return Object.fromEntries(files.map((f) => [f, sha(readFileSync(join(project, f)))]));
}

export function parse(text) {
  const m = /<!-- cekpoin:(\{.*\}) -->/.exec(text);
  if (!m) throw new Error("This is not a CEKPOIN.md written by checkpoint.mjs. Read it as notes and look at the project's files.");
  return JSON.parse(m[1]);
}

const load = (project) => (plainFile(join(project, FILE)) ? parse(readFileSync(join(project, FILE), "utf8")) : null);

function fence(text) {
  const longest = Math.max(3, ...[...text.matchAll(/~+/g)].map((m) => m[0].length));
  return "~".repeat(longest + 1);
}

export function render(state, docs) {
  const cell = (t) => String(t).replace(/\|/g, "\\|").replace(/\s*\n\s*/g, " ");
  const keys = Object.keys(STAGES);
  const parts = [
    `# Cekpoin: ${state.title}`,
    `Disimpan: ${state.saved} · Tahap ${keys.indexOf(state.stage) + 1} dari ${keys.length}: **${STAGES[state.stage]}** (${STATUSES[state.stages[state.stage]]})`,
    `**Langkah berikutnya:** ${cell(state.next)}`,
    [
      "## Cara melanjutkan di chat atau akun lain",
      "",
      "1. Buka folder proyek ini, atau lampirkan file ZIP cekpoin. Kalau belum ada VO dan adegan, file ini saja sudah cukup.",
      "2. Pastikan plugin hyperframes terpasang, lalu tulis: **Lanjutkan video dari CEKPOIN.md**",
      "3. API key tidak ikut tersimpan. Isi lagi `GEMINI_API_KEY` di file `.env` kalau komputernya berbeda.",
    ].join("\n"),
    ["## Tahap", "", "| # | Tahap | Status |", "| - | ----- | ------ |", ...keys.map((k, i) => `| ${i + 1} | ${STAGES[k]} | ${STATUSES[state.stages[k]] ?? "belum"} |`)].join("\n"),
  ];
  const facts = Object.entries(state.facts);
  if (facts.length) parts.push(["## Keputusan", "", "| Hal | Pilihan |", "| --- | ------- |", ...facts.map(([k, v]) => `| ${cell(k)} | ${cell(v)} |`)].join("\n"));
  if (docs.length) parts.push("## Isi file rencana");
  for (const [name, text] of docs) {
    const f = fence(text);
    parts.push(`### ${name}\n\n<!-- berkas:${name} -->\n${f}\n${text.replace(/\n$/, "")}\n${f}`);
  }
  // ">" is escaped so that no value can close the comment.
  parts.push(`<!-- cekpoin:${JSON.stringify(state).replace(/>/g, "\\u003e")} -->`);
  return `${parts.join("\n\n")}\n`;
}

export function save(project, { stage, status = "selesai", next, set = [], title, now = new Date() }) {
  if (!STAGES[stage]) throw new Error(`--stage must be one of: ${Object.keys(STAGES).join(", ")}`);
  if (!STATUSES[status]) throw new Error(`--status must be one of: ${Object.keys(STATUSES).join(", ")}`);
  if (!next) throw new Error('Say what comes next: --next "…"');
  if (!existsSync(project)) throw new Error(`No project at ${project}: run hyperframes init first.`);
  const old = load(project);
  const facts = { ...old?.facts };
  for (const item of set) {
    const at = item.indexOf("=");
    if (at < 1) throw new Error(`--set takes "Nama=nilai", got ${JSON.stringify(item)}`);
    const value = item.slice(at + 1).trim();
    if (value) facts[item.slice(0, at).trim()] = value;
    else delete facts[item.slice(0, at).trim()];
  }
  const docs = DOCS.filter((f) => plainFile(join(project, f))).map((f) => [f, readFileSync(join(project, f), "utf8").replace(/\r\n/g, "\n")]);
  const secret = [...docs, ["--set", JSON.stringify(facts)], ["--next", next]].find(([, t]) => SECRET.test(t));
  if (secret) throw new Error(`${secret[0]} holds something that looks like an API key. Take it out (keys belong in .env), then save again.`);
  // Going back to an earlier stage reopens the ones after it; a skipped stage stays skipped.
  const keys = Object.keys(STAGES);
  const stages = Object.fromEntries(Object.entries(old?.stages ?? {}).filter(([k, v]) => keys.indexOf(k) < keys.indexOf(stage) || v === "lewat"));
  stages[stage] = status;
  const state = {
    v: 1,
    title: title || old?.title || basename(resolve(project)),
    saved: now.toLocaleString("sv-SE", { dateStyle: "short", timeStyle: "short" }),
    stage,
    stages,
    next,
    facts,
    files: tracked(project),
  };
  writeFileSync(join(project, FILE), render(state, docs));
  return { ok: true, file: FILE, stage: `${keys.indexOf(stage) + 1}/${keys.length} ${STAGES[stage]}`, status };
}

export function read(project) {
  const state = load(project);
  if (!state) throw new Error(`No ${FILE} in ${project}.`);
  const now = tracked(project);
  return {
    title: state.title,
    saved: state.saved,
    stage: state.stage,
    stages: state.stages,
    facts: state.facts,
    next: state.next,
    missing: Object.keys(state.files).filter((f) => !now[f]),
    changed: Object.keys(state.files).filter((f) => now[f] && now[f] !== state.files[f]),
    added: Object.keys(now).filter((f) => !state.files[f]),
  };
}

export function restore(project, source) {
  const text = readFileSync(source, "utf8").replace(/\r\n/g, "\n");
  parse(text);
  mkdirSync(project, { recursive: true });
  const written = [];
  const kept = [];
  for (const m of text.matchAll(/^<!-- berkas:(.+) -->\n(~{4,})\n([\s\S]*?)\n\2$/gm)) {
    if (!DOCS.includes(m[1])) continue;
    const to = join(project, m[1]);
    if (lstatSync(to, { throwIfNoEntry: false })) kept.push(m[1]);
    else {
      writeFileSync(to, `${m[3]}\n`);
      written.push(m[1]);
    }
  }
  const own = join(project, FILE);
  if (!lstatSync(own, { throwIfNoEntry: false })) writeFileSync(own, text);
  else if (resolve(source) !== resolve(own)) kept.push(FILE);
  return { ok: true, written, kept, ...read(project) };
}

// The audio engine voices every line it is given. Takes that exist go back in as recordings, so they cost nothing.
export function voice(project) {
  const path = join(project, "audio_request.json");
  if (!plainFile(path)) throw new Error("audio_request.json not found: write it from the approved SCRIPT.md first.");
  const request = JSON.parse(readFileSync(path, "utf8"));
  const metaPath = join(project, "audio_meta.json");
  const made = plainFile(metaPath) ? (JSON.parse(readFileSync(metaPath, "utf8")).voices ?? []) : [];
  const keep = [];
  const todo = [];
  const lines = (request.lines ?? []).map((line) => {
    const id = String(line.id);
    if (line.audio) return line;
    const known = made.find((v) => v.id === id);
    const rel = known?.path ?? `assets/voice/${id}.wav`;
    if (!/^assets\/voice\/[^/\\]+\.wav$/.test(rel) || !plainFile(join(project, rel))) {
      todo.push(id);
      return line;
    }
    mkdirSync(join(project, "assets/vo-selesai"), { recursive: true });
    const copy = `assets/vo-selesai/${basename(rel)}`;
    copyFileSync(join(project, rel), join(project, copy));
    keep.push(id);
    const words = known?.words?.map(({ text, start, end }) => ({ text, start, end }));
    return { ...line, audio: copy, ...(request.provider === "gemini" && { source: "gemini" }), ...(words?.length && { words }) };
  });
  writeFileSync(join(project, "audio_request.lanjut.json"), `${JSON.stringify({ ...request, lines }, null, 2)}\n`);
  return { ok: true, request: "audio_request.lanjut.json", keep, todo };
}

// ── the project as one ZIP ───────────────────────────────────────────────────
const LEAVE = new Set(["node_modules", ".git", "renders", "cekpoin", ".DS_Store", "__pycache__"]);
export const leaveOut = (path, name) =>
  LEAVE.has(name) || /^\.env/i.test(name) || /\.(pem|key|p12|lock)$/i.test(name) || /(credential|secret|service[-_]?account).*\.json$/i.test(name);

export function pack(project) {
  const chunks = [];
  const index = [];
  let at = 0;
  const files = walk(project, "", leaveOut);
  for (const rel of files) {
    const data = readFileSync(join(project, rel));
    const packed = deflateRawSync(data);
    const name = Buffer.from(rel);
    const head = Buffer.alloc(26);
    head.writeUInt16LE(20, 0);
    head.writeUInt16LE(0x0800, 2); // names are UTF-8
    head.writeUInt16LE(8, 4);
    head.writeUInt16LE(0x21, 8); // 1980-01-01
    head.writeUInt32LE(crc32(data), 10);
    head.writeUInt32LE(packed.length, 14);
    head.writeUInt32LE(data.length, 18);
    head.writeUInt16LE(name.length, 22);
    const tail = Buffer.alloc(14);
    tail.writeUInt32LE(at, 10);
    index.push(Buffer.from([0x50, 0x4b, 1, 2, 20, 0]), head, tail, name);
    const local = [Buffer.from([0x50, 0x4b, 3, 4]), head, name, packed];
    chunks.push(...local);
    at += local.reduce((n, b) => n + b.length, 0);
    if (at > 2 ** 31 || files.length > 65000) throw new Error("The project is too large for one ZIP: copy its folder instead, without .env.");
  }
  const dir = Buffer.concat(index);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(at, 16);
  mkdirSync(join(project, "cekpoin"), { recursive: true });
  const rel = `cekpoin/${basename(resolve(project)).replace(/[^\w.-]+/g, "-")}-cekpoin.zip`;
  const zip = Buffer.concat([...chunks, dir, end]);
  writeFileSync(join(project, rel), zip);
  return { zip: rel, files: files.length, mb: Math.round(zip.length / 1e5) / 10 };
}

function main(argv) {
  const [job, ...rest] = argv;
  const opts = { project: "." };
  const set = [];
  const pos = [];
  for (let i = 0; i < rest.length; i++) {
    const name = rest[i];
    if (name === "--zip") opts.zip = true;
    else if (["--stage", "--status", "--next", "--title", "--project", "--set"].includes(name)) {
      const value = rest[++i];
      if (value === undefined) throw new Error(`${name} needs a value`);
      if (name === "--set") set.push(value);
      else opts[name.slice(2)] = value;
    } else if (name.startsWith("--")) throw new Error(`Unknown option ${name}`);
    else pos.push(name);
  }
  const project = resolve(opts.project);
  if (job === "save") return { ...save(project, { ...opts, set }), ...(opts.zip && pack(project)) };
  if (job === "read") return read(project);
  if (job === "restore" && pos.length === 1) return restore(project, resolve(pos[0]));
  if (job === "voice") return voice(project);
  throw new Error('usage: checkpoint.mjs save --stage <s> --status <s> --next "…" [--set "A=b"] [--zip] | read | restore <CEKPOIN.md> | voice   [--project .]');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  try {
    console.log(JSON.stringify(main(process.argv.slice(2)), null, 2));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
