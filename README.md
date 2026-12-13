# LBSCS Beta 2.0 — Unified Playwright Test Suite

Single-workspace Playwright automation suite for LBSCS Beta 2.0 covering **Product & Service**, **Inventory**, **Purchase**, and **Sales** (including Customer, Sales Estimate, Sales Order, Sales Invoice, Sales Payment, and Returns).

## Folder Structure

| Folder | Purpose |
|---|---|
| `tests/` | Playwright test specs grouped by module (`product-service/`, `inventory/`, `purchase/`, `sales/`, `shared/`) plus `auth.setup.js` |
| `pages/` | Page Object Models grouped by module (`product-service/`, `purchase/`, `sales/`, `shared/`) |
| `test-data/` | JSON fixtures and test data builders grouped by module |
| `utils/` | Shared helpers (`muiDateHelper.js`, `inventoryHelpers.js`, `poHelpers.js`, `salesAssertions.js`, `salesFormSuites.js`) |
| `docs/` | Screen URLs (`screens/`), test-case spreadsheets & known bugs (`testcases/`), open questions (`open-questions/`), extraction summaries (`extraction/`), and reports (`reports/`) |
| `scripts/` | Page extraction scripts, screen-element snapshots, and Excel test-case generators |

## Setup

1. Copy `.env.example` to `.env` and fill in `LOGIN_USERNAME`, `LOGIN_PASSWORD`, `SSO_URL`, `APP_DASHBOARD_URL`, and `BETA_ROOT_URL`.
2. Install dependencies and browser if needed:
   ```powershell
   npm install
   npx playwright install chromium
   ```

## Running Tests

```powershell
# Run all suites
npm test

# Run by module
npm run test:product
npm run test:inventory          # runs sequentially (--workers=1)
npm run test:purchase
npm run test:purchase:readonly
npm run test:purchase:mutating  # runs sequentially (--workers=1)
npm run test:sales
npm run test:customer
npm run test:shared

# Run a single file or test ID
npx playwright test tests/purchase/purchase-order/po-list.spec.js --reporter=list
npx playwright test -g "INV-STK-03" --workers=1 --reporter=list

# View HTML report
npm run report
```
