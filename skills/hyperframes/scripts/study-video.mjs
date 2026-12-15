#!/usr/bin/env node
// study-video.mjs: read a video FILE as a style guide, as a source of content, or both. Free: FFmpeg plus the
// HyperFrames CLI's own measurements, no HeyGen plan. The agent then looks at the pictures and writes
// STYLE.md / SOURCE.md (references/video-reference.md).
//
//   node study-video.mjs <video> --for style|content|both [-o refs/<name>] [--lang id]
//                        [--speech whisper|gemini|none] [--project .]
//
// --speech gemini uploads the sound to the person's Gemini account: only after they agreed.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, extname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { askGemini, geminiKey, SourceError } from "./read-source.mjs";

const LAUNCHER = fileURLToPath(new URL("./plugin-cli.mjs", import.meta.url));
const FFMPEG = process.env.HYPERFRAMES_FFMPEG_PATH || "ffmpeg";
const BIG = 512 * 1024 * 1024;
const r2 = (n) => Math.round(n * 100) / 100;
export const clock = (s) => {
  const t = Math.floor(s);
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};

function cli(args, what) {
  const r = spawnSync(process.execPath, [LAUNCHER, ...args], { encoding: "utf8", maxBuffer: BIG });
  const at = r.stdout?.indexOf("{") ?? -1;
  let data = null;
  try {
    data = JSON.parse(r.stdout.slice(at));
  } catch {
    // Reported below with the command's own words.
  }
  if (r.status !== 0 || !data || data.ok === false)
    throw new SourceError(`${what} failed: ${(data?.error ?? r.stderr ?? "").toString().trim().split("\n").slice(-3).join(" ")}`);
  return data;
}

// ── pure parts ───────────────────────────────────────────────────────────────
export function rhythm(shots, duration) {
  const lengths = shots.map((s) => s.seconds).sort((a, b) => a - b);
  const mid = lengths.length >> 1;
  const median = lengths.length % 2 ? lengths[mid] : (lengths[mid - 1] + lengths[mid]) / 2;
  return {
    shots: shots.length,
    hard_cuts_per_minute: duration ? r2(((shots.length - 1) / duration) * 60) : 0,
    shot_seconds: { average: r2(duration / shots.length), median: r2(median), shortest: r2(lengths[0]), longest: r2(lengths.at(-1)) },
    cuts_in_first_3s: shots.filter((s) => s.start > 0 && s.start <= 3).length,
  };
}

// The main colours of raw RGB pixels: 5-bit bins, near ones merged into the more common.
export function palette(rgb, max = 6) {
  const bins = new Map();
  for (let i = 0; i + 2 < rgb.length; i += 3) {
    const id = ((rgb[i] >> 3) << 10) | ((rgb[i + 1] >> 3) << 5) | (rgb[i + 2] >> 3);
    const b = bins.get(id) ?? [0, 0, 0, 0];
    b[0]++;
    for (let c = 0; c < 3; c++) b[c + 1] += rgb[i + c];
    bins.set(id, b);
  }
  const groups = [];
  for (const [n, ...sum] of [...bins.values()].sort((a, b) => b[0] - a[0])) {
    const mean = sum.map((v) => v / n);
    const near = groups.find((g) => Math.hypot(...g.mean.map((v, c) => v - mean[c])) < 42);
    if (near) near.n += n;
    else groups.push({ n, mean });
  }
  const total = rgb.length / 3;
  return groups
    .sort((a, b) => b.n - a.n)
    .slice(0, max)
    .filter((g) => g.n / total >= 0.01)
    .map((g) => ({ hex: `#${g.mean.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`, share: r2(g.n / total) }));
}

// Words with times → lines that start with [MM:SS], split at a sentence end, a pause or 14 s.
export function transcriptLines(words) {
  const lines = [];
  let cur = null;
  for (const w of words) {
    const text = String(w.text ?? "").trim();
    if (!text) continue;
    if (cur && (/[.!?…]$/.test(cur.text) || w.start - cur.end > 1.2 || w.end - cur.start > 14)) {
      lines.push(cur);
      cur = null;
    }
    if (cur) {
      cur.text += ` ${text}`;
      cur.end = w.end;
    } else cur = { start: w.start, end: w.end, text };
  }
  if (cur) lines.push(cur);
  return lines.map((l) => `[${clock(l.start)}] ${l.text}`);
}

