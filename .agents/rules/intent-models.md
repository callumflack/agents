# Intent model preferences

This is Callum's personal model-preference table for the six standalone Intent skills. Read it before performing an Intent task. The imported prompts and upstream originals remain in Skills; this file changes execution choice only.

## Preferred models

All entries default to `inherit-parent`. To prefer Fable for UI Designer in Claude Code or T3's Claude provider, change that row's Claude value to `fable high`. Model values use the executing host's supported identifiers, optionally followed by its reasoning effort.

| Intent skill                   | Claude Code / T3 Claude | Codex / T3 Codex | Cursor           | Pi / T3 Pi       |
| ------------------------------ | ----------------------- | ---------------- | ---------------- | ---------------- |
| `intent-lead`                  | `inherit-parent`        | `inherit-parent` | `inherit-parent` | `inherit-parent` |
| `intent-dev-bro`               | `inherit-parent`        | `inherit-parent` | `inherit-parent` | `inherit-parent` |
| `intent-diagram-maker`         | `inherit-parent`        | `inherit-parent` | `inherit-parent` | `inherit-parent` |
| `intent-ui-designer`           | `inherit-parent`        | `inherit-parent` | `inherit-parent` | `inherit-parent` |
| `intent-state-machine-auditor` | `inherit-parent`        | `inherit-parent` | `inherit-parent` | `inherit-parent` |
| `intent-security-review`       | `inherit-parent`        | `inherit-parent` | `inherit-parent` | `inherit-parent` |

## Apply the preference

1. Use the executing host's column. An explicit model request for this task wins over the table. A missing entry, `inherit-parent` or `auto` means the current chat model and effort, with no model-driven delegation.
2. For a concrete preference, run one specialist worker using that host's normal agent/delegation tool. Pass the selected model and effort explicitly. For Claude Code, `fable high` means `Agent` with `model: "fable"`, `effort: "high"` and a general-purpose worker. Keep the parent chat on its selected model. Confirm the configured identifier is supported before launching; report an unavailable model instead of inventing an identifier or silently substituting one.
3. Give the worker the user's task, necessary context, existing permissions and the absolute path to the installed Intent skill. Tell it to read and apply that skill in full. Mark the brief "Intent model preference already resolved; execute this specialist here without routing again" so it does not recursively delegate. The parent reviews the returned result and remains responsible for authorized delivery.

A preference grants no new action permission. Do not put model or coding-agent selectors back into the imported skill frontmatter. To run an individual task on the current chat model despite a saved preference, explicitly request `inherit-parent` for that task.
