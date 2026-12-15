import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, readFileSync } from "node:fs";

// The launcher reads the CLI release from whichever manifest the app uses, so they must agree.
const root = new URL("../../../", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, root), "utf8"));
const inRepo = existsSync(new URL(".claude-plugin/plugin.json", root));

test("every app's plugin file names the same plugin and version", { skip: !inRepo }, () => {
  const { name, version } = read(".claude-plugin/plugin.json");
  for (const f of ["plugin.json", "gemini-extension.json", ".codex-plugin/plugin.json", ".cursor-plugin/plugin.json"]) {
    const m = read(f);
    assert.deepEqual([m.name, m.version], [name, version], f);
  }
  for (const f of [".claude-plugin/marketplace.json", ".agents/plugins/marketplace.json"]) assert.equal(read(f).plugins[0].name, name, f);
});
