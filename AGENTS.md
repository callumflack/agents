# Agents Pack

This repo owns global agent configuration, external skill install records,
and linking scripts. Callum-authored skill sources normally live in
`~/Repos/callumflack/skills`.

## Global instructions

Keep cross-cutting preferences in `.agents/AGENTS.md` and task-specific
procedures at their owner. Compare proposed edits with actual work and the
needs of every affected agent. Preserve useful constraints and explain any
removal or change of authority. Shortness alone does not establish quality.

After editing, run `mise run bootstrap` and `mise run runtime:check` here.
Codex, Claude, Pi and Antigravity use symlinks. Cursor needs the regenerated
copy.

## Skill management

For global skill maintenance, updates or verification, read README.md’s “Weekly skill maintenance” section and run `mise run skills:check` before and after writes. Preserve recorded adaptations; upstream hashes and valid links alone do not prove installed content.

- Install external skills with `npx skills add <owner/repo> -g`.
  `.agents/.skill-lock.json` is the canonical external-skill lock.
- Manage Callum-authored skills through the skills repo's
  `scripts/link-skills.sh`, not `npx skills` or the external lock.
- Pstack is plugin-owned. Keep it out of the flat skill registry;
  bare `tdd` and `teach` belong to Matt Pocock.
- For external-plugin installation, updates, host adaptation, recovery, or
  same-name skill selection, read the relevant instructions in README.md.
