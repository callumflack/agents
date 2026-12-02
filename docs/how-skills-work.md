# How my skill system works

One-page plain-English guide to your skills—read it directly or tell any chat: `read ~/Repos/callumflack/agents/docs/how-skills-work.md and explain my skill setup`.

## The three states

There are only **three states** a skill can be in:

- **Auto** = AI can trigger it from plain English (costs context).
- **Slash-only** = you trigger it with `/` or `$` (costs zero context).
- **Shelved** = hidden in storage (not in `/`, costs zero context).

1. **Auto** (normal skill)
   - Shows up when you type `/` or `$`.
   - **AND** the AI is told the skill exists at the start of every chat, so you can just say *"fix this animation"* in plain English and the AI grabs it on its own.
   - **Cost:** uses a small chunk of context window on every chat (only its 1-line summary, never the full skill body). That’s what overflowed when you had 196 of them. Claude caps the Auto list at ~16 KB and Antigravity at ~40 KB.
2. **Slash-only**
   - Shows up when you type `/` or `$`.
   - The AI does **not** know it exists until you pick it yourself with `/` or `$`.
   - **Cost:** **zero** context window until you use it.
   - **Metadata line:** add `disable-model-invocation: true` to `SKILL.md` frontmatter (Codex also reads `policy.allow_implicit_invocation: false` in `agents/openai.yaml`).
3. **Shelved** (`~/.agents/shelf/`)
   - Parked in a storage folder.
   - Does **not** show up in `/` or `$`.
   - **Cost:** **zero** context window.

In short: **Auto** = AI can trigger it from plain English (costs context). **Slash-only** = you trigger it with `/` or `$` (costs zero context). **Shelved** = hidden in storage (not in `/`, costs zero context).

## How to move a skill between states

- **Shelf → Active (`/` and `$`):**
  - Remove its name from `.agents/.skill-shelf.json`
  - move `~/.agents/shelf/<name>` to `~/.agents/skills/<name>`
  - then run `~/Repos/callumflack/skills/scripts/link-skills.sh` and `mise run skills:check`.
- **Active → Shelf:**
  - Add its name to a pack in `.agents/.skill-shelf.json`
  - move `~/.agents/skills/<name>` to `~/.agents/shelf/<name>`
  - then re-run `link-skills.sh` and `mise run skills:check`.
- **Auto → Slash-only:**
  - For your own skills (`~/Repos/callumflack/skills`), add `disable-model-invocation: true` to `SKILL.md` and `policy.allow_implicit_invocation: false` to `agents/openai.yaml`.
  - For an external skill, add a tracked patch in `.agents/skill-patches/` so lock verification stays green.
- **Find a specialist skill on demand:**
  - Check [afg.callum.website/skills](https://afg.callum.website/skills/index.md) or [skills.sh](https://www.skills.sh/), then either install a single skill with `npx skills add owner/repo --skill <name> -g` or ask the agent to read the skill URL for that session.

## Where everything lives

*(Run `mise run skills:inventory -- --summary` for live counts.)*

- **Active Global (`105` skills in `~/.agents/skills/`):** Always available in `/` and `$` across Claude Code, Codex, Cursor, Pi, and Antigravity (`59` Auto + `46` Slash-only). Holds your `41` authored & verbatim skills (`34` Callum-authored + `6` `intent-*` + `product-description`) plus `64` external and local skills (`59` locked in `.agents/.skill-lock.json`, `5` local).
- **Cold Shelf (`118` skills in `~/.agents/shelf/` across 5 packs):** Quiet local storage folder intentionally kept parked on disk (`frontend-ui`, `cursor-team-kit`, `cloudflare`, `agent-infra`, `rare-setup`) and recorded in `.agents/.skill-shelf.json` (`117` locked + `1` local). Even though the `/shelf` slash skill was retired, keeping the folder makes re-activating any skill an instant local `mv` back to `~/.agents/skills/` at zero global context tokens and zero `/` clutter.
- **Provider plugins (`.agents/plugins/*.lock.json`, 2 plugins):** `pstack@personal` (`59` skills in Claude Code, Codex, and Antigravity—`58` Slash-only on Antigravity including `pstack:bro`, with bare `tdd`/`teach` kept owned by `mattpocock/skills`) and `stately@stately` (Codex plugin and MCP). Kept separate from `~/.agents/skills/`.
- **Iced & retired (`.agents/.skill-discovery.json`):** Kept off disk (`0` tokens) and blocked from silent reinstall (`16` iced, `35` retired). External skills across Active Global (`59`) and Cold Shelf (`117`) keep exact upstream hashes verified by `mise run skills:check` (`9` adapted via `.agents/skill-patches/`).

## Disk vs. Notion

Disk, the three JSON manifests (`.skill-lock.json`, `.skill-shelf.json`, `.skill-discovery.json`), and `.agents/plugins/*.lock.json` own machine state; the Notion [SKILLS](https://app.notion.com/p/429c1b8a6eed80fe9c71ea062e16d85b) database (`collection://429c1b8a-6eed-809a-b165-000b886c1a17`) owns your judgment and triage queue, reconciled on demand via `mise run skills:inventory` (run Notion writes in a Claude Code thread, or delegate to `claudeAgent` from Antigravity).

- **Disk owns:** `Skill`, `Tier` (`Active Global`, `Cold Shelf`, `Iced`, `Plugin`—retired skills are trashed from rows and recorded with their GitHub sources in the DB description’s `"Earlier retirements"` list), `Trigger`, `Owner / Source` (repo or author provenance), `Adapted`, `Source URL`, `Reinstall / Mount command` (populated across every tier), and `referencedInAgentsMd`.
- **Notion owns:** `Group` (functional skill type, e.g. `Frontend & UI`, `Cloud & Infra`), `Status`, `Fave/Must`, and each row’s **page body** (sync preserves `Status`, `Fave/Must`, and custom notes, swapping only a matching generated description snippet).

## Commands you actually run

```sh
~/Repos/callumflack/skills/scripts/link-skills.sh        # Fan ~/.agents/skills out to all 5 runtimes
mise run bootstrap                                        # Link ~/.agents and global AGENTS.md adapters
mise run runtime:check                                    # Verify instruction adapters across 5 runtimes
mise run skills:check                                     # Verify lockfile, shelf manifest, and tree hashes
mise run plugin:pstack:antigravity                        # Rebuild & link skills-only Antigravity Pstack plugin
mise run plugin:pstack:check                              # Verify Codex + Antigravity Pstack bundles & links
mise run skills:inventory                                 # Emit live JSON snapshot for Notion diffing
```

For the 1 December baseline snapshot see [skill inventory](skill-inventory.md); for the overflow incident and design rules see [2026-12-01 skill budget report](2026-12-01-skill-budget-report.md).
