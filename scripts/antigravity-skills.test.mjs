import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  symlinkSync,
  existsSync,
  rmSync,
  realpathSync,
} from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";

test("Antigravity resolves both owners and rejects shadowing and unmanaged configuration", (t) => {
  const home = realpathSync(mkdtempSync(join(tmpdir(), "agy-home-")));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const path = (name) => join(home, name);
  const config = path(".gemini/config");
  const manifest = join(config, "skills.json");
  const skills = path(".agents/skills");
  const authored = path("Repos/callumflack/skills/mine");
  for (const dir of [
    authored,
    join(skills, "external"),
    join(skills, "unselected"),
    join(skills, "hex"),
    join(config, "skills/local"),
  ]) {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "SKILL.md"), "original");
  }
  writeFileSync(
    path(".agents/.skill-lock.json"),
    JSON.stringify({ skills: { external: {} } }),
  );
  symlinkSync(authored, join(skills, "mine"));
  const legacy = join(config, "skills/mine");
  symlinkSync(join(skills, "mine"), legacy);
  const run = (...args) =>
    spawnSync(
      process.execPath,
      [
        decodeURIComponent(
          new URL("./antigravity-skills.mjs", import.meta.url).pathname,
        ),
        ...args,
      ],
      { env: { ...process.env, HOME: home }, encoding: "utf8" },
    );
  const apply = () => {
    const r = run();
    assert.equal(r.status, 0, r.stderr);
  };
  assert.notEqual(run("--check").status, 0);
  apply();
  const expected = {
    entries: [{ path: join(skills, "external") }, { path: join(skills, "hex") }, { path: authored }],
  };
  assert.deepEqual(JSON.parse(readFileSync(manifest)), expected);
  assert.equal(existsSync(legacy), false);
  assert.equal(run("--check").status, 0);
  symlinkSync(join(skills, "mine"), legacy);
  assert.notEqual(run("--check").status, 0);
  apply();
  apply();
  assert.equal(
    readFileSync(join(config, "skills/local/SKILL.md"), "utf8"),
    "original",
  );
  assert.deepEqual(JSON.parse(readFileSync(manifest)), expected);
  writeFileSync(manifest, '{"inherits":[]}');
  assert.notEqual(run().status, 0);
  assert.equal(readFileSync(manifest, "utf8"), '{"inherits":[]}');
});
