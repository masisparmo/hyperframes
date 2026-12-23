#!/usr/bin/env node
// manual-vo.mjs: a voiceover the person makes by hand in Google AI Studio, for when there is no Gemini API key.
//
//   node manual-vo.mjs guide [--full] [--voices Charon,Sulafat,Achird] [--project .]
//       audio_request.json → VO-MANUAL.md, ready to copy from
//   node manual-vo.mjs take <1=file.wav 2=file.wav … | full=file.wav | adegan-01.wav …> [--project .]
//       checks the uploaded WAV files and writes audio_request.manual.json for audio.mjs
//   node manual-vo.mjs compare [--project .]
//       after audio.mjs: do the recorded words match the approved script?
import "../../scripts/lib/windows-exe-search.mjs";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

// Google's own one-word description of each prebuilt voice, in Indonesian.
export const VOICES = {
  Achernar: "wanita, lembut", Achird: "pria, ramah", Algenib: "pria, serak", Algieba: "pria, halus", Alnilam: "pria, tegas",
  Aoede: "wanita, ringan", Autonoe: "wanita, cerah", Callirrhoe: "wanita, santai", Charon: "pria, informatif", Despina: "wanita, halus",
  Enceladus: "pria, mendesah", Erinome: "wanita, jernih", Fenrir: "pria, bersemangat", Gacrux: "wanita, dewasa", Iapetus: "pria, jernih",
  Kore: "wanita, tegas", Laomedeia: "wanita, ceria", Leda: "wanita, muda", Orus: "pria, tegas", Puck: "pria, ceria",
  Pulcherrima: "wanita, lugas", Rasalgethi: "pria, informatif", Sadachbia: "pria, hidup", Sadaltager: "pria, berpengetahuan",
  Schedar: "pria, datar", Sulafat: "wanita, hangat", Umbriel: "pria, santai", Vindemiatrix: "wanita, lembut", Zephyr: "wanita, cerah",
  Zubenelgenubi: "pria, kasual",
};
const pad = (n) => String(n).padStart(2, "0");
const count = (t) => t.trim().split(/\s+/).filter(Boolean).length;
const spoken = (t) => t.replace(/<[^>]+>/g, " ");
const r2 = (n) => Math.round(n * 100) / 100;

export function readRequest(project) {
  const path = join(project, "audio_request.json");
  if (!existsSync(path)) throw new Error("audio_request.json not found: write it from the approved SCRIPT.md first.");
  const request = JSON.parse(readFileSync(path, "utf8"));
  const lines = (request.lines ?? []).filter((l) => String(l.text ?? "").trim());
  if (!lines.length) throw new Error("audio_request.json has no lines with text.");
  return { request, lines };
}

export function guide({ request, lines }, { full = false, voices = [] } = {}) {
  const picks = [...new Set([request.voice, ...voices].filter(Boolean))];
  if (!picks.length) throw new Error("Name the suggested voices: --voices Charon,Sulafat,Achird");
  const unknown = picks.filter((v) => !VOICES[v]);
  if (unknown.length) throw new Error(`Unknown voice: ${unknown.join(", ")}. Voices: ${Object.keys(VOICES).join(", ")}`);
  const block = (t) => ["```text", t, "```"].join("\n");
  const style = request.style || "Natural, clear, medium pace";
  const texts = full
    ? ["## 4. Teks VO (tempel semuanya sekaligus)", block(lines.map((l) => String(l.text).trim()).join("\n\n<short pause>\n\n")), "Simpan sebagai: `vo-lengkap.wav`"]
    : [
        "## 4. Teks VO per adegan",
        "Tempel satu adegan, jalankan, unduh, lalu ganti dengan adegan berikutnya. Jangan ubah pembicara dan style.",
        ...lines.flatMap((l, i) => [
          `### Adegan ${pad(i + 1)} (±${Math.max(1, Math.round(count(spoken(l.text)) / 2.2))} dtk)`,
          ...(l.style && l.style !== request.style ? [`Style khusus adegan ini: ${l.style}`] : []),
          block(String(l.text).trim()),
          `Simpan sebagai: \`adegan-${pad(i + 1)}.wav\``,
        ]),
      ];
  return `${[
    "# Panduan membuat VO di Google AI Studio",
    `Tanpa API key. Hasil akhirnya: **${full ? "1 file .wav" : `${lines.length} file .wav`}** yang Anda upload ke chat ini.`,
    "## 1. Buka dan atur",
    [
      "1. Buka https://aistudio.google.com/generate-speech dan masuk dengan akun Google.",
      "2. Pilih **Create new dialog** (dialog baru), dengan **satu** pembicara saja, kecuali naskahnya memang punya tokoh lain.",
      `3. Di **Run settings**, pilih model **${request.tts_model === "gemini-3.8-flash-lite-tts" ? "Gemini 3.8 Flash-Lite TTS" : "Gemini 3.8 Flash TTS"}**.`,
      "Letak tombol bisa sedikit berbeda kalau Google mengubah tampilannya.",
    ].join("\n"),
    "## 2. Pembicara (pilih satu untuk seluruh video)",
    ["| Suara | Karakter |", "| --- | --- |", ...picks.map((v, i) => `| **${v}**${i === 0 ? " (disarankan)" : ""} | ${VOICES[v]} |`)].join("\n"),
    "Dengarkan contohnya dulu, lalu pilih di bagian **Speaker 1**.",
    "## 3. Style (tempel di kolom Style, bukan di teks)",
    block(style),
    ...texts,
    "## 5. Dengarkan, unduh, upload",
    [
      "1. Klik **Run**, lalu dengarkan. Ulangi kalau ada kata yang salah baca atau nadanya kurang pas.",
      "2. Klik ikon unduh di pemutar. File harus **.wav**; jangan diubah ke MP3 atau direkam dari layar. Tidak terlihat? Cek daftar unduhan browser (Ctrl + J).",
      full
        ? "3. Upload file `vo-lengkap.wav` ke chat ini."
        : `3. Beri nama sesuai petunjuk di atas, lalu upload semua file .wav (${lines.length} file) ke chat ini.`,
      "Animasi baru dikerjakan setelah semua file .wav diterima dan dicek.",
    ].join("\n"),
  ].join("\n\n")}\n`;
}