// Up to `max` of the shots, evenly spread, always with the first and the last.
export const spread = (items, max) =>
  items.length <= max ? items : Array.from({ length: max }, (_, i) => items[Math.round((i * (items.length - 1)) / (max - 1))]);

// ── speech ───────────────────────────────────────────────────────────────────
const NO_SPEECH_ROUTE =
  "The speech was not read. Say so, then offer: (1) a transcript or subtitle file from the person, (2) --speech gemini, which sends the sound to their Gemini account, once they agree. Never guess what is said.";

function whisper(video, lang) {
  const dir = mkdtempSync(join(tmpdir(), "study-video-"));
  try {
    const args = ["transcribe", video, "--model", lang === "en" ? "small.en" : "small", "--language", lang, "--dir", dir, "--json"];
    const r = spawnSync(process.execPath, [LAUNCHER, ...args], { encoding: "utf8", maxBuffer: BIG });
    const file = join(dir, "transcript.json");
    if (r.status !== 0 || !existsSync(file)) {
      const last = `${r.stderr}\n${r.stdout}`.trim().split("\n").at(-1);
      const why = /"message":"((?:[^"\\]|\\.)*)"/.exec(last)?.[1] ?? last;
      throw new SourceError(`Whisper could not run (${why}). ${NO_SPEECH_ROUTE}`, 3);
    }
    const data = JSON.parse(readFileSync(file, "utf8"));
    return transcriptLines(Array.isArray(data) ? data : (data.words ?? []));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

async function geminiSpeech(video, lang, project, duration) {
  if (duration > 45 * 60) throw new SourceError("Over 45 minutes: cut the video into parts first, or use --speech whisper.");
  const key = await geminiKey(project, "the video's sound goes to that key's Gemini account");
  if (!key) throw new SourceError("--speech gemini needs GEMINI_API_KEY in the project's .env or the environment.", 3);
  const r = spawnSync(FFMPEG, ["-v", "error", "-i", video, "-vn", "-ac", "1", "-ar", "16000", "-b:a", "32k", "-f", "mp3", "-"], { maxBuffer: BIG });
  if (r.status !== 0) throw new SourceError(`FFmpeg could not read the sound: ${r.stderr}`);
  const text = await askGemini(
    [
      {
        type: "text",
        text: `Transcribe the speech in this recording exactly as spoken, in its own language (expected: "${lang}"). One sentence per line, each line starting with its [MM:SS] time. Write [tidak jelas] for words you cannot hear; never guess or summarise. If there is no speech, reply with exactly NO_SPEECH.`,
      },
      { type: "audio", data: r.stdout.toString("base64"), mime_type: "audio/mp3" },
    ],
    { key },
  );
  return /^NO_SPEECH\b/.test(text) ? [] : text.split("\n").map((l) => l.trim()).filter(Boolean);
}

// ── run ──────────────────────────────────────────────────────────────────────
function pixels(video, duration) {
  const rate = Math.min(4, 120 / duration);
  // The outer tenth is left out: that is where apps put watermarks, user names and buttons.
  const vf = `fps=${rate},crop=iw*0.8:ih*0.8,scale=48:48:flags=area,format=rgb24`;
  const r = spawnSync(FFMPEG, ["-v", "error", "-i", video, "-an", "-vf", vf, "-f", "rawvideo", "-"], { maxBuffer: BIG });
  if (r.error) throw new SourceError("FFmpeg is not installed: see references/setup.md.");
  return r.stdout;
}

