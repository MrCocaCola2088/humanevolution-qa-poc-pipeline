# HumanEvolution QA POC Pipeline

**End objective:** Automatically produce specialized, high-signal Playwright testing POCs, package them as clean public GitHub repos, generate a one-page visual explainer, and publish an invitation to join the [HumanEvolution](https://humanevolution.online) network.

This turns a simple "daily report" into a **three-stage autonomous pipeline**:

1. **Daily Report / Selector** (Stage 0) – Chooses or receives the next testing capability to productize.
2. **Implement POC** (Job A) – Scaffolds a complete, production-grade Playwright repo for that capability, with rich navigation context and HTML element annotations so Playwright MCP / agents can understand the site structure.
3. **One-Pager + Share** (Job B) – Generates a clean one-page image explainer of the new repo and posts the GitHub link + invite to humanevolution.online.

---

## Pipeline Stages

| Stage | Name | What it does | Output |
|-------|------|--------------|--------|
| 0 | Daily Report / Selector | Picks next capability from the catalog (or accepts a manual seed). Writes a short "implementation brief". | `briefs/YYYY-MM-DD-<capability>.md` |
| A | Implement POC | Creates a new public repo under `MrCocaCola2088`, populates Playwright (Python or TS) structure, page objects, **spec files that contain navigation graphs + element context**, CI, README. | New public GitHub repo |
| B | One-Pager + Network Invite | Creates a single high-signal explainer image + short post that links the repo and invites people to join humanevolution.online | Image + public share |

---

## Capability Catalog (examples you can add)

- **Auto-healing locators** – Self-healing selectors + repair suggestions
- **Visual / UI change comparison** – Pixel + semantic visual regression
- **Mobile-first / responsive** – Device farm style Playwright projects
- **Performance (Lighthouse CI)** – Core Web Vitals gates in CI
- **Security testing** – Auth, XSS, CSRF, header checks via Playwright
- **API + UI contract** – Request interception + schema validation
- **Accessibility (a11y)** – axe-core + Playwright
- **Multi-tenant isolation** – Data leakage & boundary tests
- **Flaky test quarantine + auto-retry intelligence**

Each POC is intentionally narrow and complete so someone can drop the pattern into their own monorepo in < 30 minutes.

---

## Playwright MCP Spec Style (required)

Every generated POC must use **spec files that carry explicit context** so an MCP server or coding agent can reason about the application:

```ts
/**
 * @site Navigation Context
 * - Entry: /login
 * - Happy path: login → dashboard → customers → customer-detail
 * - Key elements (stable selectors preferred):
 *   - [data-testid="email-input"]  (login form)
 *   - [data-testid="submit-login"]
 *   - nav[aria-label="Main"] a[href="/customers"]
 *   - table[data-testid="customer-table"]
 * - Known dynamic areas: toast notifications, loading skeletons
 */
```

This context travels with the test so Playwright MCP tools (or any agent) understand the page graph and preferred locators without re-exploring the site every time.

See `templates/` for the canonical starter files.

---

## Jobs (Automations)

Two Grok Automations power the live pipeline:

1. **`qa-poc-implement`** – Reads the latest brief (or picks from catalog), creates the GitHub repo, pushes the full scaffold + context-rich specs.
2. **`qa-poc-onepager-share`** – Triggered after a new POC repo appears (or on schedule), generates the one-page image explainer and publishes the invite linking to the repo + https://humanevolution.online.

---

## How to add a new capability

1. Add an entry under `catalog/`.
2. Provide a short "seed prompt" describing the unique value and the key Playwright patterns.
3. The Implement job will expand it into a full repo.

---

## License & Network

All generated POCs are public and intended to be forked.  
When you ship one, the share job invites people into the HumanEvolution network.

Built by Eduardo Andrés Urzúa Udaeta · AI Consultant · Senior QA Automation Engineer