// ── taking the files in ──────────────────────────────────────────────────────
function inspect(path) {
  if (!existsSync(path)) throw new Error(`File not found: ${path}`);
  const buf = readFileSync(path);
  if (buf.toString("latin1", 0, 4) !== "RIFF" || buf.toString("latin1", 8, 12) !== "WAVE")
    throw new Error(`${basename(path)} is not a real WAV file. Ask the person to download it from AI Studio again as .wav; renaming another format does not work.`);
  const r = spawnSync("ffmpeg", ["-hide_banner", "-nostdin", "-f", "wav", "-i", path, "-af", "volumedetect,silencedetect=noise=-38dB:d=0.22", "-f", "null", "-"], {
    encoding: "utf8",
  });
  if (r.error) throw new Error("FFmpeg is not installed: see hyperframes/references/setup.md.");
  const times = [...r.stderr.matchAll(/time=(\d+):(\d+):([\d.]+)/g)].at(-1);
  const seconds = times ? +times[1] * 3600 + +times[2] * 60 + +times[3] : 0;
  if (r.status !== 0 || seconds < 0.3) throw new Error(`${basename(path)} is damaged or empty.`);
  const loudest = Number(/max_volume: (-?[\d.]+|-inf) dB/.exec(r.stderr)?.[1]);
  if (!(loudest > -45)) throw new Error(`${basename(path)} is silent.`);
  const starts = [...r.stderr.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => +m[1]);
  const ends = [...r.stderr.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  return {
    seconds,
    hash: createHash("sha256").update(buf).digest("hex"),
    gaps: starts.map((s, i) => ({ from: Math.max(0, s), to: ends[i] ?? seconds })).filter((g) => g.from > 0.05 && g.to < seconds - 0.05),
  };
}

// A "<short pause>" tag can come out as a breath of 0.1-0.2 s inside a long silence. The two halves are one pause.
const BREATH = 0.25;
const WEIGHT = 0.8;
export function joinPauses(gaps) {
  const out = [];
  for (const g of gaps) {
    const last = out.at(-1);
    if (last && g.from - last.to <= BREATH && last.parts.at(-1).to - last.parts.at(-1).from >= 0.6 && g.to - g.from >= 0.3) {
      last.parts.push(g);
      last.to = g.to;
    } else out.push({ from: g.from, to: g.to, parts: [g] });
  }
  return out;
}

// Which pauses separate the scenes. Each scene is judged by its own length, so a slow scene early on does not
// push every later cut off its place, and a long pause is preferred to a short one.
export function splitPoints(gaps, sizes, seconds) {
  const need = sizes.length - 1;
  if (!need) return [];
  const pauses = joinPauses(gaps);
  if (pauses.length < need) return null;
  const total = sizes.reduce((a, b) => a + b, 0);
  const quiet = (from, to) => gaps.reduce((a, g) => a + Math.max(0, Math.min(to, g.to) - Math.max(from, g.from)), 0);
  const rate = Math.max(0.1, seconds - quiet(0, seconds)) / total;
  // Speech only: pauses inside a scene say nothing about how much text it holds.
  const misfit = (from, to, k) => {
    const want = sizes[k] * rate;
    return (Math.abs(to - from - quiet(from, to) - want) / (want + 1)) * WEIGHT;
  };
  const gain = (g) => Math.min(g.to - g.from, 1.8);
  let best = pauses.map((g) => ({ c: misfit(0, g.from, 0) - gain(g), path: [g] }));
  for (let k = 1; k < need; k++)
    best = pauses.map((g, i) => {
      let win = null;
      for (let j = 0; j < i; j++) {
        if (!best[j]) continue;
        const c = best[j].c + misfit(pauses[j].to, g.from, k) - gain(g);
        if (!win || c < win.c) win = { c, from: best[j] };
      }
      return win && { c: win.c, path: [...win.from.path, g] };
    });
  const win = best
    .map((b, i) => b && { c: b.c + misfit(pauses[i].to, seconds, need), path: b.path })
    .filter(Boolean)
    .sort((a, b) => a.c - b.c)[0];
  return win ? win.path : null;
}

// Where one scene stops and the next starts. A lone breath between them belongs to neither, unless the next
// scene opens with a word that short ("Ya."): then it is kept.
export function edgesOf(cuts, texts, seconds) {
  const mid = (g) => (g.from + g.to) / 2;
  const edges = texts.map(() => ({ from: 0, to: seconds }));
  cuts.forEach((g, i) => {
    const opener = /^\s*([\p{L}\p{N}]+)\s*[.,!?…:;]/u.exec(spoken(texts[i + 1]))?.[1] ?? "";
    const keep = opener && opener.length <= 4;
    edges[i].to = mid(g.parts[0]);
    edges[i + 1].from = mid(keep ? g.parts[0] : g.parts.at(-1));
  });
  return edges;
}

export function assign(args, total) {
  const map = new Map();
  for (const a of args) {
    const m = /^(full|\d+)=(.+)$/s.exec(a);
    const file = m ? m[2] : a;
    const named = /^adegan[-_ ]?0*(\d+)(?:\D.*)?\.wav$/i.exec(basename(file));
    const slot = m ? m[1] : /^vo[-_ ]?lengkap/i.test(basename(file)) ? "full" : named?.[1];
    if (!slot) throw new Error(`Which scene is ${basename(file)}? Pass it as 1=${file} (or full=…). Ask the person when you cannot tell; never guess the order.`);
    const key = slot === "full" ? "full" : Number(slot);
    if (key !== "full" && !(key >= 1 && key <= total)) throw new Error(`There is no scene ${slot}: the script has ${total}.`);
    if (map.has(key)) throw new Error(`Scene ${slot} was given twice.`);
    map.set(key, file);
  }
  if (map.has("full") && map.size > 1) throw new Error("Give either one full recording or the scenes, not both.");
  if (!map.has("full")) {
    const missing = Array.from({ length: total }, (_, i) => i + 1).filter((n) => !map.has(n));
    if (missing.length) throw new Error(`Still waiting for: ${missing.map((n) => `adegan-${pad(n)}.wav`).join(", ")}`);
  }
  return map;
}

export function take(project, args) {
  const { request, lines } = readRequest(project);
  const map = assign(args, lines.length);
  const dir = join(project, "assets/vo-manual");
  const warnings = [];
  const out = [];
  mkdirSync(dir, { recursive: true });
  if (map.has("full")) {
    const src = resolve(map.get("full"));
    const info = inspect(src);
    const letters = (t) => spoken(t).replace(/[^\p{L}\p{N}]/gu, "").length;
    const cuts = splitPoints(info.gaps, lines.map((l) => letters(l.text)), info.seconds);
    if (!cuts) throw new Error(`Only ${info.gaps.length} pauses were found for ${lines.length} scenes. Ask for one file per scene instead.`);
    const edges = edgesOf(cuts, lines.map((l) => l.text), info.seconds);
    lines.forEach((l, i) => {
      const rel = `assets/vo-manual/adegan-${pad(i + 1)}.wav`;
      const r = spawnSync("ffmpeg", ["-y", "-v", "error", "-nostdin", "-f", "wav", "-i", src, "-ss", String(edges[i].from), "-to", String(edges[i].to), join(project, rel)], { encoding: "utf8" });
      if (r.status !== 0) throw new Error(`Could not cut scene ${i + 1}: ${r.stderr}`);
      out.push({ line: l, rel, seconds: edges[i].to - edges[i].from });
    });
    const rates = out.map((o) => o.seconds / letters(o.line.text));
    const middle = [...rates].sort((a, b) => a - b)[Math.floor(rates.length / 2)];
    rates.forEach((x, i) => {
      if (out.length > 3 && (x > middle * 1.45 || x < middle / 1.45)) warnings.push(`Scene ${i + 1}: its length does not fit its text. The cut beside it may be in the wrong place: check its words.`);
    });
    warnings.push("Cut from one recording at its pauses: run compare, and listen to every join.");
  } else {
    const seen = new Map();
    lines.forEach((l, i) => {
      const src = resolve(map.get(i + 1));
      const info = inspect(src);
      if (seen.has(info.hash)) throw new Error(`Scenes ${seen.get(info.hash)} and ${i + 1} are the same recording. Ask which one is right.`);
      seen.set(info.hash, i + 1);
      const rel = `assets/vo-manual/adegan-${pad(i + 1)}.wav`;
      if (src !== resolve(project, rel)) copyFileSync(src, join(project, rel));
      out.push({ line: l, rel, seconds: info.seconds });
    });
  }
  for (const [i, o] of out.entries()) {
    const rate = count(spoken(o.line.text)) / o.seconds;
    if (rate < 1.1 || rate > 4.6) warnings.push(`Scene ${i + 1}: ${r2(o.seconds)} s for ${count(spoken(o.line.text))} words does not fit. Wrong file or text cut off?`);
  }
  const { provider, voice, tts_model, speed, ...rest } = request;
  const next = { ...rest, lines: out.map((o) => ({ ...o.line, audio: o.rel, source: "gemini" })) };
  writeFileSync(join(project, "audio_request.manual.json"), `${JSON.stringify(next, null, 2)}\n`);
  return { ok: true, request: "audio_request.manual.json", scenes: out.map((o, i) => ({ scene: i + 1, id: o.line.id, file: o.rel, seconds: r2(o.seconds) })), warnings };
}

// ── script against recording ─────────────────────────────────────────────────
const norm = (t) => spoken(t).toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, " ").trim().split(" ").filter(Boolean);
export function similarity(a, b) {
  const row = new Array(b.length + 1).fill(0);
  for (const x of a) {
    let diag = 0;
    for (let j = 1; j <= b.length; j++) {
      const up = row[j];
      row[j] = x === b[j - 1] ? diag + 1 : Math.max(up, row[j - 1]);
      diag = up;
    }
  }
  return a.length + b.length ? (2 * row[b.length]) / (a.length + b.length) : 1;
}
export function compare(project) {
  const { lines } = readRequest(project);
  const meta = JSON.parse(readFileSync(join(project, "audio_meta.json"), "utf8"));
  const scenes = lines.map((l, i) => {
    const voice = meta.voices?.find((v) => v.id === String(l.id));
    if (!voice) return { scene: i + 1, status: "missing" };
    if (!voice.words?.length) return { scene: i + 1, status: "not checked", note: "no transcript: ask the person to confirm this scene's words, and time captions per sentence" };
    const heard = voice.words.map((w) => w.text).join(" ");
    const match = Math.round(similarity(norm(l.text), norm(heard)) * 100);
    return { scene: i + 1, match, status: match >= 85 ? "ok" : "listen", ...(match < 85 && { script: l.text, heard }) };
  });
  return { ok: scenes.every((s) => s.status === "ok"), scenes };
}

function main(argv) {
  const [job, ...rest] = argv;
  const opts = { "--project": ".", "--voices": "" };
  const pos = [];
  let full = false;
  for (let i = 0; i < rest.length; i++)
    if (rest[i] === "--full") full = true;
    else if (rest[i] in opts) opts[rest[i]] = rest[++i] ?? "";
    else pos.push(rest[i]);
  const project = resolve(opts["--project"]);
  if (job === "guide") {
    const text = guide(readRequest(project), { full, voices: opts["--voices"].split(",").map((v) => v.trim()).filter(Boolean) });
    writeFileSync(join(project, "VO-MANUAL.md"), text);
    return text;
  }
  if (job === "take" && pos.length) return JSON.stringify(take(project, pos), null, 2);
  if (job === "compare") return JSON.stringify(compare(project), null, 2);
  throw new Error("usage: manual-vo.mjs guide [--full] --voices A,B,C | take 1=a.wav 2=b.wav … | take full=a.wav | compare   [--project .]");
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  try {
    console.log(main(process.argv.slice(2)));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
