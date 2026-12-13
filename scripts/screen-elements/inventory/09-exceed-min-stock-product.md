# 09 — Exceed Min Stock Product

- **URL:** `https://lbscsv2react.accozen.co.in/v2/#/minstock/list/page/1`
- **Verified Beta 2.0:** Yes (`https://lbscsv2react.accozen.co.in/v2/#/minstock/list/page/1`)
- **Page Title:** `Exceed Min Stock Product | LBSCS`
- **Breadcrumb Text:** `Exceed Min Stock Product`
- **JSON:** [09-exceed-min-stock-product.json](file:///C:/Users/varsh/Documents/Playwright%20Gemini/screen-elements/inventory/09-exceed-min-stock-product.json)

---

## Headings
- *None (`<h1>`–`<h6>` or `[role="heading"]` not present on initial render).*

---

## Table Headers
| # | Tag / Role | Text | Sortable | Suggested Locator |
|---|---|---|---|---|
| 1 | `div[role="columnheader"]` | `ID` | Yes | `page.getByRole('columnheader', { name: 'ID' })` |
| 2 | `div[role="columnheader"]` | `PRODUCT NAME` | Yes | `page.getByRole('columnheader', { name: 'PRODUCT NAME' })` |
| 3 | `div[role="columnheader"]` | `COST CENTER` | Yes | `page.getByRole('columnheader', { name: 'COST CENTER' })` |
| 4 | `div[role="columnheader"]` | `SKU` | Yes | `page.getByRole('columnheader', { name: 'SKU' })` |
| 5 | `div[role="columnheader"]` | `MINIMUM QUANTITY` | Yes | `page.getByRole('columnheader', { name: 'MINIMUM QUANTITY' })` |
| 6 | `div[role="columnheader"]` | `CURRENT STOCK` | Yes | `page.getByRole('columnheader', { name: 'CURRENT STOCK' })` |

---

## Interactive Controls (Initial Screen)

### Global Header
| Tag / Role | Name | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | `open drawer` | Enabled | `page.getByRole('button', { name: 'open drawer' })` |
| `button` | `open more menu` | Enabled | `page.getByRole('button', { name: 'open more menu' })` |

### Main Content
| Tag / Role | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |
| `button` | `Columns` | Enabled | `page.getByRole('button', { name: 'Columns' })` |
| `button` | `PRINT` | Enabled | `page.getByRole('button', { name: 'PRINT' })` |

---

## Expanded Panels (Non-Destructive Inspection)

### 1. Search Filter Panel (`Search` button)
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `input[type="text"]` | `Product Name` | Placeholder: `Product Name`; id=`filter-id`; Enabled | `page.getByRole('combobox', { name: 'Product Name' })` |
| `div[role="combobox"]` | `All Cost Center` | Enabled | `page.getByRole('combobox', { name: 'All Cost Center' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |
| `button` | `Search` | Enabled | `page.getByRole('button', { name: 'Search' })` |

### 2. Customize Columns Panel (`Columns` button, `[role="tooltip"]`)
- **Panel Title Text:** `Customize Columns`
| Tag / Role / Type | Name / Label | Context / State | Suggested Locator |
|---|---|---|---|
| `button` | *(unnamed)* | Enabled | `page.getByRole('tooltip').getByRole('button').first()` |
| `input[type="search"]` | `Search` | Placeholder: `Search`; id=`:ruc:`; Enabled | `page.getByRole('searchbox', { name: 'Search' })` |
| `input[type="checkbox"]` | `ID` | Checked; Enabled | `page.getByRole('checkbox', { name: 'ID' })` |
| `input[type="checkbox"]` | `PRODUCT NAME` | Checked; Enabled | `page.getByRole('checkbox', { name: 'PRODUCT NAME' })` |
| `input[type="checkbox"]` | `COST CENTER` | Checked; Enabled | `page.getByRole('checkbox', { name: 'COST CENTER' })` |
| `input[type="checkbox"]` | `SKU` | Checked; Enabled | `page.getByRole('checkbox', { name: 'SKU' })` |
| `input[type="checkbox"]` | `MINIMUM QUANTITY` | Checked; Enabled | `page.getByRole('checkbox', { name: 'MINIMUM QUANTITY' })` |
| `input[type="checkbox"]` | `CURRENT STOCK` | Checked; Enabled | `page.getByRole('checkbox', { name: 'CURRENT STOCK' })` |
| `input[type="checkbox"]` | `Show/Hide All` | Checked; Enabled | `page.getByRole('checkbox', { name: 'Show/Hide All' })` |
| `button` | `Reset` | Enabled | `page.getByRole('button', { name: 'Reset' })` |

---

## Confirmation Dialogs (Inspected Only)
- *None triggered or no Delete action present.*

---

## Toasts / Alerts
- *None observed during initial load, panel expansion, or dismissal.*

---

## Notes
- No data row action button found on list screen.
