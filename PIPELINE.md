# Pipeline Detail – Daily Report → Implement → One-Pager

> **Implementation status:** Stage 0 + A are implemented by the Grok Bot routine `QA POC · Job A: implement POC repo` (weekdays ~10:00 America/Buenos_Aires) and Stage B by `QA POC · Job B: one-pager + post` (weekdays ~14:00). Details in [`AUTOMATIONS.md`](AUTOMATIONS.md); run history in [`RUNS.md`](RUNS.md).

## Stage 0 – Daily Report / Selector (the adapted "daily report")

Original daily report becomes a short, structured **implementation brief**.

Template (`briefs/_template.md`):

```markdown
# POC Brief – <Capability Name>
Date: YYYY-MM-DD
Owner: HumanEvolution Pipeline

## Goal
One-sentence value proposition.

## Why this matters right now
2–3 bullets of pain it solves.

## Core Playwright / MCP patterns to demonstrate
- Navigation graph required
- Key HTML elements + preferred selectors
- Unique technique (auto-heal, visual baseline, Lighthouse threshold, etc.)

## Acceptance criteria for the generated repo
- [ ] Public repo created under MrCocaCola2088
- [ ] Spec files contain @site Navigation Context blocks
- [ ] Page objects + fixtures
- [ ] GitHub Actions CI that runs the happy path
- [ ] README that explains how to drop the pattern into another project
- [ ] Tags / topics set for discoverability
```

The selector can be:
- Fully automatic (round-robin or weighted from `catalog/`)
- Seeded by a human comment or issue on this repo
- Triggered by a webhook / Linear / GitHub event

## Stage A – Implement POC Job

Responsibilities of the automation prompt:

1. Read the latest brief (or choose next from catalog).
2. Decide language (default: Playwright + TypeScript for modern MCP friendliness, or Python if requested).
3. `github___create_repository` with a clear name: `playwright-<capability>-poc`.
4. Push a complete tree:
   - `playwright.config.ts` (or pytest equivalent)
   - `tests/` with **context-rich** `.spec.ts` files
   - `pages/` (Page Object Model)
   - `fixtures/` or test data
   - `.github/workflows/ci.yml`
   - `README.md` focused on "how to adopt this in your monorepo"
   - Optional: `mcp/` folder describing how an MCP server can use the navigation context
5. Set topics: `playwright`, `qa`, `testing`, `mcp`, `humanevolution`, plus the capability.
6. Open a short "Ready for review" issue or discussion that links back to this pipeline repo.

Critical requirement: every test file must start with a JSDoc / comment block that documents:
- Entry URL(s)
- Main navigation path
- Stable selectors / data-testid map
- Known flaky or dynamic regions

This is what makes the POCs useful for Playwright MCP and coding agents.

## Stage B – One-Pager + Share Job

Responsibilities:

1. Detect the newest POC repo (or receive it as input).
2. Generate a single high-quality one-page explainer image that answers:
   - What capability is this?
   - Why does it matter?
   - Key technical pattern shown
   - GitHub link (QR or short URL)
   - "Join the network → humanevolution.online"
3. Publish:
   - Commit the image into the POC repo under `docs/one-pager.png` (or `assets/`)
   - Post a short announcement (X / LinkedIn-style text) that includes the repo URL and the invite.
4. Optionally update a central index on humanevolution.online or this pipeline repo.

The image should be clean, high-contrast, readable on mobile, and brand-aligned with HumanEvolution.

## Orchestration notes

- Stage A and Stage B can be separate Grok Automations.
- Stage B can be schedule-based ("every day after 10:00") or triggered by the creation of a new repo matching the naming pattern.
- All generated repos stay public so the network can discover and fork them.

## Success metrics

- New high-quality POC repo published at least X times per week
- Every repo has context-rich specs usable by an MCP server
- One-pager image + clear call-to-action to humanevolution.online
- Low friction for other engineers to copy the pattern
