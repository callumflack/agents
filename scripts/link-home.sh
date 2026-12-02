#!/usr/bin/env bash
# Job: link the canonical .agents payload and runtime instruction adapters.
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/.." && pwd)"
agents_home="${AGENTS_HOME:-$HOME/.agents}"
payload_dir="$repo_root/.agents"
codex_agents_file="${CODEX_AGENTS_FILE:-$HOME/.codex/AGENTS.md}"
claude_agents_file="${CLAUDE_AGENTS_FILE:-$HOME/.claude/CLAUDE.md}"
claude_pstack_rule="${CLAUDE_PSTACK_RULE:-$HOME/.claude/rules/pstack-models.md}"
pi_agents_file="${PI_AGENTS_FILE:-$HOME/.pi/agent/AGENTS.md}"
antigravity_agents_file="${ANTIGRAVITY_AGENTS_FILE:-$HOME/.gemini/AGENTS.md}"
cursor_agents_rule="${CURSOR_AGENTS_RULE:-$HOME/.cursor/rules/callum-agents.mdc}"
personal_pstack_plugin="${PSTACK_CODEX_PLUGIN:-$HOME/plugins/pstack}"

if [ ! -d "$payload_dir" ]; then
  echo "error: expected agents payload at: $payload_dir" >&2
  exit 1
fi

# Preserve a separately owned Claude model policy before changing any links.
if [ -e "$claude_pstack_rule" ] || [ -L "$claude_pstack_rule" ]; then
  if [ ! -L "$claude_pstack_rule" ] || [ "$(readlink "$claude_pstack_rule")" != "$agents_home/rules/pstack-models.md" ]; then
    echo "error: preserving existing Claude Pstack model policy: $claude_pstack_rule" >&2
    exit 1
  fi
fi

if [ -e "$agents_home" ] && [ ! -L "$agents_home" ]; then
  backup_path="${agents_home}.backup.$(date +%Y%m%d%H%M%S)"
  mv "$agents_home" "$backup_path"
  echo "moved existing canonical home to backup: $backup_path"
fi

ln -sfn "$payload_dir" "$agents_home"
echo "linked: $agents_home -> $payload_dir"

link_instruction_adapter() {
  local target_path="$1"
  local source_path="${2:-$agents_home/AGENTS.md}"
  local target_dir
  local backup_path

  target_dir="$(dirname "$target_path")"
  mkdir -p "$target_dir"

  if [ -d "$target_path" ] && [ ! -L "$target_path" ]; then
    echo "error: instruction adapter target is a directory: $target_path" >&2
    return 1
  fi

  if [ -e "$target_path" ] && [ ! -L "$target_path" ]; then
    backup_path="${target_path}.backup.$(date +%Y%m%d%H%M%S)"
    mv "$target_path" "$backup_path"
    echo "moved existing instruction file to backup: $backup_path"
  fi

  ln -sfn "$source_path" "$target_path"
  echo "linked: $target_path -> $source_path"
}

link_instruction_adapter "$codex_agents_file"
link_instruction_adapter "$claude_agents_file"
link_instruction_adapter "$claude_pstack_rule" "$agents_home/rules/pstack-models.md"
link_instruction_adapter "$pi_agents_file"
link_instruction_adapter "$antigravity_agents_file"

# Cursor does not load ~/.agents/AGENTS.md. It injects ~/.cursor/rules/*.mdc
# with alwaysApply: true. Keep this generated; edit .agents/AGENTS.md then re-run.
cursor_rule_dir="$(dirname "$cursor_agents_rule")"
mkdir -p "$cursor_rule_dir"
{
  printf '%s\n' '---'
  printf '%s\n' 'description: Callum global agent instructions (from ~/.agents/AGENTS.md)'
  printf '%s\n' 'alwaysApply: true'
  printf '%s\n' '---'
  printf '\n'
  cat "$agents_home/AGENTS.md"
} >"$cursor_agents_rule"
echo "wrote: $cursor_agents_rule <- $agents_home/AGENTS.md"

mkdir -p "$(dirname "$personal_pstack_plugin")"
node "$repo_root/scripts/sync-pstack-plugin.js" --locked
if [ -e "$personal_pstack_plugin" ] && [ ! -L "$personal_pstack_plugin" ]; then
  echo "error: personal pstack plugin target already exists: $personal_pstack_plugin" >&2
  exit 1
fi
ln -sfn "$repo_root/plugins/pstack" "$personal_pstack_plugin"
echo "linked: $personal_pstack_plugin -> $repo_root/plugins/pstack"
