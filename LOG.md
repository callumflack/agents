# Worklog

## 2026-12-24 — Homebase CLI

- Callum requested published guidance for using Homebase's four hb commands. Keep installations without Homebase working, preserve repository authority and regenerate the runtime adapters.

## 2026-12-14 — Adapted test-audit refresh

- **Decision:** Accept upstream’s revised authoring, retention and campaign guidance while rebasing only the existing portable references and repository-authority adaptation. Preserve cold-shelf placements, the software-factory review hold and Stately provider ownership. Verify exact restore and repeated clean setup before delivery.

## 2026-12-10 — Retire global project-work and disconnect Learning from AGENTS.md

- **Decision:** Callum asked to delete `.agents/references/project-work.md`, archive all retired global-instruction / `project-work` material into cold KB storage (`kb-2026/kb-2026/learning/history/agents-retired-2026-12-10/`), disconnect global `.agents/AGENTS.md` from ambient `Learning/` and `Learning/Playbooks/` pointers, and add the `Checks before prose` enforcement ladder matching his Linear Running doc (`d108e996100f`).
- **Applied:** Removed `.agents/references/project-work.md`, `.agents/AGENTS-261005.md`, and `docs/global-instructions-audit-2026-10-29.md` from `agents` and moved them (together with the retired `project-work.md` copy) into `kb-2026/kb-2026/learning/history/agents-retired-2026-12-10/` (outside `Playbooks/README.md` and QMD's `learning` collection). Updated `.agents/AGENTS.md` to strip `Learning/README.md`, `Learning/Playbooks/` catalogue, and `learning-loop` pointers, retain local repository instruction routing and `~/Repos/callumflack/agents/README.md`, and add `## Checks before prose`. Updated `scripts/check-home.sh`, its test, and `scripts/export-skill-inventory.js` and regenerated all runtime adapters. Other writers' uncommitted changes remain untouched.
- **Unresolved, Callum's decision:** These rules lived only in `.agents/references/project-work.md` and no longer apply globally: the Standing Upkeep grant, the delivery words (Commit, Push, PR this, Ship, Deploy production), the `t3/*` branch rule (enforced mechanically via `~/.t3/userdata/settings.json`), the pointer to `test-audit` before test work, and the `data-slot` rule. The Upkeep playbook still says the global instructions own the grant.
- **Resolved 2026-12-10, Upkeep grant only:** Callum leaned to retiring the Standing Upkeep grant and asked for a check first; the check supported it (no typed Upkeep request in the Claude, Codex or T3 records readable on this Mac, and the role still publishes when the request says so). The Upkeep playbook and Homebase `AGENTS.md` now say publication needs the current request. The playbook edit is local to the KB; the Homebase sentence is pushed as `a31b5b5`. The delivery words, `test-audit` pointer and `data-slot` rule remain as recorded above.

## 2026-12-07 — Adapted test-audit refresh

- **Decision:** Accept upstream caller-level regression guidance and removal of blanket ownership/line-count rules. Rebase the existing portable-reference and repository-authority patch, retaining its packaged testing guide. Keep software-factory on its accepted YAML adaptation pending deliberate review, retain cold-shelf placements, and preserve provider-owned Stately skill namespaces.

## 2026-12-02 — Pstack Antigravity and T3 profile install

- **Cause:** Cold Shelf cleanup left `pstack@personal` intact in Claude Code and Codex (`plugin:pstack:check` passed); `pstack:bro` was missing on Antigravity (`Orchestrator (Neon)`) because Pstack had never been installed as an Antigravity plugin and T3 Code isolates Antigravity's `GEMINI_HOME` without symlinking `~/.gemini/config/plugins/` (so `linear`/`notion` MCP plugins stay isolated).
- **Applied:** Exported skills and `assets/logo.png` from locked commit `4d5593ed7f5d978ab643800443aad3d8c131d289` into gitignored `plugins/pstack-antigravity` with native Antigravity `plugin.json` (omitting Cursor-only `agents/` and `automations/`, preserving `disable-model-invocation: true` on 58/59 skills so only `setup-pstack` at 287 chars auto-loads), then symlinked (`MODE=symlink`) to `~/.gemini/config/plugins/pstack` and T3's `config/plugins/pstack` alone; recorded in `.agents/plugins/pstack.lock.json`, `README.md`, and `docs/how-skills-work.md`.
- **Verified locally:** `antigravity plugin validate --strict --json` passed with 59 skills, 0 agents, and 0 findings; `antigravity plugin list --json` lists `pstack` enabled (`0.15.49`) with all 59 skills including `bro`; T3 profile check confirms only `pstack` in `config/plugins/`, `bro` resolves as `pstack:bro`, and bare `tdd`/`teach` stay owned by `~/.gemini/config/skills`.
- **Notion sync fix & live test:** Fixed plugin metadata in `scripts/export-skill-inventory.js` (emitting `pstack@personal` with `cursor/plugins`, `adapted: true`, `59 plugin-owned skills in Cursor, Codex, Claude Code, Antigravity`, and `stately@stately`), documented the live `SKILLS` DB target (`https://app.notion.com/p/429c1b8a6eed80fe9c71ea062e16d85b`), 8-column + page-body schema, and Antigravity-to-Claude handoff in `README.md` and `docs/how-skills-work.md`, and verified a surgical test push to `pstack@personal` (`https://app.notion.com/429c1b8a6eed81c2b9f4e57cae87be04`) plus the `SKILLS` description via forked `claudeAgent` (`claude-sonnet-5-5`) helper thread (`Adapted` `__NO__` → `__YES__`, `Status: Using` and all other rows/views untouched).
- **Repeatable Antigravity Pstack sync, Karpathy cleanup, and commits:** Added `scripts/sync-pstack-antigravity.js` + `scripts/sync-pstack-antigravity.test.js` (`mise run plugin:pstack:antigravity` wired into `mise run plugin:pstack:check`), updated `README.md`/`docs/how-skills-work.md`/`docs/skill-inventory.md` for live Notion fields (`Status`, `Fave/Must`, page body—no `Notes`/`Next action` columns) and `karpathy-guidelines` retirement, retired `karpathy-guidelines` in Notion `SKILLS` via `claudeAgent` (`acp-mcp-call delegate_task`, trashing `429c1b8a6eed81df8c05ef9ad9da3a46`, removing `multica-ai/andrej-karpathy-skills` option, and updating DB description to `99: 54 auto, 45 slash-only` without duplicating `stately`), and sliced local commits in both `skills` and `agents` excluding unrelated `.agents/plugins/stately.lock.json`, the Stately hunk in `.agents/AGENTS.md`, and the `0612be4` Karpathy log entry in `LOG.md`.
- **Shelf rename, 7 frontend promotions & plain-English guide:** Renamed `skill-shelf` → `shelf` across docs and `scripts/export-skill-inventory.js`, promoted 7 frontend skills (`vercel-react-best-practices`, `vercel-composition-patterns`, `web-design-guidelines`, `improve-react`, `performance`, `scrawl`, `good-css`) out of `.agents/.skill-shelf.json` back to Active Global (`106`: `60` Auto, `46` Slash-only; `118` shelved; Claude `15,570 / 16,000` chars, Antigravity `25,139 / 40,000` chars), and rewrote `docs/how-skills-work.md` to open with the plain-English three-states explainer and Slash-only metadata line.
- **Retire /shelf skill, keep parked shelf, & add full reinstall/source-URL export:** Dropped `/shelf` skill references while documenting that `~/.agents/shelf/` remains parked as a quiet local storage folder, moved `Group` ownership to Notion in `README.md` and `docs/how-skills-work.md`, and upgraded `scripts/export-skill-inventory.js` to emit `sourceUrl` and guaranteed reinstall `command` across all tiers (including Iced, Retired, local CLI, and Plugins).

## 2026-12-01 — Active Global Core, Cold Shelf, and Iced Packs

- **Scope:** Resolve global skill context-budget overflow across Claude Code, Antigravity, and Codex without editing external skill bodies. Ice/uninstall the 16 untried/unused `t3dotgg/tstack` (9) and `openclaw/agent-skills` (7, keeping `autoreview` solo alongside `openclaw/openclaw` `test-audit`) skills, move 128 niche/stack skills across 6 packs into `~/.agents/shelf/` tracked by `.agents/.skill-shelf.json` (keeping `react-doctor`, `shadcn`, and untouched `karpathy-guidelines` in Active Global Core), update `install-skills-from-lock.js`, `check-skill-manifest.js`, `setup.js`, and tests for two-tier verification, and split the documentation into a plain `docs/skill-inventory.md` plus a standalone `docs/2026-12-01-skill-budget-report.md`. Recovery snapshot saved at `/tmp/skill-shelf-reorg-backup-goCQ5N`.
- **Verified locally:** `mise run skills:check` (`177` external trees matched: `53` active, `124` shelved, `9` adapted; `128` skills across 6 cold-shelf packs), `mise run runtime:check`, `mise run plugin:pstack:check`, `mise run skills:inventory` (live JSON exporter + two-way Notion sync procedure in `README.md`), `skills/scripts/check-links.sh` (`42 authored; 100 registry skills`), and all 39 tests (`check-home`, `install-skills-from-lock`, `setup`, `export-skill-inventory`) pass. Global auto-enabled skills dropped from `196` to `55` (Claude index `50,529` → `13,750` chars; Antigravity index `81,818` → `22,517` chars with 1 excluded, 0 authored evicted). Uncommitted locally alongside the Antigravity adapter changes.
- **Guide & Notion body guard:** Added one-page [docs/how-skills-work.md](docs/how-skills-work.md) linked from `README.md` (aligned to post-`karpathy-guidelines` live counts: `99` active global, `54` auto, `176` locked external, `52` active external, `124` shelved, `35` retired) and updated `README.md` so Notion sync explicitly preserves each row's page body alongside `Status`, `Notes`, and `Next action`.

## 2026-12-01 — Antigravity global instructions and replica targets

- **Scope:** Link `~/.gemini/AGENTS.md` to `~/.agents/AGENTS.md` in `scripts/link-home.sh` and `scripts/check-home.sh`, add `.gemini/config/skills` to `scripts/setup.js` and `mise.toml` repair tasks, and update tests and docs. Local delivery; advancing the `skills` pin in `mise.toml` awaits `skills` publication.
- **Verified locally:** Re-applied cleanly onto `48e4cef` after the concurrent Intent-model thread discarded its working files. `mise run bootstrap`, `mise run runtime:check`, `mise run repair:antigravity`, `mise run skills:check`, and all tests in `check-home.test.js`, `install-skills-from-lock.test.js`, and `setup.test.js` pass. `~/.gemini/AGENTS.md` resolves to `~/.agents/AGENTS.md`; active T3 Antigravity sessions pick up the instruction symlink after restarting the agent session or opening a new thread.

## 2026-12-01 — Intent skills inherit the current model

- **Accepted contract:** Callum explicitly requested all six Intent skills inherit the current chat model, with byte-for-byte upstream originals and prompt bodies preserved. The installed frontmatter changes only the installable `name` and removes `codingAgent` and `model`, including an empty model value. No fixed Fable model or additional preference file is needed.
- **Delivery:** Update the importer, staged/working source checks, existing regression cases, source notices and documentation. Update the existing Friday heartbeat in its original owning chat without changing its schedule or acceptance boundary. Publish Skills, advance the Agents Skills pin, verify the installed copies and complete the authorized commit/push.

- **Applied:** The replica baseline now pins Skills `f892b2eb524c25c8782bce5eb06b73f63c800094`. The source contract, byte and runtime-link checks pass; direct Claude slash invocation stayed on Fable. The original Friday heartbeat remains active in its original chat and now prevents both model and coding-agent selection from returning. Complete setup checks the committed baseline before this Agents update is pushed.

## 2026-11-30 — Prune the public collection

- **Accepted scope:** Callum approved the assessment's pruning: retain accordion-plan, audible-attention and ui-grammar improvements; leave the two model presets and retired social capture; remove public Pstack-Claude, technical capture and Vana replay skills. Consolidate their useful parts into personal Claude configuration, the KB capture playbook and Vana QA runbook. Correct skill claims that grant dependency-install permission.
- **Delivery:** Publish the scoped Skills and Agents changes, update the Agents Skills pin, and verify current runtime links. Keep KB content local under its Sync owner. Vana's repository requires its normal branch/PR path. Preserve Intent source bytes and its existing heartbeat/plugin retirement.

- **Applied and checked:** Personal Claude model choices and the T3 Sol bridge now have one owner at `.agents/rules/pstack-models.md`, linked at Claude's native rule path. Pstack retains its own compatibility guide and workflows. Bootstrap and replica setup preserve a separately owned rule; the runtime check rejects a missing source or wrong target. The added cases fail against the previous scripts, and all 31 focused runtime/setup tests pass after the repair. Bootstrap, external-content parity, global instructions and all four runtime skill links pass. The Skills pin advances to `423c9b0d962145c5d7b35e3c0cbe4eff5c5bb90d`; full replica setup is the final committed-baseline check.

## 2026-11-30 — Reconcile and finish both repositories

- **Authority:** Callum explicitly requested fixing all accumulated changes and leaving Skills and Agents clean and synchronized. This supersedes the earlier local-only delivery boundaries for the current accumulated work. Preserve every accepted local file; do not discard work to achieve a clean status.
- **Cause and route:** Skills is six published commits behind while its working files already contain those releases and additional local work. Align the empty index with the published tree, fast-forward without changing working-file bytes, then verify, commit and publish the remaining additions. Publish Skills first and advance Agents' pinned Skills revision before finishing Agents.
- **Proof boundary:** Keep exact backups until both remotes, clean worktrees, current runtime links, source bytes and replica setup are verified. Git owns final delivery state; installed-content checks own runtime parity.
- **Published dependency:** Skills `de9cc675583efe4b822454ed3351553ea36cb7c8` includes the seven accumulated standalone skills, the retained archive and UI-grammar corrections. Advance this repository’s pin to that exact revision, retain the Stately install record and corrected Pstack discovery guidance, and verify the combined setup. The 30 restoration/preservation regressions pass; the live registry/runtime linker passes with 43 authored skills.

## 2026-11-24–25 — Pstack skill discovery investigation

- **Scope:** Restore individual Pstack skill discovery and visible source identity without patching Codex, editing its cache directly, flattening plugin skills or changing team repository skills. Local delivery only; no commit or publication.
- **Failed experiment, withdrawn:** Generated supported per-skill display metadata in the existing packager and installed through the plugin manager. All 58 labels loaded and packaging checks passed, but Callum's post-restart screenshots still show one Pstack plugin result. The label repair addressed the wrong path; it does not fix autocomplete. Its packager, test, README and lock changes are removed. Rebuilt and re-registered the original pinned package through supported commands. The original packager, lock and every generated plugin file match the recovery snapshot byte for byte.
- **Established cause:** The current desktop `@` provider in bundled chunk `923712.d5a3af247d.js` suppresses a plugin-backed skill when its parsed plugin path matches an available mentionable plugin, and temporarily while plugins load. That provider already searches canonical skill names. The Pstack row inserts a plugin mention; it is not an expandable list of child skills. Its `poteto-mode` keyword explains matching `@poteto`. A separate `skill-mention` picker in `214739.0c22e18df7.js` renders enabled individual skills with source labels and full-path tooltips; its `$` trigger is established by the local composer/controller/overlay chain. The native dedicated picker retains plugin skills, supports a full empty-query list, and searches names directly. Callum confirmed “$ works!” on 25 November and supplied a `$pote` screenshot showing individual Pstack: Poteto Help and Pstack: Poteto Mode results. This verifies native individual-skill autocomplete after the original package was restored.
- **Proof and correction:** Independent backend discovery finds all 58 Pstack skills, including Poteto Mode. The suggested “Force reload skills” UI route was not verified; Callum reported it unavailable and `/force` shows no commands. Do not repeat that instruction. Computer control blocks Codex, and this session's supported backend proxy has no control socket. No app modification was needed. Full-path tooltip/source-label rendering and chip insertion were not independently observed in that screenshot. Duplicate repository/global copies remain untouched and unresolved; the immediate individual-Pstack discovery problem is resolved through the native `$` picker.

## 2026-11-23 — Finish remaining Agents publication

- **Authorized scope:** Callum approved applying the four reviewed cleanup commits and pushing them with the archive commit to `origin/master`. This chat owns finishing that delivery and clean-worktree verification; preserve all other repositories and concurrent published instruction changes.
- **Decision:** Retain only Codex-specific 2password recovery advice, normalize the lock without changing other skill records, document Pstack’s observed local/manual Claude setup, finish the instruction-archive rename and links, and reconcile the external audit. No Skills pin advance, plugin installation, scheduler or retired-runtime activation.
- **Resolved source scope:** All four reviewed scopes are reconciled. Claude’s local/manual limitation and the unobserved qualified desktop query remain explicit; no Skills pin, provider registration or retired runtime was changed. Git owns final commit and remote delivery evidence.

## 2026-11-23 — Preserve inactive experiment history

- **Scope:** Callum selected preserving the remaining historical experiments in Git as an explicitly inactive archive. Keep source and reports, preserve the manual capture helper path used by the installed skill, exclude generated Python caches, and clarify retired integrations and the closed five-day trial. No installation, automatic capture, scheduler, native launch, credential or live publication operation is authorized by this archive.
- **Boundaries at archive preparation:** The narrowed 2password revision was on a pre-commit review hold; Pstack guidance/setup, the external source audit, instruction-archive rename and lock preferences were separate. Callum subsequently approved their scoped publication.
- **Resolved locally:** Prepared the source and reports as an explicitly inactive archive, preserving the manual helper path and historical evidence limits. Existing manual-capture/retirement tests and source syntax checks pass. No trial, automatic runtime or publisher was started; Git owns archival commit and remote delivery state.

## 2026-11-23 — Remove unused ast-grep and ADHD skills

- Callum requested global uninstall of ast-grep, ast-grep-outline and i-have-adhd and removal from both Field Guide editions. Preflight: all 193 accepted external trees match, including 10 adaptations; the three selected records have no adaptations. Recovery snapshot: /var/folders/yx/v__zwk8x4rj0s_26ndvw5qmr0000gq/T/unused-guide-skills-_bcoeuhu. Preserve the other 190 records and the index. Completed locally: supported CLI removed exactly these three skills; all other 190 lock records and the existing index were preserved. All 190 accepted external trees still match, 10 adaptations remain, and runtime instruction and registry link checks pass for Codex, Claude, Cursor and Pi. Cursor Team Kit (30 cursor/plugins records) and OpenClaw’s agent skills (8 records) remain installed by explicit instruction; only their public catalogue entries were removed.

## 2026-11-23 — Pstack desktop discovery guidance

- **Scope at entry:** Restore usable P-Stack discovery in the desktop composer and identify the smallest recurrence check. Local repair only; preserve unrelated Agents/Skills changes, upstream plugin ownership, `pstack:` names and the existing bare-name owners. Agents owns this worklog; no plugin update or reinstall is justified by the current evidence.
- **Observed:** Callum's screenshots show `/pst` returning “No commands.” Both native plugin-list commands pass and report the recorded P-Stack version enabled. Pre-write `skills:check` passes for all 193 external trees, including 10 adaptations. Installed desktop code registers enabled local skills with `triggers: ["@"]`; the command filter excludes those entries for `/`. The skill query retains third-party plugin skills, and selection calls `insertSkillMentionAtSelection`.
- **Desktop observation confirmed by Callum:** `@pst` shows Pstack results and selecting `pstack:how` inserts the skill chip. This establishes the working desktop picker route; no application or plugin repair was needed. Direct computer control of Codex remains blocked by the tool's app restriction. Follow-up: Callum's `@bro` screenshot shows browser matches without the Pstack skill. The current session catalogue includes `pstack:bro`; check the qualified search and distinguish picker search behavior from missing installation. The change date for slash behavior remains unestablished.
- **Bro and documentation evidence:** The installed recorded-version cache contains `skills/bro/SKILL.md`, and this chat exposes `pstack:bro`. Recommended qualified query: `@pstack:bro`; its live picker result is not yet observed. OpenAI's current [desktop slash reference](https://learn.chatgpt.com/docs/reference/slash-commands) still says enabled skills appear in the slash list, while [Build skills](https://learn.chatgpt.com/docs/build-skills) directs ChatGPT users to `@`. Documentation and this installed desktop's slash behavior conflict; do not attribute this confusion to Callum or claim a verified migration date.
- **Local guidance updated; confirmed route and proof limits:** README now records the desktop build (`26.1117.41037`, `29803`), the source-established `@` trigger, and the result-plus-chip check after app/plugin updates. No application, plugin, lock, Skills adapter or runtime setting was changed. `plugin:pstack:check`, `runtime:check`, Skills' link checker and post-write `skills:check` pass; `git diff --check` passes. The paragraph checker passes the added prose; the full README/worklog check reports pre-existing wrapped paragraphs, left untouched. Pre-existing file hashes and both Git indexes match the pre-write snapshot at `/private/tmp/pstack-picker-repair-95vli14v`. Restoring `/pst` itself would require a desktop composer change; no supported local trigger override was found. No commit or publication.

- **Reconciled scope:** Callum confirmed the `@pst` result list and `pstack:how` chip. That route is verified; the qualified `@pstack:bro` picker query remains unobserved. No app repair or slash-trigger migration date is claimed. Claude plugin-manager readback confirms local `pstack@personal` 0.15.46 and the marketplace validates. Its compatibility helper is absent from the pinned Skills baseline, so this is documented as local manual setup; fresh Claude/T3 skill loading is not claimed.

## 2026-11-23 — Remove unused Warp skills

- Callum explicitly requested uninstalling warpdotdev/common-skills; local-only delivery. Remove the 27 exact-source skills and their managed runtime links; preserve all other skills, adaptations, dirty work and staged changes.
- Preflight: all 220 external skills matched their accepted trees; Warp’s 27 have no local adaptations. Working/index diffs, lock, Warp bodies and runtime link destinations are backed up at /var/folders/yx/v__zwk8x4rj0s_26ndvw5qmr0000gq/T/warp-skills-uninstall-iion69ih.
- Completed locally: the supported Skills CLI removed all 27; cleaned their exact managed links in Codex, Claude, Cursor and Pi. The other 193 lock records are byte-equivalent as JSON, all 193 accepted external trees still match (10 adaptations preserved), all four runtime instruction adapters and the authored/registry link checker pass. Existing staged diff is unchanged. Recorded all 27 names as retired and removed the source from both Field Guide editions and the private installed inventory. No commit, push or publication.
- **Publication authorized:** Commit and push only this chat’s 30 skill removals, their retirement records and removal receipts. Exclude earlier installations, the 2password adaptation, instructions, experiments and the full audit. The committed baseline has 170 records; the local working lock keeps the 20 earlier unpublished additions, for 190 records.

## 2026-11-11 — External skills source audit

- Agents owns the source-ordered audit and refresh procedure. The Field Guide owns the published prose and its Obsidian edition. Both editions link to the Agents document.
- Callum requested a local diff before publication. Publish the Agents document before the site link goes live once publication is authorized.

## 2026-11-09 — Weekly skill update follow-through

- **Decision:** Treat the live external lock as the update inventory, including existing global installs with unpublished records. Publish the verified Stageshow record with its update. Review compatible animation patches in the weekly run and carry them forward when the behavior is preserved. Keep the specific software-factory review rule and preserve unrelated work.

## 2026-11-04 — Linear project update placement

- **Authorized scope:** Fix the Data connectors — builder experience project and update the existing human-first-linear skill and shared agent instructions. Callum subsequently authorized committing and pushing only this skill/instruction repair, its catalogue and this worklog entry. Advance the existing Skills pin to the published repair so replica setup receives it; preserve all unrelated dirty work and the index.
- **Decision:** Native project updates own progress, results, blockers and next steps. Project summaries and descriptions own purpose and agreed scope. Save and read back a native update before removing misplaced reporting, preserve historical updates and source claims, and verify the actual update list rather than treating a description edit as proof. The 3 November report is now native update `e63fadb8-6342-4498-b34f-4a3e00cbe143`; the description retains the agreed release scope and resources.
- **Resolved locally:** The skill and its catalogue entry now distinguish issues, project purpose/scope and native status updates; the global task-entry pointer routes Linear work to that owner. Native update readback and project-field comparison passed, preserving the previous update, project status, ownership, milestones and resources. Bootstrap, repository verification, paragraph and registry/runtime checks passed for Codex, Claude, Cursor and Pi. The optional Python validator lacks PyYAML; installed Ruby YAML parsing supplies the frontmatter check. Skills commit `1e3e3af0d5a6292574393ef965e515643f6ee7e4` is the published dependency for the shared instruction. The isolated clean-checkout publication procedure owns website verification; Git owns commit and remote delivery state. Later organic agent work remains the evidence of reduced recurrence; instruction installation alone does not establish that outcome.

## 2026-11-03 — Software factory installation

- **Resolved decision:** Install Matt Pocock’s in-progress software-factory glossary and surveys. Quote only the invalid YAML description, preserving its text, explicit-invocation setting and all body files. Track the upstream tree and reproducible local patch; publish only this installation and this task-owned log hunk. Preserve unrelated work.

## 2026-11-03 — Operational override ownership and consequence-first reporting

- **Scope:** Callum explicitly requested installing the restoration-ownership rule where future agents read it, auditing remaining deployment/publishing holds, and addressing repeated buried consequences using the #1598 origin chat. Update the canonical global instructions locally and regenerate/check all four adapters. Preserve the concurrent project-work reporting amendment, skill lock, experiments and index; no publication or additional live hold removal is authorized.
- **Decision:** Put the ownership obligation and consequence-first completion report in the existing global carry-through rules. The initiating agent retains restoration until verified or explicitly accepted by a named human; source completion is insufficient. Material inability, continuing side effect, next action and owner precede success details. This changes loaded instructions, not the platform's semantic enforcement or release gates.
- **Resolved instruction repair and audit:** bootstrap and runtime:check pass for Codex, Claude, Cursor and Pi. Read all 170 Vercel projects and workflow lists in Unity, Personal Server and Gateway. Four publishers remain manually disabled; nine Unity projects skip the merged #1681 branch and open #2067 branch, with the old dev-wide hold absent. The current chat owns this completed audit; restoring publishers requires accumulated-release assessment and authorization, and no human handoff was inferred. Exact inventory and proof limits: `/Users/callumflack/.codex/visualizations/2026/11/02/01a19e2c-7850-79c0-beb6-fc455c538cc7/gateway-git-restoration/remaining-holds.md`. Instructions are locally installed and uncommitted; no publication, additional hold removal or semantic enforcement is claimed.

## 2026-11-03 — Plannotator compound adaptation update

- **Resolved decision:** Accept upstream data-directory discovery and report/hook path corrections while retaining implicit invocation through the unchanged adaptation patch. Publish only this skill record and this task-owned log hunk; preserve unrelated work.

## 2026-11-03 — Apply the approved feedback review

- **Scope:** Callum approved the three targeted changes from the [October conversation review](obsidian://open?vault=kb-2026&file=wiki%2FHuman-agent%20learning%20across%20Homebase%20%E2%80%94%20Research%20E7%2F2026-11-02-conversation-feedback-review), using existing owners and local delivery only. The reporting amendment belongs in `.agents/references/project-work.md`; preserve the external-skill lock, experiments, existing index and unrelated work.
- **Decision:** Apply the reporting amendment at the named reference, leaving global AGENTS.md unchanged. No publication or new learning machinery is authorized. Later ordinary work supplies the evidence of application.

## 2026-10-29 — Restore audited global instructions

- **Scope:** Callum asked for a broader KB prompting-guide search and an actual audit of the useful content in the disabled `AGENTSX.md`, applying across agents/models and kinds of work. Revise the shared instructions, annotate all original sections, and retain specific technical rules behind task triggers. Callum explicitly directed preserving the concurrent removal of Chrome policy from global guidance. Local only; preserve unrelated skills, locks, experiments and the index.
- **Decision:** The first pass's shortening and Codex frame was insufficient. Restore the real-use completion boundary, distinct reference triggers, component data-slot requirement, code cleanup/compatibility details, worklog timing and existing bounded learning-loop route. Generalize expert methods, raw material, evidence, uncertainty and continuity for inquiry, writing, design and operations. `AGENTSX.md` now keeps original wording beside audit decisions; `AGENTS.md` and its project reference are the active destinations. No skill/provider migration or retired learning-runtime reactivation.
- **Review steer:** Callum authorized all three focused findings from the fresh Astra review: restore missing root triggers, restore the explicit repeated-or-costly threshold for adding process, and extend the existing runtime checker to the required companion and both files' skill pointers. Update the audit and verify Codex, Claude, Cursor and Pi. Keep the current structure, browser-policy removal, unrelated edits and local-only delivery.
- **Resolved scope:** All three approved review repairs are applied locally: complete outer reading triggers, the explicit process threshold, and companion/two-file skill checks. The audit owns the before/after regression evidence and direct four-agent installation verification. User-directed browser-policy removal and unrelated work remain preserved; no active repair or activation handoff remains.
- **Delivery steer:** Callum subsequently authorized committing and pushing only this instruction/audit/checker change and its task-owned log entry. Exclude the unrelated external-skill lock, experiments and all older pending log entries; Git owns the resulting commit and remote state.

## 2026-10-27 — Adapted skill updates

- **Resolved adaptation decision:** Carry current upstream changes into `test-audit` and `plannotator-visual-explainer` while retaining portability, owner authority, implicit invocation and Mermaid 11. Translate OpenClaw’s new dead-code check into the owning repository’s provided dependency/file/export checks. Limit publication to the two entries and patches; preserve unrelated dirty work. Global instructions changed concurrently and the live Cursor instruction copy is stale; leave that unrelated owner untouched.

## 2026-10-24 — Safe Skills fast-forward

- **Scope:** Let `mise run setup` advance an existing clean Skills checkout to the configured pin, then commit and push only this change. Preserve unrelated dirty work and the index.
- **Decision:** Fetch the exact configured revision, require the current HEAD to be its ancestor, preflight the incoming skill names, then fast-forward with autostash and ignored-file overwrites disabled. Reject dirty, ahead or divergent checkouts; keep `setup:check` read-only and Agents updates explicit.
- **Resolved decision:** Existing replica checkouts may advance only along the pinned history. Conflicts remain in place for reconciliation; no stash, reset, branch switch or alternate update workflow is introduced.

## 2026-10-24 — Setup preservation guards

- **Scope:** Move the other-Mac preservation checks into `mise run setup`, then commit and push only this change. Preserve unrelated dirty files, skill records, experiments and the index.
- **Decision:** Setup must reject dirty Agents/Skills checkouts, a different authored Skills commit, an agent home owned elsewhere, and differing installed external skills before changing repositories or runtime links. Git updates remain explicit; setup does not merge local skill variants.
- **Resolved decision:** Preservation checks belong to setup and its offline content preflight, including unrecorded registry entries that the authored linker fans out. Conflicting local variants remain in place for deliberate reconciliation; Git updates remain explicit. No new updater, override workflow or active handoff.

## 2026-10-22 — Daily review source coverage

- **Scope:** Improve the existing five-day pass's Codex/Pi reading, coverage accounting and stable cutoff. Preserve the schedule, retired integrations, strict evidence capture and unrelated edits; local only.
- **Decision:** Add an on-demand review command to the existing Learning helper. Native files and the existing Codex index remain the source; no ledger, daemon, hooks or additional scheduler. Every discovered source gets a disposition; partial reads remain explicitly incomplete.
- **Resolved:** The existing heartbeat reads the owned review command; source coverage is explicit and incomplete intervals stay open for retry. The strict capture path and trial schedule remain unchanged. No new runtime integration, retained history store or separate handoff remains.

## 2026-10-22 — Reconcile the live skill baseline

- **Scope:** Preserve the 13 accepted local variants, reconcile Plannotator with the installed Mermaid version, restore metadata, retire four stale records and verify clean replica setup. Preserve inherited work and indexes; local only.
- **Decision:** Keep small, hash-checked adaptation patches beside the external lock instead of moving these variants into the separately pinned, dirty Skills checkout. This makes one Agents revision carry the accepted baseline without requiring an unpublished Skills commit. The weekly updater missed local drift because it checked upstream-versus-lock hashes, body existence and links, not installed tree content. Require the existing content verifier at the maintenance boundary.
- **Resolved:** Accepted local variants now travel as verified patches alongside the external lock. The existing maintenance gate checks content as well as ownership; retired names stay excluded from discovery. Local replica verification, preserved-state checks and the explicitly approved independent review are complete; the existing verification document owns the evidence and limits. The dirty authored Skills baseline remains excluded from replicas. Callum subsequently authorized committing and pushing this reconciliation and the portability change only. No provider-registration or schedule change is authorized.

## 2026-10-22 — Portable mise setup

- **Scope:** Callum authorized checking all 180 recorded external skill trees, then implementing and verifying the smallest local portable setup. Preserve all inherited edits and the index; no commit, push, live skill replacement, or provider registration.
- **Decision:** All recorded trees were retrieved before implementation. Reuse their existing Git tree hashes for exact restoration; preserve the linkers and Pstack ownership. Pin the committed Skills baseline for replica setup, reject dirty authoring checkouts rather than switching them, and retain the lightweight authoring bootstrap.
- **Resolved implementation scope:** Replica setup and exact-tree restoration are implemented locally, with the existing Pi adapter covering the pinned linker. Preserve the 24 live registry differences and dirty authored checkout; do not reconcile them as part of this task. The repository documentation owns the setup boundary and proof. Callum explicitly approved the scoped Codex review; it is complete, with its scope and limitations recorded in the existing verification document. No review handoff remains. Callum subsequently authorized committing and pushing this portability change and its reconciliation only; provider registration remains outside scope.

## 2026-10-21 — Replace continuous learning with a five-day improvement trial

- **Authorized scope:** Keep the existing knowledge, retire automatic per-turn capture/injection and the checker, and schedule five weekday improvement passes in the current chat. Preserve unrelated hooks, active chats and dirty work; local only, with no publication. The trial ends after 27 October and cannot extend itself.
- **Decision:** Retain native history, the Learning archive and manual corpus tools. Replace runtime integrations with inert compatibility responses for already-open hosts, remove their registrations, and restore native CLI launch. Archive the former implementation before removing obsolete active paths. Ordinary corrections remain agent-owned; the daily review selects at most one useful local change and checks later comparable work.
- **Resolved:** Runtime registrations are retired and cached callers are inert without forcing apps to restart. The preserved source archive owns historical implementation. The existing chat and the app heartbeat `five-day-development-improvement-trial` own five reviews at 17:00 Brisbane on 21, 22, 23, 26 and 27 October, with a final assessment and stop. There is no active migration handoff or permission to continue beyond the trial.

## 2026-10-21 — Retire the historical Pi warning

- **Scope:** Callum explicitly asks to clear the remaining old Pi reuse warning without remembered commands or recurring alerts. Preserve the historical missed delivery as acknowledged, never as recovered; bind retirement to that native task and keep new capture, reuse and configuration failures observable.
- **Resolved decision:** Explicit retirement belongs to the existing checker and retains an acknowledged historical miss bound to native request/answer evidence; it does not assert recovery or require Callum to revisit that session. Only `pi:01a1520f-5b26-754d-8479-8af3ace3e0d6/ab7f6d95` is authorized for this closure. New tasks, changed evidence and other fault types stay monitored. No Pi restart, fabricated delivery or new schedule; no active handoff remains.

## 2026-10-20 — Quiet checker recovery

- **Scope:** Add bounded recovery to the existing five-minute checker. Resume unfinished capture jobs within their existing three-attempt budget; restore only missing recorded local links or launch settings after file verification. Keep successful recovery silent, require actual later case delivery for reuse confirmation, and alert once when recovery is unsupported or exhausted. No new scheduler, app restart, provider, Claude change, commit or publication.
- **Resolved:** The existing checker now resumes only named overdue capture jobs within the original attempt budget and a ten-minute repair deadline, or restores missing recorded connections after checking file fingerprints. Actual later native case delivery owns reuse confirmation. A disposable Pi link recovered silently; an exhausted copied job produced one independently recorded macOS banner and no duplicate. All 49 owner checks pass under installed Python 3.14, and the production job remains healthy and silent. `Homebase/Learning/evaluations/2026-10-20-checker-recovery/` owns proof and the corrected replay limitation. Automatic approval review blocked the optional independent model review before source transmission; no bypass or review verdict is claimed. No active implementation handoff remains; task staging is removed after proof preservation, and changes remain local/uncommitted.

## 2026-10-20 — Two Codex reuse warnings

- **Scope:** Callum explicitly authorizes ordinary proof requests in both affected existing chats, this chat and `01a155e0-f5a3-7ff2-97ef-34a4d13d58c0`. Keep setup local and quiet, preserve Claude's hold, and add no recurring commands, restart requirement or scheduler.
- **Diagnosis:** Both warned turns contain an actual developer packet before their answers, with a complete relevant case and its exceptions. Native truncation prepends a warning; the checker recognises only a bare packet prefix. Repair recognition at the checker, reparse cached observations through a parser version, and bound the shared renderer so future selected cases arrive whole. Do not clear warnings administratively or treat a delivery receipt as proof.
- **Resolved:** Original native histories establish matching complete case delivery before model output; warning-wrapper recognition and within-task compaction observation were the gaps. Ordinary requests in both affected chats received whole bounded packets and were answered before further tools; the self-request is explicitly reentrant commentary, not a separate completed zero-tool task. The existing macOS checker re-read versioned source observations and now reports no failures. The required review found the equivalent Pi compaction case; it is repaired with a failing-before/passing-after native-format regression. `Homebase/Learning/evaluations/2026-10-20-codex-reuse-repair/` owns proof and limits. No restart, scheduler, account, service, issue or Claude change; local/uncommitted. Task staging is removed after preservation; no active handoff remains.

## 2026-10-20 — Shared learning in Pi and Claude

- **Scope:** Extend the existing shared Learning corpus, quiet capture/reuse and existing local checker to Pi 1.3.0 and ordinary Claude Desktop Chat. Callum clarified Chat, not Claude Code. Removed the temporary Code hook registrations and unused Code parser; the pre-existing tldraw hook is preserved. Native Chat has no lifecycle hooks; Callum declined the lower-guarantee local MCP tool option. No public connector, second corpus, app patch or new scheduler.
- **Decision:** Keep native source identities, Codex record hashes and candidate/proof boundaries. The separate capture reviewer continues to use the existing Codex account. Pi's saved gpt-5.5 default was rejected by that account; restored gpt-6.1-sol, already used in the previous real Pi session. No credential or provider change.
- **Resolved host scope:** Pi automatically saved `kb-offline-backup-requires-content-and-isolated-restore-proof`; the frozen retry in fresh session `93c53528-1b0e-42d0-a1c0-8730f851b68f` received its exact revision before a zero-tool answer. The existing checker observes Pi and detects missing assessments, source evidence and actual delivered context in isolated real-record faults. Claude is unchanged by Callum's explicit choice; no fallback connector or native proof is claimed. `Homebase/Learning/evaluations/2026-10-20-pi-and-claude/` owns failures, model repair, proof and boundaries. Task-created staging is removed; local/uncommitted, with no host setup action required from Callum.
- **Reported block recovered:** The October 13 absolute-source error exhausted the named X-capture job before the portable-witness repair. One recorded agent-owned recovery attempt saved `x-bookmark-minimal-capture-durable-page-replay` with readable/source/audit proof. Original record hashes and the failed job history are preserved. No message was sent to the other chat.
- **Later resolution:** The two Codex warnings described in this slice were subsequently traced to observation bugs; the original native histories contain complete matching cases. The repair and ordinary two-chat proof above supersede that earlier diagnosis. Claude remains explicitly held unchanged.

## 2026-10-20 — Quiet learning failure detection

- **Scope:** Install one independent local macOS checker beside the existing learning-corpus integration. Watch completed native tasks against assessment, persistence and actual context delivery; accept legitimate skips, allow queue time, and notify once per incident. Keep current hooks, launch wrapper, account and corpus unchanged. Prove capture and reuse faults separately against isolated copies of real records and verify the OS alert. Pi and Claude adapters remain outside this installation.
- **Resolved scope:** The independent local checker is installed beside the existing integration. Real-record fault tests through its macOS job cover capture, actual context delivery, quiet repeats and recovery; the KB Learning entrance and `evaluations/2026-10-20-quiet-checker/` own the readable explanation and bounded evidence. The temporary proof job and records are removed. No active handoff remains; changes stay local and uncommitted. Pi and Claude still need their own native adapters and proof.

## 2026-10-19 — Daily LOGFILE runner
- **Decision:** Keep Pi task identity/retry budgets in the local Agents runner and external-effect recovery, live acceptance and the shared OS lock at the existing website publisher. Use the pinned 1.3.0 API rather than current upstream examples. Stop on unexpected state and explicit budget exhaustion; no new scheduler is part of this work.
- **Handoff:** Local implementation and operator documentation are complete; the —LOG chat owns website review/delivery and primary-main sync. Agents artifacts remain local and uncommitted. The existing heartbeat stays unchanged. Independent model review is blocked on source-export approval, without a workaround or claim of independent review.

## 2026-10-19 — LOGFILE through Pi Durable

- **Resolved scope:** Ran the existing real LOGFILE publisher inside a local Pi Durable task after the separate LOG chat released its clean worktree. Killed the observed task tree after the one real Git push but before command return/Pi completion, recovered the same SQLite/task identity, reconciled the remote effect and completed the unchanged publisher’s live checks without another commit or push. Preserved the original final-check failure caused by assuming one unpublished node when the authored source contained two; the independent source-derived audit passes. `experiments/pi-durable-trial/log-publisher/EVIDENCE.md` owns the exact boundary and evidence. The heartbeat and publisher source are unchanged. Wrapper code stays local/uncommitted; only the authorised public snapshot was published. No active handoff remains.

## 2026-10-19 — Real Homebase task through the durable runner

- **Resolved scope:** Ran the naturally existing Homebase config-directory traceback through the local Pi/Codex adapter in the live checkout, without source seeding or scripted bad patches. The code fix passed independent behavior checks on first submission; saved feedback caused one log-only completion correction in the same session. Scope, inherited files and index preservation, original-source regression control and terminal reopening are preserved at `experiments/pi-durable-trial/REAL-TASK-EVIDENCE.md`. Homebase owns the two-line fix, new regression file and resolved current LOG entry. No active handoff remains; all work stays local and uncommitted.

## 2026-10-19 — Supervisor returns after its deadline

- **Resolved scope:** Extended the existing local supervisor crash driver to leave supervisor and runner dead from the midpoint until five seconds after the original 60-second deadline. The unchanged recovery path recognised the expired saved deadline, cleaned up the original orphans and settled terminal timeout failure without coding replay or retry. The outcome and proof boundaries are preserved at `experiments/pi-durable-trial/LATE-RESTART-EVIDENCE.md`; no active handoff remains. Deadline observation after recovery is explicitly distinguished from enforcement while supervision is absent. Local only; live Homebase and integration remain outside scope.

## 2026-10-19 — Supervisor death with orphaned repair processes

- **Resolved scope:** Extended the local timeout experiment to SIGKILL supervisor and runner at the 30-second midpoint, leaving real stalled repair descendants alive. The replacement supervisor recovers persisted process identities and the original admission/deadline, watches that same orphaned work until expiry, stops it and only then reopens Pi to settle failure. The external fault driver only injects the crash and restarts; it does not enforce the job deadline. The complete evidence and both rejected runs are preserved at `experiments/pi-durable-trial/SUPERVISOR-CRASH-EVIDENCE.md`. No active handoff or live fix remains. Local only; no Homebase/integration/publication changes.
- **Cleanup decision:** Two initial runs exposed an exit-transition race. Zombie-only handling was insufficient; the successful fresh run recorded a waiting parent in state `?s` with shortened executable metadata after its child died. Never signal a changed identity. Record that refusal, continue the other owned processes and require every recorded PID to stop before accepting cleanup. This constraint lives in `processes.mjs`; the real crash trial, stale-identity refusal and waiting-parent/child controls exercise it. Both earlier failures and fallback cleanup remain preserved.

## 2026-10-19 — Deadline across an active repair restart

- **Resolved scope:** Extended the local timeout trial with a forced stop at 30 seconds while the real repair command is stalled. Stop the runner and its observed descendants, reopen the same SQLite task and Codex session within the original 60-second budget, and require expiry at the original absolute deadline. Both process trees, per-generation recovery records, terminal failure and the rejected first run are preserved at `experiments/pi-durable-trial/DEADLINE-RESTART-EVIDENCE.md`. The valid-repair control also passed. No active handoff or live fix remains. Local only, no live Homebase or integration changes.
- **Observed adjustment:** The first run reopened the same session but Codex returned after noticing its old tool session was unavailable, without starting a fresh stall. The unchanged acceptance gate rejected the seeded source and the trial failed. Preserved that run, made the resume prompt explicitly start a fresh foreground helper within the same attempt and original deadline, and completed a new unattended run from admission.

## 2026-10-19 — Time limit failure trial

- **Resolved scope:** Added a local 60-second deadline test to the existing experiment, leaving the normal budget at ten minutes. Stall a real Codex repair with a real child process, enforce the absolute persisted deadline, kill and observe the process tree, then reopen the same task only to commit timeout failure. Reopen terminal failure again and require no further coding attempt, preserved evidence and exit 1. The observed timeout, five-process cleanup, unchanged terminal failure on reopen and passing valid-repair control are preserved at `experiments/pi-durable-trial/TIMEOUT-EVIDENCE.md`. Prior trials remain preserved; no active handoff or live fix remains. Local-only; no live Homebase, runtime integration or publication changes.

## 2026-10-19 — Retry limit failure trial

- **Resolved scope:** Extended the existing local combined trial with a deliberately still-failing second candidate. Require exactly two coding attempts, terminal Pi failure and worker/controller exit 1, preserved candidates/reports/feedback, and a reopened failed task that launches no third attempt. The observed failed job, terminal reopen and passing positive control are preserved in `experiments/pi-durable-trial/LIMIT-EVIDENCE.md`; the repair job remains failed, while the stop guard is verified for this controlled case. No live fix or active handoff remains. The verifier and earlier trials are preserved. Local-only; no live Homebase, runtime integration or publication changes.

## 2026-10-19 — Persisted feedback plus crash trial

- **Resolved scope:** Added a combined mode to the existing local Pi Durable/Codex experiment. Reject a deliberately incomplete first patch, commit actual feedback and a repair-ready phase to SQLite, then have the external controller SIGKILL the runner before the repair session starts. Reopen that task, require its recovered checkpoint feedback to equal the original failure and the resumed Codex prompt, and independently verify the changed second candidate. The combined run and independent audit are preserved at `experiments/pi-durable-trial/COMBINED-EVIDENCE.md`; no active handoff remains. Existing trials are preserved; two candidates and ten minutes remain the limits. Local-only; no live Homebase, runtime integration or publication changes.

## 2026-10-19 — Verification feedback trial

- **Resolved scope:** Extended the existing Pi Durable/Codex local experiment with at most two coding attempts. Require a deliberately incomplete first candidate, run the unchanged external oracle, durably return its real failures to the same Codex session, and require a different repaired artifact to pass that oracle and portable health without human rescue. Both candidates and actual feedback are preserved at `experiments/pi-durable-trial/FEEDBACK-EVIDENCE.md`; the independent completion gate owns acceptance and the retry budget remains two candidates. The earlier crash path also passes with the extended runner. No active handoff remains. Local-only; no live Homebase edits, installation changes or publication.

## 2026-10-19 — Pi Durable local recovery trial

- **Resolved scope:** Built one bounded local experiment under `experiments/pi-durable-trial/`. Use a deliberately broken disposable Homebase copy, a protected external acceptance check, a real Codex coding session, Pi Durable SQLite checkpoints, and an automatic forced-stop/restart controller. No live Homebase changes, global installation, schedule, commit, push, or publication. The experiment owns observed recovery evidence and exact proof limits in `experiments/pi-durable-trial/EVIDENCE.md`; no active trial handoff remains.

## 2026-10-19

- **Pstack scope resolved:** Callum authorized Pstack updates in the existing weekly skills heartbeat, superseding its plugin-update exclusion for Pstack only. Preserve all other plugin boundaries, bare-name owners, and unrelated dirty work. Restored the missing monitored upstream checkout. Removed the obsolete bundled-validator path from the check task; artifact checks plus native plugin installation/loading own this update boundary.

## 2026-10-16 — Automatic learning capture repair

- **Resolved no-tool delivery repair:** After the 17 October restart, Codex runs the signed Node transport and native CLI with working chat-control tools and no old persistent Python wrapper. The unchanged frozen request in the approved existing chat received fresh candidate context before a zero-tool answer, with zero generated learning user continuations. Its exact saved case revision is the automatic 16 October capture; today's completion assessor skipped a duplicate. `Homebase/Learning/evaluations/2026-10-16-quiet-learning/no-tool-entry/README.md` owns actual native lines, receipt, source audit, startup health and bounded claims. Earlier failed trials stay preserved. No implementation or setup additions were made in verification, and all delivery remains local and uncommitted. No active setup handoff remains.

- **Resolved local activation scope:** Callum completed the agreed setup restart. The quiet path automatically saved a source-backed correction from an ordinary existing-chat task. With specific authorization, another existing chat received that saved case before answering an ordinary source-check request. Preserve the failed original retrieval stage: host-delivered requests that use no tools fire no entry callback, so every-turn retrieval remains unproved. A per-chat lock repairs duplicate context from parallel callbacks without changing trusted definitions. `Homebase/Learning/evaluations/2026-10-16-quiet-learning/README.md` owns the evidence and remaining boundary. Keep the visible blocking handler retired, preserve existing chats, and keep all changes local.

- **Rejected implementation retired:** Callum rejected the visible `HOMEBASE_LEARNING_FINISH` prompts after seeing them in an ordinary desktop conversation. The learning Stop registration is removed, its executable returns empty JSON for cached callers without reading or writing task state, and installation is rejected. Existing other hooks and all captured evidence remain intact. Updated current procedure and skill text so the retired hook is not advertised as installed. The original automatic desktop-capture outcome remains unresolved; no replacement automation is in this slice. This supersedes the earlier activation plan. The requested failure capture and visible-hook rejection are saved in the existing case with portable screenshots. Keep the wider automatic-capture outcome unresolved; do not resume the rejected activation plan or install a replacement without a new authorized scope.

- **Historical trial:** The prior bounded fresh CLI trial saved a case without a capture request, while the exact named existing desktop chat failed its finish check. The evaluation preserves both, the supported reload investigation, and the subsequent rejection of visible per-turn enforcement. Those observations do not establish an accepted automatic desktop system.

## 2026-10-15 — KB-owned Playbooks

- **Resolved migration scope:** The global Playbooks route now resolves the KB-owned library at `Homebase/Learning/Playbooks` using configured Homebase discovery. Invoked Upkeep retains routine publication for Homebase, Skills and Agents; accepted Playbooks candidates can be applied locally under KB Sync and backup rules without granting publication of the KB. The current migration is local only. Existing dirty work is preserved.

## 2026-10-15

- **Resolved scope:** Callum’s request removes the requirement to remember a capture command. Shared instructions now route substantive Homebase/project work through the existing Learning entrance at task entry and completion. That owner defines fitting-case reuse and consequential capture through the existing skill, with candidate scope, explicit no-write boundaries and source-supported outcomes. Capture uses the native Codex adapter; other hosts can reuse cases and report unsupported capture. This is an active-agent default, not an unattended collector. Background hooks, classifier calls and publication remain separate work. Pre-existing Homebase, Agents and Skills edits are preserved.

## 2026-10-14

- **Capture ownership resolved:** Callum approved a global `capture-learning` skill and a fresh Unity Surfaces trial. The installed skill and existing CLI form the explicit capture path; the reviewed trial case entered the shared corpus with its historical acceptance and runtime exception. The CLI inspects native chat messages and preserves selected evidence before importing validated cases. Skills owns interpretation and readable-page completion; this experiment owns deterministic provenance, schema validation, append history and capture serialization. Unity is read-only; hooks, classifier calls and publication remain outside this slice.

- **Resolved pilot scope:** Callum’s steering excludes fine-tuning. Existing native chats own the source history; the KB-owned corpus at `Homebase/Learning/` retains interpretations and selected source messages with relative evidence paths. Callum rejected the hidden runtime address; Homebase provides the visible entrance and the KB provides Obsidian access and its existing Git archive. Agents owns the bounded tooling experiment. The chosen first boundary is a mined sample, source grounding, local retrieval and a prepared passive Stop receipt, rather than a new memory platform. Automatic extraction, native hook activation/trust and Jev inference remain separate future work, not installed behavior. Preserve the pre-existing global instruction edit.

## 2026-10-07

- **Resolved:** Callum requested explicit ownership for finishing across the real boundary. Strengthened the existing outcome rule: complete dependent updates needed for the requested use and compare the result to the request, since a passing check proves only its scope. The repeated-failure rule now invokes learning-loop for warranted durable repairs. Skills owns the repair procedure and so-what explanation; project owners retain their actual completion checks. No additional universal checklist or finish skill.

- **Resolved:** Callum authorized automatic preservation of reusable findings from substantial agent research. Global instructions trigger the existing learning-save skill (renamed from knowledge-handoff at Callum's request); KB wiki instructions and the writing playbook own the bounded write permission. Explicit discussion/read-only work, governing changes and Playbooks remain outside the grant. No capture hooks or schedule; actual unprompted follow-through is to be observed on the next organic research task.

## 2026-10-05

- **Approved for delivery:** Callum reviewed the project lookup fix and explicitly requested commit/push. Bootstrap, runtime parity and diff checks pass. Fresh-context evaluation loaded actual Stake skills before selecting production procedures; simple requests remained immediate; simulated cloud missing access stayed unverified. No production or credential changes. Preserve unrelated skill-maintenance work. Real cloud instruction injection and future model compliance remain unproven.

- **Weekly maintenance resolved in part:** applied authorized updates, restored available missing installs, and added non-colliding discoveries while preserving owners, pinned paths, and exclusions. Managed links and authored topology pass. No commit or push. **Unresolved:** `to-issues`, `to-prd`, `decision-mapping`, and `review` remain unavailable upstream and absent locally; retain their records until Callum selects retirement or replacements. Retired upstream skills with local bodies remain preserved; `implement-spec` and `retro` retain the explicit path selections in discovery policy. The identical Claude `test-audit` copy was preserved in a temporary backup before linking the canonical owner. Final discovery verification passed across all 17 sources with no unreviewed candidates.

## 2026-10-02

- **Standing Upkeep scope accepted:** Callum explicitly approved invoked Upkeep
  to finish, verify, commit and push routine changes in Homebase, Playbooks,
  Skills and Agents through each repository's normal delivery path. The global
  owner carries the grant; active work, explicit holds and product decisions
  remain exceptions. This supersedes the local-only boundary for the accepted
  role amendments, without granting blanket merge/deployment or a schedule.



## 2026-10-01

- **Delivery authorized:** Callum requested committing and pushing the pending global Playbooks route repair and its `runtime:check` oracle. Preserve unrelated repository state, run bootstrap to regenerate Cursor's instruction copy, and require the runtime check before pushing.

## 2026-09-30

- **Runtime repair resolved:** Homebase audit found the global Playbooks root still
  named the retired `/Users/callumflack/Workspaces/Playbooks` compatibility
  path, so all conditional references fail on the live Mac and Cursor still
  carried an older generated instruction copy. The global owner now uses
  `/Users/callumflack/Repos/callumflack/playbooks`; runtime adapters were
  regenerated, and the new `mise run runtime:check` gate proves Codex, Claude,
  and Cursor parity. No commit or push.

- **Resolved:** promoted the external Codex-use review through the existing
  owner chain rather than creating another framework. Playbooks owns the
  reusable finish-contract method; the KB owns the source, synthesis, and
  routing-cycle explanation; global guidance owns the exact ambient verbs and
  retrieval pointer. The promotion-review skill now points at the central
  lifecycle playbook, and the broken external `continual-learning` wrapper was
  removed from the lock and all three runtimes. No commit or push.

- **Resolved:** global guidance now defines local, commit, push, ship, PR,
  production-deploy, and parallel-work meanings while keeping one writer per
  checkout, real UI render proof, and the protected-branch guardrail. The
  worklog is limited to chat-fragile state and forbids completion-only updates;
  the obsolete `plan-sync` trigger is gone. No skill, hook, repo-local rule,
  commit, or push was added.

- **Resolved:** repaired external-skill maintenance so each already-tracked GitHub
  source is checked for newly published `SKILL.md` paths instead of only
  updating names already present in `.agents/.skill-lock.json`. Keep discovery
  read-only, preserve explicit owner/collision decisions, reconcile the current
  missing candidates, and wire the weekly heartbeat to a repository-owned
  check. After verification, send the exact change and evidence to a new Sol
  High review task. No automatic collision overwrite, commit, or push.
  **Discovery proof:** the first live scan reached all source classes but
  overflowed Node's default subprocess buffer on the large `openclaw/openclaw`
  tree. The owner now uses an explicit 64 MiB read bound; rerun the complete
  source scan before reconciling candidates.
  **Reconciliation:** the bounded collection scan found 76 gaps: 21 genuine
  unowned public-collection skills, five deliberate owner/path conflicts, and
  50 OpenClaw repository-maintainer skills beside the explicit one-off
  `test-audit` import. Record the latter two decisions in discovery policy,
  import the 21 genuine gaps, then require a zero-candidate rerun.
  **Correction:** candidate identity must come from `SKILL.md` frontmatter, not
  its folder basename (`ast-grep/skills/outline` declares
  `ast-grep-outline`). The first import stopped without writes; regenerate the
  candidate/import set from declared names.
  **Completion proof:** imported and linked the 21 genuine candidates (plus the
  previously identified `mobile-native`), `skills:check` reports 142 canonical
  skills, all 21 reconciled names exist in the four managed runtimes, and a
  fresh `skills:discover` scan reports no unreviewed upstream candidates across
  17 sources. The weekly heartbeat now treats that repository-owned scan as a
  required check and reports new candidates for manual selection. Sol High
  review found two boundary defects: Humanlayer's five explicit one-off plugin
  imports still inferred sibling collections, and inline YAML comments could
  contaminate a declared name. The policy now excludes those five provider
  trees, and name parsing handles quoted or bare scalar comments while failing
  closed on missing or invalid names. The first follow-up review caught and
  removed a remaining folder-name fallback before final verification. Rerun
  the full scan and reviewer after the fix. **Final review:** Sol High reported
  no actionable findings after the fail-closed correction. **Delivery:** Callum
  subsequently authorized commit and push; isolate this slice from the
  pre-existing Pstack lock change and publish it from a non-protected branch.

## 2026-09-18

- **Resolved:** committed the local skill inventory and global guidance, then
  merged the incoming inventory. The 119-skill lock keeps the local `retro`
  hash and two `flornkm` skills alongside the remote's three Plannotator
  skills and `agent-browser` metadata. Earlier no-commit notes applied to
  their prior tasks; this request superseded that boundary.

- **Post-merge route resolved:** bootstrap and Codex/Claude/Cursor instruction
  parity pass. Existing guidance edits remain intact; the external lock is
  byte-for-byte unchanged. The authored skills own reconciliation decisions.
  No staging, commits or pushes.

- **Post-merge route:** the shared plan fix needs global discovery when the user
  reports or the agent observes a relevant merge during authorized writable
  work. Keep the procedure in the authored plan skills; add only its trigger
  here. Preserve existing global guidance and external-lock edits. No commits
  or pushes. Next: regenerate runtime guidance and check parity.

## 2026-09-14

- **Resolved:** committed the remaining tracked worktree in two slices: the
  external skill registry update, then the global diagnostics guidance and
  accumulated owner-worklog history. The 114-skill manifest check, bootstrap,
  Codex/Claude/Cursor instruction parity, and diff checks pass. Push `master`
  directly after the guidance slice is committed.

- **Resolved:** made the personal Pstack marketplace durable across cleanup and
  fresh clones. The tracked record and marketplace now own a deterministic
  ignored-bundle rebuild and freshness check; bootstrap reconstructs the locked
  revision, and the weekly heartbeat advances, validates, and reinstalls only
  from a clean fast-forwarded checkout. Upgraded Pstack from `0.14.8` to
  `0.15.2`; remote-fallback rebuild, bootstrap, plugin validation, six
  compatibility tests, ownership checks, reinstall, and enabled-state proof
  pass. **Correction:** this supersedes the earlier same-day decision not to
  restore a materializer; Callum explicitly requested durability over time.

- **Resolved:** repaired the `personal` Codex marketplace at its existing Agents
  Pack owner. The tracked manifest points at the ignored adapted
  `plugins/pstack` bundle, and the duplicate explicit marketplace registration
  is removed. Marketplace and plugin listing pass; Pstack `0.14.8` validates,
  reinstalls, and reports enabled. No materializer or flat Pstack skill install
  was restored.

## 2026-09-08

- **Steer:** Callum approved putting the after-edit diagnostics trigger in
  global `.agents/AGENTS.md` (ReadLints / Problems, then that repo's
  format/lint on the touched set; no backlog sweep). Keep commands and debt
  exceptions repo-local. Re-run bootstrap. Do not paste Stake's oxlint
  paragraph.
- **Resolved:** trigger is in `.agents/AGENTS.md`. Bootstrap wrote Cursor
  `callum-agents.mdc`; Codex and Claude match the canonical body. Workspace
  `AGENTS.md` keeps only the nested-`.vscode` fact. Playbook non-applicability
  now says not to globalize commands/debt; the trigger is already global.
  Fresh Cursor chats load it; this chat still has the old prompt until
  restarted.

## 2026-09-07

- **Resolved:** the approved frontend reference, catalogue/queue entry, personal
  retrieval trigger, and KB list addendum are in place. Source preservation,
  all 15 rows, local links, and Codex/Claude/Cursor instruction parity checked.
  Behavioral promotion remains pending in the candidate queue. Callum approved
  committing this bounded change; unrelated work stays outside the slice.

- **Decision:** Callum approved a Fardeem frontend architecture candidate reference,
  conditional personal-agent retrieval, and a backlink from the KB harness list.
  Preserve all 15 source recommendations; candidate consultation is not adoption
  of its library preferences. Next: write the reference and verify retrieval links
  and runtime instruction parity.

- **Resolved:** documented the generic external-plugin decision and update
  contract, routed future agents to it, and made the Pstack record name its
  reference-only runtime, preflight, and proof. Bootstrap parity, the six
  `pstack-codex` hook tests, the 110-skill manifest, and ownership checks pass.
  **Unresolved:** select a supported Codex marketplace owner before the next
  Pstack update or reinstall. The cached plugin still loads, but the configured
  manifest-free `personal` marketplace fails both plugin-list commands; do not
  advance the pin, claim portability, or restore deleted machinery incidentally.

- **Resolved:** committed the approved Agents Pack cleanup in four slices:
  global guidance and CSS Playbook routing (`ea939f6`), external skill inventory
  (`927b9e7`), Codex link repair (`8bf3252`), and the retained collision research
  in this commit. Skills House stayed untouched and moved to a separate
  read-only overview task. Pstack remains reference-only; none of its deleted
  packaging machinery was restored.

- **Resolved:** replaced the pending Pstack packaging system with a
  reference-only record. The record pins the upstream plugin, describes the
  Codex adaptation, and names current bare-name owners. The external body stays
  ignored. The marketplace, materializer, checks, and bootstrap wiring were
  removed. Verification passed. No follow-up remains for this steer.

- **Steer:** Callum approved the reviewed worklog simplification and runtime
  refresh. Keep the significant-writable/chat-fragile trigger; remove routine
  playbook loading and the recovery-check workaround. **Resolved:** approved
  changes applied; runtime adapters match. No remaining action for this steer.

- **Handoff:** Callum requested moving `orchestrate-astra` and its provenance
  into the personal skills repo. That repo now owns the migration and global
  linking; the earlier instruction to retain the local source is superseded.
- **Resolved:** the existing runtime-linked skill now carries the approved
  arrangement; structural validation passed. Its source remains Git-ignored
  under the existing local installation policy. Fresh tasks load the update;
  no source migration or commit was requested.
- **Decision:** Callum approved adapting the existing `orchestrate-astra` skill
  so Astra leads and Sol/Terra/Luna execute, with task-specific handoffs and
  completion evidence. Keep its explicitly chosen local source location; no
  new mode or ambient rules. Next: validate the skill and installed link.

## 2026-09-05

- **Resolved:** all three approved clarifications are applied; bootstrap and
  adapter parity checks passed. No further investigation or commit made.
- **Updated steer:** Callum approved the other three review clarifications:
  log only significant work with chat-fragile state, protect the existing index
  and inspect the full commit diff, and read Git conventions for the relevant
  action. This supersedes the earlier instruction to leave them unadopted;
  no further experiments requested. Next: apply and refresh Cursor.
- **Resolved:** global guidance now limits cold-agent recovery checks to
  requested validation or promotion; regenerated adapters match. No further
  investigation or other rule changes made.
- **Steer:** stop expanding the investigation. Apply only the trial-supported
  recovery-check restriction to global guidance; leave other review proposals
  unadopted. Next: refresh Cursor and verify instruction parity.
- **Resolved:** three disposable tasks passed under both current and proposed
  guidance. Current worklog rules caused one extra recovery agent; candidate
  rules preserved the same checked outcomes without it. No live rule changes.
  **Still untested:** automatic worklog activation when all state is already
  durable. Stronger Git wording showed no advantage in this sample. Evidence:
  `/var/folders/sn/vwf7jqdd3xv71m1bymmn2xbm0000gn/T/agents-guidance-trials-z7hirxr0/report.md`.
- **Active:** run a small disposable comparison of current global guidance and
  the four review proposals. Live guidance and Playbooks stay unchanged. Check
  trivial-edit overhead, unresolved-decision preservation, and same-file staged
  work isolation; report observed behavior separately from static expectations.
- **Resolved:** global-guidance reduction is complete; the preserved worklog
  safeguards remain explicit, and Codex, Claude, and Cursor match the canonical
  body after bootstrap. No open follow-up for this change.
- **Decision:** shorten global guidance after Eric's article; retain first-write
  worklog updates, additive steers, unresolved-question protection, and rendered
  UI proof. Remove the mandatory scope announcement format. Move the friction
  template to README; keep other procedures in their existing owners. Next:
  update the global body, regenerate Cursor, and check adapter parity.
- **Resolved:** the requested standalone skill is created and structurally
  validated; the original remains intact. No open follow-up for this addition.
- **Decision:** Callum explicitly requested `orchestrate-astra` in this repo's
  `.agents/skills`, overriding the usual authored-skill source location for
  this addition. Use the tightened skill-creator draft and retain the original
  `orchestrate`. Next: create the standalone skill and validate its structure.

## 2026-09-04

- **Decision:** keep one small shared Pstack artifact module so sync and check
  cannot compute different identities. Keep flat-registry cleanup separate.
  Serialize materialization with the Mac's kernel `lockf`; do not add a plugin
  framework, cache store, generated receipt, or home-grown lease protocol.
- **Active:** fix the externally reviewed Pstack packaging defects before any
  commit. Contain lock-driven deletion and upstream symlinks, serialize
  materialization, make lock publication recoverable, bind artifact identity
  to the packager, and make the check reject stale output. Preserve the live
  Codex install, generated plugin route, unrelated dirty work, and empty index.
- **Completed:** Pstack's generated Codex body is ignored and rebuilt from the
  tracked upstream record. Locked local and remote-source rebuilds produced 123
  files with no `node_modules`; repeated bootstrap converged; plugin validation
  and all six Poteto hook tests passed. An isolated Codex home discovered the
  marketplace through `~/.agents` and installed the recorded cache-safe
  version. The live Codex installation was not changed.
- **Decision:** bootstrap always reruns the locked Pstack materializer. Checking
  only for an existing manifest would leave an old generated plugin after the
  recorded revision changes.
- **Correction:** Codex discovers the `personal` marketplace through the
  bootstrapped `~/.agents/plugins/marketplace.json`. Registering the repository
  as another marketplace duplicates `personal`; a new machine needs only
  `codex plugin add pstack@personal` after bootstrap.
- **Decision:** keep one Pstack record at
  `.agents/plugins/pstack.lock.json`. Normal sync advances it from the monitored
  checkout only after packaging succeeds; bootstrap recreates the recorded
  revision with `--locked`. Keep Codex marketplace registration and plugin
  installation as explicit one-time commands rather than hiding them in
  bootstrap.
- **Active:** make the Pstack Codex package disposable and ignored while this
  repo tracks the small record and scripts needed to recreate it. Preserve the
  existing `~/plugins/pstack` route used by the Poteto session hook. Do not add
  a Playbook or general plugin framework; mirror the existing external-skill
  install-home pattern and keep unrelated dirty work untouched.
- **Correction:** the cross-app worklog slice depends on the Cursor adapter in
  `scripts/link-home.sh` plus its README and repository-instruction pointers.
  Include only those Cursor hunks. Keep the adjacent Pstack plugin packaging,
  skill-manifest, history, and repair-task work outside this commit.
- **Completed:** isolated the owner-worklog policy, Playbooks route, and Cursor
  instruction adapter into one five-file commit slice. The staged-index
  bootstrap reproduces matching Codex, Claude, and Cursor instruction bodies.
  Older Pstack packaging, skill-manifest, repair-task, and history work remains
  outside the slice.
- **Completed:** added the narrow route from global Playbooks guidance to
  `maintain-owner-worklog`. The global body keeps the first-write and
  one-owner-log invariants and now names personal preferences, on-the-fly
  todos, decisions, and tradeoffs explicitly. Pstack and repository
  instructions remain unchanged. Bootstrap completed. Codex and Claude resolve
  to the canonical body, and Cursor's generated body matches it exactly.
- Completed correction: agents had been treating `LOG.md` as a post-hoc receipt. The global owner/oracle declaration now requires the owner log in allowed writes and makes it the first write for significant writable work. The Worklog rule now requires event-time updates and forbids closing an unanswered question with a completion summary. Codex and Claude resolve to the exact global body, Cursor's generated body matches it, and a cold Codex replay created `LOG.md` before its requested documents, updated it during progress, and preserved the exact unresolved question through completion.
- Routed Ultracite, Oxlint, Oxfmt, and Oxc editor installation or debugging to
  the local Playbooks reference. Re-run bootstrap after this edit.
- Pointed Cursor/Codex/Claude at the local Playbooks shelf (`/Users/callumflack/Workspaces/Playbooks`) from `.agents/AGENTS.md`. Callum-only Mac path; not for team clones. Re-run bootstrap after this edit.
- Worklog rule: newest date at the top; within a date, newest entry first.

## 2026-09-01

- Adopted package isolation for pstack: Cursor keeps its native plugin, Codex gets a namespaced personal plugin, and the flat global registry keeps Pocock's `tdd` and `teach`.
- Added a manifest check that rejects global `pstack/` lock entries and documented the explicit Cursor prompt that forces Pocock by canonical file path.
- During verification, a shell search with backticks accidentally executed the forbidden bulk install. Repaired the lock to 105 entries, restored Pocock and the authored links, removed all pstack global bodies, and reran the manifest, plugin, and link checks.
- Cursor now receives `.agents/AGENTS.md` via generated `~/.cursor/rules/callum-agents.mdc` (`alwaysApply: true`) from `scripts/link-home.sh`. Codex and Claude stay symlinks. Re-run bootstrap after editing the global body.

## 2026-08-31

- Investigating external skill-name collisions after pstack `tdd` and `teach` replaced Matt Pocock's same-named skills in the global registry.
- Confirmed the Skills CLI keys both installed directories and lock entries by the unqualified skill name, so the later source replaces the earlier one.
- Proposed direction: assign semantic ownership per capability, retain one canonical public name, and give only genuinely distinct behavior a deliberate alias. Add a preflight check so future installs cannot silently change the owner.
- Completed: globally re-pinned `tdd` and `teach` to `mattpocock/skills`; the targeted update path and manifest check passed. Fresh agent tasks now load Matt's versions. Coexistence with pstack remains a separate problem.

## 2026-10-19 — Pi runtime maintenance

- **Resolved scope:** Pi participates in the existing Agents instruction bootstrap/checks and repair tasks, and Skills registry linker/checker. Keep per-skill links because the registry’s ignore rules hide shared skills from Pi’s direct scan. Pi-only entries retain their owner; same-name real entries block linking. This is local maintenance integration, not skill-execution or automatic-learning-capture support. No active handoff remains; unrelated experiment work is preserved.

## 2026-11-04 — Community credential access and 2password sandbox recovery

- **Authorized scope:** Make a Community-production read-only credential available in the existing `agents` vault; fix the 2password skill and credential-task entry guidance locally. Do not run the referral test, change production configuration, widen the agent service account or publish repository changes. Preserve unrelated dirty work.
- **Decision:** The existing service-account token is available outside Codex's sandbox. Retry the same authorized command at that execution boundary before considering a different identity or vault. A successful scoped lookup is not permission to browse desktop vaults. Source scope and destination credential verification remain required before reporting credential delivery complete.
- **Credential resolved:** After Kahtaf granted Community access, the configured Unity Doppler identity created `vana-community/agent_observer`. The dedicated production role `community_agent_observer` and its SELECT-only grants are verified. The config holds only its database URL; its read-only Doppler token is stored as `Doppler Community Production Observer` in the existing `agents` vault. An administrative 2password create was needed for that item; the existing agent account and its permissions are unchanged. Full agent-only access/refusal checks passed; an unsaved token was revoked. Current procedure: Unity `.agents/skills/us-verify-community-sound-bloom/features/production-observer.md`. The referral test remains unrun. APP-784 was not edited: automatic approval review rejected that separate external update as outside the setup authorization.
- **Instruction repair resolved locally:** The root now routes every credential task to 2password. The recorded adaptation preserves existing agent scope, retries the same authorized command outside the sandbox, and requires explicit authority before desktop/source-vault access. Installed content, fresh pinned-source restoration, repeat restoration, bootstrap and all four runtime instruction/skill link checks passed. No publication or new service account; later comparable work remains the test of reduced intervention. The credential setup is now resolved by the Community owner procedure above; no live referral verification is claimed.

## 2026-12-18 — Antigravity skill discovery in T3

T3 selected legacy skill links over manifest paths and denied native reads. Verified manifest-only reads of wait-what and so-what before and after local installation. Agents owns the canonical-path manifest for 139 existing selections. Skills invokes that adapter when installed. No skill copies or permission changes. Temporary overrides restored before migration. The separate Claude hex directory still blocks cross-runtime link verification and was left untouched.

## 2026-12-18 — Hex and Pstack in T3

Verified native reads in T3 for /bro, picker $bro, /hex and literal $hex before installation. Hex autocomplete suggested a different skill. T3 profiles now reference the existing Pstack bundle directly and use a local hook for leading dollar mentions. Hex updates one registry directory shared by Claude, OpenCode, Cursor, Codex and Pi. No permission changes.
