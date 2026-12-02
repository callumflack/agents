# Skill inventory

Baseline snapshot from 1 December 2026 (run `mise run skills:inventory` for live JSON directly from disk; do not hand-maintain this file if Notion is your active table). For why this split exists and what broke before, see [2026-12-01 skill budget report](2026-12-01-skill-budget-report.md).

## Active global (`~/.agents/skills/` — 99 skills: 54 auto, 45 slash-only)

### Specification and design

| Skill | Trigger | Owner |
| --- | --- | --- |
| `product-description` | Auto | Verbatim import (`callumflack/skills`) |
| `breadboard` | Auto | Authored |
| `ui-grammar` | Auto | Authored |
| `code-stacks` | Auto | Authored |
| `codebase-design-axes` | Auto | Authored |
| `codebase-design` | Auto | `mattpocock/skills` |
| `design-an-interface` | Auto | `mattpocock/skills` |
| `domain-modeling` | Auto | `mattpocock/skills` |
| `prototype` | Auto | `mattpocock/skills` |
| `stately` | Auto | `statelyai/skills` |

### Implementation, review, testing, and tools

| Skill | Trigger | Owner |
| --- | --- | --- |
| `react-feature-composition` | Auto | Authored |
| `react-build-lens` | Auto | Authored |
| `react-doctor` | Auto | `millionco/react-doctor` |
| `shadcn` | Auto | `shadcn-ui/ui` |
| `bug-repro-test-first` | Auto | Authored |
| `tdd` | Auto | `mattpocock/skills` |
| `test-audit` | Auto | `openclaw/openclaw` (adapted) |
| `autoreview` | Auto | `openclaw/agent-skills` (solo; invokes Codex CLI by default) |
| `cognitive-load` | Auto | Authored (adapted) |
| `diagnosing-bugs` | Auto | `mattpocock/skills` |
| `qa` | Auto | `mattpocock/skills` |
| `request-refactor-plan` | Auto | `mattpocock/skills` |
| `atomic-commit-slicing` | Auto | Authored |
| `resolving-merge-conflicts` | Auto | `mattpocock/skills` |
| `pr` | Auto | `mattpocock/skills` |
| `2password` | Auto | `kitlangton/2password` (adapted) |
| `agent-browser` | Auto | `vercel-labs/agent-browser` |

### Intent specialists, orchestration, and session

| Skill | Trigger | Owner |
| --- | --- | --- |
| `intent-lead` | Auto | Verbatim import (`callumflack/skills`) |
| `intent-dev-bro` | Auto | Verbatim import (`callumflack/skills`) |
| `intent-diagram-maker` | Auto | Verbatim import (`callumflack/skills`) |
| `intent-ui-designer` | Auto | Verbatim import (`callumflack/skills`) |
| `intent-state-machine-auditor` | Auto | Verbatim import (`callumflack/skills`) |
| `intent-security-review` | Auto | Verbatim import (`callumflack/skills`) |
| `intent-setup` | Auto | Authored |
| `shelf` | Auto | Authored |
| `pstack-codex` | Auto | Authored |
| `audible-attention` | Auto | Authored |
| `rex` | Auto | Local (unrecorded) |
| `orchestrate-astra` | Slash-only | Authored |
| `orchestrate-deepseek` | Slash-only | Authored |
| `orchestrate-fable` | Slash-only | Authored |
| `ask-astra` | Slash-only | Authored |
| `thread-homebase` | Slash-only | Authored |

### Planning and Plannotator

