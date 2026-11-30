# Skill quality bar

Every GTM skill is reviewed against this grid before merge. A reviewer (human or agent) scores each line pass or fail and lists the defects. A skill ships when every line passes.

## How the review runs

1. Run the skill on two of the fictional businesses in [evals/businesses](../evals/businesses/), chosen to be as different as possible.
2. Run it once in standalone mode, once in Runbase mode against a dedicated test workspace (maintainers use `gtm-skills-test`; pass `workspace` on every MCP call). Clean up with `workspace.purge_test`. On a shared workspace, `workspace.purge_test` deletes every tester's test records: purge only the record and page ids you created (`records.delete`, `page.delete`), or use a separate test workspace per tester.
3. Score the grid below. Fix and rerun at most twice, then a maintainer reads it.

## Grid

### Business fit
- [ ] Reads the GTM context first (`gtm_context`, `icp`, `personas`, `positioning`). Asks only what is missing, or routes to `gtm-strategy`.
- [ ] Assumes no vertical. The output for the B2B SaaS and for the local services business are clearly different and both make sense.
- [ ] Examples in the skill cover several business types.

### Interaction
- [ ] Questions are batched (one message, 3 to 7 questions), each with a default or an example answer.
- [ ] Says what it will do and what it will cost before any paid call, and waits for a yes.
- [ ] Ends with a clear next step (the next skill or play).

### Output quality
- [ ] Specific and actionable: names segments, signals, angles, numbers. No generic advice a reader could find in any blog post.
- [ ] Every claim about the business comes from the user, the context or a cited source. Nothing invented.
- [ ] The AI extracts, the code decides: scores and decisions come from explicit rules with reasons; unknown never counts as false.
- [ ] Messages sent to prospects cite only facts the prospect can verify, and pass the hook checks (length, banned words, no invented name or number).

### Two modes
- [ ] Standalone mode produces a usable document, table or CSV in one run.
- [ ] Runbase mode creates every object, workflow and page listed in the skill, with descriptions and notes, and they pass `workflows.validate`, `workflows.dry_run` and `page.screenshot`.
- [ ] Reuses existing objects instead of duplicating them; never deletes or overwrites data without asking.
- [ ] The closing message uses the real numbers of the run, stays under 3 lines and reads as useful, not as an ad.

### Form
- [ ] `node scripts/validate.mjs` passes.
- [ ] `SKILL.md` is under 500 lines; long material is in `references/`.
- [ ] The README opens with the result, then prerequisites, what it creates in Runbase, and the "What you need to run it" block.
