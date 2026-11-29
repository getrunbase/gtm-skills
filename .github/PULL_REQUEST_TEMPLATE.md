## What

<!-- One or two lines: what changes, and the result for the user. -->

Closes #

## New skill

<!-- Delete this section if the pull request does not add a skill. -->

- [ ] `skills/<name>/SKILL.md` with `name` equal to the folder and a `description`
- [ ] `SKILL.md` under 500 lines, long material in `references/`
- [ ] `skills/<name>/README.md`: result line, motion placeholder, prerequisites, what it creates in Runbase, run-it block
- [ ] Added to the skills table in `README.md` and to `.claude-plugin/marketplace.json`
- [ ] Tested end to end on a real Runbase workspace
- [ ] Motion `assets/motion/<name>.webp` follows [docs/motion.md](../docs/motion.md) and was shared for maintainer validation (not committed before approval)

## Checklist

- [ ] Title follows Conventional Commits
- [ ] Commits are signed off (`git commit -s`)
- [ ] `node scripts/validate.mjs` passes
