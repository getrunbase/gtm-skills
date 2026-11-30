<div align="center">

# GTM Skills

**Your go-to-market, from strategy to signed deals, built for what you sell.**<br>
28 skills for Claude Code and any agent: they ask what you sell, build the plan, find the leads, write the outreach and review the results every week.

[![License: MIT](https://img.shields.io/badge/license-MIT-black)](LICENSE)
![Skills](https://img.shields.io/badge/skills-24-black)
![Plays](https://img.shields.io/badge/plays-4-black)
[![Runs on Runbase](https://img.shields.io/badge/runs%20on-Runbase-black)](https://getrunbase.com?utm_source=github&utm_medium=skills&utm_campaign=gtm-skills)

<img src="assets/motion/hero.webp" alt="Claude runs the GTM skills one after another: a plan, an ICP, 240 leads, 38 in tier A, a verifiable hook sent after your OK, then a weekly review that loops back to the strategy." width="100%">

</div>

## Install

With Claude Code:

```
/plugin marketplace add getrunbase/gtm-skills
/plugin install gtm-skills@gtm-skills
```

With any other agent (Cursor, Codex, Windsurf...), via [skills](https://skills.sh):

```sh
npx skills add getrunbase/gtm-skills
```

Then ask: **"Build my go-to-market strategy."** The `gtm-strategy` skill asks 7 questions about what you sell, then tells you which skill to run next.

## Not another prompt pack

Most GTM skill packs are a prompt for one use case, tied to one vendor. These start from your business.

- **Strategy first.** A local cleaning company and a B2B SaaS do not sell the same way. Every skill reads your plan and adapts: the channels, the sources, the signals, the tone.
- **The AI extracts, the code decides.** Scores come from explicit weighted rules with a reason for each point. An unknown value is never counted as a no.
- **One angle per prospect.** Every hook cites a fact the prospect can check. No invented personalization.
- **Nothing goes out without you.** Paid calls show a dry run and their cost first. Messages are sent only after your go.
- **Your tools, your choice.** No default AI provider, no imposed sender. You pick.

## How it works

The skills form one chain. Each one reads what the previous ones decided, so you never answer the same question twice.

```mermaid
flowchart LR
  S[Strategy] --> T[Targeting] --> O[Outreach] --> P[Steering]
  P -. learns .-> S
```

| Stage | What happens |
| --- | --- |
| **1. Strategy** | Who you sell to, what you say, where you say it |
| **2. Targeting** | Lists from the right sources, enriched, scored, with buying signals |
| **3. Outreach** | A free value asset per prospect, a verifiable hook, a short sequence, the replies handled |
| **4. Steering** | A live funnel and a weekly review that keeps, fixes or kills each bet |

## The skills

### 1. Strategy

| Skill | What you get |
| --- | --- |
| [gtm-strategy](skills/gtm-strategy/) | **Start here.** A complete GTM plan for what you sell, and the next skills to run |
| [market-sizing](skills/market-sizing/) | TAM, SAM and SOM, and your segments ranked by size and reach |
| [icp-builder](skills/icp-builder/) | Your ideal customer from your best and worst accounts, scored criteria and a do-not-contact list |
| [persona-builder](skills/persona-builder/) | The people who buy, block and use, with their objections backed by sources |
| [jobs-to-be-done](skills/jobs-to-be-done/) | The jobs customers hire you for, extracted from calls, interviews or reviews |
| [competitor-intel](skills/competitor-intel/) | A map of your competitors and battlecards that stay up to date |
| [positioning](skills/positioning/) | What you are against the real alternatives, with a proof for each claim |
| [pricing-packaging](skills/pricing-packaging/) | Your value metric, tiers, anchors and discount rules |
| [messaging-framework](skills/messaging-framework/) | A message house per segment and one angle per persona, tied to proof |
| [channel-strategy](skills/channel-strategy/) | The 1 to 3 channels worth your time, scored and turned into a weekly cadence |
| [campaign-hypotheses](skills/campaign-hypotheses/) | Testable campaigns: segment, angle and offer, each with a success criterion |

### 2. Targeting

| Skill | What you get |
| --- | --- |
| [lead-sourcing](skills/lead-sourcing/) | Lead lists from Google Maps, Google search and websites, deduplicated, with the yield of each query |
| [lead-enrichment](skills/lead-enrichment/) | Companies and contacts enriched with emails, phones and firmographics, from the provider you choose |
| [lead-scoring](skills/lead-scoring/) | Every lead scored on fit, need and timing, with the reasons and a shortlist |
| [intent-signals-radar](skills/intent-signals-radar/) | The accounts showing buying signals right now, checked on a schedule |

### 3. Outreach

| Skill | What you get |
| --- | --- |
| [value-asset-designer](skills/value-asset-designer/) | The free asset that opens doors for your business: audit, benchmark, ROI calculator, teardown |
| [value-asset-outreach](skills/value-asset-outreach/) | That asset generated for each prospect, published as a page, and who opened it |
| [hook-and-sequence](skills/hook-and-sequence/) | One verifiable hook per prospect and a short sequence, sent only after your go |
| [reply-handler](skills/reply-handler/) | Replies classified, the sequence stopped, the next step drafted for your approval |
| [content-engine](skills/content-engine/) | Inbound and social content built from your messaging and real objections |

### 4. Steering

| Skill | What you get |
| --- | --- |
| [gtm-dashboard](skills/gtm-dashboard/) | Your funnel against its targets, per segment, channel and message, every week |
| [gtm-review](skills/gtm-review/) | A weekly or monthly review that keeps, kills or doubles down on each bet, with reasons |
| [expansion-signals](skills/expansion-signals/) | Upsell and churn signals on your existing customers |
| [lost-deal-revival](skills/lost-deal-revival/) | Lost deals reopened when a new signal appears on the account |

### Plays: ready-made strategies

Already know your model? A play runs the whole chain with the right defaults.

| Play | For |
| --- | --- |
| [play-b2b-saas](skills/play-b2b-saas/) | B2B SaaS: ICP from your best customers, hiring and funding signals, multichannel sequences |
| [play-local-services](skills/play-local-services/) | Selling to local businesses: Maps sourcing by city, review signals, a value asset per business |
| [play-agency-freelance](skills/play-agency-freelance/) | Agencies and freelancers: a niche, case-study positioning, an audit or teardown as the opener |
| [play-ecommerce](skills/play-ecommerce/) | Selling to online stores: discovery by platform and niche, tech and traffic signals |

## Two modes: try it, then keep it

Every skill works on its own, in your agent session. Connect Runbase and the same skill installs a system that keeps running.

| | Standalone | With Runbase |
| --- | --- | --- |
| Your plan, ICP and personas | In the chat | Stored, versioned, read by every skill |
| Leads | A table you copy | A database, deduplicated, rescored when your ICP changes |
| Signals and outreach | Run by hand | Workflows on a schedule, with your approval before each send |
| Results | What you remember | A live dashboard and a weekly review that updates the strategy |

<img src="assets/motion/runbase.webp" alt="In Runbase, a weight changes in the ICP, the leads rescore automatically and the shortlist updates with a new lead." width="100%">

## What you need to run it

The skills run in any compatible agent. Runbase is the engine that keeps them running: the data, the workflows and the pages live there, and your agent drives it through the Runbase MCP server.

- **Self-host, free**: Runbase is open source (AGPL-3.0). Self-host it for free, with every feature.
- **Runbase Cloud**: the Free plan costs 0 EUR and includes every feature, MCP included, with 10k records and 2k runs per month.

No lock-in: you can export your data and move between Cloud and self-hosting anytime. Get started at [getrunbase.com](https://getrunbase.com?utm_source=github&utm_medium=skills&utm_campaign=gtm-skills).

## Contributing

Ideas for a skill or a play? [Open an issue](https://github.com/getrunbase/gtm-skills/issues/new/choose). See [CONTRIBUTING.md](CONTRIBUTING.md), [AGENTS.md](AGENTS.md) and the [quality bar](docs/quality.md) every skill passes before merge. Governance follows the [Runbase governance](https://github.com/getrunbase/runbase/blob/main/GOVERNANCE.md).

## License

[MIT](LICENSE)
