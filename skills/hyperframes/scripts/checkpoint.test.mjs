import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inflateRawSync } from "node:zlib";
import { pack, read, restore, save, voice } from "./checkpoint.mjs";

const project = (files = {}) => {
  const dir = mkdtempSync(join(tmpdir(), "cekpoin-"));
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(join(dir, name, ".."), { recursive: true });
    writeFileSync(join(dir, name), text);
  }
  return dir;
};

test("a CEKPOIN.md alone brings the planning files and the decisions back", () => {
  const script = "# Naskah: Kopi --> teh\n\n~~~~~\nblok\n~~~~~\n\n| 1 | “Halo” |\n";
  const a = project({ "SCRIPT.md": script, "STORYLINES.md": "A\nB\n" });
  save(a, { stage: "konsep", next: "Tulis naskah", set: ["Konsep=B --> C | akhir", "Style=24"] });
  save(a, { stage: "naskah", status: "tunggu", next: "Tunggu persetujuan", set: ["Style="] });
  const b = join(project(), "baru");
  const r = restore(b, join(a, "CEKPOIN.md"));
  assert.deepEqual(r.written, ["STORYLINES.md", "SCRIPT.md"]);
  assert.equal(readFileSync(join(b, "SCRIPT.md"), "utf8"), script);
  assert.deepEqual(r.facts, { Konsep: "B --> C | akhir" });
  assert.deepEqual(r.stages, { konsep: "selesai", naskah: "tunggu" });
  assert.deepEqual([r.missing, r.changed], [[], []]);
});

test("restore never overwrites a file that is there", () => {
  const a = project({ "SCRIPT.md": "lama\n" });
  save(a, { stage: "naskah", next: "x" });
  const b = project({ "SCRIPT.md": "baru\n" });
  assert.deepEqual(restore(b, join(a, "CEKPOIN.md")).kept, ["SCRIPT.md"]);
  assert.equal(readFileSync(join(b, "SCRIPT.md"), "utf8"), "baru\n");
});

test("read names what changed, vanished or appeared since the save", () => {
  const a = project({ "SCRIPT.md": "a", "compositions/01.html": "1", "compositions/02.html": "2" });
  save(a, { stage: "adegan", status: "jalan", next: "Adegan 3" });
  writeFileSync(join(a, "SCRIPT.md"), "b");
  writeFileSync(join(a, "compositions/03.html"), "3");
  const r = read(a);
  assert.deepEqual([r.changed, r.added, r.missing], [["SCRIPT.md"], ["compositions/03.html"], []]);
});

test("going back to an earlier stage reopens the later ones", () => {
  const a = project();
  for (const stage of ["konsep", "naskah", "vo"]) save(a, { stage, next: "x" });
  save(a, { stage: "naskah", status: "tunggu", next: "x" });
  assert.deepEqual(read(a).stages, { konsep: "selesai", naskah: "tunggu" });
});

test("a key is refused, and the ZIP leaves out .env, links and heavy folders", () => {
  const a = project({ ".env": "GEMINI_API_KEY=x", "index.html": "<p>é</p>", "assets/voice/ä.wav": "w", "node_modules/a.js": "a", "gcs-credentials.json": "{}" });
  assert.throws(() => save(a, { stage: "vo", next: "x", set: [`Key=AIza${"a".repeat(35)}`] }), /API key/);
  save(a, { stage: "vo", next: "x" });
  if (process.platform !== "win32") symlinkSync(join(a, ".env"), join(a, "tautan.txt"));
  const { zip, files } = pack(a);
  const buf = readFileSync(join(a, zip));
  const names = [];
  for (let at = 0; buf.readUInt32LE(at) === 0x04034b50; ) {
    const size = buf.readUInt32LE(at + 18);
    const n = buf.readUInt16LE(at + 26);
    names.push(buf.toString("utf8", at + 30, at + 30 + n));
    assert.equal(inflateRawSync(buf.subarray(at + 30 + n, at + 30 + n + size)).length, buf.readUInt32LE(at + 22));
    at += 30 + n + size;
  }
  assert.deepEqual(names, ["CEKPOIN.md", "assets/voice/ä.wav", "index.html"]);
  assert.equal(files, 3);
});

test("only the scenes without a take are voiced again", () => {
  const a = project({
    "audio_request.json": JSON.stringify({ provider: "gemini", lines: [{ id: "a", text: "Satu" }, { id: "b", text: "Dua" }] }),
    "audio_meta.json": JSON.stringify({ voices: [{ id: "a", path: "assets/voice/a.wav", words: [{ id: "w0", text: "Satu", start: 0, end: 1 }] }] }),
    "assets/voice/a.wav": "RIFF",
  });
  const r = voice(a);
  assert.deepEqual([r.keep, r.todo], [["a"], ["b"]]);
  const { lines } = JSON.parse(readFileSync(join(a, r.request), "utf8"));
  assert.deepEqual(lines[0], { id: "a", text: "Satu", audio: "assets/vo-selesai/a.wav", source: "gemini", words: [{ text: "Satu", start: 0, end: 1 }] });
  assert.equal(lines[1].audio, undefined);
  assert.ok(existsSync(join(a, "assets/vo-selesai/a.wav")));
});
