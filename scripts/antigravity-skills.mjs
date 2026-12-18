// T3 follows config/skills.json. Same-name config/skills links shadow it
// and Antigravity ACP denies read_file through those links.
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  readlinkSync,
  realpathSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";

const mode = process.argv[2] ?? "--apply";
if (!["--apply", "--check", "--preflight"].includes(mode))
  throw Error("Expected --apply, --preflight or --check");
const home = homedir();
const registry = join(home, ".agents/skills");
const root = realpathSync(registry);
const authored = join(home, "Repos/callumflack/skills");
const config = join(home, ".gemini/config");
const manifest = join(config, "skills.json");
const links = join(config, "skills");
const stat = (p) => lstatSync(p, { throwIfNoEntry: false });
const locked = JSON.parse(
  readFileSync(join(home, ".agents/.skill-lock.json")),
).skills;
const previous = new Set();
const stale = [];
if (stat(links) && !stat(links).isDirectory())
  throw Error("Preserving conflicting " + links);
let before = "";
if (stat(manifest)) {
  if (!stat(manifest).isFile()) throw Error("Preserving non-file " + manifest);
  before = readFileSync(manifest, "utf8");
  const doc = JSON.parse(before);
  if (
    Object.keys(doc).length !== 1 ||
    !Array.isArray(doc.entries) ||
    !doc.entries.every(
      (e) =>
        Object.keys(e).length === 1 &&
        typeof e.path === "string" &&
        [root, authored].includes(dirname(e.path)),
    )
  ) {
    throw Error("Preserving custom manifest " + manifest);
  }
  for (const e of doc.entries) previous.add(e.path);
}
const managed = new Set();
for (const name of stat(links) ? readdirSync(links) : []) {
  const file = join(links, name);
  if (!stat(file).isSymbolicLink()) continue;
  const target = resolve(links, readlinkSync(file));
  if (target === join(registry, name) || target === join(root, name)) {
    managed.add(name);
    stale.push(file);
  }
}
const entries = [];
for (const name of readdirSync(registry).sort()) {
  const dir = join(registry, name);
  if (name.startsWith(".") || !existsSync(join(dir, "SKILL.md"))) continue;
  const source = realpathSync(dir);
  // Keep local opt-ins, without adding unrelated unregistered installations.
  if (
    name !== "hex" && // Hex updates its own installation outside the lock.
    !Object.hasOwn(locked, name) &&
    !managed.has(name) &&
    !previous.has(source) &&
    dirname(source) !== authored
  )
    continue;
  if (basename(source) !== name || ![root, authored].includes(dirname(source)))
    throw Error("Unexpected skill target " + source);
  if (!managed.has(name) && stat(join(links, name)))
    throw Error("Preserving conflicting skill " + join(links, name));
  entries.push({ path: source });
}
const after = JSON.stringify({ entries }, null, 2) + "\n";
if (mode === "--check" && (before !== after || stale.length))
  throw Error("Stale Antigravity discovery. Run mise run repair:antigravity");
if (mode === "--apply") {
  mkdirSync(config, { recursive: true });
  if (before !== after) {
    const tmp = manifest + "." + process.pid;
    writeFileSync(tmp, after, { flag: "wx", mode: 0o600 });
    renameSync(tmp, manifest);
  }
  for (const file of stale) unlinkSync(file);
}
console.log(mode + ": " + entries.length + " Antigravity skill references");