| Skill | Trigger | Owner |
| --- | --- | --- |
| `plannotator` | Auto | Local (unrecorded) |
| `plannotator-annotate` | Auto | Local (unrecorded) |
| `plannotator-last` | Auto | Local (unrecorded) |
| `plannotator-review` | Auto | Local (unrecorded) |
| `plannotator-compound` | Auto | `backnotprop/plannotator` (adapted) |
| `plannotator-setup-goal` | Auto | `backnotprop/plannotator` (adapted) |
| `plannotator-visual-explainer` | Auto | `backnotprop/plannotator` (adapted) |
| `show-me` | Auto | `humanlayer/skills` (adapted) |
| `grilling` | Auto | `mattpocock/skills` |
| `research` | Auto | `mattpocock/skills` |
| `writing-for-agents` | Auto | `mattpocock/skills` |
| `accordion-plan` | Slash-only | Authored |
| `build-loop-plan` | Slash-only | Authored |
| `ralph-iteration` | Slash-only | Authored |

### Knowledge, writing, and sensemaking

| Skill | Trigger | Owner |
| --- | --- | --- |
| `human-first-linear` | Auto | Authored |
| `learning-loop` | Auto | Authored |
| `learning-save` | Auto | Authored |
| `markdown-paragraphs` | Auto | Authored |
| `so-what` | Auto | Authored |
| `capture-learning` | Slash-only | Authored |
| `learning-playbook` | Slash-only | Authored |
| `claim-rubric` | Slash-only | Authored |
| `claim-diagram-card` | Slash-only | Authored |
| `interrogate-claim` | Slash-only | Authored |
| `interrogate-idiom` | Slash-only | Authored |
| `reframe` | Slash-only | Authored |
| `curious` | Slash-only | Authored |
| `friction-inquiry` | Slash-only | Authored |

### Matt Pocock slash-only (`mattpocock/skills` — 28 skills)

- **Interviews, specs, triage:** `grill-me`, `batch-grill-me`, `grill-with-docs`, `to-questionnaire`, `to-spec`, `to-tickets`, `triage`, `wayfinder`, `wait-what`, `chief-of-staff`
- **Execution and handoffs:** `implement`, `implement-spec`, `loop-me`, `improve-codebase-architecture`, `handoff`, `claude-handoff`, `retro` (adapted), `software-factory` (adapted)
- **Writing and learning:** `ask-matt`, `edit-article`, `teach`, `ubiquitous-language`, `writing-beats`, `writing-fragments`, `writing-great-skills`, `writing-shape`
- **Setup:** `setup-matt-pocock-skills`, `setup-ts-deep-modules`

### Plugin-owned (separate from `~/.agents/skills/`)

- `pstack@personal` — 59 plugin-owned skills in Cursor, Claude Code, Codex, and Antigravity (58 slash-only on Antigravity including `pstack:bro`).

---

## Cold shelf (`~/.agents/shelf/` — 125 skills, 5 packs, 0 global tokens)

