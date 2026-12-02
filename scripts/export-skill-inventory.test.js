import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const exporter = join(dirname(fileURLToPath(import.meta.url)), "export-skill-inventory.js");

test("exports active auto, active slash-only, cold-shelf, iced, and retired skills from disk", (t) => {
  const root = mkdtempSync(join(tmpdir(), "agents-inventory-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const agentsDir = join(root, ".agents");
  const skillsRepo = join(root, "skills-repo");

  mkdirSync(join(skillsRepo, "mine"), { recursive: true });
  writeFileSync(join(skillsRepo, "mine/SKILL.md"), "---\nname: mine\ndescription: Slash-only authored.\ndisable-model-invocation: true\n---\n");
  writeFileSync(join(skillsRepo, "skills.sh.json"), JSON.stringify({ groupings: [{ title: "Core", skills: ["mine"] }] }));

  mkdirSync(join(agentsDir, "skills/ext-auto"), { recursive: true });
  writeFileSync(join(agentsDir, "skills/ext-auto/SKILL.md"), "---\nname: ext-auto\ndescription: Auto external.\n---\n");
  symlinkSync(join(skillsRepo, "mine"), join(agentsDir, "skills/mine"));

  mkdirSync(join(agentsDir, "shelf/shelved-one"), { recursive: true });
  writeFileSync(join(agentsDir, "shelf/shelved-one/SKILL.md"), "---\nname: shelved-one\ndescription: On the shelf.\n---\n");

  writeFileSync(join(agentsDir, "AGENTS.md"), "Read `~/.agents/skills/ext-auto/SKILL.md`.\n");
  writeFileSync(
    join(agentsDir, ".skill-lock.json"),
    JSON.stringify({
      version: 3,
      skills: {
        "ext-auto": { source: "org/repo", adaptation: { tree: "a".repeat(40) } },
        "shelved-one": { source: "cf/skills" },
      },
    }),
  );
  writeFileSync(
    join(agentsDir, ".skill-shelf.json"),
    JSON.stringify({ version: 1, packs: { cloudflare: { description: "CF", skills: ["shelved-one"] } } }),
  );
  writeFileSync(
    join(agentsDir, ".skill-discovery.json"),
    JSON.stringify({
      retiredSkills: {
        "try-later": { source: "t3dotgg/tstack", reason: "Iced to test later." },
        "old-dead": { source: "warpdotdev/common-skills", reason: "Uninstalled; not in use." },
      },
    }),
  );

  mkdirSync(join(agentsDir, "plugins"), { recursive: true });
  const pstackArtifact = join(root, "pstack-antigravity");
  mkdirSync(join(pstackArtifact, "skills/bro"), { recursive: true });
  writeFileSync(join(pstackArtifact, "skills/bro/SKILL.md"), "---\nname: bro\n---\n");
  writeFileSync(
    join(agentsDir, "plugins/pstack.lock.json"),
    JSON.stringify({
      repository: "https://github.com/cursor/plugins",
      version: "0.15.49",
      install: {
        cursor: "/add-plugin pstack",
        codex: { marketplace: { name: "personal" }, adaptation: ["Copy skills."] },
        claude: { marketplace: { name: "personal" } },
        antigravity: { artifactPath: pstackArtifact, adaptation: ["Skills-only export."] },
      },
    }),
  );
  writeFileSync(
    join(agentsDir, "plugins/stately.lock.json"),
    JSON.stringify({
      repository: "https://github.com/statelyai/skills",
      version: "1.7.0",
      install: {
        codex: { marketplace: "stately" },
        t3Code: { provider: "codex" },
      },
    }),
  );

  const result = spawnSync(process.execPath, [exporter], {
    env: { ...process.env, AGENTS_DIR: agentsDir, SKILLS_REPO: skillsRepo },
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
  const data = JSON.parse(result.stdout);
  assert.deepEqual(data.counts, {
    activeGlobal: 2,
    activeAuto: 1,
    activeSlashOnly: 1,
    coldShelf: 1,
    iced: 1,
    retired: 1,
    plugins: 2,
  });
  const byName = Object.fromEntries(data.skills.map((s) => [s.name, s]));
  assert.equal(byName.mine.trigger, "Slash-only");
  assert.equal(byName.mine.group, "Core");
  assert.equal(byName.mine.sourceUrl, "https://github.com/callumflack/skills/tree/main/mine");
  assert.equal(byName.mine.command, "npx skills@latest add callumflack/skills --skill mine");
  assert.equal(byName["ext-auto"].adapted, true);
  assert.equal(byName["ext-auto"].referencedInAgentsMd, true);
  assert.equal(byName["ext-auto"].sourceUrl, "https://github.com/org/repo");
  assert.equal(byName["ext-auto"].command, "npx skills add org/repo --skill ext-auto -g");
  assert.equal(byName["shelved-one"].tier, "Cold Shelf");
  assert.equal(byName["shelved-one"].group, "cloudflare");
  assert.equal(byName["shelved-one"].sourceUrl, "https://github.com/cf/skills");
  assert.equal(byName["shelved-one"].command, "npx skills add cf/skills --skill shelved-one -g");
  assert.equal(byName["try-later"].tier, "Iced");
  assert.equal(byName["try-later"].sourceUrl, "https://github.com/t3dotgg/tstack");
  assert.equal(byName["try-later"].command, "npx skills add t3dotgg/tstack --skill try-later -g");
  assert.equal(byName["old-dead"].tier, "Retired");
  assert.equal(byName["old-dead"].sourceUrl, "https://github.com/warpdotdev/common-skills");
  assert.equal(byName["old-dead"].command, "npx skills add warpdotdev/common-skills --skill old-dead -g");
  assert.equal(byName["pstack@personal"].tier, "Plugin");
  assert.equal(byName["pstack@personal"].owner, "cursor/plugins");
  assert.equal(byName["pstack@personal"].adapted, true);
  assert.equal(byName["pstack@personal"].sourceUrl, "https://github.com/cursor/plugins");
  assert.equal(byName["pstack@personal"].command, "mise run plugin:pstack:sync && mise run plugin:pstack:antigravity");
  assert.match(byName["pstack@personal"].description, /^1 plugin-owned skill in Cursor, Codex, Claude Code, Antigravity \(pstack@personal v0\.15\.49\)\.$/);
  assert.equal(byName["stately@stately"].tier, "Plugin");
  assert.equal(byName["stately@stately"].owner, "statelyai/skills");
  assert.equal(byName["stately@stately"].adapted, false);
  assert.equal(byName["stately@stately"].sourceUrl, "https://github.com/statelyai/skills");
  assert.equal(byName["stately@stately"].command, "Codex marketplace: stately (https://github.com/statelyai/skills)");
  assert.equal(byName["stately@stately"].description, "Plugin-owned stately bundle in Codex (stately@stately v1.7.0).");
});
