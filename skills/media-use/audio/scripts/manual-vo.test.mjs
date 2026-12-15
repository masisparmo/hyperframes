import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { assign, compare, guide, similarity, splitPoints, take } from "./manual-vo.mjs";

const request = {
  voice: "Charon",
  style: "Warm, medium pace",
  lang: "id",
  lines: [
    { id: "pembuka", text: "Halo semua, selamat datang di kebun kita." },
    { id: "inti", text: "Satu pohon memberi udara bersih <short pause> untuk banyak orang di sekitarnya setiap hari." },
    { id: "akhir", text: "Yuk, tanam satu pohon hari ini." },
  ],
};
function project(t) {
  const dir = mkdtempSync(join(tmpdir(), "manual-vo-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, "audio_request.json"), JSON.stringify(request));
  return dir;
}
// Tone bursts with pauses, as [sound, pause] seconds.
function wav(path, parts, freq = 220) {
  const total = parts.flat().reduce((a, b) => a + b, 0);
  let at = 0;
  const on = parts.map(([s, p]) => {
    const w = `between(t,${at},${at + s})`;
    at += s + p;
    return w;
  });
  const r = spawnSync("ffmpeg", ["-y", "-v", "error", "-f", "lavfi", "-i", `sine=f=${freq}:d=${total}:r=24000`, "-af", `volume='${on.join("+")}':eval=frame`, "-c:a", "pcm_s16le", path]);
  assert.equal(r.status, 0, String(r.stderr));
  return path;
}

test("the guide holds the speakers, the style, the exact text and a file name for each scene", () => {
  const g = guide({ request, lines: request.lines }, { voices: ["Sulafat", "Achird"] });
  for (const l of request.lines) assert.ok(g.includes(`\`\`\`text\n${l.text}\n\`\`\``));
  assert.match(g, /\*\*Charon\*\* \(disarankan\).*\n\| \*\*Sulafat\*\* \| wanita, hangat/);
  assert.match(g, /```text\nWarm, medium pace\n```/);
  assert.match(g, /adegan-03\.wav/);
  assert.match(g, /3 file \.wav/);
  const full = guide({ request, lines: request.lines }, { full: true });
  assert.match(full, /vo-lengkap\.wav/);
  assert.equal(full.match(/<short pause>\n\n/g).length, 2);
  assert.throws(() => guide({ request, lines: request.lines }, { voices: ["Budi"] }), /Unknown voice/);
});

test("uploads are matched by name or number, never by guess", () => {
  assert.deepEqual([...assign(["x/adegan-2.wav", "Adegan 01 (1).wav"], 2)], [[2, "x/adegan-2.wav"], [1, "Adegan 01 (1).wav"]]);
  assert.equal(assign(["vo-lengkap.wav"], 3).get("full"), "vo-lengkap.wav");
  assert.throws(() => assign(["download.wav"], 1), /Which scene/);
  assert.throws(() => assign(["1=a.wav"], 3), /adegan-02\.wav, adegan-03\.wav/);
  assert.throws(() => assign(["1=a.wav", "1=b.wav"], 1), /twice/);
  assert.throws(() => assign(["4=a.wav"], 3), /no scene 4/);
});

test("one WAV per scene becomes a request the engine takes as recordings", (t) => {
  const dir = project(t);
  const files = [3, 6, 3].map((s, i) => `${i + 1}=${wav(join(dir, `u${i}.wav`), [[s, 0.2]], 200 + i * 60)}`);
  const r = take(dir, files);
  assert.deepEqual(r.warnings, []);
  const next = JSON.parse(readFileSync(join(dir, r.request), "utf8"));
  assert.equal(next.provider, undefined);
  assert.deepEqual(next.lines.map((l) => [l.id, l.audio, l.source]), [
    ["pembuka", "assets/vo-manual/adegan-01.wav", "gemini"],
    ["inti", "assets/vo-manual/adegan-02.wav", "gemini"],
    ["akhir", "assets/vo-manual/adegan-03.wav", "gemini"],
  ]);
});

test("a renamed MP3, silence and the same file twice are refused; a wrong length warns", (t) => {
  const dir = project(t);
  const ok = wav(join(dir, "a.wav"), [[3, 0.2]]);
  spawnSync("ffmpeg", ["-y", "-v", "error", "-i", ok, "-f", "mp3", join(dir, "fake.wav")]);
  assert.throws(() => take(dir, [`1=${join(dir, "fake.wav")}`, `2=${ok}`, `3=${ok}`]), /not a real WAV/);
  spawnSync("ffmpeg", ["-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono:d=2", join(dir, "quiet.wav")]);
  assert.throws(() => take(dir, [`1=${join(dir, "quiet.wav")}`, `2=${ok}`, `3=${ok}`]), /silent/);
  assert.throws(() => take(dir, [`1=${ok}`, `2=${ok}`, `3=${ok}`]), /same recording/);
  const r = take(dir, [`1=${ok}`, `2=${wav(join(dir, "b.wav"), [[1, 0.1]], 300)}`, `3=${wav(join(dir, "c.wav"), [[3, 0.1]], 400)}`]);
  assert.match(r.warnings[0], /Scene 2/);
  assert.ok(!existsSync(join(dir, "assets/vo-manual/adegan-04.wav")));
});

test("one full recording is cut at the long pauses between scenes, not at the short ones inside them", (t) => {
  const dir = project(t);
  const full = wav(join(dir, "vo-lengkap.wav"), [[1, 0.3], [2, 0.9], [2.4, 0.35], [2.6, 0.9], [2.6, 0.2]]);
  const r = take(dir, [full]);
  const s = r.scenes.map((x) => x.seconds);
  assert.ok(Math.abs(s[0] - 3.75) < 0.15 && Math.abs(s[1] - 6.25) < 0.15, s.join());
  assert.match(r.warnings[0], /listen to every join/);
  assert.equal(splitPoints([], [5, 5], 10), null);
});

test("compare tells a match, a wrong take and a scene that could not be checked apart", (t) => {
  const dir = project(t);
  const words = (s) => s.split(" ").map((text) => ({ text }));
  writeFileSync(
    join(dir, "audio_meta.json"),
    JSON.stringify({ voices: [{ id: "pembuka", words: words("halo semua selamat datang di kebun kita") }, { id: "inti", words: words("ini kalimat yang lain sekali") }, { id: "akhir", words: [] }] }),
  );
  const c = compare(dir);
  assert.deepEqual(c.scenes.map((x) => x.status), ["ok", "listen", "not checked"]);
  assert.equal(c.ok, false);
  assert.equal(similarity([], []), 1);
});
