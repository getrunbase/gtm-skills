# Launch checklist

Copy this checklist into the launch issue of a new skill pack.

## Before launch

- [ ] Every skill is tested end to end on a real Runbase workspace (self-hosted and Cloud).
- [ ] Hero and per-skill motions are validated by a maintainer, then committed in `assets/motion/`.
- [ ] README: result line, install commands, skills table, "What you need to run it" block.
- [ ] `<repo>` replaced everywhere, UTM links checked (`utm_source=github&utm_medium=skills&utm_campaign=<repo>`).
- [ ] `.claude-plugin/marketplace.json` lists every skill, `runbaseMinVersion` is correct.
- [ ] `node scripts/validate.mjs` passes, CI is green.
- [ ] GitHub description, website and topics set (`runbase`, `claude-skills`, `agent-skills`, `mcp`, plus domain topics).
- [ ] Social preview image uploaded.
- [ ] Labels synced, Discussions link set, first release tagged.

## Submissions

- [ ] [skills.sh](https://skills.sh)
- [ ] awesome-claude-skills (pull request)
- [ ] Smithery
- [ ] Anthropic plugin marketplace

## Posts

- [ ] Hacker News (Show HN)
- [ ] X
- [ ] LinkedIn
- [ ] r/ClaudeAI

## Cross-links

- [ ] Link the new pack from the other Runbase skill repos (gtm-skills, vibe-ship, leave-saas, ...) and from the Runbase README.
- [ ] Link the other packs from this README.

## After launch

- [ ] Answer issues and discussions within 3 business days during the first two weeks.
- [ ] Check UTM traffic after one week.
