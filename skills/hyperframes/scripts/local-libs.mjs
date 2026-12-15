#!/usr/bin/env node
// local-libs.mjs: copy the script libraries a project loads from a CDN (GSAP, three.js, d3, …) into
// assets/vendor/ and point the pages at the copies, so preview and render need no internet.
//
//   node local-libs.mjs [project folder]
//
// Libraries come from npm, which checks each download. Only jsDelivr and unpkg npm links with a version are moved.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join, posix, relative, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { gunzipSync } from "node:zlib";
import { pathToFileURL } from "node:url";

const SCRIPT = /(<script\b[^>]*?\bsrc\s*=\s*)(["'])(https?:\/\/[^"']+)\2/gi;
const CDN = /^https:\/\/(?:cdn\.jsdelivr\.net\/npm|unpkg\.com)\/((?:@[\w.-]+\/)?[\w.-]+)@(\d+(?:\.\d+){0,2}[\w.-]*)\/([\w./-]+\.js)$/;

export function parseCdn(url) {
  const m = CDN.exec(url);
  if (!m || m[3].split("/").includes("..")) return null;
  const [, pkg, version, file] = m;
  return { pkg, version, file, local: posix.join("assets/vendor", `${pkg.replace("@", "").replace("/", "-")}-${version}`, file) };
}

export function untar(buf, wanted) {
  const found = new Map();
  let longName = null;
  for (let at = 0; at + 512 <= buf.length; ) {
    const str = (from, len) => buf.toString("utf8", at + from, at + from + len).replace(/\0[\s\S]*$/, "");
    if (!buf[at]) break;
    const size = parseInt(str(124, 12).trim() || "0", 8);
    const type = str(156, 1);
    const data = buf.subarray(at + 512, at + 512 + size);
    const prefix = str(257, 5) === "ustar" ? str(345, 155) : "";
    const name = longName ?? (prefix ? `${prefix}/${str(0, 100)}` : str(0, 100));
    longName = null;
    if (type === "x") longName = /\d+ path=([^\n]+)\n/.exec(data.toString("utf8"))?.[1] ?? null;
    else if (type === "L") longName = data.toString("utf8").replace(/\0[\s\S]*$/, "");
    else if (type === "" || type === "0") {
      const inner = name.slice(name.indexOf("/") + 1);
      if (wanted.has(inner)) found.set(inner, Buffer.from(data));
    }
    at += 512 + Math.ceil(size / 512) * 512;
  }
  return found;
}

export function npmPack(spec) {
  const dir = mkdtempSync(join(tmpdir(), "local-libs-"));
  try {
    const args = ["pack", spec, "--silent", "--ignore-scripts", "--pack-destination", dir];
    let command = "npm";
    if (process.platform === "win32") {
      // npm is a .cmd on Windows: run its JavaScript with this Node instead of going through a shell.
      const js = join(dirname(process.execPath), "node_modules", "npm", "bin", "npm-cli.js");
      if (!existsSync(js)) throw new Error("npm was not found next to Node.js; reinstall Node.js from nodejs.org");
      command = process.execPath;
      args.unshift(js);
    }
    // From the home folder, so the project's own .npmrc cannot choose the registry.
    const r = spawnSync(command, args, { cwd: homedir(), encoding: "utf8" });
    const file = readdirSync(dir).find((f) => f.endsWith(".tgz"));
    if (r.status !== 0 || !file) throw new Error(`npm could not download ${spec}: ${(r.stderr || r.error?.message || "").trim()}`);
    return gunzipSync(readFileSync(join(dir, file)));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function pages(root) {
  const out = [];
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.name.startsWith(".") || ["node_modules", "renders", "refs", "sources"].includes(e.name)) continue;
      const path = join(dir, e.name);
      if (e.isDirectory()) walk(path);
      else if (e.isFile() && e.name.endsWith(".html")) out.push(path);
    }
  };
  walk(root);
  return out;
}

export function localise(root, { pack = npmPack } = {}) {
  if (!existsSync(join(root, "index.html"))) throw new Error(`No index.html in ${root}: give the project's folder.`);
  const texts = new Map(pages(root).map((p) => [p, readFileSync(p, "utf8")]));
  const need = new Map();
  const left = new Set();
  for (const text of texts.values())
    for (const [, , , url] of text.matchAll(SCRIPT)) {
      const lib = parseCdn(url);
      if (!lib) left.add(url);
      else {
        const key = `${lib.pkg}@${lib.version}`;
        need.set(key, (need.get(key) ?? new Map()).set(lib.file, lib.local));
      }
    }
  const ready = new Set();
  for (const [spec, files] of need) {
    const missing = [...files].filter(([, local]) => !existsSync(join(root, local)));
    const got = missing.length ? untar(pack(spec), new Set(missing.map(([f]) => f))) : new Map();
    for (const [file, local] of files) {
      const path = join(root, local);
      if (got.has(file)) {
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, got.get(file));
      }
      if (existsSync(path)) ready.add(local);
      else left.add(`${spec}/${file}`);
    }
  }
  const changed = [];
  for (const [path, text] of texts) {
    const next = text.replace(SCRIPT, (all, head, quote, url) => {
      const local = parseCdn(url)?.local;
      return ready.has(local) ? `${head}${quote}${local}${quote}` : all;
    });
    if (next === text) continue;
    writeFileSync(path, next);
    changed.push(relative(root, path));
  }
  return { ok: true, libraries: [...ready], changed, still_online: [...left] };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  try {
    console.log(JSON.stringify(localise(resolve(process.argv[2] ?? ".")), null, 2));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
