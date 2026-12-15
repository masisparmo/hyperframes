import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateRawSync } from "node:zlib";
import { decodeText, openZip, readDocx, readFile, readPptx, readXlsx, readYoutube, youtubeId, YOUTUBE_MODEL } from "./read-source.mjs";

function zip(files) {
  const parts = [];
  const central = [];
  let offset = 0;
  for (const [name, text] of Object.entries(files)) {
    const data = deflateRawSync(Buffer.from(text));
    const n = Buffer.from(name);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(n.length, 26);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0);
    c.writeUInt16LE(8, 10);
    c.writeUInt32LE(data.length, 20);
    c.writeUInt16LE(n.length, 28);
    c.writeUInt32LE(offset, 42);
    parts.push(local, n, data);
    central.push(c, n);
    offset += 30 + n.length + data.length;
  }
  const dir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(offset, 16);
  return openZip(Buffer.concat([...parts, dir, end]));
}
const rel = (...r) => `<Relationships>${r.map(([id, type, target]) => `<Relationship Id="${id}" Type="http://x/${type}" Target="${target}"/>`).join("")}</Relationships>`;

test("Word: headings, tables, entities; deleted tracked text is left out", () => {
  const { body } = readDocx(
    zip({
      "word/document.xml": `<w:document><w:body><w:p><w:pPr><w:pStyle w:val="H"/></w:pPr><w:r><w:t>Judul &amp; isi</w:t></w:r></w:p>
        <w:p><w:r><w:t xml:space="preserve">Naik </w:t></w:r><w:del><w:r><w:delText>10</w:delText></w:r></w:del><w:ins><w:r><w:t>12%</w:t></w:r></w:ins></w:p>
        <w:tbl><w:tr><w:tc><w:p><w:r><w:t>a|b</w:t></w:r></w:p></w:tc></w:tr></w:tbl><w:sectPr/></w:body></w:document>`,
      "word/styles.xml": `<w:styles><w:style w:styleId="H"><w:name w:val="heading 1"/></w:style></w:styles>`,
    }),
  );
  assert.match(body, /\[p1\] ## Judul & isi/);
  assert.match(body, /\[p2\] Naik 12%/);
  assert.match(body, /a\\\|b/);
});

test("PowerPoint: slides in show order, notes, hidden slides", () => {
  const sp = (type, text) => `<p:sp><p:nvSpPr><p:nvPr><p:ph type="${type}"/></p:nvPr></p:nvSpPr><p:txBody><a:p><a:r><a:t>${text}</a:t></a:r></a:p></p:txBody></p:sp>`;
  const slide = (attrs, t) => `<p:sld ${attrs}><p:cSld><p:spTree>${sp("title", t)}${sp("body", `isi ${t}`)}</p:spTree></p:cSld></p:sld>`;
  const { body } = readPptx(
    zip({
      "ppt/presentation.xml": `<p:presentation><p:sldIdLst><p:sldId id="1" r:id="r2"/><p:sldId id="2" r:id="r1"/></p:sldIdLst></p:presentation>`,
      "ppt/_rels/presentation.xml.rels": rel(["r1", "slide", "slides/slide1.xml"], ["r2", "slide", "slides/slide2.xml"]),
      "ppt/slides/slide1.xml": slide('show="0"', "Satu"),
      "ppt/slides/slide2.xml": slide("", "Dua"),
      "ppt/slides/_rels/slide2.xml.rels": rel(["n", "notesSlide", "../notesSlides/n.xml"]),
      "ppt/notesSlides/n.xml": `<p:notes>${sp("body", "catatan")}</p:notes>`,
    }),
  );
  assert.match(body, /## Slide 1: Dua\n\n- isi Dua\n\nSpeaker notes: catatan\n\n## Slide 2: Satu \(hidden slide\)/);
});

const book = (cells) => ({
  "xl/workbook.xml": `<workbook><sheets><sheet name="Data" r:id="r1"/></sheets></workbook>`,
  "xl/_rels/workbook.xml.rels": rel(["r1", "worksheet", "/xl/worksheets/s.xml"]),
  "xl/sharedStrings.xml": `<sst><si><r><t>Ko</t></r><r><t>pi</t></r></si></sst>`,
  "xl/styles.xml": `<styleSheet><numFmts><numFmt numFmtId="170" formatCode="&quot;Rp dsm&quot;#,##0"/></numFmts><cellXfs><xf numFmtId="0"/><xf numFmtId="14"/><xf numFmtId="10"/><xf numFmtId="170"/></cellXfs></styleSheet>`,
  "xl/worksheets/s.xml": `<worksheet><sheetData>${cells}</sheetData></worksheet>`,
});

test("Excel: strings, dates, percents, currency, float noise and unsaved formulas", () => {
  const { body, notes } = readXlsx(
    zip(book(`<row r="4"><c r="B4" t="s"><v>0</v></c><c r="C4" s="1"><v>46371</v></c><c r="D4" s="2"><v>0.07</v></c><c r="E4" s="3"><v>1500</v></c><c r="F4"><v>0.30000000000000004</v></c><c r="G4"><f>A1</f><v/></c></row>`)),
  );
  assert.match(body, /\| row \| B \| C \| D \| E \| F \| G \|/);
  assert.match(body, /\| 4 \| Kopi \| 2026-12-15 \| 7% \| 1500 \| 0\.3 \| \[formula, no saved value\] \|/);
  assert.match(notes.join(), /1 formula cell/);
});

test("Excel: a cut sheet says how many rows it left out", () => {
  const rows = [1, 2, 3].map((n) => `<row r="${n}"><c r="A${n}"><v>${n}</v></c></row>`).join("");
  assert.match(readXlsx(zip(book(rows)), { maxRows: 2 }).body, /first 2 of 3 filled rows.*--max-rows 3/);
});

test("text in older encodings, locked Office files and unknown types", (t) => {
  assert.equal(decodeText(Buffer.from([0x63, 0xe9])), "cé");
  const dir = mkdtempSync(join(tmpdir(), "read-source-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, "a.docx"), Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0, 0]));
  assert.throws(() => readFile(join(dir, "a.docx")), /locked with a password/);
  writeFileSync(join(dir, "a.pages"), "x");
  assert.throws(() => readFile(join(dir, "a.pages")), (e) => e.code === 3);
});

test("YouTube links are recognised, others are not", () => {
  for (const u of ["https://youtu.be/9hE5-98ZeCg?t=3", "https://www.youtube.com/watch?v=9hE5-98ZeCg&x=1", "https://m.youtube.com/shorts/9hE5-98ZeCg"])
    assert.equal(youtubeId(u), "9hE5-98ZeCg");
  for (const u of ["https://youtube.com.evil.test/watch?v=9hE5-98ZeCg", "a.docx", "https://youtube.com/@x"]) assert.equal(youtubeId(u), null);
});

test("YouTube: sends the link to Gemini, never leaks the key, never invents", async () => {
  const reply = (gemini) => async (url, o) => {
    if (url.includes("oembed")) return Response.json({ title: "Judul", author_name: "Kanal" });
    const body = JSON.parse(o.body);
    assert.equal(url, "https://generativelanguage.googleapis.com/v1beta/interactions");
    assert.equal(body.model, YOUTUBE_MODEL);
    assert.deepEqual(body.input[1], { type: "video", uri: "https://www.youtube.com/watch?v=9hE5-98ZeCg" });
    return gemini();
  };
  const done = (text) => () => Response.json({ status: "completed", steps: [{ type: "model_output", content: [{ type: "text", text }] }] });
  const ok = await readYoutube("9hE5-98ZeCg", { key: "k-secret", fetchImpl: reply(done("[00:10] Halo")) });
  assert.match(ok.body, /Channel: Kanal[\s\S]*\[00:10\] Halo/);
  assert.match(ok.notes[0], /not a transcript/);
  await assert.rejects(readYoutube("9hE5-98ZeCg", { key: "k-secret", fetchImpl: reply(done("NO_ACCESS")) }), /Do not guess/);
  await assert.rejects(
    readYoutube("9hE5-98ZeCg", { key: "k-secret", fetchImpl: reply(() => new Response("bad k-secret", { status: 403 })) }),
    (e) => e.code === 3 && /403/.test(e.message) && !e.message.includes("k-secret"),
  );
  await assert.rejects(readYoutube("9hE5-98ZeCg", { key: null, fetchImpl: reply(done("x")) }), /GEMINI_API_KEY/);
});

test("the command saves beside the project and never overwrites the source", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "read-source-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, "n.md"), "# Hai");
  const run = (...a) => spawnSync(process.execPath, [fileURLToPath(new URL("./read-source.mjs", import.meta.url)), ...a], { cwd: dir, encoding: "utf8" });
  assert.equal(run("n.md", "-o", "sources/n.md").status, 0);
  assert.equal(run("n.md", "-o", "n.md").status, 1);
  assert.equal(run("https://example.com/a").status, 3);
});
