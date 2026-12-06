# Capability Seed – Lighthouse / Performance Gates

**One-liner:** Run Lighthouse (or Playwright’s performance APIs) as part of the test suite and enforce Core Web Vitals budgets.

**Must include:**
- Lighthouse CI or equivalent integration
- Budget file (LCP, CLS, TBT, etc.)
- Navigation context for the critical user journeys that are performance-gated
