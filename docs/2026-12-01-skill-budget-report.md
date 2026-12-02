# 2026-12-01 skill budget report

Post-mortem and design record for how 243 global skills silently broke auto-triggering across harnesses, what we changed, and what to watch going forward. For the live skill list, see [skill inventory](skill-inventory.md).

## What went wrong

1. **Unbounded global installs overflowed skill-index budgets.** Harnesses do not preload full `SKILL.md` bodies, but they do inject a 1-line index (`name` + path + `description`) for every auto-enabled global skill on every turn. With 243 skills installed globally (196 auto-enabled, 47 `disable-model-invocation: true`), that index reached **50,529 chars (~12.6k tokens)** in Claude Code and **81,818 chars (~20.5k tokens)** in Antigravity (where T3's profile path adds ~135 chars per line).
2. **Shortest-first packing silently evicted Callum's own skills.** Antigravity caps `<skills>` at ~40k chars and packs shorter descriptions first to maximize count. Short generic external entries (`k2`, `flagship`, `turnstile-spin`, `scaffold-exercises`, `create-plugin-scaffold`) filled the cap and pushed **62 longer-description skills** into a name-only overflow footer—including **12 of Callum's own authored skills** (`ui-grammar`, `react-feature-composition`, `react-build-lens`, `codebase-design-axes`, `product-description`, `learning-save`, `capture-learning`, `friction-inquiry`, `interrogate-idiom`, `pstack-codex`, `ralph-iteration`, `intent-setup`). Claude Code's 2% context fallback (~16k chars on 200k models) was exceeded by more than 3×.
3. **Whole-pack installs created dead weight.** Installing full vendor repositories (`cloudflare/skills` ×24, `cursor/plugins` ×30, `emilkowalski/skills` ×19, `jakubkrehel/skills` ×18, `t3dotgg/tstack` ×9, `openclaw/agent-skills` ×8) exposed niche and untried skills in every unrelated repository. Only individual skills from some packs were actually used (for example `autoreview` from `openclaw/agent-skills`, `test-audit` from `openclaw/openclaw`, `react-doctor` from `millionco/react-doctor`, and `shadcn` from `shadcn-ui/ui`).
4. **Fragmented per-harness fixes do not scale.** Attempting to work around model preferences with per-harness rule files (`~/.claude/rules/intent-models.md`, `~/.cursor/rules/intent-models.mdc`) broke parity with Codex and Antigravity; attempting to edit external skills with `disable-model-invocation: true` would violate upstream lock integrity (`mise run skills:check`).
5. **Cold skills cannot live inside `~/.agents/skills/`.** Cursor, Codex, and OpenCode scan `~/.agents/skills/` directly even without runtime symlinks, so simply skipping symlink fan-out would not hide cold skills from those harnesses.

## What we changed (without editing any external skill file)

- **Added `~/.gemini/config/skills` and `~/.gemini/AGENTS.md`** to `skills` and `agents` so Antigravity and T3 Code's Antigravity provider match Claude, Codex, Cursor, and Pi.
- **Kept `intent-*` model-free with one lookup skill:** Renamed `setup-intent` → `intent-setup` (`<namespace>-setup` convention), deleted `~/.claude/rules/intent-models.md`, and turned `intent-setup` into a plain preferred-model table with no generated rule files.
- **Iced 16 untried/unused skills:** Uninstalled `t3dotgg/tstack` (9) and 7 unused `openclaw/agent-skills`, reinstating `autoreview` solo (`openclaw/agent-skills` is per-skill locked, not all-or-nothing) and keeping `test-audit` (`openclaw/openclaw`). Recorded the 16 in `.agents/.skill-discovery.json` `retiredSkills` so discovery will not reinstall them.
- **Built a verified Cold Shelf (`~/.agents/shelf/`):** Tracked 128 domain/reference skills across 6 packs in `.agents/.skill-shelf.json`, updated `install-skills-from-lock.js`, `check-skill-manifest.js`, and `setup.js` so `mise run skills:check` verifies exact tree hashes across both active (`53`) and shelved (`124`) locked external skills, and created `skill-shelf` (`list`, `search`, `mount --local`, `unmount`) to pull any shelved skill on demand or mount a pack into one repo.
- **Marked 17 slash-only authored skills:** Added `disable-model-invocation: true` plus `agents/openai.yaml` (`policy.allow_implicit_invocation: false`) to explicit-only Callum-authored skills so they remain in `/` and `$` at zero prompt cost.

## Measured result

| Metric | Before | After |
| --- | ---: | ---: |
| Global skills in `~/.agents/skills/` | 243 | 100 |
| Auto-enabled global skills | 196 | 55 |
| Slash-only global skills (`disable-model-invocation: true`) | 47 | 45 |
| Claude `name + description` index | 50,529 chars (~12.6k tok) | 13,750 chars (~3.4k tok) |
| Antigravity `<skills>` index | 81,818 chars (~20.5k tok, 62 evicted) | 22,517 chars (~5.6k tok, **0 evicted**) |
| Cold shelf (`~/.agents/shelf/`) | 0 | 128 skills (0 global tokens) |
| Iced / uninstalled | 0 | 16 skills |

## Rules to avoid repeating this

1. **Install single skills, not whole vendor repos** (`npx skills add owner/repo --skill <name> -g`), unless every skill in the pack is genuinely cross-repo.
2. **Default niche/stack packs to `~/.agents/shelf/`** (`.agents/.skill-shelf.json`) and mount them per repo with `shelf.mjs mount <pack> --repo <path> --local`, instead of putting Cloudflare, Swift, Expo, or animation skills in global context.
3. **Mark explicit-only authored skills** with both `disable-model-invocation: true` in `SKILL.md` and `policy.allow_implicit_invocation: false` in `agents/openai.yaml`.
4. **Keep auto-trigger descriptions tight (≤ ~200 chars)** and watch total global auto-enabled skills so Claude's index stays under 16k chars and Antigravity's stays under 40k chars.
5. **Ice untried packs explicitly** in `.agents/.skill-discovery.json` and the inventory rather than letting unexercised skills silently burn context every turn.
