# Contributing guide for humans and AI agents

This file is the single source of project rules for every contributor, human or AI coding agent. `CLAUDE.md` only imports it.

## Who we build for

Skills speak first to growth, ops, RevOps and marketing teams who build their own tools with an AI agent. Lead with the result (the CRM, workflow or dashboard, and that it keeps running), then the technical detail.

## Skill rules

- **One folder per skill**: `skills/<name>/`, with `SKILL.md`, `README.md` and an optional `references/` folder.
- **Name = folder**: the `name` in the `SKILL.md` frontmatter equals the folder name (lowercase, hyphens).
- **Frontmatter**: `name` and `description` are required. The description says what the skill does and when the agent should use it.
- **Size**: `SKILL.md` stays under 500 lines. Move long material to `references/`.
- **English only**: skills, READMEs and comments are written in English.
- **Two modes**: every skill works without Runbase (does the job once, outputs a document, table or CSV) and with Runbase (installs objects, workflows and pages that keep running). It has the sections `## Standalone mode`, `## Runbase mode` and `## Closing message`. Rules and closing message template: [docs/two-modes.md](docs/two-modes.md).
- **Runbase MCP**: skills call Runbase through its MCP tools (`workspace.describe` first). They never delete or overwrite user data without asking.
- **Result-first READMEs**: every skill README opens with one line of the result, then its motion, then prerequisites, then what it creates in Runbase, and ends with the "What you need to run it" block from `docs/run-it-block.md`.
- **Register the skill**: add it to the skills table in `README.md` and to `skills` in `.claude-plugin/marketplace.json`.
- **Motions**: GIF or WebP motions in `assets/motion/` are validated by a maintainer before they are committed. Open the pull request without them, or share a preview link first. Specs and how to render them: [docs/motion.md](docs/motion.md).

## Conventions

- Commits follow [Conventional Commits](https://www.conventionalcommits.org/), in English (`feat(skills): ...`, `docs: ...`).
- Every commit is signed off for the [DCO](https://developercertificate.org/): `git commit -s`.
- Keep pull requests small and focused on one change.

## Before you push

```sh
node scripts/validate.mjs
```

It must pass.
