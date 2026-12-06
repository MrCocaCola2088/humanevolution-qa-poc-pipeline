# Live Automations

## 1. qa-poc-implement
- **Task ID**: `1a06cb5a-324f-4f49-ba9a-e9d82c973976`
- **Cadence**: Daily at 09:00 America/La_Paz
- **Role**: Stage A – Selects capability from catalog, creates a new public `playwright-<capability>-poc` repo, pushes full TypeScript Playwright scaffold with **@site Navigation Context** blocks in every spec (required for Playwright MCP / agents), Page Objects, CI, and adoption-focused README that points back to this pipeline and invites people to https://humanevolution.online.

## 2. qa-poc-onepager-share
- **Task ID**: `7fb98b0d-b256-4219-8743-597169fa02a3`
- **Current schedule**: One-time today 11:30 America/La_Paz (can be converted to daily after first successful run)
- **Role**: Stage B – Locates the newest POC repo, generates a one-page visual explainer concept (and commits it), produces the public announcement text that includes the GitHub link + strong invite to join the HumanEvolution network at https://humanevolution.online.

---

Both automations run as Grok with full access to the connected GitHub tools, so they can actually create repositories and push files.

To change schedule or prompt, use the Automations UI or the automation_update tool.
