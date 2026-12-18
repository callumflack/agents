import { spawnSync } from "node:child_process";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readPstackLock } from "./pstack-artifact.js";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(process.env.AGENTS_ROOT || resolve(here, ".."));
const lockPath = join(root, ".agents", "plugins", "pstack.lock.json");
const source = resolve(
  process.env.PSTACK_SOURCE || join(homedir(), "Repos", "cursor", "plugins", "pstack"),
);
const dest = resolve(
  process.env.PSTACK_ANTIGRAVITY_DEST || join(root, "plugins", "pstack-antigravity"),
);
const antigravityPluginsDir = resolve(
  process.env.ANTIGRAVITY_PLUGINS_DIR || join(homedir(), ".gemini", "config", "plugins"),
);
const t3ProfilesDir = resolve(
  process.env.T3_ANTIGRAVITY_PROFILES_DIR ||
    join(homedir(), ".t3", "userdata", "providers", "antigravity"),
);

const args = process.argv.slice(2);
if (args.length > 1 || (args.length === 1 && args[0] !== "--check")) {
  throw new Error("usage: node scripts/sync-pstack-antigravity.js [--check]");
}
const checkOnly = args[0] === "--check";

function run(command, commandArgs, cwd) {
  const result = spawnSync(command, commandArgs, {
    cwd,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(result.stderr.trim() || `${command} ${commandArgs.join(" ")} failed`);
  }
  return result.stdout.trim();
}

function lstatIfPresent(path) {
  try {
    return lstatSync(path);
  } catch (error) {
    if (error.code === "ENOENT") return undefined;
    throw error;
  }
}

function assertSymlinkTarget(linkPath, expectedTarget) {
  const stat = lstatIfPresent(linkPath);
  if (!stat) throw new Error(`missing Antigravity plugin link: ${linkPath}`);
  if (!stat.isSymbolicLink()) {
    throw new Error(`Antigravity plugin path must be a symlink: ${linkPath}`);
  }
  if (!existsSync(linkPath) || realpathSync(linkPath) !== realpathSync(expectedTarget)) {
    throw new Error(`Antigravity plugin link ${linkPath} does not resolve to ${expectedTarget}`);
  }
}

function listT3ProfileDirs(profilesRoot) {
  if (!existsSync(profilesRoot)) return [];
  const entries = [];
  for (const entry of readdirSync(profilesRoot, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name),
  )) {
    if (entry.name.startsWith(".")) continue;
    const fullPath = join(profilesRoot, entry.name);
    if (entry.isDirectory() || (entry.isSymbolicLink() && statSync(fullPath).isDirectory())) {
      entries.push(fullPath);
    }
  }
  return entries;
}

function linkPluginSymlink(targetParentDir, sourcePath) {
  mkdirSync(targetParentDir, { recursive: true });
  const linkPath = join(targetParentDir, "pstack");
  const stat = lstatIfPresent(linkPath);
  if (stat && !stat.isSymbolicLink()) {
    throw new Error(`refusing to overwrite non-symlink plugin target: ${linkPath}`);
  }
  if (stat) rmSync(linkPath);
  symlinkSync(sourcePath, linkPath);
}

function t3Mentions(profile, apply) {
  const path = join(profile, "config/hooks.json");
  const stat = lstatIfPresent(path);
  if (stat && !stat.isFile()) throw Error(`preserving non-file: ${path}`);
  const hooks = stat ? JSON.parse(readFileSync(path, "utf8")) : {};
  const key = "t3-skill-mentions";
  const script = join(here, "antigravity_mentions.py");
  if (!/^[a-zA-Z0-9_./-]+$/.test(script) || !existsSync(script))
    throw Error(`unexpected hook path: ${script}`);
  const hook = { PreInvocation: [{ type: "command", command: `/usr/bin/python3 -I ${script}`, timeout: 3 }] };
  if (JSON.stringify(hooks?.[key]) === JSON.stringify(hook)) return;
  if (!hooks || typeof hooks !== "object" || Array.isArray(hooks) || Object.hasOwn(hooks, key))
    throw Error(`preserving conflicting hook: ${path}`);
  if (!apply) throw Error(`missing T3 skill hook: ${path}`);
  hooks[key] = hook;
  writeFileSync(path, JSON.stringify(hooks, null, 2) + "\n", { mode: 0o600 });
}

// T3 indexes plugin.json in the profile. ACP must receive a real skill path.
function t3Plugin(profile, version, apply) {
  const dir = join(profile, "config/plugins/pstack");
  const path = join(dir, "plugin.json");
  const ref = { name: "pstack", version, description: "Pstack skills", skills: join(dest, "skills") };
  const stat = lstatIfPresent(dir);
  if (stat?.isSymbolicLink()) {
    assertSymlinkTarget(dir, dest);
    if (!apply) throw Error(`legacy T3 plugin link: ${dir}`);
    rmSync(dir);
  } else if (stat) {
    if (!stat.isDirectory() || readdirSync(dir).join() !== "plugin.json" || !lstatSync(path).isFile())
      throw Error(`conflicting T3 plugin: ${dir}`);
    const existing = JSON.parse(readFileSync(path, "utf8"));
    if (JSON.stringify(existing) === JSON.stringify(ref)) return;
    if (JSON.stringify(existing) !== JSON.stringify({ ...ref, version: existing.version }))
      throw Error(`conflicting T3 plugin: ${path}`);
  }
  if (!apply) throw Error(`missing or stale T3 plugin: ${path}`);
  mkdirSync(dir, { recursive: true });
  writeFileSync(path, JSON.stringify(ref) + "\n");
}

