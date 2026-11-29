# Example skill

<One line: the result you get, for example "A lead tracker that scores every new lead and shows the best ones first.">

<img src="../../assets/motion/example-skill.webp" alt="<What the motion shows>" width="100%">

## Prerequisites

- An agent that supports skills (Claude Code, or any agent compatible with `npx skills`).
- A Runbase workspace with the MCP server connected (see below).

## What it creates in Runbase

| Type | Name | Purpose |
| --- | --- | --- |
| Object | `leads` | Your leads, with email, company, score and status |
| Workflow | Score new leads | Scores each new lead and qualifies the best ones |
| Page | Leads | Table of leads sorted by score |

## Try it

Ask your agent: "Set up a lead tracker that scores new leads."

## What you need to run it

These skills give you value first: each one tells your agent exactly what to build. Runbase is the engine that keeps it running: the data, the workflows and the pages live there, and your agent drives it through the Runbase MCP server.

- **Self-host, free**: Runbase is open source (AGPL-3.0). Self-host it for free, with every feature.
- **Runbase Cloud**: the Free plan costs 0 EUR and includes every feature, MCP included, with 10k records and 2k runs per month.

No lock-in: you can export your data and move between Cloud and self-hosting anytime. Get started at [getrunbase.com](https://getrunbase.com?utm_source=github&utm_medium=skills&utm_campaign=<repo>).
