# Pstack models for Callum's Claude sessions

Use these personal model choices only for Pstack. Read the installed plugin's `docs/harness/claude-code.md` for tool and field translation; Pstack owns its workflows and verification gates. This file is the model-policy owner, loaded through `~/.claude/rules/pstack-models.md`.

| Pstack role                              | Model                                         |
| ---------------------------------------- | --------------------------------------------- |
| feature, refactoring                     | `sonnet high`                                 |
| bug-fix                                  | `opus high`                                   |
| perf-issue                               | `opus high`                                   |
| hillclimb                                | `opus high`                                   |
| judgment and prose                       | `opus high`                                   |
| hardest tasks                            | `opus high`                                   |
| how explorer                             | `sonnet high`                                 |
| how explainer                            | `opus high`                                   |
| why investigators                        | `sonnet high`                                 |
| why synthesizer                          | `opus high`                                   |
| reflect tooling                          | `Sol`                                         |
| reflect judgment, divergent, synthesizer | `opus high`                                   |
| swarm workers                            | `sonnet high`                                 |
| arena runners                            | `opus high, Sol, sonnet high, inherit-parent` |
| architect runners                        | `opus high, Sol, sonnet high, inherit-parent` |
| interrogate reviewers                    | `opus high, Sol, sonnet high, inherit-parent` |
| arena cross-judge pool                   | `opus high, Sol, sonnet high`                 |

## Sol bridge in T3 Code

For a Sol seat, use T3 `delegate_task` with the Codex provider, `gpt-6.1-sol` and `reasoningEffort: medium`. Confirm that model with `orchestrator_capabilities` once per chat. Outside T3, or when the seat is unavailable, use `sonnet high` and say so. Sol cannot use Claude's `pstack:poteto-agent`; give it the absolute path to the installed `poteto-mode/SKILL.md` and tell it to read that file before working. An `inherit-parent` seat omits `model`.

Panels run one agent per listed seat. The arena cross-judge uses the first available seat from a model family other than the parent's and the winning candidate's. Keep task and repository permissions in force; this model policy supplies no dependency-install or other action authorization.
