# Cold skill shelf

This directory holds installed external and local skills kept outside `~/.agents/skills/` so they cost zero context tokens globally across Claude Code, Codex, Cursor, Pi, and Antigravity.

Pack membership is recorded in [`../.skill-shelf.json`](../.skill-shelf.json). External shelf skills stay hash-verified by `mise run skills:check` without modifying upstream files. To re-activate one, move it back into `~/.agents/skills/`, remove its name from `../.skill-shelf.json`, and run `~/Repos/callumflack/skills/scripts/link-skills.sh`.