function validateBundle(bundlePath, lock) {
  const manifestPath = join(bundlePath, "plugin.json");
  if (!existsSync(manifestPath)) {
    throw new Error(`missing Antigravity pstack manifest: ${manifestPath}`);
  }
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  if (manifest.name !== "pstack") {
    throw new Error(`unexpected Antigravity pstack manifest name: ${String(manifest.name)}`);
  }
  if (manifest.version !== lock.version) {
    throw new Error(
      `stale Antigravity pstack version: expected ${lock.version}, found ${String(manifest.version)}`,
    );
  }
  if (existsSync(join(bundlePath, "agents")) || existsSync(join(bundlePath, "automations"))) {
    throw new Error(`Antigravity pstack bundle must omit agents/ and automations/: ${bundlePath}`);
  }
  const broSkillPath = join(bundlePath, "skills", "bro", "SKILL.md");
  if (!existsSync(broSkillPath)) {
    throw new Error(`missing Antigravity pstack bro skill: ${broSkillPath}`);
  }
  const broContents = readFileSync(broSkillPath, "utf8");
  if (!/^disable-model-invocation:\s*true\b/m.test(broContents)) {
    throw new Error(`Antigravity pstack bro skill must preserve disable-model-invocation: true`);
  }
}

function syncBundle(lock) {
  if (!existsSync(source)) {
    throw new Error(`missing monitored pstack checkout: ${source}`);
  }
  const repoRoot = run("git", ["-C", source, "rev-parse", "--show-toplevel"]);
  run("git", ["-C", repoRoot, "cat-file", "-e", `${lock.revision}^{commit}`]);

  const rawUpstreamManifest = run("git", [
    "-C",
    repoRoot,
    "show",
    `${lock.revision}:${lock.subpath}/.cursor-plugin/plugin.json`,
  ]);
  const upstreamManifest = JSON.parse(rawUpstreamManifest);
  if (upstreamManifest.version !== lock.version) {
    throw new Error(
      `upstream pstack manifest version ${String(upstreamManifest.version)} does not match lock ${lock.version}`,
    );
  }

  const destParent = dirname(dest);
  mkdirSync(destParent, { recursive: true });
  const stagingRoot = mkdtempSync(join(destParent, ".pstack-antigravity-staging-"));
  const stagingBundle = join(stagingRoot, "pstack-antigravity");
  let previousBundle;

  try {
    mkdirSync(stagingBundle, { recursive: true });
    const archive = spawnSync(
      "git",
      [
        "-C",
        repoRoot,
        "archive",
        "--format=tar",
        lock.revision,
        "--",
        `${lock.subpath}/skills`,
        `${lock.subpath}/assets/logo.png`,
      ],
      { encoding: null, maxBuffer: 64 * 1024 * 1024 },
    );
    if (archive.error) throw archive.error;
    if (archive.status !== 0) {
      throw new Error(
        archive.stderr?.toString().trim() || `git archive failed for ${lock.revision}`,
      );
    }

    const extract = spawnSync(
      "tar",
      ["-x", "-f", "-", "--strip-components=1", "-C", stagingBundle],
      { input: archive.stdout, encoding: "utf8" },
    );
    if (extract.error) throw extract.error;
    if (extract.status !== 0) {
      throw new Error(extract.stderr.trim() || "tar extract failed for Antigravity pstack bundle");
    }

    const nativeManifest = {
      $schema: "https://antigravity.google/schemas/v1/plugin.json",
      name: "pstack",
      displayName: "pstack",
      version: lock.version,
      description: upstreamManifest.description,
      logo: "assets/logo.png",
      author: {
        name: upstreamManifest.author.name,
      },
      homepage: upstreamManifest.homepage,
      repository: upstreamManifest.repository,
      license: upstreamManifest.license,
      keywords: upstreamManifest.keywords,
    };
    writeFileSync(
      join(stagingBundle, "plugin.json"),
      `${JSON.stringify(nativeManifest, null, 2)}\n`,
      { mode: 0o644 },
    );
    validateBundle(stagingBundle, lock);

    if (lstatIfPresent(dest)) {
      previousBundle = join(stagingRoot, "previous");
      renameSync(dest, previousBundle);
    }
    try {
      renameSync(stagingBundle, dest);
    } catch (error) {
      if (previousBundle && existsSync(previousBundle) && !lstatIfPresent(dest)) {
        renameSync(previousBundle, dest);
      }
      throw error;
    }

    linkPluginSymlink(antigravityPluginsDir, dest);
    for (const profileDir of listT3ProfileDirs(t3ProfilesDir)) {
      t3Plugin(profileDir, lock.version, true);
      t3Mentions(profileDir, true);
    }
  } finally {
    rmSync(stagingRoot, { recursive: true, force: true });
  }
}

function checkSetup(lock) {
  validateBundle(dest, lock);
  assertSymlinkTarget(join(antigravityPluginsDir, "pstack"), dest);
  for (const profileDir of listT3ProfileDirs(t3ProfilesDir)) {
    t3Plugin(profileDir, lock.version, false);
    t3Mentions(profileDir, false);
  }
}

const lock = readPstackLock(lockPath);
if (checkOnly) {
  checkSetup(lock);
  console.log(`ok: Antigravity pstack ${lock.version} (${lock.revision.slice(0, 12)}) is valid and linked`);
} else {
  syncBundle(lock);
  checkSetup(lock);
  console.log(`ok: synced Antigravity pstack ${lock.version} into ${dest}`);
}
