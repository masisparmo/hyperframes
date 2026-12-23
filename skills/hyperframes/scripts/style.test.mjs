import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { catalog, findStyles, findType, run } from "./style.mjs";
import { addFont } from "./add-font.mjs";

test("the catalogue is whole: 51 numbered styles with full recipes, types point at real styles", () => {
  assert.deepEqual(catalog.styles.map((s) => s.no), Array.from({ length: 51 }, (_, i) => i + 1));
  assert.equal(new Set(catalog.styles.map((s) => s.name)).size, 51);
  for (const s of catalog.styles) {
    for (const k of ["ground", "colours", "type", "look", "motion", "make", "avoid"]) assert.ok(s.recipe[k]?.length > 5, `${s.name} ${k}`);
    assert.match(`${s.recipe.ground} ${s.recipe.colours}`, /#[0-9A-F]{6}/, s.name);
  }
  assert.equal(catalog.types.length, 14);
  for (const t of catalog.types) for (const n of t.styles) assert.ok(catalog.styles.some((s) => s.name === n), n);
});

test("styles are found by number, name and gallery name; a shared name asks", () => {
  assert.equal(findStyles("nomor 24")[0].name, "papercut");
  assert.equal(findStyles("style-gallery no. 24 (papercut)")[0].name, "papercut");
  assert.equal(findStyles("style-gallery papercut")[0].no, 24);
  assert.equal(findStyles("Dan Koe")[0].name, "pohon-garis");
  assert.equal(findStyles("kurzgesagt")[0].no, 20);
  assert.deepEqual(findStyles("kinetic-typography").map((s) => s.no), [5, 34]);
  assert.match(run(["kinetic-typography"]), /ask which one/);
  assert.equal(findType("promo").no, 7);
  assert.match(run(["--type", "sains pop"]), /hook-cta\.md/);
  assert.throws(() => run(["tidak-ada"]), /--list/);
  assert.throws(() => run([]), /usage/);
});

test("fonts: odd names are refused before anything is fetched", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "add-font-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, "index.html"), "");
  const pack = () => assert.fail("must not download");
  assert.throws(() => addFont("../x", { project: dir, pack }), /Not a font/);
  assert.throws(() => addFont("Anton", { project: dir, weight: "bold", pack }), /Weight/);
  assert.ok(!existsSync(join(dir, "assets")));
});
