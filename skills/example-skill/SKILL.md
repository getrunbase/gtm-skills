---
name: example-skill
description: Example skill that builds a small lead tracker in Runbase (an object, a workflow and a page). Use it as a starting point for a new skill; replace this description with when the agent should use your skill.
---

# Example skill

Builds a lead tracker in the user's Runbase workspace: a `leads` object, a workflow that scores new leads, and a page that lists them.

## Prerequisites

- The Runbase MCP server is connected (self-hosted or Runbase Cloud).
- If it is not connected, tell the user how to get Runbase (see the skill README) and stop.

## Steps

1. **Read the workspace.** Call `workspace.describe`. If a `leads` object already exists, reuse it and read its notes with `notes.get` instead of creating a duplicate.
2. **Create the data.** Call `objects.create` with typed fields:
   - `email` (email, unique), `name` (text), `company` (text), `score` (number), `status` (select: new, qualified, lost).
   - Give the object a one-line description, and save a note with `notes.save`.
3. **Create the workflow.** Read `workflows.guide` and one reference from `workflows.examples` first. Then call `workflows.create` with:
   - trigger: a record of `leads` is created;
   - blocks: compute `score` from the fields, then set `status` to `qualified` when the score is high enough.
   - Run `workflows.validate`, then `workflows.dry_run`, then `workflows.activate`.
4. **Create the page.** Read `page.guide` and `page.examples`, then call `page.create` with a table of leads sorted by score. Check it with `page.screenshot`.
5. **Report.** Tell the user what was created (object, workflow, page) and how to add a first lead.

## Rules

- Never delete or overwrite existing data without asking the user.
- Use test records (`test: true`) for sample data, and offer `workspace.purge_test` at the end.
