#!/usr/bin/env node
// add-font.mjs: put a free font that HyperFrames does not bundle into the project, from npm's @fontsource packages.
//
//   node add-font.mjs "Patrick Hand" [--weight 400] [--project .]
//
// Saves assets/fonts/<font>-<weight>.woff2 and prints the @font-face to paste into each file that uses it.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { npmPack, untar } from "./local-libs.mjs";

export function addFont(family, { weight = "400", project = ".", pack = npmPack } = {}) {
  if (!/^[A-Za-z0-9][A-Za-z0-9 ]{0,60}$/.test(family)) throw new Error(`Not a font family name: ${family}`);
  if (!/^[1-9]00$/.test(weight)) throw new Error(`Weight must be 100 to 900, got ${weight}`);
  if (!existsSync(join(project, "index.html"))) throw new Error(`No index.html in ${project}: give the project's folder.`);
  const slug = family.trim().toLowerCase().replace(/ +/g, "-");
  const file = `files/${slug}-latin-${weight}-normal.woff2`;
  const path = `assets/fonts/${slug}-${weight}.woff2`;
  if (!existsSync(join(project, path))) {
    const found = untar(pack(`@fontsource/${slug}`), new Set([file, "LICENSE"]));
    if (!found.has(file)) throw new Error(`${family} has no weight ${weight}; try 400 or 700.`);
    mkdirSync(join(project, "assets/fonts"), { recursive: true });
    writeFileSync(join(project, path), found.get(file));
    if (found.has("LICENSE")) writeFileSync(join(project, `assets/fonts/${slug}-LICENSE.txt`), found.get("LICENSE"));
  }
  return { path, css: `@font-face { font-family: "${family.trim()}"; src: url("${path}") format("woff2"); font-weight: ${weight}; font-display: block; }` };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  try {
    const argv = process.argv.slice(2);
    const take = (flag, other) => {
      const i = argv.indexOf(flag);
      return i < 0 ? other : argv.splice(i, 2)[1];
    };
    const weight = take("--weight", "400");
    const project = resolve(take("--project", "."));
    if (!argv.length) throw new Error('usage: add-font.mjs "Font Name" [--weight 400] [--project .]');
    console.log(addFont(argv.join(" "), { weight, project }).css);
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
