// Emit a deterministic JSON snapshot of active, cold-shelf, iced, retired, and plugin skills from disk.
import { existsSync, lstatSync, readdirSync, readFileSync, readlinkSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const agentsDir = resolve(process.env.AGENTS_DIR || join(root, ".agents"));
const skillsRepo = resolve(process.env.SKILLS_REPO || join(homedir(), "Repos", "callumflack", "skills"));
const summaryOnly = process.argv.includes("--summary");

if (process.argv.slice(2).some((arg) => arg !== "--summary")) {
  throw new Error("usage: export-skill-inventory.js [--summary]");
}

function readJsonIfPresent(filePath, fallback) {
  return existsSync(filePath) ? JSON.parse(readFileSync(filePath, "utf8")) : fallback;
}

function parseFrontmatter(content, fallbackName) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { name: fallbackName, description: "", slashOnly: false };
  const fm = match[1];
  const name = (fm.match(/^name:\s*["']?([^"'\r\n]+)["']?/m)?.[1] ?? fallbackName).trim();
  const slashOnly = /^disable-model-invocation:\s*true$/m.test(fm);
  const descMatch = fm.match(/^description:\s*(?:[>|]-?\s*\r?\n)?([\s\S]*?)(?:\r?\n[a-zA-Z_-]+:|$)/m);
  const description = (descMatch?.[1] ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^["']|["']$/g, "");
  return { name, description, slashOnly };
}

function readAgentsText() {
  let text = "";
  for (const rel of ["AGENTS.md", join("references", "project-work.md")]) {
    const p = join(agentsDir, rel);
    if (existsSync(p)) text += "\n" + readFileSync(p, "utf8");
  }
  return text;
}

function authoredGroupsMap() {
  const map = new Map();
  const cfg = readJsonIfPresent(join(skillsRepo, "skills.sh.json"), null);
  for (const group of cfg?.groupings ?? []) {
    for (const skill of group.skills ?? []) map.set(skill, group.title);
  }
  return map;
}

function githubSourceUrl(source, subpath) {
  if (!source || !source.includes("/")) return "";
  const clean = source.replace(/\.git$/, "");
  const base = clean.startsWith("https://github.com/") ? clean : `https://github.com/${clean}`;
  return subpath ? `${base}/tree/main/${subpath}` : base;
}

const LOCAL_CLI_SOURCES = {
  plannotator: {
    sourceUrl: "https://github.com/backnotprop/plannotator",
    command: "npx skills add backnotprop/plannotator --skill plannotator -g",
  },
  "plannotator-annotate": {
    sourceUrl: "https://github.com/backnotprop/plannotator",
    command: "npx skills add backnotprop/plannotator --skill plannotator-annotate -g",
  },
  "plannotator-last": {
    sourceUrl: "https://github.com/backnotprop/plannotator",
    command: "npx skills add backnotprop/plannotator --skill plannotator-last -g",
  },
  "plannotator-review": {
    sourceUrl: "https://github.com/backnotprop/plannotator",
    command: "npx skills add backnotprop/plannotator --skill plannotator-review -g",
  },
  rex: {
    sourceUrl: "",
    command: "rex skill setup",
  },
};

const lock = readJsonIfPresent(join(agentsDir, ".skill-lock.json"), { skills: {} }).skills ?? {};
const shelfManifest = readJsonIfPresent(join(agentsDir, ".skill-shelf.json"), { packs: {} }).packs ?? {};
const discovery = readJsonIfPresent(join(agentsDir, ".skill-discovery.json"), { retiredSkills: {} });
const retiredSkills = discovery.retiredSkills ?? {};
const agentsText = readAgentsText();
const authoredGroups = authoredGroupsMap();

const packBySkill = new Map();
for (const [packName, pack] of Object.entries(shelfManifest)) {
  for (const skill of pack.skills ?? []) packBySkill.set(skill, packName);
}

const referenced = (name) =>
  agentsText.includes(`/skills/${name}/SKILL.md`) || agentsText.includes(`\`${name}\``);

const records = [];
const activeDir = join(agentsDir, "skills");
if (existsSync(activeDir)) {
  for (const entry of readdirSync(activeDir).sort()) {
    if (entry.startsWith(".")) continue;
    const dirPath = join(activeDir, entry);
    const skillMd = join(dirPath, "SKILL.md");
    if (!existsSync(skillMd)) continue;
    const isSymlink = lstatSync(dirPath).isSymbolicLink();
    const linkTarget = isSymlink ? resolve(dirname(dirPath), readlinkSync(dirPath)) : "";
    const isAuthored = isSymlink && linkTarget.startsWith(skillsRepo + "/");
    const lockEntry = lock[entry];
    const { description, slashOnly } = parseFrontmatter(readFileSync(skillMd, "utf8"), entry);
    const owner = isAuthored
      ? "callumflack/skills"
      : (lockEntry?.source ?? "Local (unrecorded)");
    const group = isAuthored
      ? (authoredGroups.get(entry) ?? "Authored")
      : (lockEntry?.source ?? "Local");
    const localMeta = LOCAL_CLI_SOURCES[entry];
    const sourceUrl = isAuthored
      ? `https://github.com/callumflack/skills/tree/main/${entry}`
      : lockEntry?.source
        ? (lockEntry.sourceUrl || githubSourceUrl(lockEntry.source)).replace(/\.git$/, "")
        : (localMeta?.sourceUrl ?? "");
    const command = isAuthored
      ? `npx skills@latest add callumflack/skills --skill ${entry}`
      : lockEntry?.source
        ? `npx skills add ${lockEntry.source} --skill ${entry} -g`
        : (localMeta?.command ?? `~/.agents/skills/${entry}`);
    records.push({
      name: entry,
      tier: "Active Global",
      trigger: slashOnly ? "Slash-only" : "Auto",
      group,
      owner,
      adapted: Boolean(lockEntry?.adaptation),
      referencedInAgentsMd: referenced(entry),
      description,
      sourceUrl,
      command,
    });
  }
}

const shelfDir = join(agentsDir, "shelf");
if (existsSync(shelfDir)) {
  for (const entry of readdirSync(shelfDir).sort()) {
    if (entry.startsWith(".")) continue;
    const skillMd = join(shelfDir, entry, "SKILL.md");
    if (!existsSync(skillMd)) continue;
    const lockEntry = lock[entry];
    const pack = packBySkill.get(entry) ?? "unpacked";
    const { description } = parseFrontmatter(readFileSync(skillMd, "utf8"), entry);
    records.push({
      name: entry,
      tier: "Cold Shelf",
      trigger: "On-demand (Shelf)",
      group: pack,
      owner: lockEntry?.source ?? "Local (unrecorded)",
      adapted: Boolean(lockEntry?.adaptation),
      referencedInAgentsMd: referenced(entry),
      description,
      sourceUrl: lockEntry?.source
        ? (lockEntry.sourceUrl || githubSourceUrl(lockEntry.source)).replace(/\.git$/, "")
        : "",
      command: lockEntry?.source
        ? `npx skills add ${lockEntry.source} --skill ${entry} -g`
        : `mv ~/.agents/shelf/${entry} ~/.agents/skills/${entry}`,
    });
  }
}

for (const [name, info] of Object.entries(retiredSkills).sort(([a], [b]) => a.localeCompare(b))) {
  const isIced = /\biced\b/i.test(info.reason ?? "");
  records.push({
    name,
    tier: isIced ? "Iced" : "Retired",
    trigger: "Not installed",
    group: info.source ?? "Unknown",
    owner: info.source ?? "Unknown",
    adapted: false,
    referencedInAgentsMd: referenced(name),
    description: info.reason ?? "",
    sourceUrl: githubSourceUrl(info.source),
    command: info.source ? `npx skills add ${info.source} --skill ${name} -g` : "",
  });
}

const HOST_LABELS = {
  cursor: "Cursor",
  codex: "Codex",
  claude: "Claude Code",
  antigravity: "Antigravity",
};

function expandHome(rawPath) {
  return typeof rawPath === "string" && rawPath.startsWith("~/")
    ? join(homedir(), rawPath.slice(2))
    : rawPath;
}

function countPluginSkills(install = {}) {
  const candidates = [
    install.antigravity?.artifactPath,
    install.codex?.runtimePath,
    install.claude?.marketplace?.sourcePath,
  ]
    .filter(Boolean)
    .map(expandHome);

  for (const basePath of candidates) {
    const skillsDir = join(basePath, "skills");
    if (!existsSync(skillsDir)) continue;
    let count = 0;
    for (const entry of readdirSync(skillsDir)) {
      if (entry.startsWith(".")) continue;
      if (existsSync(join(skillsDir, entry, "SKILL.md"))) count += 1;
    }
    if (count > 0) return count;
  }
  return 0;
}

const pluginsDir = join(agentsDir, "plugins");
if (existsSync(pluginsDir)) {
  for (const file of readdirSync(pluginsDir).filter((f) => f.endsWith(".lock.json")).sort()) {
    const pluginName = file.slice(0, -".lock.json".length);
    const data = readJsonIfPresent(join(pluginsDir, file), {});
    const install = data.install ?? {};
    const marketplace =
      (typeof install.codex?.marketplace === "string"
        ? install.codex.marketplace
        : install.codex?.marketplace?.name) ??
      (typeof install.claude?.marketplace === "string"
        ? install.claude.marketplace
        : install.claude?.marketplace?.name) ??
      "personal";
    const fullName = `${pluginName}@${marketplace}`;
    const owner =
      typeof data.repository === "string"
        ? data.repository.replace(/^https?:\/\/github\.com\//, "").replace(/\.git$/, "")
        : (data.upstream ?? data.source ?? "Plugin");
    const adapted = Boolean(
      data.hostAdaptations ||
        data.adaptations ||
        Object.values(install).some(
          (entry) => Array.isArray(entry?.adaptation) && entry.adaptation.length > 0,
        ),
    );
    const hosts = Object.keys(install)
      .map((key) => HOST_LABELS[key])
      .filter(Boolean);
    const skillCount = countPluginSkills(install);
    const versionSuffix = data.version ? ` v${data.version}` : "";
    const hostSuffix = hosts.length ? ` in ${hosts.join(", ")}` : "";
    const skillLabel = skillCount === 1 ? "skill" : "skills";
    const description =
      data.description ??
      (skillCount > 0
        ? `${skillCount} plugin-owned ${skillLabel}${hostSuffix} (${fullName}${versionSuffix}).`
        : `Plugin-owned ${pluginName} bundle${hostSuffix} (${fullName}${versionSuffix}).`);
    const sourceUrl =
      typeof data.repository === "string"
        ? `${data.repository.replace(/\.git$/, "")}${data.subpath ? `/tree/main/${data.subpath}` : ""}`
        : githubSourceUrl(owner);
    const command =
      pluginName === "pstack"
        ? "mise run plugin:pstack:sync && mise run plugin:pstack:antigravity"
        : typeof install.cursor === "string"
          ? install.cursor
          : typeof install.codex?.marketplace === "string"
            ? `Codex marketplace: ${install.codex.marketplace} (${data.repository ?? owner})`
            : "";
    records.push({
      name: fullName,
      tier: "Plugin",
      trigger: "Plugin",
      group: "Plugins",
      owner,
      adapted,
      referencedInAgentsMd: false,
      description,
      sourceUrl,
      command,
    });
  }
}

records.sort((a, b) => a.tier.localeCompare(b.tier) || a.name.localeCompare(b.name));

const counts = {
  activeGlobal: records.filter((r) => r.tier === "Active Global").length,
  activeAuto: records.filter((r) => r.tier === "Active Global" && r.trigger === "Auto").length,
  activeSlashOnly: records.filter((r) => r.tier === "Active Global" && r.trigger === "Slash-only").length,
  coldShelf: records.filter((r) => r.tier === "Cold Shelf").length,
  iced: records.filter((r) => r.tier === "Iced").length,
  retired: records.filter((r) => r.tier === "Retired").length,
  plugins: records.filter((r) => r.tier === "Plugin").length,
};

if (summaryOnly) {
  console.log(JSON.stringify(counts, null, 2));
} else {
  console.log(JSON.stringify({ generatedAt: new Date().toISOString(), counts, skills: records }, null, 2));
}
