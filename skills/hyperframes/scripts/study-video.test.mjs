import assert from "node:assert/strict";
import { test } from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { clock, palette, rhythm, spread, transcriptLines } from "./study-video.mjs";
import { readYoutube } from "./read-source.mjs";

test("rhythm: lengths, hard cuts a minute, cuts in the hook", () => {
  const r = rhythm([{ start: 0, seconds: 2 }, { start: 2, seconds: 1 }, { start: 3, seconds: 3 }, { start: 6, seconds: 6 }], 12);
  assert.deepEqual(r, { shots: 4, hard_cuts_per_minute: 15, shot_seconds: { average: 3, median: 2.5, shortest: 1, longest: 6 }, cuts_in_first_3s: 2 });
});

test("palette: near shades merge, the common colour leads, specks are dropped", () => {
  const px = (n, ...c) => Array.from({ length: n }, () => c).flat();
  const p = palette(Uint8Array.from([...px(600, 240, 230, 210), ...px(100, 236, 228, 206), ...px(299, 200, 40, 40), ...px(1, 0, 0, 255)]));
  assert.equal(p.length, 2);
  assert.equal(p[0].share, 0.7);
  assert.equal(p[1].hex, "#c82828");
});

test("transcript lines break at sentence ends and pauses and carry their time", () => {
  const w = (text, start, end) => ({ text, start, end });
  assert.deepEqual(transcriptLines([w("Halo", 0, 0.4), w("semua.", 0.4, 1), w("Ini", 1.1, 1.3), w("dia", 5, 5.4), w("", 6, 6), w("lagi", 65, 65.5)]), [
    "[00:00] Halo semua.",
    "[00:01] Ini",
    "[00:05] dia",
    "[01:05] lagi",
  ]);
  assert.equal(clock(3599.9), "59:59");
});

test("spread keeps the first and the last", () => {
  const s = spread(Array.from({ length: 100 }, (_, i) => i), 5);
  assert.deepEqual([s[0], s.at(-1), s.length], [0, 99, 5]);
  assert.deepEqual(spread([1, 2], 5), [1, 2]);
});

test("links are refused with the way forward", () => {
  const run = (f, ...a) => spawnSync(process.execPath, [fileURLToPath(new URL(f, import.meta.url)), ...a], { encoding: "utf8" });
  assert.equal(run("./study-video.mjs", "https://x.test/a.mp4", "--for", "style").status, 3);
  for (const u of ["https://www.tiktok.com/@a/video/1", "https://www.instagram.com/reel/abc/"]) {
    const r = run("./read-source.mjs", u);
    assert.equal(r.status, 3);
    assert.match(r.stderr, /Share menu/);
  }
});

test("YouTube style asks about the making, not the topic", async () => {
  let prompt = "";
  const r = await readYoutube("9hE5-98ZeCg", {
    key: "k",
    style: true,
    fetchImpl: async (url, o) => {
      if (url.includes("oembed")) return new Response("", { status: 404 });
      prompt = JSON.parse(o.body).input[0].text;
      return Response.json({ status: "completed", steps: [{ type: "model_output", content: [{ type: "text", text: "Tempo" }] }] });
    },
  });
  assert.match(prompt, /how this video is made/);
  assert.match(r.notes[0], /estimate/);
});
