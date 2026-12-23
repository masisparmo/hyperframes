import assert from "node:assert/strict";
import { test } from "node:test";
import { spawnSync } from "node:child_process";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const python = ["python3", "python"].find((p) => spawnSync(p, ["--version"]).status === 0);
const py = (code) => {
  const r = spawnSync(python, ["-c", `import importlib,json\nm=importlib.import_module("transcribe-fallback")\n${code}`], { cwd: here, encoding: "utf8", env: { ...process.env, PYTHONPATH: here, PYTHONDONTWRITEBYTECODE: "1" } });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout);
};

test("phrases are the sound between pauses, without breaths", { skip: !python }, () => {
  assert.deepEqual(py("print(json.dumps(m.phrases([(1.0,1.5),(1.6,2.0),(4.0,4.5)],6.0)))"), [[0, 1], [2, 4], [4.5, 6]]);
  assert.deepEqual(py("print(json.dumps(m.phrases([(5.0,float('inf'))],6.0)))"), [[0, 5]]);
});

test("words fill their phrase exactly, longer words longer", { skip: !python }, () => {
  const w = py("print(json.dumps(m.spread('Ia bisa meniru', 2.0, 4.0)))");
  assert.deepEqual(w.map((x) => x.text), ["Ia", "bisa", "meniru"]);
  assert.equal(w[0].start, 2);
  assert.equal(w[2].end, 4);
  assert.ok(w[2].end - w[2].start > w[0].end - w[0].start);
  assert.deepEqual(py("print(json.dumps(m.spread('', 0, 1)))"), []);
});
