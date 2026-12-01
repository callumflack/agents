#!/usr/bin/env bash
# Job: verify the canonical global instruction adapters are current.
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/.." && pwd)"
agents_home="${AGENTS_HOME:-$HOME/.agents}"
payload_dir="$repo_root/.agents"
codex_agents_file="${CODEX_AGENTS_FILE:-$HOME/.codex/AGENTS.md}"
claude_agents_file="${CLAUDE_AGENTS_FILE:-$HOME/.claude/CLAUDE.md}"
claude_pstack_rule="${CLAUDE_PSTACK_RULE:-$HOME/.claude/rules/pstack-models.md}"
pi_agents_file="${PI_AGENTS_FILE:-$HOME/.pi/agent/AGENTS.md}"
cursor_agents_rule="${CURSOR_AGENTS_RULE:-$HOME/.cursor/rules/callum-agents.mdc}"

fail() {
  echo "error: $1" >&2
  exit 1
}

[ -L "$agents_home" ] || fail "canonical agents home is not a symlink: $agents_home"
[ "$(readlink "$agents_home")" = "$payload_dir" ] || fail "wrong canonical agents home target: $agents_home"

for adapter in "$codex_agents_file" "$claude_agents_file" "$pi_agents_file"; do
  [ -L "$adapter" ] || fail "instruction adapter is not a symlink: $adapter"
  [ "$(readlink "$adapter")" = "$agents_home/AGENTS.md" ] || fail "wrong instruction adapter target: $adapter"
done

[ -L "$claude_pstack_rule" ] || fail "Claude Pstack model policy is not a symlink: $claude_pstack_rule"
[ "$(readlink "$claude_pstack_rule")" = "$agents_home/rules/pstack-models.md" ] || fail "wrong Claude Pstack model policy target: $claude_pstack_rule"
[ -f "$claude_pstack_rule" ] || fail "missing Claude Pstack model policy: $claude_pstack_rule"

[ -f "$agents_home/rules/intent-models.md" ] || fail "missing Intent model preferences: $agents_home/rules/intent-models.md"

[ -f "$cursor_agents_rule" ] || fail "missing generated Cursor rule: $cursor_agents_rule"
expected_cursor_rule() {
  printf '%s\n' '---'
  printf '%s\n' 'description: Callum global agent instructions (from ~/.agents/AGENTS.md)'
  printf '%s\n' 'alwaysApply: true'
  printf '%s\n' '---'
  printf '\n'
  cat "$agents_home/AGENTS.md"
}

cmp -s <(expected_cursor_rule) "$cursor_agents_rule" || fail "stale generated Cursor rule: $cursor_agents_rule"

# Check required global guidance and skills through the runtime instruction paths.
node - "$agents_home/AGENTS.md" "$agents_home" <<'NODE'
const { readFileSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const [instructions, home] = process.argv.slice(2);
const companion = join(home, "references", "project-work.md");
if (!existsSync(companion)) {
  console.error(`error: missing required global reference: ${companion}`);
  process.exit(1);
}
for (const source of [instructions, companion]) {
  const pointers = readFileSync(source, "utf8").matchAll(/~\/\.agents\/skills\/([^`\s]+\/SKILL\.md)/g);
  for (const [, relative] of pointers) {
    const path = join(home, "skills", relative);
    if (!existsSync(path)) {
      console.error(`error: required global skill is missing: ${path}`);
      process.exitCode = 1;
    }
  }
}
NODE

echo "ok: Codex, Claude, Cursor, and Pi use the current global instructions"
