# Contributing

Thanks for your interest in contributing! This guide explains how to propose a skill, run the checks, and follow the rules every change must respect. The full rules are in [AGENTS.md](AGENTS.md).

By participating, you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md). To report a security issue, do **not** open a public issue: see [SECURITY.md](SECURITY.md).

## Developer Certificate of Origin

There is no CLA. Every commit must be signed off under the [Developer Certificate of Origin](https://developercertificate.org/), which states that you have the right to submit the change:

```sh
git commit -s -m "feat(skills): add lead-scoring"
```

This adds a `Signed-off-by: Your Name <you@example.com>` line. The DCO check fails on a pull request with unsigned commits. To fix the last commits: `git rebase --signoff main`, then force-push your branch.

## Pick an issue

1. Find an open issue labelled `status: accepted`. New here? Start with [`good first issue`](../../issues?q=is%3Aopen+label%3A%22good+first+issue%22+no%3Aassignee).
2. Comment `/assign` on it. The bot assigns you. An issue that already has an assignee is taken: pick another one, or ask on the issue if it looks inactive.
3. Open a draft pull request with `Closes #<issue>` in the description within 7 days, otherwise the issue is released for someone else.

Want a skill that does not exist yet? Open a [skill request](../../issues/new?template=skill_request.yml) first, and wait for `status: accepted` before you write it.

## Setup

The only requirement is [Node.js](https://nodejs.org) 22+, for the validator. There are no dependencies to install. To try a skill end to end, you also need a Runbase workspace with the MCP server connected (self-hosted or Runbase Cloud).

## Add a skill

1. Create `skills/<name>/SKILL.md` with `name: <name>` and a `description` in the frontmatter. Start from `skills/example-skill/`.
2. Write `skills/<name>/README.md`: result line, motion placeholder `assets/motion/<name>.webp`, prerequisites, what it creates in Runbase, and the block from `docs/run-it-block.md`.
3. Put long reference material in `skills/<name>/references/`.
4. Add the skill to the table in `README.md` and to `skills` in `.claude-plugin/marketplace.json`.
5. Test it with your agent on a real Runbase workspace.
6. Run `node scripts/validate.mjs`.

Motions are validated by a maintainer before they are committed. What they show, their specs and how to render them: [docs/motion.md](docs/motion.md).

## Pull requests

- Title in [Conventional Commits](https://www.conventionalcommits.org/) format: it becomes the squashed commit and feeds the changelog.
- `Closes #<issue>` in the description.
- Fill in the pull request template, including the "New skill" checklist when you add a skill.

## Governance

This repository follows the [Runbase governance](https://github.com/getrunbase/runbase/blob/main/GOVERNANCE.md). Questions go to [SUPPORT.md](SUPPORT.md).
