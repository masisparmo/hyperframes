import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { localise, parseCdn } from "./local-libs.mjs";

function tar(files) {
  const out = [];
  for (const [name, text] of Object.entries(files)) {
    const h = Buffer.alloc(512);
    h.write(`package/${name}`, 0);
    h.write(`${text.length.toString(8).padStart(11, "0")}\0`, 124);
    h.write("0", 156);
    h.write("ustar", 257);
    const body = Buffer.alloc(Math.ceil(text.length / 512) * 512);
    body.write(text);
    out.push(h, body);
  }
  return Buffer.concat([...out, Buffer.alloc(1024)]);
}

test("only versioned npm CDN links are moved", () => {
  assert.equal(parseCdn("https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js").local, "assets/vendor/gsap-3.15.0/dist/gsap.min.js");
  assert.equal(parseCdn("https://unpkg.com/@a/b@1/x.js").local, "assets/vendor/a-b-1/x.js");
  for (const u of ["https://cdn.jsdelivr.net/npm/gsap/dist/gsap.min.js", "https://evil.test/npm/gsap@3/a.js", "https://cdn.jsdelivr.net/npm/gsap@3/../../../x.js"])
    assert.equal(parseCdn(u), null);
});

test("pages point at the copies; what is missing stays online; a second run downloads nothing", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "local-libs-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, "compositions"));
  const cdn = "https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist";
  writeFileSync(join(dir, "index.html"), `<script src="${cdn}/gsap.min.js"></script><script src='${cdn}/Nope.js'></script>`);
  writeFileSync(join(dir, "compositions/a.html"), `<template><script defer src="${cdn}/gsap.min.js"></script></template><script src="https://x.test/y.js"></script>`);
  let packs = 0;
  const pack = () => (packs++, tar({ "dist/gsap.min.js": "gsap!" }));
  const r = localise(dir, { pack });
  assert.equal(packs, 1);
  assert.equal(readFileSync(join(dir, "assets/vendor/gsap-3.15.0/dist/gsap.min.js"), "utf8"), "gsap!");
  assert.match(readFileSync(join(dir, "index.html"), "utf8"), /src="assets\/vendor\/gsap-3\.15\.0\/dist\/gsap\.min\.js".*Nope\.js'/);
  assert.match(readFileSync(join(dir, "compositions/a.html"), "utf8"), /defer src="assets\/vendor/);
  assert.deepEqual(r.still_online.sort(), ["gsap@3.15.0/dist/Nope.js", "https://x.test/y.js"]);
  writeFileSync(join(dir, "index.html"), `<script src="${cdn}/gsap.min.js"></script>`);
  localise(dir, { pack });
  assert.equal(packs, 1);
  assert.ok(existsSync(join(dir, "index.html")));
});
