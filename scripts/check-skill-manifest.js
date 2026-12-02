// Checks that this repo has one canonical skill install record.
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join, resolve } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const canonical = join(root, ".agents", ".skill-lock.json");
const forbidden = [
  join(root, "skills-lock.json"),
  join(root, "skills.json"),
  join(root, ".agents", "skills-lock.json"),
  join(root, ".agents", "skills.json"),
];

let failed = false;

const authoredSourcePattern = /(?:^|[:/])callumflack\/skills(?:\.git)?\/?$/;

function isAuthoredSource(entry) {
  return [entry?.source, entry?.sourceUrl].some(
    (source) => typeof source === "string" && authoredSourcePattern.test(source),
  );
}

if (!existsSync(canonical)) {
  console.error(`missing canonical skill manifest: ${canonical}`);
  failed = true;
} else {
  const manifest = JSON.parse(readFileSync(canonical, "utf8"));
  if (!manifest.skills || typeof manifest.skills !== "object") {
    console.error(`canonical manifest has no skills object: ${canonical}`);
    failed = true;
  } else {
    console.log(`ok: ${Object.keys(manifest.skills).length} skills in .agents/.skill-lock.json`);

    for (const [name, entry] of Object.entries(manifest.skills)) {
      if (isAuthoredSource(entry)) {
        console.error(`authored skill must be linked, not npx-managed: ${name}`);
        failed = true;
      }
      if (typeof entry?.skillPath === "string" && entry.skillPath.startsWith("pstack/")) {
        console.error(`pstack must be plugin-owned, not globally installed: ${name}`);
        failed = true;
      }
    }

    for (const name of ["tdd", "teach"]) {
      if (manifest.skills[name]?.source !== "mattpocock/skills") {
        console.error(`global ${name} must remain owned by mattpocock/skills`);
        failed = true;
      }
    }
  }
}

for (const path of forbidden) {
  if (existsSync(path)) {
    console.error(`remove stray skill manifest: ${path}`);
    failed = true;
  }
}

const tracked = spawnSync("git", ["ls-files", ".agents/skills", ".agents/shelf"], {
  cwd: root,
  encoding: "utf8",
});

if (tracked.status !== 0) {
  console.error(tracked.stderr.trim());
  failed = true;
} else {
  const allowed = new Set([
    ".agents/skills/.gitignore",
    ".agents/skills/README.md",
    ".agents/shelf/.gitignore",
    ".agents/shelf/README.md",
  ]);
  const forbiddenSkillFiles = tracked.stdout
    .trim()
    .split("\n")
    .filter(Boolean)
    .filter((path) => !allowed.has(path));

  if (forbiddenSkillFiles.length > 0) {
    console.error("skill bodies are tracked but should be ignored:");
    for (const path of forbiddenSkillFiles) {
      console.error(`- ${path}`);
    }
    failed = true;
  }
}

const shelfManifest = join(root, ".agents", ".skill-shelf.json");
if (existsSync(shelfManifest)) {
  const parsed = JSON.parse(readFileSync(shelfManifest, "utf8"));
  if (parsed.version !== 1 || !parsed.packs || typeof parsed.packs !== "object") {
    console.error(`invalid cold-shelf manifest: ${shelfManifest}`);
    failed = true;
  } else {
    const seen = new Set();
    for (const [packName, pack] of Object.entries(parsed.packs)) {
      if (!Array.isArray(pack?.skills)) {
        console.error(`invalid cold-shelf pack: ${packName}`);
        failed = true;
        continue;
      }
      for (const name of pack.skills) {
        if (seen.has(name)) {
          console.error(`duplicate skill in cold-shelf manifest: ${name}`);
          failed = true;
        }
        seen.add(name);
      }
    }
    if (!failed) {
      console.log(`ok: ${seen.size} skills across ${Object.keys(parsed.packs).length} cold-shelf packs in .agents/.skill-shelf.json`);
    }
  }
}

const trackedPluginBodies = spawnSync("git", ["ls-files", "plugins/pstack"], {
  cwd: root,
  encoding: "utf8",
});
if (trackedPluginBodies.status !== 0) {
  console.error(trackedPluginBodies.stderr.trim());
  failed = true;
} else if (trackedPluginBodies.stdout.trim()) {
  console.error("generated pstack plugin body must remain ignored");
  failed = true;
}

process.exit(failed ? 1 : 0);
