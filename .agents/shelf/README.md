# Cold skill shelf

This directory holds installed external and local skills kept outside `~/.agents/skills/` so they cost zero context tokens globally across Claude Code, Codex, Cursor, Pi, and Antigravity.

Pack membership is recorded in [`../.skill-shelf.json`](../.skill-shelf.json). External shelf skills stay hash-verified by `mise run skills:check` without modifying upstream files. Use `/shelf` to list packs, search and read a shelved `SKILL.md` on demand, or mount a pack into a repository's `.agents/skills/` and `.claude/skills/`.
