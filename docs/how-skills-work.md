# How my skill system works

One-page guide to how authored skills, external skills, plugins, the cold shelf, and Notion fit together—read it directly or tell any chat: `read ~/Repos/callumflack/agents/docs/how-skills-work.md and explain my skill setup`.

## The four buckets

*(Run `mise run skills:inventory -- --summary` for live counts.)*

1. **Authored & verbatim imports (`~/Repos/callumflack/skills`, 42 skills):** 35 Callum-authored skills plus 7 verbatim upstream imports (6 Sutter Hill `intent-*` specialists with `model` and `codingAgent` stripped so they inherit the active chat model, plus Steve Ruiz's `product-description`). Linked into `~/.agents/skills/` and fanned out to Claude Code, Codex, Cursor, Pi, and Antigravity via `skills/scripts/link-skills.sh`.
2. **External skills (`176` locked in `.agents/.skill-lock.json` + `6` unrecorded local):** Upstream bodies are never hand-edited (`mise run skills:check` verifies exact Git tree SHAs). Nine carry tracked patches in `.agents/skill-patches/` (`2password`, `test-audit`, `plannotator-compound`, `plannotator-setup-goal`, `plannotator-visual-explainer`, `retro`, `review-and-ship`, `show-me`, `software-factory`). Split between **Active Global** (`~/.agents/skills/`: `52` locked + `5` local) and **Cold Shelf** (`~/.agents/shelf/`: `124` locked + `1` local across 5 packs).
3. **Provider plugins (`.agents/plugins/*.lock.json`, 2 plugins):** `pstack@personal` (`59` skills in Claude Code, Codex, and Antigravity—`58` slash-only on Antigravity including `pstack:bro`, with bare `tdd`/`teach` kept owned by `mattpocock/skills`) and `stately@stately` (Codex plugin and MCP). Managed natively by each provider's plugin system and kept out of `~/.agents/skills/`.
4. **Iced & retired (`.agents/.skill-discovery.json`):** Kept off disk (`0` tokens) and blocked from silent reinstall: `16` Iced (`t3dotgg/tstack` ×9, `openclaw/agent-skills` ×7—`autoreview` is kept solo in Active Global) and `35` Retired (Warp ×27, `ast-grep` ×2, `i-have-adhd`, `karpathy-guidelines`, 4 old Pocock skills).

## Auto-load vs. slash-only vs. cold shelf

Full `SKILL.md` bodies never preload at startup; harnesses inject only a 1-line `name + path + description` index for auto-enabled global skills so plain-English prompts can route to them.

- **Active Global (`99` skills in `~/.agents/skills/`):** Always appear in `/` and `$` autocomplete everywhere. **54 Auto** (`25` authored/verbatim, `24` external, `5` local) load into the 1-line index, staying comfortably under Claude Code's 16 KB cap and Antigravity's 40 KB cap. **45 Slash-only** (`17` authored + `28` Matt Pocock) set `disable-model-invocation: true` so they cost **0 prompt tokens** in Claude, Antigravity, and Cursor; the `17` authored ones also set `policy.allow_implicit_invocation: false` in `agents/openai.yaml` so Codex excludes them from auto-invocation too.
- **Cold Shelf (`125` skills in `~/.agents/shelf/` across 5 packs):** Packs (`cloudflare`, `frontend-ui`, `cursor-team-kit`, `agent-infra`, `rare-setup`) live outside `~/.agents/skills/`, so Cursor, Codex, OpenCode, Claude, Pi, and Antigravity never scan them globally (**0 global tokens**).

## Using the cold shelf

- **Search and load on demand in any chat:** Run `/skill-shelf <query>`, or ask `node ~/.agents/skills/skill-shelf/scripts/shelf.mjs search <query>` (or `list`), then read the returned `~/.agents/shelf/<skill>/SKILL.md` for that task.
- **Mount locally inside one repository:** Run `node ~/.agents/skills/skill-shelf/scripts/shelf.mjs mount <skill-or-pack> --repo <path> --local`. This symlinks the skills into `<repo>/.agents/skills/` and appends them to `.git/info/exclude` so `/` and `$` autocomplete work inside that repo without dirtying Git.
- **Unmount from a repository:** Run `node ~/.agents/skills/skill-shelf/scripts/shelf.mjs unmount <skill-or-pack> --repo <path>` to remove shelf symlinks and clean `.git/info/exclude` while preserving non-shelf entries.
- **Promote a skill back to Active Global:** Remove its name from `.agents/.skill-shelf.json`, move `~/.agents/shelf/<name>` to `~/.agents/skills/<name>`, then run `~/Repos/callumflack/skills/scripts/link-skills.sh` and `mise run skills:check`.

## Disk vs. Notion ownership

Disk, the three JSON manifests (`.skill-lock.json`, `.skill-shelf.json`, `.skill-discovery.json`), and `.agents/plugins/*.lock.json` own machine state; the Notion [SKILLS](https://app.notion.com/p/429c1b8a6eed80fe9c71ea062e16d85b) database (`collection://429c1b8a-6eed-809a-b165-000b886c1a17`) owns your judgment and triage queue, reconciled on demand via `mise run skills:inventory` (run Notion writes directly in a Claude Code thread, or delegate/hand off to `claudeAgent` when starting from Antigravity).

- **Disk owns:** `Skill`, `Tier` (`Active Global`, `Cold Shelf`, `Iced`, `Plugin`—retired skills are trashed from rows and recorded in the DB description's `"Earlier retirements"` list), `Trigger`, `Group / Pack`, `Owner / Source`, `Adapted`, `Reinstall / Mount command`, and `referencedInAgentsMd`.
- **Notion owns:** `Status`, `Fave/Must`, and each database row's **page body** (which holds the skill description plus any manual notes; sync never overwrites `Status`, `Fave/Must`, or custom notes, and only swaps a matching generated description snippet).

## Commands you actually run

```sh
~/Repos/callumflack/skills/scripts/link-skills.sh        # Fan ~/.agents/skills out to all 5 runtimes
mise run bootstrap                                        # Link ~/.agents and global AGENTS.md adapters
mise run runtime:check                                    # Verify instruction adapters across 5 runtimes
mise run skills:check                                     # Verify lockfile, shelf manifest, and tree hashes
mise run plugin:pstack:antigravity                        # Rebuild & link skills-only Antigravity Pstack plugin
mise run plugin:pstack:check                              # Verify Codex + Antigravity Pstack bundles & links
mise run skills:inventory                                 # Emit live JSON snapshot for Notion diffing
node ~/.agents/skills/skill-shelf/scripts/shelf.mjs list  # Browse cold-shelf packs and counts
```

For the 1 December baseline snapshot see [skill inventory](skill-inventory.md); for the overflow incident and design rules see [2026-12-01 skill budget report](2026-12-01-skill-budget-report.md).
