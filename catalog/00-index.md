# Capability Catalog

| ID | Capability | Priority | Status | Notes |
|----|------------|----------|--------|-------|
| autoheal | Auto-healing locators | High | published | Self-repairing selectors + report · [repo](https://github.com/MrCocaCola2088/playwright-autoheal-poc) |
| visual | Visual / UI change comparison | High | published | Pixel + DOM semantic diffs · [repo](https://github.com/MrCocaCola2088/playwright-visual-poc) |
| lighthouse | Performance (Lighthouse CI) | High | ready | CWV budgets in CI |
| security | Security testing | Medium | ready | Auth, headers, basic XSS surface – local OWASP Juice Shop (Docker) only |
| api-ui | API + UI contract | High | ready | Request interception + schema |
| mobile | Mobile / responsive | Medium | ready | Device projects + viewport checks |
| a11y | Accessibility | Medium | ready | axe-core integration |
| multitenant | Multi-tenant isolation | High | ready | Data leakage boundaries |

Add new rows and corresponding seed files under `catalog/`.