export async function study(video, { mode, out, lang, speech, project }) {
  const probe = cli(["measure", "probe", video], "Reading the video");
  mkdirSync(out, { recursive: true });
  const result = {
    file: basename(video),
    mode,
    size: `${probe.width}x${probe.height}`,
    fps: probe.fps,
    seconds: r2(probe.duration),
    has_sound: probe.audio,
    look_at: [],
    warnings: [],
  };
  const { shots, not_cuts: soft = [] } = cli(["measure", "cuts", video], "Finding the cuts");
  const at = (list) => [...new Set(list.map((t) => r2(Math.min(Math.max(t, 0), probe.duration - 0.1))))];
  const pictures = (times, folder, width) =>
    cli(["measure", "frames", video, "--at", at(times).join(","), "--width", String(width), "--out", join(out, folder)], "Taking pictures").frames.map(
      (f) => ({ at: f.t, path: f.path }),
    );

  if (mode !== "content") {
    result.rhythm = rhythm(shots, probe.duration);
    result.soft_changes = soft.slice(0, 40);
    result.colours = palette(pixels(video, probe.duration));
    const look = cli(["measure", "look", video], "Measuring the light");
    result.light = { brightness: look.luma, contrast: look.contrast, saturation: look.saturation, warmth: look.warmth };
    const every = Math.max(0.5, Math.ceil((probe.duration / 48) * 2) / 2);
    const sheets = cli(["measure", "frames", video, "--every", String(every), "--out", join(out, "overview")], "Making the overview").sheets;
    result.look_at.push(...sheets.map((path) => ({ what: `overview, one frame every ${every} s`, path })));
    const hook = cli(
      ["measure", "frames", video, "--range", `0,${r2(Math.min(2, probe.duration))}`, "--max", "12", "--out", join(out, "hook")],
      "Taking the first two seconds",
    );
    for (const path of JSON.stringify(hook).match(/"[^"]+\.(?:png|jpe?g)"/g) ?? [])
      result.look_at.push({ what: "the first 2 s, frame by frame", path: JSON.parse(path) });
  }
  result.look_at.push(
    ...pictures(spread(shots, mode === "style" ? 12 : 24).map((s) => (s.start + s.end) / 2), "shots", mode === "style" ? 540 : 720).map((p) => ({
      what: `shot at ${clock(p.at)}`,
      path: p.path,
    })),
  );
  if (probe.audio) {
    try {
      const sound = cli(["audio", video, "--only", "loudness,silence,bpm", "--json"], "Measuring the sound").items[0];
      result.sound = { lufs: sound.loudness?.lufsIntegrated, bpm: sound.bpm?.value ?? null, silences: sound.silence?.length ?? 0 };
    } catch (e) {
      result.warnings.push(e.message);
    }
  }
  if (mode !== "style" && speech !== "none") {
    if (!probe.audio) result.warnings.push("The video has no sound: take its content from the pictures only.");
    else
      try {
        const lines = speech === "gemini" ? await geminiSpeech(video, lang, project, probe.duration) : whisper(video, lang);
        if (lines.length) {
          const path = join(out, "transcript.md");
          writeFileSync(
            path,
            `# Transcript: ${result.file}\n\n> Made by ${speech === "gemini" ? "Gemini" : "Whisper"}: check names, numbers and quotes against the video.\n\n${lines.join("\n\n")}\n`,
          );
          result.transcript = path;
        } else result.warnings.push("No speech was heard.");
      } catch (e) {
        if (!(e instanceof SourceError)) throw e;
        result.speech_missing = e.message;
      }
  }
  writeFileSync(join(out, "study.json"), `${JSON.stringify(result, null, 2)}\n`);
  return result;
}

async function main(argv) {
  const o = { "--for": null, "-o": null, "--lang": "id", "--speech": "whisper", "--project": "." };
  const pos = [];
  for (let i = 0; i < argv.length; i++)
    if (argv[i] in o) o[argv[i]] = argv[++i];
    else pos.push(argv[i]);
  if (pos.length !== 1 || !["style", "content", "both"].includes(o["--for"]) || !["whisper", "gemini", "none"].includes(o["--speech"]))
    throw new SourceError("usage: study-video.mjs <video file> --for style|content|both [-o refs/<name>] [--lang id] [--speech whisper|gemini|none]");
  if (/^https?:/i.test(pos[0])) throw new SourceError("This reads files, not links: see references/video-reference.md for links.", 3);
  const video = resolve(pos[0]);
  if (!existsSync(video)) throw new SourceError(`File not found: ${pos[0]}`);
  const name = basename(video, extname(video)).replace(/[^\p{L}\p{N}._-]+/gu, "-");
  const result = await study(video, {
    mode: o["--for"],
    out: resolve(o["-o"] ?? join(o["--project"], "refs", name)),
    lang: o["--lang"],
    speech: o["--speech"],
    project: o["--project"],
  });
  console.log(JSON.stringify(result, null, 2));
  if (result.speech_missing) process.exitCode = 3;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  main(process.argv.slice(2)).catch((e) => {
    console.error(e instanceof SourceError ? e.message : `Could not study the video: ${e.message}`);
    process.exitCode = e instanceof SourceError ? e.code : 1;
  });
