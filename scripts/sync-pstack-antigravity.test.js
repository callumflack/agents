import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readlinkSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = join(dirname(fileURLToPath(import.meta.url)), "sync-pstack-antigravity.js");

function git(cwd, args) {
  const result = spawnSync("git", args, { cwd, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  return result.stdout.trim();
}

function setupFixture(t) {
  const root = mkdtempSync(join(tmpdir(), "agents-pstack-agy-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));

  const upstreamRepo = join(root, "upstream-plugins");
  const pstackSrc = join(upstreamRepo, "pstack");
  mkdirSync(join(pstackSrc, ".cursor-plugin"), { recursive: true });
  mkdirSync(join(pstackSrc, "skills/bro"), { recursive: true });
  mkdirSync(join(pstackSrc, "assets"), { recursive: true });
  mkdirSync(join(pstackSrc, "agents"), { recursive: true });
  mkdirSync(join(pstackSrc, "automations/benny"), { recursive: true });

  writeFileSync(
    join(pstackSrc, ".cursor-plugin/plugin.json"),
    JSON.stringify({
      name: "pstack",
      version: "0.15.49",
      description: "Test pstack bundle.",
      author: { name: "Lauren Tan" },
      homepage: "https://github.com/cursor/plugins/tree/main/pstack",
      repository: "https://github.com/cursor/plugins",
      license: "MIT",
      keywords: ["pstack"],
      skills: "./skills/",
    }),
  );
  writeFileSync(
    join(pstackSrc, "skills/bro/SKILL.md"),
    "---\nname: bro\ndescription: Plain language.\ndisable-model-invocation: true\n---\n",
  );
  writeFileSync(join(pstackSrc, "assets/logo.png"), "png-bytes");
  writeFileSync(join(pstackSrc, "agents/poteto-agent.md"), "model: claude-opus-5-5-xhigh-fast\n");
  writeFileSync(join(pstackSrc, "automations/benny/PROMPT.md"), "auto\n");

  git(upstreamRepo, ["init", "-q"]);
  git(upstreamRepo, ["config", "user.name", "Test"]);
  git(upstreamRepo, ["config", "user.email", "test@example.com"]);
  git(upstreamRepo, ["add", "."]);
  git(upstreamRepo, ["commit", "-q", "-m", "initial pstack"]);
  const revision = git(upstreamRepo, ["rev-parse", "HEAD"]);

  const agentsRoot = join(root, "agents-repo");
  mkdirSync(join(agentsRoot, ".agents/plugins"), { recursive: true });
  writeFileSync(
    join(agentsRoot, ".agents/plugins/pstack.lock.json"),
    JSON.stringify({
      repository: "https://github.com/cursor/plugins",
      subpath: "pstack",
      revision,
      version: "0.15.49",
      install: {},
      bareSkillOwners: { tdd: "mattpocock/skills", teach: "mattpocock/skills" },
    }),
  );

  const dest = join(agentsRoot, "plugins/pstack-antigravity");
  const standalonePlugins = join(root, "gemini/config/plugins");
  const t3Profiles = join(root, "t3/providers/antigravity");
  const profileOne = join(t3Profiles, "profile-one");
  mkdirSync(join(standalonePlugins, "notion"), { recursive: true });
  mkdirSync(join(profileOne, "config/plugins/other-plugin"), { recursive: true });

  const env = {
    ...process.env,
    AGENTS_ROOT: agentsRoot,
    PSTACK_SOURCE: pstackSrc,
    PSTACK_ANTIGRAVITY_DEST: dest,
    ANTIGRAVITY_PLUGINS_DIR: standalonePlugins,
    T3_ANTIGRAVITY_PROFILES_DIR: t3Profiles,
  };

  return {
    dest,
    standalonePlugins,
    profileOne,
    run: (extraArgs = []) =>
      spawnSync(process.execPath, [script, ...extraArgs], { env, encoding: "utf8" }),
  };
}

test("syncs skills-only Antigravity pstack, links standalone and resolves T3 skill paths, and validates --check", (t) => {
  const f = setupFixture(t);
  const hooks = join(f.profileOne, "config/hooks.json");
  writeFileSync(hooks, '{"other":{}}');
  const sync = f.run();
  assert.equal(sync.status, 0, sync.stderr);

  assert.equal(existsSync(join(f.dest, "agents")), false);
  assert.equal(existsSync(join(f.dest, "automations")), false);
  assert.equal(existsSync(join(f.dest, "assets/logo.png")), true);

  const bro = readFileSync(join(f.dest, "skills/bro/SKILL.md"), "utf8");
  assert.match(bro, /^disable-model-invocation:\s*true$/m);

  const manifest = JSON.parse(readFileSync(join(f.dest, "plugin.json"), "utf8"));
  assert.equal(manifest.$schema, "https://antigravity.google/schemas/v1/plugin.json");
  assert.equal(manifest.version, "0.15.49");

  assert.equal(lstatSync(join(f.standalonePlugins, "pstack")).isSymbolicLink(), true);
  assert.equal(readlinkSync(join(f.standalonePlugins, "pstack")), f.dest);
  assert.equal(existsSync(join(f.standalonePlugins, "notion")), true);

  const config = JSON.parse(readFileSync(hooks));
  assert.deepEqual(config.other, {});
  assert.match(config["t3-skill-mentions"].PreInvocation[0].command, /antigravity_mentions\.py$/);
  const t3Link = join(f.profileOne, "config/plugins/pstack");
  assert.equal(lstatSync(t3Link).isDirectory(), true);
  const pointer = join(t3Link, "plugin.json");
  assert.equal(JSON.parse(readFileSync(pointer)).skills, join(f.dest, "skills"));
  assert.equal(existsSync(join(t3Link, "skills")), false);
  assert.equal(f.run().status, 0);
  assert.equal(existsSync(join(f.profileOne, "config/plugins/other-plugin")), true);

  const check = f.run(["--check"]);
  assert.equal(check.status, 0, check.stderr);
});

test("--check fails when version drifts, agents/ appears, or T3 plugin entry drifts", (t) => {
  const f = setupFixture(t);
  assert.equal(f.run().status, 0);

  const manifestPath = join(f.dest, "plugin.json");
  const originalManifest = readFileSync(manifestPath, "utf8");
  writeFileSync(manifestPath, originalManifest.replace("0.15.49", "0.15.0"));
  let fail = f.run(["--check"]);
  assert.equal(fail.status, 1);
  assert.match(fail.stderr, /stale Antigravity pstack version/);
  writeFileSync(manifestPath, originalManifest);

  mkdirSync(join(f.dest, "agents"), { recursive: true });
  fail = f.run(["--check"]);
  assert.equal(fail.status, 1);
  assert.match(fail.stderr, /must omit agents\//);
  rmSync(join(f.dest, "agents"), { recursive: true });

  const path = join(f.profileOne, "config/plugins/pstack/plugin.json");
  writeFileSync(path, '{"name":"custom"}');
  fail = f.run(["--check"]);
  assert.equal(fail.status, 1);
  assert.match(fail.stderr, /conflicting T3 plugin/);
  assert.equal(f.run().status, 1);
  assert.equal(readFileSync(path, "utf8"), '{"name":"custom"}');
});
