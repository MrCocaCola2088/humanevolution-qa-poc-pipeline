# Pipeline Runs

One row per job run. Newest first. Times in America/Buenos_Aires.

| Date | Job | Capability | Repo | Result | Notes |
|------|-----|------------|------|--------|-------|
| 2026-12-07 | Grok Bot Job A (scheduled) | security | [playwright-security-poc](https://github.com/MrCocaCola2088/playwright-security-poc) | published | 26 tests (22 passed + 4 expected failures via `test.fail` for documented Juice Shop gaps: no CSP, non-HttpOnly token cookie, password hash in JWT, DOM XSS in search). Local: 26/26 as expected ×3 against Juice Shop v20.5.0 (prebuilt node24 release, no Docker on box). GitHub CI run #1 (Juice Shop service container): 26/26 as expected, green. Brief `briefs/2026-12-07-security.md`. Topics not set (no topics tool in connector). Housekeeping: lighthouse row → published. |
| 2026-12-06 | Grok Bot Job B (Stage B) | visual | [playwright-visual-poc](https://github.com/MrCocaCola2088/playwright-visual-poc) | one-pager.md committed + announcement ready | Added docs/one-pager.md with detailed poster concept; existing docs/one-pager.png retained. Invite text prepared. |
| 2026-12-06 | Grok Bot Job B (manual E2E run) | visual | [playwright-visual-poc](https://github.com/MrCocaCola2088/playwright-visual-poc) | one-pager committed, post handed to Eduardo | `docs/one-pager.png` 1080×1350 (QR verified), `docs/LINKEDIN_POST.md`; Buffer not connected, so not auto-posted. GitHub CI: 16/16 baseline run + 16/16 compare run |
| 2026-12-06 | Grok Bot Job A (manual E2E run) | visual | [playwright-visual-poc](https://github.com/MrCocaCola2088/playwright-visual-poc) | published | 16/16 tests passed locally (2 projects × 8), twice after baseline generation; brief `briefs/2026-12-06-visual.md` |
| 2026-12-06 | (Grok automation) A + B | autoheal | [playwright-autoheal-poc](https://github.com/MrCocaCola2088/playwright-autoheal-poc) | published | First POC; one-pager as markdown (`docs/one-pager.md`) |
