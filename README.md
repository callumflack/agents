# Agents Pack

My Git-backed home for global Codex, Claude, Cursor, Pi, and Antigravity instructions, external skill install records, and the scripts that link them into each agent. Published as a reference, not a drop-in configuration.

## Purpose

- `.agents/AGENTS.md` owns global instructions for Codex, Claude, Cursor, Pi, and Antigravity
- `.agents/.skill-lock.json` records external skill installs
- `scripts/` owns bootstrap, reinstall, validation, and link repair

This repo is an install home. My authored skills live in [callumflack/skills](https://github.com/callumflack/skills). For a one-page overview of how authored skills, external patches, plugins, the cold shelf, and Notion sync fit together, read [How my skill system works](docs/how-skills-work.md).

## Bootstrap

Bootstrap requires Bash, Node.js 24.22.1 with `npx`, and [mise](https://mise.jdx.dev/).

Setup:

```sh
git clone https://github.com/callumflack/agents.git
cd agents
mise run bootstrap
```

To adapt the configuration, fork the repo and clone the fork instead. Replace `.agents/AGENTS.md` before running bootstrap.

Bootstrap creates these links:

- `~/.agents` to this checkout's `.agents` directory
- `~/.codex/AGENTS.md` to `~/.agents/AGENTS.md`
- `~/.claude/CLAUDE.md` to `~/.agents/AGENTS.md`
- `~/.pi/agent/AGENTS.md` to `~/.agents/AGENTS.md`
- `~/.gemini/AGENTS.md` to `~/.agents/AGENTS.md`
- `~/.cursor/rules/callum-agents.mdc` generated from `~/.agents/AGENTS.md` (`alwaysApply: true`; Cursor does not follow a symlink the way Codex/Claude do)

After bootstrap, verify that every adapter points at the canonical owner and that Cursor's generated copy is current:

```sh
mise run runtime:check
```

The script renames existing regular files or directories with a timestamped `.backup` suffix before linking. Set `AGENTS_HOME`, `CODEX_AGENTS_FILE`, `CLAUDE_AGENTS_FILE`, `PI_AGENTS_FILE`, `ANTIGRAVITY_AGENTS_FILE`, or `CURSOR_AGENTS_RULE` to override the default targets.

## Portable replica setup

On another Mac or a Linux devbox, install mise, Git, Bash and tar first; Linux also needs `flock` (util-linux). Clone this Agents repository at the same accepted revision as your other machines, then run:

```sh
mise trust
mise run setup
mise run setup:check
```

Mise supplies Node 24.22.1 and obtains the authored Skills checkout at the full commit recorded in `mise.toml`. Setup links instructions, rebuilds the locked Pstack artifact, restores exact external skill trees, runs the existing Skills linker and Pi adapter, and verifies content and links. Use `mise run setup`, not bare `mise bootstrap`, for the complete sequence and its preflight checks.

Skills is pinned to a published commit in `mise.toml`. Setup uses its existing linker and retains Agents’ Pi adapter as an idempotent compatibility step. Setup rejects dirty Agents or Skills checkouts (including staged and untracked work) and an existing `~/.agents` owned by another location before cloning, restoring or relinking anything. For a clean Skills checkout behind the pin, setup fetches the exact configured revision and requires the current commit to be its ancestor. It checks incoming skill names for registry and runtime conflicts, then fast-forwards the existing branch (or detached HEAD), without autostashing or overwriting ignored files. Ahead-of-pin or divergent commits stop setup and remain in place. Setup uses the standard home and lock paths; conflicting `AGENTS_HOME` or `SKILLS_LOCK` overrides are rejected. On the authoring Mac, keep using the existing bootstrap and Skills linker while editing; do not reset or stash your work to make replica setup pass. After publishing an accepted Skills change, deliberately advance the Skills `ref` in `[bootstrap.repos]` and apply the same Agents revision elsewhere.

The external lock's `skillFolderHash` is the upstream Git tree SHA, covering every file and executable mode. Accepted local variants have an `adaptation` record and a tracked patch in `.agents/skill-patches/`. Restoration fetches the upstream tree, verifies and applies its patch, checks the accepted result hash, and stages and verifies all missing skills before installation. It never rewrites the lock or substitutes latest. Existing matching skills are left alone. An offline preflight checks existing external files and executable modes before setup changes repositories or links; missing recorded skills are allowed and restored afterward. Differing directories, symlinks and runtime ownership conflicts stop setup. Leave conflicting entries in place while reviewing them: preserve accepted variants as tracked adaptation patches, or publish authored changes and deliberately advance the Skills pin. Do not delete, reset, stash or move local work aside merely to make setup pass. Unrelated registry and runtime entries remain untouched, so parity covers the managed skill set, not every provider-owned skill on a machine.

```sh
mise run skills:sources:check  # retrieve all recorded trees without installing
mise run skills:content:check # offline comparison of installed external content
```

Unadapted skill updates remain deliberate `npx skills` operations followed by inspection of the lock and content check. Adapted skills require review against their pinned upstream base; do not overwrite them through `npx skills`. Follow the maintenance procedure below. Commit/push the accepted records only when authorized, then reproduce that baseline on other machines. Setup does not choose newer versions, register provider plugins, copy credentials, or transport Homebase/KB content. Pstack still needs its recorded native registration and a fresh-session load check.

For an existing Mac, update Agents explicitly, then use the guarded setup command:

```sh
cd ~/Repos/callumflack/agents &&
git pull --ff-only &&
mise trust &&
mise run setup
```

Run these commands in order and stop if any fails. Agents updates stay explicit. Setup can fast-forward Skills to the recorded pin; it never creates merge commits, follows a newer upstream tip, or publishes either repository. A successful setup already performs the full verification; `mise run setup:check` repeats the checks without installation. Run setup with other writers to these repositories paused.

Local verification: [portable setup evidence](docs/portable-setup-verification.md). Run the restoration and setup-preservation regressions with `mise exec -- node --test scripts/install-skills-from-lock.test.js scripts/setup.test.js`.

### When setup stops on local skill changes

Leave the changes in place. A preservation error is a request to reconcile, not permission to reset, stash, delete, move aside or reinstall local skills to make setup pass. Run reconciliation on the Mac holding those changes, with other writers paused, and follow [Weekly skill maintenance](#weekly-skill-maintenance).

1. **Capture before changing anything.** Keep the setup error, inspect Git status and the index in Agents and Skills, and snapshot affected files, executable modes and symlink targets. Include ignored and untracked skill contents and separate runtime copies; Git diffs alone do not capture them. Preserve unrelated work and existing staged changes.
2. **Compare local and published versions.** Identify the owner of each difference and compare against the configured Skills pin or external skill's recorded upstream tree plus its existing adaptation. Keep accepted changes from both machines. Ask Callum when conflicting behavior needs a choice; do not silently prefer either machine.
3. **Reconcile authored skills in Skills.** Integrate accepted edits and local commits into the published Skills history. Keep authored skills out of the external lock. When publication is authorized, commit and push the scoped Skills changes first, then update the full Skills commit in Agents' `mise.toml`. Committing Skills alone is insufficient: setup still rejects a checkout ahead of its configured pin.
4. **Reconcile external skills in Agents.** Preserve accepted local variants as tracked patches in `.agents/skill-patches/` and corresponding `adaptation` records in `.agents/.skill-lock.json`. Retain upstream provenance and the reason for the adaptation; verify the resulting tree and patch digest. Never change a hash merely to suppress a mismatch. Capture separate `.codex/skills`, `.claude/skills`, `.cursor/skills`, `.pi/agent/skills` or `.gemini/config/skills` copies before relinking, and incorporate their accepted differences into the appropriate authored source or external adaptation. Resolve provider-owned collisions through the external-plugin guidance instead.
5. **Prove the combined baseline.** Run the maintenance checks, then exercise exact restoration, repeated `mise run setup` and `mise run setup:check` in a disposable home using the proposed committed baseline. Confirm the accepted contents, executable modes and all five runtime link sets. An authoring checkout with unrelated work should remain dirty; do not clear it to pass replica setup.
6. **Publish only the accepted scope when authorized.** Follow each repository's delivery rules, publish Skills before the Agents pin that references it, and leave unrelated changes out. On a clean replica, run `git pull --ff-only` in Agents followed by `mise run setup`. If another Mac has additional local variants, reconcile those before retrying there too.

## External skills

See the [external skills source audit and Field Guide refresh procedure](docs/external-skills.md), the [plain skill inventory](docs/skill-inventory.md), and the [2026-12-01 skill budget report](docs/2026-12-01-skill-budget-report.md).

Active global skills live in `~/.agents/skills/` and fan out to Codex, Claude Code, Cursor, Pi, and Antigravity. We intentionally keep `~/.agents/shelf/` parked as a quiet local storage folder for cold-shelf skills (recorded in `.agents/.skill-shelf.json`, verified alongside active skills by `mise run skills:check`, costing zero global context tokens and adding zero `/` clutter)—even though the `/shelf` slash skill itself was retired. Move any parked skill back to `~/.agents/skills/` and re-run `~/Repos/callumflack/skills/scripts/link-skills.sh` whenever you want it live again.

Do not install the Skills CLI globally. Invoke it through `npx` from `$HOME`:

```sh
cd "$HOME"
npx skills add owner/repo
```

From this repo, run `npx skills add owner/repo -g`. A global install writes skill bodies to `~/.agents/skills/` and records them in `~/.agents/.skill-lock.json`.

Running the command here without `-g` can create a stray root `skills-lock.json`. Do not commit it. Rerun the install with `-g`, check the canonical lock, then delete the stray file.

Use the manifest tasks from this repo root:

```sh
mise run skills:check
mise run skills:discover
mise run skills:print
mise run skills:inventory
mise run skills:install
```

### Notion inventory sync

Disk and the three manifests (`.agents/.skill-lock.json`, `.agents/.skill-shelf.json`, `.agents/.skill-discovery.json`) plus `.agents/plugins/*.lock.json` remain the sole machine source of truth; do not hand-maintain a separate Markdown skill table. Run `mise run skills:inventory` to emit exact JSON of every active, cold-shelf, iced, retired, and plugin skill from disk (pass `--summary` for counts only). The live database target is [SKILLS](https://app.notion.com/p/429c1b8a6eed80fe9c71ea062e16d85b) (`collection://429c1b8a-6eed-809a-b165-000b886c1a17`).

Keep column ownership split so neither side clobbers the other:

- **Disk owns (database properties):** `Skill`, `Tier` (`Active Global`, `Cold Shelf`, `Iced`, `Plugin`—retired skills are trashed from rows and listed with their GitHub sources in the database description’s `"Earlier retirements"` sentence), `Trigger` (`Auto`, `Slash-only`, `On-demand (Shelf)`, `Not installed`), `Owner / Source` (repo or author provenance), `Adapted`, `Source URL`, and `Reinstall / Mount command` (populated across every tier including Iced, Retired, local CLI, and Plugins, plus `referencedInAgentsMd` in the JSON export).
- **Notion owns:** `Group` (functional skill type, e.g. `Frontend & UI`, `Cloud & Infra`), `Status` (`Using`, `Untried`, `Reference`, `Pending Review`, `Unused`), `Fave/Must`, and each row’s page body (where the skill description now lives; sync may replace an unchanged generated description snippet surgically via `update_content` without touching manual notes).

Provider routing in T3 Code: Claude Code threads write directly through Notion MCP (`mcp__claude_ai_Notion__*`). Antigravity threads run `mise run skills:inventory` locally—since T3 Code isolates Antigravity’s `GEMINI_HOME` without linking `config/plugins/notion`—and hand the Notion write to a fresh-context `claudeAgent` (`claude-sonnet-5-5`) worker (via `acp-mcp-call delegate_task` when `T3_ACP_MCP_NODE` is available, `delegate_task` when exposed, or a forked+reconfigured `claudeAgent` thread with `freshContext: true`).

Two on-demand procedures for Notion sync:

1. **Local → Notion ("sync skills to Notion"):** Run `mise run skills:inventory`, diff against [SKILLS](https://app.notion.com/p/429c1b8a6eed80fe9c71ea062e16d85b) (`collection://429c1b8a-6eed-809a-b165-000b886c1a17`) by `Skill` name, and patch only disk-owned properties (plus targeted `update_content` only when a row’s generated description snippet still matches verbatim). Never overwrite `Status`, `Fave/Must`, or custom page-body notes; for retired skills, trash the row, prune any orphaned `Owner / Source` select option, and append it to the database description’s `"Earlier retirements"` list.
2. **Notion → Local ("apply my Notion skill actions"):** Read flagged rows (such as `Tier` / `Status` triage changes or explicit instructions in page bodies), show the proposed changes, and confirm before deleting anything—explicitly flagging rows where `Adapted` is true (`.agents/skill-patches/`) or `referencedInAgentsMd` is true. Snapshot any uninstalled trees/patches to `/tmp`, update `.skill-shelf.json` / `.skill-lock.json` / `.skill-discovery.json`, move or remove skill directories and stale runtime symlinks, verify `~/Repos/callumflack/skills/scripts/link-skills.sh`, `mise run skills:check`, and `mise run runtime:check`, then reconcile the changed Notion rows.

`skills:discover` performs a read-only scan of every GitHub source and skill
collection already represented in the lock. A collection is the directory
containing sibling skill folders, such as `skills/` or
`cursor-team-kit/skills/`; unrelated repository-local and provider-plugin
trees are not inferred as global candidates merely because they contain a
`SKILL.md`. The command reports unrecorded paths and labels bare-name
collisions with their current owner. Discovery does not install, rename, or
overwrite anything; review each candidate and use an explicit
`npx skills add owner/repo --skill name -g` import when wanted.
`.agents/.skill-discovery.json` records deliberate collection exclusions and
reviewed candidate conflicts so the weekly report stays actionable. Exclude a
collection only when the selected skill was an explicit one-off from a
repository-local or provider-owned tree; acknowledge a candidate only with its
owner/path decision.

Inspect `skills:print` before running `skills:install`. It lists the exact source and tree for each skill. The install task restores missing recorded trees into the global registry, refuses differing existing content, and leaves the lock unchanged.

## Weekly skill maintenance

For updates, repairs and verification, `mise run skills:check` is the entry and completion check. It checks both manifest ownership and every installed file and executable mode against the accepted tree. Upstream-versus-lock comparisons establish available updates; file existence and working links do not establish installed content parity. Run `mise run runtime:check` and the Skills link checker as well; include Pi and Antigravity alongside Codex, Claude and Cursor.

1. Before writes, snapshot the working tree/index and installed entries being updated. Run `mise run skills:check`. Diagnose any drift before reinstalling; preserve unrecorded local changes. Read the lock's `adaptation` records and the discovery policy's `retiredSkills`.
2. Compare upstream versions and discover candidates. Use the live lock as the update inventory, including unpublished records for installed skills. Review adapted skills individually in a temporary copy. Carry the patch forward when its intent and behavior are preserved and the verification below passes. Keep the working version and report any unresolved conflict or explicit review hold. Do not reinstall retired names. Missing paths on upstream HEAD do not mean a locked historical tree is unavailable; use `skills:sources:check` to check retrievability.
3. For unadapted skills, use the supported global installer selectively. Inspect its output and lock, then run `mise run skills:check`. Some installer versions omit upstream metadata; compare against the exact tree before repairing omissions. Never change the expected hash merely to hide an unexplained mismatch.
4. For an accepted adaptation update, review the patch against its new upstream base, retain its reason, and verify its accepted tree and patch digest. Exercise fresh restoration and repeated setup in a disposable home. The lock records upstream provenance and the expected installed result separately.
5. Finish the authorized delivery only after content, instruction, link and applicable plugin checks pass. Report partial failures as partial; preserve unrelated work and existing publication boundaries.

The 19 October maintenance run checked upstream hashes, body presence and host links but did not hash installed contents. That missed local variants and omitted support files. The four missing Matt Pocock skills were reported and retained under the old preservation instruction; Callum explicitly retired those records on 22 October. The full content gate now prevents either condition being called healthy.

## External plugins

`.agents/plugins/*.lock.json` records external plugins. Keep plugin bodies out
of Git. Local plugin files under `plugins/` are ignored.

Classify an external capability before installing it:

1. A standalone Agent Skill belongs in `.agents/.skill-lock.json`.
2. A provider plugin stays plugin-owned and gets its own
   `.agents/plugins/<name>.lock.json`; do not flatten its skills into the global
   skill registry.
3. When the plugin assumes another host's tasks, models, hooks, or modes, put
   only the host translation in a Callum-authored compatibility skill. The
   plugin still owns the workflow.
4. When names collide, keep one bare-name owner and expose the plugin's version
   through its namespace. Add an alias only when both implementations need
   independent stable names, then record it in the plugin lock.

Each plugin record should name its upstream source, revision and version,
native install route, host adaptations, namespace, bare-name owners,
compatibility skill, stable runtime path, preflight, and completion checks.

### Updating a plugin

1. Read the plugin record and identify the upstream, runtime owner, namespace,
   compatibility skill, and bare-name owners.
2. Run the recorded plugin-manager preflight. If the manager cannot enumerate
   its marketplaces and plugins, stop. A working cache is not proof that the
   plugin can be updated or reinstalled.
3. Inspect the new upstream revision. Build any host adaptation only in its
   ignored runtime location; preserve upstream skill names inside the plugin.
4. Run the compatibility-skill tests and prove the flat registry still has the
   recorded bare-name owners and no flattened copy of the plugin.
5. Install or register through the host's supported plugin system. In a fresh
   host session, prove the plugin is reported at the intended version and its
   skills load as `<namespace>:<skill>`.
6. Update the plugin record last, after the installed result and checks agree.

Do not add a materializer, marketplace, or bootstrap wiring merely to make this
procedure automatic. Add machinery only when a selected plugin needs a
repeatable installer and its owner and completion check are explicit.

### Pstack

The Pstack record pins its upstream revision and records how Cursor and Codex
use it. Cursor installs the native plugin. Codex keeps its skills under the
`pstack:` namespace and uses `pstack-codex` for Codex-specific translation.

On this Mac, Claude Code's plugin manager reports `pstack@personal` version
`0.15.49` installed and enabled from the local `personal` marketplace in
`.claude-plugin/marketplace.json`. Its source is the local
`~/Repos/cursor/plugins/pstack` checkout. After a deliberate upstream update,
use `claude plugin marketplace update personal` and
`claude plugin update pstack@personal --scope user`.

Claude uses Pstack's own `docs/harness/claude-code.md` for compatibility. Personal model choices and the T3 Sol bridge live in [`.agents/rules/pstack-models.md`](.agents/rules/pstack-models.md), linked by bootstrap to `~/.claude/rules/pstack-models.md`. Edit that source to change the choices; bootstrap preserves a separately owned rule instead of overwriting it. There is no separate public Claude compatibility skill.

Native Claude plugin registration and a fresh Claude Code or T3 Code skill-loading check remain separate steps. The Pstack record preserves that boundary.

Antigravity uses a separate gitignored skills-only export at `plugins/pstack-antigravity` (omitting Cursor-only `agents/` and `automations/`, adding a native Antigravity `plugin.json`, and preserving `disable-model-invocation: true` on 58/59 skills so only `setup-pstack` auto-loads), symlinked to `~/.gemini/config/plugins/pstack` for standalone Antigravity and to T3 Code's isolated profile at `~/.t3/userdata/providers/antigravity/ac0a3dfd6dddb20962cecff6ee5fe65e19d3923be20e52c5ab52ff877f7e4c32/config/plugins/pstack` because T3 isolates `config/plugins/` and does not link `linear` or `notion` from `~/.gemini`; bare `tdd` and `teach` stay owned by `mattpocock/skills`. Run `mise run plugin:pstack:antigravity` to rebuild `plugins/pstack-antigravity` from `.agents/plugins/pstack.lock.json` and refresh those symlinks; `mise run plugin:pstack:check` verifies both the Codex and Antigravity bundles and links.

The Pstack record currently assigns bare `tdd` and `teach` to
`mattpocock/skills`; Pstack's variants load as `pstack:tdd` and
`pstack:teach`. `pstack-codex` is a separate compatibility skill, not a renamed
Pstack skill.

Before updating Pstack, run:

```sh
codex plugin marketplace list
codex plugin list
python3 "$HOME/Repos/callumflack/skills/pstack-codex/scripts/test-poteto-session-mode.py"
mise run skills:check
```

`mise run bootstrap` reconstructs the ignored plugin from the immutable Pstack
record before linking `~/plugins/pstack`. To deliberately advance Pstack, first
fast-forward the clean `~/Repos/cursor/plugins` checkout, then run:

```sh
mise run plugin:pstack:sync
mise run plugin:pstack:check
codex plugin add pstack@personal
```

`plugin:pstack:sync` publishes a package only from Git-tracked upstream files,
rejects symlinks and a dirty monitored checkout, removes Cursor-only
`disable-model-invocation` fields, and gives the generated package a version
derived from the upstream revision and packager content. The generated body
remains ignored; the lock, marketplace, materializer, and checks are tracked.

Then confirm `~/plugins/pstack` resolves to the ignored adapted bundle, a fresh
Codex task exposes `pstack:<skill>`, `.agents/.skill-lock.json` contains no
Pstack skills, and bare `tdd` and `teach` still resolve to `mattpocock/skills`.

In the desktop Codex composer, type `$` to browse individual skills, or `$poteto` / `$pstack` to filter them. This is the dedicated skill autocomplete, not just a way to type a known invocation. Its source labels distinguish plugin skills (`From Pstack`), repository skills (`Project`) and global skills (`Local file`); path tooltips identify the actual file. The installed build `26.1117.41037` (`29803`) wires `$` to `skill-mention` and renders the individual-skills picker, including plugin skills. Callum verified individual Pstack autocomplete on 25 November with `$pote`, showing Poteto Help and Poteto Mode in the native picker. That screenshot establishes autocomplete results; it does not independently verify source tooltips or selection.

The `@` picker combines plugins, standalone skills, files, chats and other sources. It deliberately suppresses individual skills belonging to an available plugin and shows the plugin mention instead. Thus `@poteto` can match Pstack's `poteto-mode` plugin keyword without exposing Poteto Mode itself. Changing skill display metadata cannot override that filter. `/` command results exclude the locally registered skills in this build. Do not reinstall, flatten plugin skills, patch the app or invent a reload command to compensate for choosing the wrong picker.

After an app/plugin update, check `$pstack` in a local Codex draft, confirm individual skills and source labels appear, then select one and confirm its skill chip is inserted without sending. Plugin listing and app-server `skills/list` prove backend discovery only. If app control is unavailable, obtain Callum's observation and keep native verification pending.

Codex discovers the `personal` marketplace from
`~/.agents/plugins/marketplace.json`; its Pstack entry points at the ignored
adapted bundle through `./plugins/pstack`. Do not also register this repository
as an explicit `personal` marketplace in `~/.codex/config.toml`: that creates a
duplicate owner. A working update must pass both plugin-list commands before it
advances the Pstack record or reinstalls `pstack@personal`.

## Authored skills

On my authoring machine, the skills repo links authored skills into the shared registry:

```sh
cd "$HOME/Repos/callumflack/skills"
scripts/link-skills.sh
```

Do not manage authored skills with `npx skills` or add them to `.agents/.skill-lock.json`. For Callum’s other machines, use the pinned replica setup above. Public consumers can use the install instructions in [callumflack/skills](https://github.com/callumflack/skills).

## Antigravity skill discovery

Bootstrap and `mise run repair:antigravity` derive `~/.gemini/config/skills.json` from active registry entries. The manifest contains only canonical directory paths. T3 links this file into its own profile. Same-name links under `~/.gemini/config/skills/` take precedence and can trigger an ACP read denial, so the adapter removes registry links there. It preserves unrelated entries. `mise run runtime:check` checks for drift. After changing discovery, start a fresh T3 session and verify a slash command reads its source file.

## Repair links

Normal installs and the authored-skills linker create the required links. Repair a runtime when it has missing or stale entries. After installing external skills, run `repair:pi` (its shared-directory discovery respects the registry’s ignore rules) and `repair:antigravity` (to refresh `~/.gemini/config/skills.json`).

```sh
mise run repair:cursor
mise run repair:claude
mise run repair:codex
mise run repair:pi
mise run repair:antigravity
```

These commands leave unrelated entries, including Pi-only skills, alone. Antigravity always reconciles managed links. The other `repair:*:prune` variants also remove stale links previously managed from `~/.agents/skills`.

## Design rule

`AGENTS.md` carries orientation. Skills carry uncommon procedures. Scripts encode repeated actions. Checks prove the result. The full rules live in [`.agents/AGENTS.md`](.agents/AGENTS.md).

## Friction template

Use this when an agent-process failure repeats or costs enough that another
agent should not have to rediscover it. Ordinary iteration needs no rubric.
Any resulting change stays within the authorized task scope.

```text
Miss:
Repeated or expensive:
Owning surface:
Smallest constraint:
Nearest oracle:
Where this does not apply:
```