| Pack | Count | Skills |
| --- | ---: | --- |
| `cloudflare` | 24 | `agents-sdk`, `artifacts`, `basin`, `cf-cli`, `cloudflare`, `cloudflare-app-bootstrap`, `cloudflare-email-service`, `cloudflare-one`, `cloudflare-one-migrations`, `durable-objects`, `flagship`, `frameworks-on-cloudflare`, `gateway-workers`, `k2`, `nextjs-on-cloudflare`, `sandbox-migrate-to-next`, `sandbox-next`, `sandbox-stable`, `turnstile-spin`, `web-perf`, `workers-best-practices`, `workers-development`, `workers-profiling`, `wrangler` |
| `frontend-ui` | 57 | `afk`, `animate`, `animate-expo`, `animation-performance`, `animation-vocabulary`, `apple-design`, `ask-emil`, `ask-sonner`, `better-accessibility`, `better-colors`, `better-interface`, `better-layout`, `better-motion`, `better-typography`, `better-ui`, `better-writing`, `break`, `break-ui`, `build-design`, `charts`, `choreograph`, `deploy-to-vercel`, `emil-design-eng`, `explain-interface`, `find-animation-opportunities`, `gestures`, `good-css`, `improve-animations`, `improve-react`, `improve-threejs`, `interface-review`, `learn-taste`, `migrate-radix-to-base`, `mobile-native`, `performance`, `pick-ui-library`, `prefer-container-queries`, `remove-animations`, `review-animations`, `scrawl`, `stageshow`, `state-machine`, `teardown`, `technical-drawing`, `ui-recording-timeline`, `upskill`, `variant`, `vercel-cli-with-tokens`, `vercel-composition-patterns`, `vercel-optimize`, `vercel-react-best-practices`, `vercel-react-native-skills`, `vercel-react-view-transitions`, `web-design-guidelines`, `webgl-components`, `write-swift`, `writing-guidelines` |
| `cursor-team-kit` | 30 | `cancel-ralph`, `check-compiler-errors`, `cli-for-agents`, `control-cli`, `control-ui`, `create-learning-path`, `create-plugin-scaffold`, `cursor-sdk`, `deslop`, `docs-canvas`, `fix-ci`, `fix-merge-conflicts`, `get-pr-comments`, `loop-on-ci`, `make-pr-easy-to-review`, `new-branch-and-pr`, `pr-review-canvas`, `ralph-loop`, `ralph-loop-help`, `review-and-ship` (adapted; needs iced `tstack`), `review-plugin-submission`, `run-learning-retrospective`, `run-smoke-tests`, `thermo-nuclear-code-quality-review`, `thermo-nuclear-review`, `thermos`, `verify-this`, `weekly-review`, `what-did-i-get-done`, `workflow-from-chats` |
| `agent-infra` | 7 | `build-iterated-agentic-loop`, `design-control-loop`, `effect`, `improve-claude-md`, `motel-debug`, `narrow-react-prop-types`, `orchestrate` |
| `rare-setup` | 7 | `code-review`, `continual-learning`, `git-guardrails-claude-code`, `migrate-to-shoehorn`, `scaffold-exercises`, `setup-pre-commit`, `wizard` |

```sh
# Search shelf on demand (or ask /shelf or /shelf <query> in chat)
node ~/.agents/skills/shelf/scripts/shelf.mjs search <query>
# Mount a pack into .agents/skills/ and .claude/skills/ in one repo (untracked via .git/info/exclude)
node ~/.agents/skills/shelf/scripts/shelf.mjs mount <pack> --repo <path> --local
# Check or remove mounted shelf symlinks
node ~/.agents/skills/shelf/scripts/shelf.mjs status --repo <path>
node ~/.agents/skills/shelf/scripts/shelf.mjs unmount <pack> --repo <path>
```

---

## Iced and retired (not installed)

| Source | Count | Status | Skills | Reinstall command |
| --- | ---: | --- | --- | --- |
| `t3dotgg/tstack` | 9 | Iced 2026-12-01 (untried) | `babysit-pr`, `council`, `file-pr`, `full-send`, `full-stop`, `leaving-pr-comments`, `modernize`, `sol-loop`, `takeover` | `cd "$HOME" && npx skills add t3dotgg/tstack --skill <name>` |
| `openclaw/agent-skills` | 7 | Iced 2026-12-01 (unused; `autoreview` kept solo) | `agent-transcript`, `beam`, `behavior-validator`, `crabbox`, `readme-standard`, `session-viewer`, `team-handoff` | `cd "$HOME" && npx skills add openclaw/agent-skills --skill <name>` |
| `warpdotdev/common-skills` | 27 | Retired 2026-11-23 | All 27 Warp common skills | — |
| `ast-grep/agent-skill` | 2 | Retired 2026-11-23 | `ast-grep`, `ast-grep-outline` | — |
| `ayghri/i-have-adhd` | 1 | Retired 2026-11-23 | `i-have-adhd` | — |
| `mattpocock/skills` | 4 | Retired 2026-10-22 | `to-issues`, `to-prd`, `decision-mapping`, `review` | — |
| `multica-ai/andrej-karpathy-skills` | 1 | Retired 2026-12-01 (moved to Field Guide reference) | `karpathy-guidelines` | — |
