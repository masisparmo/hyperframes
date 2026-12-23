#!/usr/bin/env node
// style.mjs: the catalogue of 51 animation styles and 14 video types (assets/style-catalog.json).
//
//   node style.mjs --types                 the video types, with the styles that suit them
//   node style.mjs --type promo            one video type: script structure and styles
//   node style.mjs --list                  every style in one line
//   node style.mjs papercut | 24           one style's recipe
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const catalog = JSON.parse(readFileSync(new URL("../assets/style-catalog.json", import.meta.url), "utf8"));
const key = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

// By number, name or an older name. A name that two styles share returns both.
export function findStyles(query) {
  // The gallery's prompt: "style-gallery no. 24 (papercut)". The number decides.
  const q = key(query).replace(/^(?:pakai)?(?:stylegallery|style)(?=.)/, "");
  const no = /^(?:no|nomor)?(\d+)/.exec(q);
  if (no) return catalog.styles.filter((s) => s.no === Number(no[1]));
  const exact = catalog.styles.filter((s) => key(s.name) === q || s.aliases.some((a) => key(a) === q));
  return exact.length || q.length < 3 ? exact : catalog.styles.filter((s) => [s.name, ...s.aliases].some((n) => key(n).includes(q)));
}
export function findType(query) {
  const q = key(query);
  if (/^\d+$/.test(q)) return catalog.types.find((t) => t.no === Number(q));
  return q ? catalog.types.find((t) => key(t.name).includes(q)) : undefined;
}

const line = (s) => `${s.no}. ${s.name} [${s.weight}${s.build === "khusus" ? ", dibangun khusus" : ""}]: ${s.description}`;
const recipe = (s) =>
  [
    `# ${s.no}. ${s.name}`,
    `${s.description} (berat render: ${s.weight}${s.build === "khusus" ? "; dibangun khusus, lebih lama" : ""})`,
    ...Object.entries({ Ground: "ground", Colours: "colours", Type: "type", Look: "look", Motion: "motion", "Build with": "make", Avoid: "avoid" }).map(
      ([label, k]) => `- ${label}: ${s.recipe[k]}`,
    ),
    `- Suits: ${catalog.types.filter((t) => t.styles.includes(s.name)).map((t) => t.name).join("; ") || "any type"}`,
  ].join("\n");
const typeText = (t) =>
  [
    `# ${t.no}. ${t.name}`,
    `${t.description} Cocok bila materi berisi: ${t.fits}`,
    ...t.structure.map((p) => `- ${p.part} (${p.share}): ${p.content}`),
    ...(t.structure.length ? [] : ["- hook (0-3 dtk), alur dari pengguna, penutup (5-8 dtk)"]),
    "Hook dan ajakan (CTA) ditulis menurut references/hook-cta.md: dua pilihan masing-masing, ajakan yang bisa dilakukan, bukan kalimat penutup.",
    `Style yang disarankan: ${t.styles.map((n) => `${catalog.styles.find((s) => s.name === n).no} ${n}`).join(", ") || "pilih dari daftar"}`,
  ].join("\n");

export function run([first, ...rest]) {
  if (first === "--list") return catalog.styles.map(line).join("\n");
  if (first === "--types") return catalog.types.map((t) => `${t.no}. ${t.name}: ${t.description} Style: ${t.styles.join(", ") || "bebas"}`).join("\n");
  if (first === "--type") {
    const t = findType(rest.join(" "));
    if (!t) throw new Error(`No video type "${rest.join(" ")}". See --types.`);
    return typeText(t);
  }
  const query = [first ?? "", ...rest].join(" ").trim();
  if (!query || query.startsWith("--")) throw new Error("usage: style.mjs <name or number> | --list | --types | --type <name or number>");
  const found = findStyles(query);
  if (!found.length) throw new Error(`No style "${query}". See --list.`);
  if (found.length > 1) return `"${query}" matches several styles; ask which one:\n${found.map(line).join("\n")}`;
  return recipe(found[0]);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  try {
    console.log(run(process.argv.slice(2)));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
